const KEY = 'cc.muted'
const MAX_MS = 4000

export const isMuted = (): boolean => typeof localStorage !== 'undefined' && localStorage.getItem(KEY) === '1'

export function setMuted(b: boolean): void {
  if (typeof localStorage === 'undefined') return
  if (b) localStorage.setItem(KEY, '1')
  else localStorage.removeItem(KEY)
}

const active = new Set<() => void>()

export const stopSfx = (): void => [...active].forEach((f) => f())

export function playSfx(cue: string): Promise<void> {
  if (typeof Audio === 'undefined' || isMuted()) return Promise.resolve()
  return new Promise((resolve) => {
    const a = new Audio(`${import.meta.env.BASE_URL}sfx/${cue}.mp3`)
    const finish = () => {
      clearTimeout(timer)
      active.delete(finish)
      a.pause()
      resolve()
    }
    active.add(finish)
    const timer = setTimeout(finish, MAX_MS)
    a.addEventListener('ended', finish)
    a.addEventListener('error', finish)
    a.play().catch(finish)
  })
}
