import { useCallback, useEffect, useRef, useState } from 'react'
import storyJson from '../story/story.json'
import items from '../data/items.json'
import { createEngine, type Engine } from '../engine/engine'
import { resetDice } from '../components/Dice'
import { playSfx } from '../audio/sfx'
import type { ItemDef, Setup, Snapshot, StoryPage } from '../types'

/** Holds the Ink engine in a ref; copies pages into state so React re-renders. */
export function useStory() {
  const eng = useRef<Engine | null>(null)
  const chimed = useRef(new Set<number>())
  const [pages, setPages] = useState<StoryPage[]>([])
  const [snap, setSnap] = useState<Snapshot | null>(null)
  const [done, setDone] = useState(false)
  const [current, setCurrent] = useState(0)

  const sync = useCallback((): number => {
    const e = eng.current
    if (!e) return 0
    const p = e.pages().map((x) => ({ ...x }))
    setPages(p)
    setSnap(e.snapshot())
    setDone(e.done())
    return p.length - 1
  }, [])

  const start = useCallback(
    (setup: Setup) => {
      eng.current = createEngine(storyJson, setup, items as ItemDef[])
      chimed.current.clear()
      resetDice()
      setCurrent(0)
      sync()
    },
    [sync],
  )

  const choose = useCallback(
    (pageId: number, index: number) => {
      eng.current?.choose(pageId, index)
      const lastIndex = sync()
      setCurrent(Math.min(pageId + 1, lastIndex))
    },
    [sync],
  )

  useEffect(() => {
    const p = pages[current]
    if (p?.rare && !chimed.current.has(p.id)) {
      chimed.current.add(p.id)
      void playSfx('golden-chime')
    }
  }, [pages, current])

  const peek = useCallback((index: number) => eng.current?.peek(index) ?? [], [])
  return { pages, snap, done, current, setCurrent, start, choose, peek }
}
