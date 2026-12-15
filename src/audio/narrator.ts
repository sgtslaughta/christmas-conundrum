import type { Cast, StoryPage } from '../types'
import { planPage } from './plan'
import { playSfx, stopSfx } from './sfx'
import { setCursor } from './cursor'
import { pickMale, pickVoice, VOICE_STYLE, type Style } from './voice'
import { hurry, kokoroPossible, kokoroReady, loadKokoro, NARRATORS, onKokoro, playLine, renderLine, setEngine, wantNatural } from './kokoro'

const KEY = 'cc.voice'
// ms a sound plays alone before reading resumes over it; big impacts get a beat longer.
const SFX_LEAD: Record<string, number> = { crash: 900, 'golden-chime': 900, 'santa-chuckle': 1200 }
let reading = false
let waiting = false // read-aloud is waiting on a line that hasn't finished rendering
const waitSubs = new Set<() => void>()
const setWaiting = (w: boolean) => {
  if (w === waiting) return
  waiting = w
  waitSubs.forEach((f) => f())
}
/** True while read-aloud waits for the natural voice to finish a line (show a loading hint). */
export const narratorWaiting = () => waiting
export function onNarratorWaiting(f: () => void): () => void {
  waitSubs.add(f)
  return () => waitSubs.delete(f)
}
/** True while read-aloud is running (it plays each line's sound itself). */
export const narrating = () => reading
const KKEY = 'cc.kvoice' // chosen Kokoro storyteller

export interface Narrator {
  supported: boolean
  speakPage(page: StoryPage, onDone: () => void): void
  stop(): void
  setVoice(name: string): void
  /** Start rendering a page's lines in the background (neural voice only), so reading starts at once. */
  prefetch(page: StoryPage, lines?: number): void
  /** Cast for voicing quoted lines by age / pronoun / pet. */
  setCast(cast: Cast): void
  voices(): string[]
  /** Voice menu: [group label, entries][] — natural storytellers, then the device's own voices. */
  voiceGroups(): [string, string[]][]
  /** The selected entry of voices(). */
  voice(): string
  onVoicesChanged(cb: () => void): () => void
}

