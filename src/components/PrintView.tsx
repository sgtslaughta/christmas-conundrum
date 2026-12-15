import Illustration from './Illustration'
import { dedicationLine } from '../cast/dedication'
import { chapterTitle, curly } from '../text'
import type { Setup, StoryPage } from '../types'

/** Keepsake layout: hidden on screen, the only thing shown when printing (see print.css). */
export default function PrintView({ pages, setup }: { pages: StoryPage[]; setup: Setup }) {
  const line = dedicationLine(setup.dedication)
  const base = import.meta.env.BASE_URL
  return (
    <div className="print-only" aria-hidden="true">
      <section className="print-sheet print-cover">
        <h1>The Christmas Conundrum</h1>
        <img src={`${base}art/cover.webp`} alt="" onError={(e) => (e.currentTarget.hidden = true)} />
      </section>
      {line && (
        <section className="print-sheet print-dedication">
          <p>
            {line}, Christmas {new Date().getFullYear()}.
          </p>
        </section>
      )}
      {pages.map((p, i) => (
        <section key={p.id} className="print-sheet">
          <div className="print-art"><Illustration id={pages.slice(0, i + 1).findLast((x) => x.img)?.img} /></div>
          {p.chapter && <h2>{chapterTitle(p.chapter)}</h2>}
          {p.segments.map((s, i) => <p key={i}>{curly(s.text)}</p>)}
          {p.choices.filter((c) => c.index === p.chosen).map((c) => (
            <p key={c.index}><em>You chose: {curly(c.text)}</em></p>
          ))}
        </section>
      ))}
    </div>
  )
}
