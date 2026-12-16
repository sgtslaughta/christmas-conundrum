import { useEffect, useRef, useState } from 'react'
import StoryMap from './StoryMap'
import Snow from './Snow'
import endings from '../data/endings.json'
import sfx from '../data/sfx.json'
import { playSfx } from '../audio/sfx'
import { foundEndings, recordEnding } from '../endings/collection'
import type { Snapshot } from '../types'

interface Props {
  snap: Snapshot
  onAgain: () => void
  onNewCast: () => void
}

export default function EndSpread({ snap, onAgain, onNewCast }: Props) {
  const [before] = useState(foundEndings) // read at render, before the effect records this ending
  const [found, setFound] = useState(before)
  const fresh = !!snap.ending && !before.includes(snap.ending) // unlocked an ending never seen before
  const [copied, setCopied] = useState(false)
  const url = useRef<HTMLInputElement>(null)
  const [noClip, setNoClip] = useState(false)
  const title = endings.find((e) => e.id === snap.ending)?.title

  useEffect(() => {
    if (snap.ending) setFound(recordEnding(snap.ending))
    void playSfx('book-close').then(() => {
      if (fresh) void playSfx('golden-chime')
    })
  }, [snap.ending, fresh])

  const share = async () => {
    try {
      await navigator.clipboard.writeText(location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setNoClip(true)
      setTimeout(() => url.current?.select())
    }
  }

  return (
    // One screen: big ending art on the left, everything else (title, tally, map, actions) on the right.
    <main className="relative mx-auto grid min-h-dvh max-w-6xl items-center gap-6 px-4 py-6 text-center text-parchment md:grid-cols-[auto_1fr] md:gap-10">
      <Snow />
      {snap.ending && (
        <img
          src={`${import.meta.env.BASE_URL}art/ending-${snap.ending}.webp`}
          alt=""
          className="cover-art gilt-border mx-auto block aspect-[3/4] max-h-[34dvh] w-auto rounded-sm object-cover md:max-h-[calc(100dvh-3rem)] md:max-w-[45vw]"
          onError={(e) => (e.currentTarget.hidden = true)}
        />
      )}
      <div className="flex min-w-0 flex-col items-center gap-3">
        <h1 className="font-display text-4xl font-bold text-gilt drop-shadow sm:text-5xl">The End</h1>
        {title && <h2 className="font-display text-2xl">{title}</h2>}
        <p className="text-lg text-balance" aria-live="polite">
          {found.length === endings.length
            ? `Every ending found, all ${endings.length}! Santa is very impressed.`
            : fresh
              ? `A brand-new ending! That makes ${found.length} of ${endings.length}.`
              : `You've found ${found.length} of ${endings.length} endings. Read again to find another!`}
        </p>
        <ul className="flex max-w-xl flex-wrap justify-center gap-1.5 text-xs">
          {endings.map((e) => {
            const on = found.includes(e.id)
            return (
              <li key={e.id} className={`rounded-full border px-2.5 py-0.5 ${on ? 'border-gilt bg-gilt/20 text-gilt' : 'border-parchment/30 opacity-60'}`}>
                {on ? e.title : '???'}
                {on && fresh && e.id === snap.ending && <span className="pop ml-1.5 rounded-full bg-berry px-1.5 font-display text-[0.7em] text-parchment">New!</span>}
              </li>
            )
          })}
        </ul>
        <section className="w-full max-w-lg" aria-label="Story map">
          <StoryMap path={snap.path} />
          <p className="mt-1 text-center text-sm text-parchment/75">One trail out of thousands. Read again to light a new one.</p>
        </section>
        <div className="flex flex-wrap justify-center gap-2">
          <button type="button" className="btn-gilt" onClick={onAgain}>Read again</button>
          <button type="button" className="btn-gilt" onClick={onNewCast}>New cast</button>
          <button type="button" className="btn-gilt" onClick={() => void share()}>{copied ? 'Copied!' : 'Copy share link'}</button>
          <button type="button" className="btn-gilt" onClick={() => window.print()}>Print / Save PDF</button>
        </div>
        <details className="text-xs text-parchment/70">
          <summary className="cursor-pointer py-2 hover:text-gilt">Credits</summary>
          <p className="max-w-md text-balance">
            Sound effects from Pixabay (Pixabay Content License):{' '}
            {[...new Map(sfx.filter((x) => 'author' in x).map((x) => [x.cue, x as { cue: string; author: string; source: string }])).values()].map((x, i) => (
              <span key={x.cue}>
                {i > 0 && ', '}
                <a className="underline hover:text-gilt" href={x.source} target="_blank" rel="noreferrer">{x.cue.replace('-', ' ')}</a> by {x.author}
              </span>
            ))}
            . Narration voices by Kokoro (Apache 2.0).
          </p>
        </details>
        {noClip && (
          <input ref={url} readOnly value={location.href} aria-label="Share link" className="field w-full max-w-xl" onFocus={(e) => e.currentTarget.select()} />
        )}
      </div>
    </main>
  )
}
