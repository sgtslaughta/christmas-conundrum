import { useCallback, useEffect, useRef, useState } from 'react'
import type { Narrator } from '../audio/narrator'
import type { StoryPage } from '../types'

/** Read-aloud: 'page' reads one page; 'all' auto-advances, waiting at unchosen choices. */
export function useNarration(narrator: Narrator, pages: StoryPage[], current: number, goTo: (i: number) => void) {
  const [mode, setMode] = useState<'idle' | 'page' | 'all'>('idle')
  const pagesRef = useRef(pages)
  pagesRef.current = pages

  const stop = useCallback(() => {
    narrator.stop()
    setMode('idle')
  }, [narrator])

  useEffect(() => {
    if (mode === 'idle') return
    const p = pagesRef.current[current]
    if (!p) return
    narrator.speakPage(p, () => {
      if (mode === 'page') return setMode('idle')
      const unchosen = p.choices.length > 0 && p.chosen === undefined
      if (unchosen) return // wait: choosing moves `current`, re-running this effect
      if (current + 1 < pagesRef.current.length) goTo(current + 1)
      else setMode('idle')
    })
  }, [mode, current, narrator, goTo])

  useEffect(() => () => narrator.stop(), [narrator])

  return { mode, readPage: () => setMode('page'), readAll: () => setMode('all'), stop }
}
