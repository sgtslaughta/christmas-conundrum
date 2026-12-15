// Kokoro neural TTS, run in the browser (kokoro-js) inside a Web Worker. Loaded only when someone first asks
// for narration; the model comes from Hugging Face's CDN once and is then cached by the browser.
import type { Style } from './voice'

export type KokoroState = 'idle' | 'loading' | 'ready' | 'failed'
let state: KokoroState = 'idle'
let progress = 0
let loading: Promise<boolean> | undefined
const subs = new Set<() => void>()
const set = (s: KokoroState) => {
  state = s
  subs.forEach((f) => f())
}

export const kokoroState = () => state
/** 0–1 while the model downloads. */
export const kokoroProgress = () => progress
export function onKokoro(f: () => void): () => void {
  subs.add(f)
  return () => subs.delete(f)
}

let nextId = 0
type Job = { id: number; text: string; voice: string; speed: number; done: (r: { audio: Float32Array; rate: number; ms: number } | null) => void }
const jobs: Job[] = [] // waiting lines, most urgent first
const idle: Worker[] = []

/** Can this browser run the natural voice at all (Workers + WebAssembly)? */
export const kokoroPossible = () => typeof Worker !== 'undefined' && typeof WebAssembly !== 'undefined'

/**
 * How many voice workers to run side by side. Each holds its own model copy (~300MB RAM) and uses one core,
 * so light devices get one. ponytail: fixed tiers; tune if phones struggle.
 */
function poolSize(): number {
  const n = navigator as Navigator & { deviceMemory?: number }
  const mem = n.deviceMemory ?? 4 // Safari/Firefox don't say: assume a middling device
  const cores = n.hardwareConcurrency ?? 2
  if (mem >= 8 && cores >= 8) return 3
  if (mem >= 4 && cores >= 4) return 2
  return 1
}

/** Hand waiting lines to free workers. */
function pump() {
  while (idle.length && jobs.length) {
    const w = idle.pop()!
    const j = jobs.shift()!
    ;(w as Worker & { job?: Job }).job = j
    w.postMessage({ type: 'say', id: j.id, text: j.text, voice: j.voice, speed: j.speed })
  }
}

function spawn(device: 'webgpu' | 'wasm', report: boolean): Promise<Worker | null> {
  const w = new Worker(new URL('./kokoro.worker.ts', import.meta.url), { type: 'module' }) as Worker & { job?: Job }
  const files: Record<string, [number, number]> = {}
  return new Promise((done) => {
    w.onmessage = (e) => {
      const m = e.data
      if (m.type === 'progress' && report) {
        files[m.file] = [m.loaded, m.total]
        const v = Object.values(files)
        progress = v.reduce((n, [l]) => n + l, 0) / Math.max(1, v.reduce((n, [, t]) => n + t, 0))
        subs.forEach((f) => f())
      } else if (m.type === 'ready') {
        idle.push(w)
        pump()
        done(w)
      } else if (m.type === 'failed') {
        w.terminate()
        done(null)
      } else if (m.type === 'audio') {
        const j = w.job
        w.job = undefined
        idle.push(w)
        j?.done(m.audio ? { audio: m.audio, rate: m.rate, ms: m.ms } : null)
        pump()
      }
    }
    w.onerror = () => {
      w.terminate()
      done(null)
    }
    w.postMessage({ type: 'load', device })
  })
}

/** Start loading (once). Resolves false if the device can't run it; narration then stays on browser voices. */
export function loadKokoro(): Promise<boolean> {
  if (!kokoroPossible()) return Promise.resolve(false)
  loading ??= (async () => {
    set('loading')
    // navigator.gpu can exist with no usable adapter (e.g. Linux Chrome): ask for one before choosing WebGPU.
    const gpu = await (navigator as Navigator & { gpu?: { requestAdapter(): Promise<unknown> } }).gpu?.requestAdapter().catch(() => null)
    const device = gpu ? 'webgpu' : 'wasm'
    if (!(await spawn(device, true))) {
      set('failed')
      return false
    }
    set('ready')
    // The rest load from the browser cache, one after another so the first keeps the CPU while it reads.
    // WebGPU shares one GPU, so extra workers would only queue there.
    if (device === 'wasm') for (let i = 1; i < poolSize(); i++) await spawn(device, false)
    return true
  })()
  return loading
}

export const kokoroReady = () => state === 'ready'

