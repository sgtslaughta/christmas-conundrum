import type { StoryPage } from '../types'
import { planPage } from './plan'
import { playSfx, stopSfx } from './sfx'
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
    synth?.cancel()
    stopSfx()
    if (utter) utter.onend = utter.onerror = null
  }

  const speakPage = (page: StoryPage, onDone: () => void) => {
    if (!synth) return onDone()
    stop()
    const my = gen
    const steps = planPage(page)
    let i = 0
    const next = () => {
      if (my !== gen) return
      const s = steps[i++]
      if (!s) return onDone()
      if (s.kind === 'pause') timer = setTimeout(next, s.ms)
      else if (s.kind === 'sfx') void playSfx(s.cue).then(next)
      else {
        const u = utter = new SpeechSynthesisUtterance(s.text)
        const v = current()
        if (v) {
          u.voice = v
          u.lang = v.lang
        }
        u.pitch = VOICE_STYLE[s.voice].pitch
        u.rate = VOICE_STYLE[s.voice].rate
        u.onend = u.onerror = next
        synth.speak(u)
      }
    }
    next()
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
