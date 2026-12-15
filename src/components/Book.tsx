import { useCallback, useEffect, useMemo, useRef } from 'react'
import { useMedia } from '../hooks/useMedia'
import HTMLFlipBook from 'react-pageflip'
import { AnimatePresence, motion } from 'motion/react'
import StoryPageView from './StoryPageView'
import { playSfx } from '../audio/sfx'
import type { StoryPage } from '../types'

interface Props {
  pages: StoryPage[]
  current: number
  spread: boolean
  reduced: boolean
  onChoose: (pageId: number, i: number) => void
  /** Reader flipped (drag/click/buttons): index of the story page now showing. */
  onFlip: (i: number) => void
  /** Story finished: on the last page the Next button becomes "The End". */
  onEnd?: () => void
}

/** Missing img (rare take-swap pages) falls back to the nearest earlier page's art. */
const imgFor = (pages: StoryPage[], i: number) => {
  for (let k = i; k >= 0; k--) if (pages[k].img) return pages[k].img
}

const NO_STYLE = {}
// ~9.5rem = toolbar + page-turn row. Re-read on orientation change (book remounts via key).
const portraitHeight = () =>
  typeof window === 'undefined' ? 620 : Math.round(400 * Math.min(2, Math.max(1.3, (innerHeight - 160) / Math.min(innerWidth - 16, 520))))
type FlipProps = React.ComponentProps<typeof HTMLFlipBook>

export default function Book({ pages, current, spread, reduced, onChoose, onFlip, onEnd }: Props) {
  const book = useRef<{ pageFlip(): { getCurrentPageIndex(): number; flip(n: number): void } | undefined } | null>(null)
  const shown = useRef(current) // story page currently displayed; survives remounts
  const cur = useRef(current)
  cur.current = current
  const per = spread ? 2 : 1
  const upright = useMedia('(orientation: portrait)')

  const sync = useCallback(() => {
    const pf = book.current?.pageFlip()
    if (!pf) return
    const want = cur.current * per
    if (pf.getCurrentPageIndex() !== want) pf.flip(want)
  }, [per])
  useEffect(sync, [sync, current])

  const flipProps = useMemo(
    (): Partial<FlipProps> => ({
    width: spread ? 480 : 400,
    // Portrait (phones): match the page's ratio to the screen so the whole page, choices included, fits.
    height: spread ? 640 : portraitHeight(),
    size: 'stretch',
    minWidth: spread ? 300 : 260,
    maxWidth: spread ? 620 : 520,
    minHeight: 380,
    maxHeight: 860,
    showCover: false,
    usePortrait: !spread,
    drawShadow: true,
    flippingTime: 800,
    maxShadowOpacity: 0.5,
    mobileScrollSupport: true,
    clickEventForward: true,
    useMouseEvents: true,
    showPageCorners: true,
    disableFlipByClick: true,
    swipeDistance: 30,
    startZIndex: 0,
    autoSize: true,
  }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- upright: re-measure after rotation
    [spread, upright],
  )
  // Growth: mount on the previous page, then sync() flips to the new one.
  const start = Math.min(shown.current, pages.length - 1) * per
  // Memoized so react-pageflip doesn't reload its pages on unrelated App renders.
  const items = useMemo(
    () =>
      pages.flatMap((p, i) => {
    const props = { page: p, img: imgFor(pages, i), active: i === current, onChoose }
    return spread
      ? [<StoryPageView key={`${p.id}a`} {...props} part="art" />, <StoryPageView key={`${p.id}t`} {...props} part="text" />]
      : [<StoryPageView key={p.id} {...props} part="both" />]
  }),
    [pages, current, spread, onChoose],
  )

  // Visible page-turn row: page corners and drag alone are undiscoverable for little readers.
  const nav = (
    <nav aria-label="Turn the page" className="mt-3 flex items-center justify-center gap-5">
      <button type="button" className="btn-gilt !px-5 text-sm" disabled={current === 0} onClick={() => onFlip(current - 1)} aria-label="Previous page">
        ‹ Back
      </button>
      <span className="min-w-16 text-center font-display text-sm text-gilt" aria-live="polite">
        ~ {current + 1} ~
      </span>
      {onEnd && current === pages.length - 1 ? (
        <button type="button" className="btn-gilt the-end pop !px-5 text-sm" onClick={onEnd}>
          The End <span aria-hidden="true">✦</span>
        </button>
      ) : (
        <button type="button" className="btn-gilt !px-5 text-sm" disabled={current >= pages.length - 1} onClick={() => onFlip(current + 1)} aria-label="Next page">
          Next ›
        </button>
      )}
    </nav>
  )

  if (reduced) {
    const p = pages[current]
    return (
      <div className="mx-auto w-full max-w-xl">
        <div className="relative h-[min(78dvh,720px)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="h-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <StoryPageView page={p} img={imgFor(pages, current)} part="both" active onChoose={onChoose} />
            </motion.div>
          </AnimatePresence>
        </div>
        {nav}
      </div>
    )
  }

  return (
    // Spread is 3:2; cap width by viewport height so the whole page (and its choices) fits on screen.
    <div className={`mx-auto w-full ${spread ? 'max-w-[min(1240px,calc((100dvh-9.5rem)*1.5))]' : 'max-w-[1240px]'}`}>
      <HTMLFlipBook
        {...(flipProps as FlipProps)}
        key={`${pages.length}${spread}${upright}`}
        ref={book}
        startPage={start}
        className=""
        style={NO_STYLE}
        // After a choice the book remounts on the choice page; wait a beat (the choice stamp lands),
        // then flip() so the reader sees the page turn rather than a jump.
        onInit={() => setTimeout(sync, 380)}
        onFlip={(e: { data: number }) => {
          const i = Math.floor(e.data / per)
          shown.current = i
          void playSfx('page-turn')
          if (i !== cur.current) onFlip(i)
        }}
      >
        {items}
      </HTMLFlipBook>
      {nav}
    </div>
  )
}
