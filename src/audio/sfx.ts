import { synthSfx } from './synth'
const KEY = 'cc.muted'
const MAX_MS = 4000

export function isMuted(): boolean {
  try {
    return typeof localStorage !== 'undefined' && localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export function setMuted(b: boolean): void {
  try {
    if (typeof localStorage === 'undefined') return
    if (b) localStorage.setItem(KEY, '1')
    else localStorage.removeItem(KEY)
  } catch {
    /* storage blocked */
  }
}

const active = new Set<() => void>()

export const stopSfx = (): void => [...active].forEach((f) => f())

const missing = new Set<string>() // cues with no usable mp3: go straight to the synth next time

export function playSfx(cue: string): Promise<void> {
  if (isMuted()) return Promise.resolve()
  if (typeof Audio === 'undefined' || missing.has(cue)) return synthSfx(cue)
  return new Promise((resolve) => {
    const a = new Audio(`${import.meta.env.BASE_URL}sfx/${cue}.mp3`)
    let done = false
    const finish = () => {
      if (done) return
      done = true
      clearTimeout(timer)
      active.delete(finish)
      a.pause()
      resolve()
    }
    // File absent (404, or the dev server's HTML fallback): synthesize instead.
    const fallback = () => {
      if (done) return
      missing.add(cue)
      clearTimeout(timer)
      active.delete(finish)
      done = true
      void synthSfx(cue).then(resolve)
    }
    active.add(finish)
    const timer = setTimeout(finish, MAX_MS)
    a.addEventListener('ended', finish)
    a.addEventListener('error', fallback)
    a.play().catch((e: DOMException) => (e.name === 'NotSupportedError' ? fallback() : finish()))
  })
}
