import { forwardRef } from 'react'
import Illustration from './Illustration'
import Dice from './Dice'
import items from '../data/items.json'
import { VOICE_STYLE } from '../audio/voice'
import type { StoryPage } from '../types'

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
  const art = part !== 'text' && (
    <div className={`relative ${part === 'both' ? 'h-[38%] min-h-32 shrink-0' : 'h-full'} p-3`}>
      <Illustration id={img} />
      {page.rare && <div className="pointer-events-none absolute inset-3 shadow-[0_0_28px_8px_rgb(255_210_80/0.8)]" />}
    </div>
  )
  const text = part !== 'art' && (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-3 text-base leading-relaxed sm:text-lg">
      {page.chapter && <h2 className="mb-2 font-display text-lg font-bold text-berry sm:text-xl">{page.chapter}</h2>}
      {page.rare && <p className="mb-2 font-display text-sm font-bold text-gilt drop-shadow">✨ You found a rare page!</p>}
      {page.segments.map((s, i) => (
        <div key={i}>
          {s.act && <p className="my-1 inline-block rounded-sm bg-berry px-3 py-0.5 font-display text-sm text-parchment">✋ Join in!</p>}
          <p className={`${i === 0 ? 'dropcap' : ''} mb-2 ${s.voice && s.voice in VOICE_STYLE && s.voice !== 'narrator' ? 'italic' : ''}`}>
            {s.text}
          </p>
        </div>
      ))}
      {page.found && (
        <p className="my-2 font-display text-holly">
          <span aria-hidden="true">✨ </span>Added to satchel: {found ? `${found.emoji} ${found.name}` : page.found}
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
                {picked && <span aria-hidden="true">✓ </span>}
                {c.text}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
  return (
    <div ref={ref} className="parchment flex h-full w-full flex-col overflow-hidden">
      {art}
      {text}
    </div>
  )
})

export default StoryPageView
