import { useCallback, useEffect, useMemo, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import Cover from './components/Cover'
import CastForm from './components/CastForm'
import Book from './components/Book'
import Satchel from './components/Satchel'
import Controls from './components/Controls'
import EndSpread from './components/EndSpread'
import PrintView from './components/PrintView'
import Snow from './components/Snow'
import { decodeSetup, encodeSetup, isValidSetup } from './cast/hash'
import { dedicationLine } from './cast/dedication'
import { normalizeSetup } from './cast/pools'
import { createNarrator } from './audio/narrator'
import { onKokoro } from './audio/kokoro'
import { loadJSON } from './hooks/useLocalStorage'
import { useMedia } from './hooks/useMedia'
import { CastContext } from './cast/CastContext'
import { useNarration } from './hooks/useNarration'
import { useStory } from './hooks/useStory'
import type { Setup } from './types'

type Screen = 'cover' | 'form' | 'book' | 'end'

function saved(): Setup | null {
  try {
    return loadJSON<Setup | null>(localStorage.getItem('cc.setup'), null, isValidSetup)
  } catch {
    return null
  }
}

const newSeed = () => (crypto.getRandomValues(new Uint32Array(1))[0] & 0x7fffffff) || 1

const fromHash = (): Setup | null => {
  const s = decodeSetup(location.hash.slice(1))
  return s && normalizeSetup(s)
}

export default function App() {
  const story = useStory()
  const { pages, snap, current, setCurrent, peek } = story
  const [setup, setSetup] = useState<Setup | null>(fromHash)
  const [screen, setScreen] = useState<Screen>(() =>
    setup ? 'book' : location.search.includes('form') || saved() ? 'form' : 'cover',
  )
  useEffect(() => {
    scrollTo(0, 0)
  }, [screen]) // each screen opens at its top (End used to open mid-page)
  const spread = useMedia('(min-width: 900px)')
  const reduced = !!useReducedMotion()
  const narrator = useMemo(() => createNarrator(), [])
  useEffect(() => {
    if (setup) narrator.setCast(setup.cast)
  }, [narrator, setup])

  useEffect(() => {
    if (setup && !pages.length) story.start(setup)
  }, [setup, pages.length, story.start]) // eslint-disable-line react-hooks/exhaustive-deps

  const auto = useCallback((i: number) => setCurrent(i), [setCurrent])
  const narr = useNarration(narrator, pages, current, auto)
  // Neural voice: render the open page (and the next two) in the background so read-aloud starts at once.
  useEffect(() => {
    // Pages past the next choice don't exist yet, so this reaches at most to it.
    const go = () => {
      pages.slice(current, current + 3).forEach((p) => narrator.prefetch(p))
      // Choices waiting: peek each branch and warm its opening lines, so the page after any pick speaks at once.
      const last = pages[pages.length - 1]
      if (last && last.chosen === undefined) for (const c of last.choices) peek(c.index).slice(0, 1).forEach((p) => narrator.prefetch(p, 2))
    }
    go()
    return onKokoro(go)
  }, [narrator, pages, current, peek])
  const flip = useCallback(
    (i: number) => {
      if (i < 0 || i >= pages.length) return
      narr.stop()
      setCurrent(i)
    },
    [pages.length, narr.stop, setCurrent], // eslint-disable-line react-hooks/exhaustive-deps
  )

  useEffect(() => {
    if (screen !== 'book') return
    const key = (e: KeyboardEvent) => {
      if (document.querySelector('dialog[open]')) return
      if (/^(INPUT|SELECT|TEXTAREA)$/.test((e.target as HTMLElement).tagName)) return
      if (e.key === 'ArrowLeft') flip(current - 1)
      else if (e.key === 'ArrowRight') flip(current + 1)
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [screen, current, flip])

  if (screen === 'book' && setup && !snap) return null // story starting from hash
  if (screen === 'cover') return <Cover onBegin={() => setScreen('form')} />
  if (screen === 'form' || !setup || !snap) {
    return (
      <CastForm
        initial={setup ?? saved()}
        onSubmit={(s) => {
          history.replaceState(null, '', location.pathname + '#' + encodeSetup(s))
          setSetup(s)
          story.start(s)
          setScreen('book')
        }}
      />
    )
  }
  const print = <PrintView pages={pages} setup={setup} />
  /** Same cast, fresh seed: a different opening, different jokes, different twists. */
  function again() {
    if (!setup) return
    narr.stop()
    const s = { ...setup, seed: newSeed() }
    history.replaceState(null, '', location.pathname + '#' + encodeSetup(s))
    setSetup(s)
    story.start(s)
    setScreen('book')
  }
  if (screen === 'end') {
    return (
      <>
        <EndSpread
          snap={snap}
          onAgain={again}
          onNewCast={() => {
            history.replaceState(null, '', location.pathname)
            setScreen('form')
          }}
        />
        {print}
      </>
    )
  }

  const end = story.done ? () => { narr.stop(); setScreen('end') } : undefined
  return (
    <CastContext.Provider value={setup}>
    <main className="relative min-h-screen px-2 pt-2 pb-24 sm:px-6 sm:pt-4">
      <Snow />
      {current === 0 && dedicationLine(setup.dedication) && (
        <p className="mb-2 text-center font-display text-lg text-berry italic">{dedicationLine(setup.dedication)}</p>
      )}
      <Book pages={pages} current={current} spread={spread} reduced={reduced} onChoose={story.choose} onFlip={flip} />
      <Controls
        narrator={narrator}
        mode={narr.mode}
        onReadPage={narr.readPage}
        onReadAll={narr.readAll}
        onStop={narr.stop}
        onNewCast={() => {
          narr.stop()
          history.replaceState(null, '', location.pathname)
          setScreen('form')
        }}
        // Mid-story, ask first: a stray tap shouldn't throw away an adventure.
        onNewStory={() => (current === 0 || confirm('Start a brand-new story with the same cast? This one will end.')) && again()}
        page={current}
        pages={pages.length}
        onFlip={flip}
        onEnd={end}
        satchel={<Satchel snap={snap} setup={setup} />}
      />
    </main>
    {print}
    </CastContext.Provider>
  )
}
