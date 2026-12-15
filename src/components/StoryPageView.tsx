import { forwardRef, useEffect, useRef, useState } from 'react'
import Illustration from './Illustration'
import ItemIcon from './ItemIcon'
import Dice from './Dice'
import { Letter, Para } from './Prose'
import items from '../data/items.json'
import { playSfx } from '../audio/sfx'
import { narrating } from '../audio/narrator'
import { useFitText } from '../hooks/useFitText'
import { chapterTitle, curly } from '../text'
import { useCast } from '../cast/CastContext'
import { STAT_ICON } from './ItemDraw'
import type { Segment, StoryPage } from '../types'

const opened = new Set<number>() // presents stay open on reread
const shook = new Set<number>() // crash pages shake once, on first arrival
const heard = new Set<number>() // pages whose landing sound already played (no repeat on reread)

/** Found item as a wrapped present: tap to open (loot-box style), revealing the item. */
function Present({ page, found, label }: { page: number; found?: (typeof items)[number]; label: string }) {
  const [open, setOpen] = useState(() => opened.has(page))
  const unwrap = () => {
    opened.add(page)
    setOpen(true)
    void playSfx('unwrap')
  }
  if (!open) {
    return (
      <button type="button" onClick={unwrap} className="present-btn my-2 flex items-center gap-3 self-center rounded-md p-2 font-display text-holly">
        <span className="gift" aria-hidden="true"><span className="gift-lid" /><span className="gift-box" /></span>
        <span className="text-left">
          <span className="block text-[0.75em] tracking-wide uppercase">You found something!</span>
          Tap to open
        </span>
      </button>
    )
  }
  return (
    <p className="reveal my-2 flex items-center gap-3 self-center rounded-md border border-gilt/60 bg-white/35 p-2 pr-4 font-display text-holly" role="status">
      {found && <ItemIcon id={found.id} emoji={found.emoji} className="reveal-icon h-[3.2em] w-[3.2em] shrink-0" />}
      <span>
        <span className="block text-[0.75em] tracking-wide uppercase">Added to satchel</span>
        {label}
      </span>
    </p>
  )
}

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
  // A choice lands first (stamp + sound), then the story moves on and the page turns.
  const [pending, setPending] = useState<number>()
  const crash = page.segments.some((x) => x.sfx.includes('crash'))
  const [shake, setShake] = useState(false)
  useEffect(() => {
    if (!active || !isText || !crash || shook.has(page.id)) return
    shook.add(page.id)
    const t = setTimeout(() => setShake(true), 1300) // after the page turn (380ms wait + 800ms flip) lands
    return () => clearTimeout(t)
  }, [active, isText, crash, page.id])
  // Silent readers hear the page's first sound as it lands; read-aloud plays every sound in its place instead.
  const cue = page.segments.find((x) => x.sfx.length)?.sfx[0]
  useEffect(() => {
    if (!active || !isText || !cue || heard.has(page.id)) return
    heard.add(page.id)
    const t = setTimeout(() => narrating() || void playSfx(cue), 1250)
    return () => clearTimeout(t)
  }, [active, isText, cue, page.id])
  const box = useRef<HTMLDivElement>(null)
  const setup = useCast()
  // "Who will…" choices are cast names: show each one's power for this job so picking is a real decision.
  const powerOf = (text: string) => {
    if (!page.power || !setup) return undefined
    const role = (['hero', 'sidekick', 'grownup'] as const).find((r) => setup.cast[r].name === text)
    return role && page.power.values[role]
  }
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
      {page.roll && <Dice roll={page.roll} active={active} />}
      {page.found && <Present page={page.id} found={found} label={found ? found.name : page.found} />}
      {page.choices.length > 0 && (
        <div className="mt-auto flex flex-col gap-2 pt-2" role="group" aria-labelledby={page.ask ? `ask-${page.id}` : undefined}>
          {page.ask && (
            <p id={`ask-${page.id}`} className="ask mb-0.5 font-display text-[1.05em] font-bold text-berry">
              {curly(page.ask)}
            </p>
          )}
          {page.choices.map((c) => {
            const picked = (page.chosen ?? pending) === c.index
            return (
              <button
                key={c.index}
                type="button"
                disabled={page.chosen !== undefined || pending !== undefined}
                aria-pressed={page.chosen !== undefined || pending !== undefined ? picked : undefined}
                onClick={() => {
                  setPending(c.index)
                  void playSfx('choose')
                  setTimeout(() => onChoose(page.id, c.index), 700)
                }}
                className={`rounded-md border-2 px-3 py-2 text-left transition-colors ${
                  picked
                    ? 'border-gilt bg-gilt/30 font-bold'
                    : 'border-ink/30 bg-white/50 hover:bg-gilt/20 disabled:opacity-50 disabled:hover:bg-white/50'
                } focus-visible:outline-3 focus-visible:outline-gilt`}
              >
                {picked && <span className="stamp" aria-hidden="true">✓</span>}
                {curly(c.text)}
                {page.power && powerOf(c.text) !== undefined && (
                  <span className="power-chip" aria-label={`, ${page.power.stat} ${powerOf(c.text)}`}>
                    <span aria-hidden="true">{STAT_ICON[page.power.stat]} {powerOf(c.text)}</span>
                  </span>
                )}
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
      <div className={`page-inner flex h-full flex-col${shake ? ' shake' : ''}`} onAnimationEnd={(e) => e.target === e.currentTarget && setShake(false)}>
        {art}
        {text}
      </div>
    </div>
  )
})

export default StoryPageView
