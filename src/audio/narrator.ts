import type { StoryPage } from '../types'
import { planPage } from './plan'
import { playSfx, stopSfx } from './sfx'
import { setCursor } from './cursor'
import { pickVoice, VOICE_STYLE } from './voice'

const KEY = 'cc.voice'

export interface Narrator {
  supported: boolean
  speakPage(page: StoryPage, onDone: () => void): void
  stop(): void
  setVoice(name: string): void
  voices(): string[]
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

  const stop = () => {
    gen++
    clearTimeout(timer)
    clearInterval(tick)
    setCursor(null)
    synth?.cancel()
    stopSfx()
    if (utter) utter.onend = utter.onerror = utter.onstart = utter.onboundary = null
  }

  const speakPage = (page: StoryPage, onDone: () => void) => {
    if (!synth) return onDone()
    const busy = synth.speaking || synth.pending
    stop()
    const my = gen
    const steps = planPage(page)
    let i = 0
    const next = () => {
      clearInterval(tick)
      if (my !== gen) return
      const s = steps[i++]
      if (!s) {
        setCursor(null)
        return onDone()
      }
      if (s.kind === 'pause') {
        setCursor(s.seg === undefined ? null : { page: page.id, seg: s.seg, char: -1, act: true })
        timer = setTimeout(next, s.ms)
      } else if (s.kind === 'sfx') void playSfx(s.cue).then(next)
      else {
        const u = utter = new SpeechSynthesisUtterance(s.text)
        const v = current()
        if (v) {
          u.voice = v
          u.lang = v.lang
        }
        u.pitch = VOICE_STYLE[s.voice].pitch
        u.rate = VOICE_STYLE[s.voice].rate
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
          mark(e.charIndex)
        }
        u.onend = () => {
          const secs = (performance.now() - t0) / 1000
          if (t0 && secs > 0.5) cps = cps * 0.5 + (s.text.length / secs / u.rate) * 0.5 // calibrate estimate to this voice
          next()
        }
        u.onerror = next
        synth.resume() // Chrome can wedge in a paused state after cancel()
        synth.speak(u)
      }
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
      try {
        store()?.setItem(KEY, name)
      } catch {
        /* storage blocked: voice just won't persist */
      }
    },
    voices: () => english().map((v) => v.name),
    onVoicesChanged: (cb) => {
      synth?.addEventListener('voiceschanged', cb)
      return () => synth?.removeEventListener('voiceschanged', cb)
    },
  }
}
