import { useEffect, useRef, useState } from 'react'
import StoryMap from './StoryMap'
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
  const [found, setFound] = useState<string[]>([])
  const [copied, setCopied] = useState(false)
  const url = useRef<HTMLInputElement>(null)
  const [noClip, setNoClip] = useState(false)
  const title = endings.find((e) => e.id === snap.ending)?.title

  useEffect(() => {
    setFound(snap.ending ? recordEnding(snap.ending) : foundEndings())
    void playSfx('book-close')
  }, [snap.ending])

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
      <h1 className="font-display text-4xl font-bold text-gilt drop-shadow sm:text-5xl">The End</h1>
      {title && <h2 className="mt-3 font-display text-2xl">{title}</h2>}
      <p className="mt-2 text-xl" aria-live="polite">
        You found ending {found.length} of {endings.length}!
      </p>
      <ul className="mx-auto mt-4 flex max-w-xl flex-wrap justify-center gap-2 text-sm">
        {endings.map((e) => {
          const on = found.includes(e.id)
          return (
            <li key={e.id} className={`rounded-full border px-3 py-1 ${on ? 'border-gilt bg-gilt/20 text-gilt' : 'border-parchment/30 opacity-60'}`}>
              {on ? e.title : '???'}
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