export function createNarrator(): Narrator {
  const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : undefined
  const supported = !!synth
  let gen = 0
  let utter: SpeechSynthesisUtterance | undefined // held so Chrome can't GC it before onend
  let timer: ReturnType<typeof setTimeout> | undefined
  let tick: ReturnType<typeof setInterval> | undefined
  // Chars/sec at rate 1. Network voices (Chrome's Google voices) send no boundary events,
  // so word tracking estimates from this, re-measured after every utterance.
  let cps = 15
  let cast: Cast | undefined
  let line: { stop: () => void } | undefined // the Kokoro line now playing
  const store = (): Storage | undefined => (typeof localStorage === 'undefined' ? undefined : localStorage)

  const english = () =>
    (synth?.getVoices() ?? [])
      .filter((v) => v.lang.startsWith('en'))
      .sort((a, b) => Number(b.lang === 'en-GB') - Number(a.lang === 'en-GB') || a.name.localeCompare(b.name))

  // Resolved lazily at speak time (voices load async; getVoices() is re-read each call, so voiceschanged needs no cache).
  const current = () => {
    const list = english()
    let saved: string | undefined
    try {
      saved = store()?.getItem(KEY) ?? undefined
    } catch {
      /* storage blocked (private mode): fall back to default voice */
    }
    const name = pickVoice(list, saved)
    return list.find((v) => v.name === name)
  }

  const kvoice = () => {
    try {
      return store()?.getItem(KKEY) ?? NARRATORS[0][1]
    } catch {
      return NARRATORS[0][1]
    }
  }
  // The narrator reads in whichever storyteller was picked; characters keep their own voices.
  const styleOf = (s: { style?: Style; voice: string }): Style =>
    s.style ?? (s.voice === 'narrator' || s.voice === 'hype' ? { ...VOICE_STYLE[s.voice], kokoro: kvoice() } : VOICE_STYLE[s.voice] ?? VOICE_STYLE.narrator)

  const stop = () => {
    reading = false
    setWaiting(false)
    gen++
    clearTimeout(timer)
    clearInterval(tick)
    setCursor(null)
    synth?.cancel()
    line?.stop()
    line = undefined
    stopSfx()
    if (utter) utter.onend = utter.onerror = utter.onstart = utter.onboundary = null
  }

  const speakPage = (page: StoryPage, onDone: () => void) => {
    if (wantNatural()) void loadKokoro() // first read-aloud starts the neural voice download; device voice covers until it's ready
    const neural = kokoroReady() && wantNatural()
    if (!synth && !neural) return onDone()
    const busy = !!synth && (synth.speaking || synth.pending)
    stop()
    reading = true
    const my = gen
    const steps = planPage(page, cast)
    // Neural: render every line of the page in order, in the background, so the next one is ready in time.
    const renders = new Map<number, ReturnType<typeof renderLine>>()
    if (neural) {
      const lines: [string, Style][] = []
      steps.forEach((s, n) => {
        if (s.kind !== 'speak') return
        lines.push([s.say ?? s.text, styleOf(s)])
        renders.set(n, renderLine(s.say ?? s.text, styleOf(s)))
      })
      hurry(lines)
    }
    let i = 0
    const next = () => {
      clearInterval(tick)
      if (my !== gen) return
      const s = steps[i++]
      if (!s) {
        setCursor(null)
        reading = false
        return onDone()
      }
      if (s.kind === 'pause') {
        setCursor(s.seg === undefined ? null : { page: page.id, seg: s.seg, char: -1, act: true })
        timer = setTimeout(next, s.ms)
      } else if (s.kind === 'sfx') {
        // Let the sound land, then read on over its tail: waiting for a 2s jingle to finish felt like a stall.
        const lead = new Promise((r) => (timer = setTimeout(r, SFX_LEAD[s.cue] ?? 500)))
        void Promise.race([playSfx(s.cue), lead]).then(next)
      }
      else if (renders.has(i - 1)) {
        const at = s.seg === undefined ? undefined : s.at ?? 0
        let ready = false
        // Only flag a wait that's noticeable: lines already rendered start within a frame.
        const hint = setTimeout(() => !ready && my === gen && setWaiting(true), 200)
        void renders.get(i - 1)!.then((r) => {
          ready = true
          clearTimeout(hint)
          setWaiting(false)
          if (my !== gen) return
          if (!r) return next()
          let t0 = 0
          let secs = 1
          const play = (line = playLine(r.buf, r.rate, (d) => {
            t0 = performance.now()
            secs = d
          }))
          // Exact length is known, so the glow walks the words in step with the audio.
          if (at !== undefined) tick = setInterval(() => setCursor({ page: page.id, seg: s.seg!, char: at + Math.min(s.text.length - 1, Math.floor(((performance.now() - t0) / 1000 / secs) * s.text.length)) }), 80)
          void play.done.then(() => my === gen && next())
        })
      } else if (synth) {
        const u = utter = new SpeechSynthesisUtterance(s.say ?? s.text)
        const k = s.say ? s.text.length / s.say.length : 1 // boundary offsets are in spoken text
        const st = styleOf(s)
        // Deep characters (Santa, the yeti, grown-up "he") swap to a male voice when the device has one.
        const v = (st.male && pickMale(english())) || current()
        if (v) {
          u.voice = v
          u.lang = v.lang
        }
        u.pitch = st.pitch
        u.rate = st.rate
        const at = s.seg === undefined ? undefined : s.at ?? 0
        const mark = (c: number) => at !== undefined && setCursor({ page: page.id, seg: s.seg!, char: at + c })
        let real = false
        let t0 = 0
        u.onstart = () => {
          t0 = performance.now()
          mark(0)
          tick = setInterval(() => !real && mark(Math.min(s.text.length - 1, ((performance.now() - t0) / 1000) * cps * u.rate)), 80)
        }
        u.onboundary = (e) => {
          if (e.name !== 'word') return
          real = true
          mark(Math.round(e.charIndex * k))
        }
        u.onend = () => {
          const secs = (performance.now() - t0) / 1000
          if (t0 && secs > 0.5) cps = cps * 0.5 + (s.text.length / secs / u.rate) * 0.5 // calibrate estimate to this voice
          next()
        }
        u.onerror = next
        synth.resume() // Chrome can wedge in a paused state after cancel()
        synth.speak(u)
      } else next()
    }
    // Chrome may drop a speak() issued in the same tick as cancel(); give it a beat.
    if (busy) timer = setTimeout(next, 80)
    else next()
  }

  return {
    supported,
    speakPage,
    stop,
    setVoice: (name) => {
      const k = NARRATORS.find(([label]) => label === name)
      setEngine(k ? 'natural' : 'device')
      if (k) void loadKokoro()
      try {
        store()?.setItem(k ? KKEY : KEY, k ? k[1] : name)
      } catch {
        /* storage blocked: voice just won't persist */
      }
    },
    prefetch: (page, lines = Infinity) => {
      if (!kokoroReady() || !wantNatural()) return
      for (const s of planPage(page, cast)) if (s.kind === 'speak' && lines-- > 0) void renderLine(s.say ?? s.text, styleOf(s))
    },
    setCast: (c) => {
      cast = c
    },
    voices: () => [...(kokoroPossible() ? NARRATORS.map(([l]) => l) : []), ...english().map((v) => v.name)],
    voiceGroups: () => [
      ['Natural voices (one-time download)', kokoroPossible() ? NARRATORS.map(([l]) => l) : []],
      ['Device voices (no download)', english().map((v) => v.name)],
    ],
    voice: () => (wantNatural() ? NARRATORS.find(([, id]) => id === kvoice())?.[0] ?? NARRATORS[0][0] : current()?.name ?? ''),
    onVoicesChanged: (cb) => {
      synth?.addEventListener('voiceschanged', cb)
      const off = onKokoro(cb) // the menu switches to storytellers once the neural voice is ready
      return () => {
        synth?.removeEventListener('voiceschanged', cb)
        off()
      }
    },
  }
}
