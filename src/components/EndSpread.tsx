import { useEffect, useRef, useState } from 'react'
import StoryMap from './StoryMap'
import Snow from './Snow'
import endings from '../data/endings.json'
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
    <main className="relative mx-auto max-w-3xl px-4 py-10 text-center text-parchment">
      <Snow />
      <h1 className="font-display text-4xl font-bold text-gilt drop-shadow sm:text-5xl">The End</h1>
      {title && <h2 className="mt-3 font-display text-2xl">{title}</h2>}
      {snap.ending && (
        <img
          src={`${import.meta.env.BASE_URL}art/ending-${snap.ending}.webp`}
          alt=""
          className="cover-art gilt-border mx-auto mt-4 block aspect-[3/4] max-h-[40dvh] w-auto rounded-sm object-cover"
          onError={(e) => (e.currentTarget.hidden = true)}
        />
      )}
      <p className="mt-2 text-xl text-balance" aria-live="polite">
        {found.length === endings.length
          ? `Every ending found, all ${endings.length}! Santa is very impressed.`
          : fresh
            ? `A brand-new ending! That makes ${found.length} of ${endings.length}.`
            : `You've found ${found.length} of ${endings.length} endings. Read again to find another!`}
      </p>
      <ul className="mx-auto mt-4 flex max-w-xl flex-wrap justify-center gap-2 text-sm">
        {endings.map((e) => {
          const on = found.includes(e.id)
          return (
            <li key={e.id} className={`rounded-full border px-3 py-1 ${on ? 'border-gilt bg-gilt/20 text-gilt' : 'border-parchment/30 opacity-60'}`}>
              {on ? e.title : '???'}
              {on && fresh && e.id === snap.ending && <span className="pop ml-1.5 rounded-full bg-berry px-1.5 font-display text-[0.7em] text-parchment">New!</span>}
            </li>
          )
        })}
      </ul>
      <section className="mt-8" aria-label="Story map">
        <StoryMap visited={snap.chapters} />
      </section>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" className="btn-gilt" onClick={onAgain}>Read again</button>
        <button type="button" className="btn-gilt" onClick={onNewCast}>New cast</button>
        <button type="button" className="btn-gilt" onClick={() => void share()}>{copied ? 'Copied!' : 'Copy share link'}</button>
        <button type="button" className="btn-gilt" onClick={() => window.print()}>Print / Save PDF</button>
      </div>
      {noClip && (
        <input ref={url} readOnly value={location.href} aria-label="Share link" className="field mt-4 w-full max-w-xl" onFocus={(e) => e.currentTarget.select()} />
      )}
    </main>
  )
}