// Natural (Kokoro) or device (Web Speech) narration. A choice in the Voice menu is remembered; otherwise light
// devices (under 4GB, or data saver on) start on the device voice, and so does any device that renders too slowly.
const EKEY = 'cc.engine'
let slow = false
const nav = () => (typeof navigator === 'undefined' ? undefined : (navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }))
function chosenEngine(): 'natural' | 'device' | undefined {
  try {
    const v = localStorage.getItem(EKEY)
    return v === 'natural' || v === 'device' ? v : undefined
  } catch {
    return undefined
  }
}
export function setEngine(e: 'natural' | 'device'): void {
  try {
    localStorage.setItem(EKEY, e)
  } catch {
    /* storage blocked: choice lasts this visit only */
  }
  if (e === 'natural') slow = false
  subs.forEach((f) => f())
}
/** Whether narration should use the natural voice. */
export function wantNatural(): boolean {
  if (!kokoroPossible()) return false
  const c = chosenEngine()
  if (c) return c === 'natural'
  const n = nav()
  return !slow && !((n?.deviceMemory ?? 8) < 4 || n?.connection?.saveData)
}
/** True once natural rendering proved too slow here and narration fell back to the device voice. */
export const kokoroSlow = () => slow
let renderSecs = 0 // totals across all rendered lines: short lines carry fixed overhead, so per-line ratios lie
let audioSecs = 0
function noteSpeed(r: number, a: number) {
  renderSecs += r
  audioSecs += a
  // ponytail: over 3× slower than speech overall can't keep ahead even with prefetch; fall back unless the reader chose natural.
  if (audioSecs > 20 && renderSecs / audioSecs > 3 && !chosenEngine() && !slow) {
    slow = true
    subs.forEach((f) => f())
  }
}

/** Storyteller voices offered in the Voice menu once Kokoro is ready (label → voice id). First is the default. */
export const NARRATORS: [string, string][] = [
  ['Heart (lively)', 'af_heart'],
  ['Bella (bright)', 'af_bella'],
  ['Emma (British)', 'bf_emma'],
  ['Isabella (British, warm)', 'bf_isabella'],
]

/**
 * Which Kokoro voice reads a style, and how: `speed` is Kokoro's own tempo, `rate` is the playback rate that
 * shifts pitch (Kokoro has no pitch control). Total tempo ≈ speed × rate ≈ style.rate.
 */
export function kokoroVoice(st: Style): { voice: string; speed: number; rate: number } {
  const rate = Math.min(1.45, Math.max(0.75, 1 + (st.pitch - 1) * 0.4))
  const voice = st.kokoro ?? (st.male ? 'bm_george' : 'bf_emma')
  return { voice, speed: Math.min(1.6, Math.max(0.6, st.rate / rate)), rate }
}

let ctx: AudioContext | undefined
// ponytail: unbounded per-session cache of rendered lines (a whole story is a few MB of audio); add LRU if it grows.
const cache = new Map<string, Promise<{ buf: AudioBuffer; rate: number } | null>>()
const ids = new Map<string, number>() // cache key → worker job id, to reprioritise
const keyOf = (text: string, st: Style) => {
  const { voice, speed } = kokoroVoice(st)
  return `${voice}|${speed.toFixed(2)}|${text}`
}

/** Render one line to an AudioBuffer (does not play). Same text + voice is rendered once. */
export function renderLine(text: string, st: Style): Promise<{ buf: AudioBuffer; rate: number } | null> {
  if (state !== 'ready') return Promise.resolve(null)
  const { voice, speed, rate } = kokoroVoice(st)
  const key = keyOf(text, st)
  let hit = cache.get(key)
  if (!hit) {
    const id = nextId++
    ids.set(key, id)
    hit = new Promise<{ audio: Float32Array; rate: number; ms: number } | null>((res) => {
      jobs.push({ id, text, voice, speed, done: res })
      pump()
    }).then((r) => {
      if (!r) return null
      ctx ??= new AudioContext()
      const buf = ctx.createBuffer(1, r.audio.length, r.rate)
      buf.copyToChannel(r.audio as Float32Array<ArrayBuffer>, 0)
      noteSpeed(r.ms / 1000, buf.duration)
      return { buf, rate }
    })
    cache.set(key, hit)
    void hit.then((r) => r || cache.delete(key)) // failures may retry later
  }
  return hit
}

/** Move these lines (in order) to the front of the render queue: the page being read beats background prefetch. */
export function hurry(lines: [string, Style][]): void {
  const want = lines.flatMap(([t, st]) => ids.get(keyOf(t, st)) ?? [])
  const front = want.flatMap((id) => {
    const i = jobs.findIndex((j) => j.id === id)
    return i < 0 ? [] : jobs.splice(i, 1) // already rendered or rendering: nothing to move
  })
  jobs.unshift(...front)
}

/** Play a rendered line; resolves when done. Returns a stopper. */
export function playLine(buf: AudioBuffer, rate: number, onStart: (secs: number) => void): { done: Promise<void>; stop: () => void } {
  ctx ??= new AudioContext()
  void ctx.resume()
  const src = ctx.createBufferSource()
  src.buffer = buf
  src.playbackRate.value = rate
  src.connect(ctx.destination)
  let end: () => void = () => {}
  const done = new Promise<void>((r) => (end = r))
  src.onended = () => end()
  src.start()
  onStart(buf.duration / rate)
  return {
    done,
    stop: () => {
      src.onended = null
      try {
        src.stop()
      } catch {
        /* already stopped */
      }
      end()
    },
  }
}
