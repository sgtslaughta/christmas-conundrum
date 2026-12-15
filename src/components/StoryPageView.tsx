import { forwardRef, useEffect, useRef } from 'react'
import Illustration from './Illustration'
import ItemIcon from './ItemIcon'
import Dice from './Dice'
import { Letter, Para } from './Prose'
import items from '../data/items.json'
import { playSfx } from '../audio/sfx'
import { useFitText } from '../hooks/useFitText'
import { chapterTitle, curly } from '../text'
import type { Segment, StoryPage } from '../types'

const sparkled = new Set<number>() // found-item chime plays once per page, not on every reread

export type Part = 'art' | 'text' | 'both'
interface Props {
  page: StoryPage
  img?: string
  part: Part
  active: boolean
  onChoose: (pageId: number, i: number) => void
}

/** forwardRef root so react-pageflip can measure and move it. */
const StoryPageView = forwardRef<HTMLDivElement, Props>(function StoryPageView({ page, img, part, active, onChoose }, ref) {
  const found = page.found ? items.find((i) => i.id === page.found!.toLowerCase()) : undefined
  const isText = part !== 'art'
  useEffect(() => {
    if (!active || !isText || !page.found || sparkled.has(page.id)) return
    sparkled.add(page.id)
    void playSfx('sparkle')
  }, [active, isText, page.found, page.id])
  const box = useRef<HTMLDivElement>(null)
  useFitText(box, `${page.id}:${page.chosen}:${part}`)
  const letter = page.chapter === 'letter'
  // ponytail: char-count heuristic; the longest pages (~p90+, e.g. rare crash, verdict) get a slimmer art strip on phones.
  const long = page.segments.reduce((n, x) => n + x.text.length, 0) + page.choices.reduce((n, c) => n + c.text.length + 40, 0) > 800
  const segs = page.segments.map((s, i): [Segment, number] => [s, i])
  const santa = letter ? segs.filter(([s]) => s.voice === 'santa') : []
  const plain = letter ? segs.filter(([s]) => s.voice !== 'santa') : segs
  const art = part !== 'text' && (
    <div className={`relative ${part === 'both' ? `${long ? 'h-[16%]' : 'h-[30%]'} min-h-20 shrink-0` : 'h-full'} p-3`}>
      <Illustration id={img} />
      {page.rare && <div className="pointer-events-none absolute inset-3 shadow-[0_0_28px_8px_rgb(255_210_80/0.8)]" />}
    </div>
  )
  const text = part !== 'art' && (
    // Font scales with page height (cqh); useFitText then shrinks long pages so nothing scrolls.
    <div ref={box} data-long={long && part === 'both' ? '' : undefined} className="page-text flex min-h-0 flex-1 flex-col overflow-y-auto px-[6%] py-3">
      {page.chapter && <h2 className="mb-[0.4em] font-display text-[1.15em] font-bold text-balance text-berry">{chapterTitle(page.chapter)}</h2>}
      {page.rare && <p className="mb-2 font-display text-[0.8em] font-bold text-gilt drop-shadow">✨ You found a rare page!</p>}
      {plain.map(([s, seg], i) => <Para key={seg} s={s} seg={seg} page={page.id} first={i === 0} />)}
      {santa.length > 0 && <Letter lines={santa} page={page.id} />}
      {page.found && (
        <p className="my-2 flex items-center gap-3 rounded-md border border-gilt/60 bg-white/35 p-2 font-display text-holly">
          {found && <ItemIcon id={found.id} emoji={found.emoji} className="pop h-[3.2em] w-[3.2em] shrink-0" />}
          <span>
            <span className="block text-[0.75em] tracking-wide uppercase">✨ Added to satchel</span>
            {found ? found.name : page.found}
          </span>
        </p>
      )}
      {page.roll && <Dice roll={page.roll} active={active} />}
      {page.choices.length > 0 && (
        <div className="mt-auto flex flex-col gap-2 pt-2">
          {page.choices.map((c) => {
            const picked = page.chosen === c.index
            return (
              <button
                key={c.index}
                type="button"
                disabled={page.chosen !== undefined}
                aria-pressed={page.chosen !== undefined ? picked : undefined}
                onClick={() => onChoose(page.id, c.index)}
                className={`rounded-md border-2 px-3 py-2 text-left transition-colors ${
                  picked
                    ? 'border-gilt bg-gilt/30 font-bold'
                    : 'border-ink/30 bg-white/50 hover:bg-gilt/20 disabled:opacity-50 disabled:hover:bg-white/50'
                } focus-visible:outline-3 focus-visible:outline-gilt`}
              >
                {picked && <span className="stamp" aria-hidden="true">✓</span>}
                {curly(c.text)}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
  return (
    // react-pageflip writes inline display:block on this root, so the flex column lives one level in.
    <div ref={ref} className="parchment h-full w-full overflow-hidden [container-type:size]">
      <div className="flex h-full flex-col">
        {art}
        {text}
      </div>
    </div>
  )
})

export default StoryPageView
