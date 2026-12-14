import { useCallback, useEffect, useMemo, useRef } from 'react'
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
}

/** Missing img (rare take-swap pages) falls back to the nearest earlier page's art. */
const imgFor = (pages: StoryPage[], i: number) => {
  for (let k = i; k >= 0; k--) if (pages[k].img) return pages[k].img
}

const NO_STYLE = {}
type FlipProps = React.ComponentProps<typeof HTMLFlipBook>

export default function Book({ pages, current, spread, reduced, onChoose, onFlip }: Props) {
  const book = useRef<{ pageFlip(): { getCurrentPageIndex(): number; flip(n: number): void } | undefined } | null>(null)
  const shown = useRef(current) // story page currently displayed; survives remounts
  const cur = useRef(current)
  cur.current = current
  const per = spread ? 2 : 1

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
    height: spread ? 640 : 620,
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
    [spread],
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

  if (reduced) {
    const p = pages[current]
    return (
      <div className="relative mx-auto h-[min(80dvh,720px)] w-full max-w-xl">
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
        <div className="absolute inset-x-0 -bottom-12 flex justify-between">
          <button type="button" className="btn-gilt text-sm" disabled={current === 0} onClick={() => onFlip(current - 1)}>
            ← Back
          </button>
          <button type="button" className="btn-gilt text-sm" disabled={current >= pages.length - 1} onClick={() => onFlip(current + 1)}>
            Next →
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-[1240px]">
      <HTMLFlipBook
        {...(flipProps as FlipProps)}
        key={pages.length + String(spread)}
        ref={book}
        startPage={start}
        className=""
        style={NO_STYLE}
        onInit={sync}
        onFlip={(e: { data: number }) => {
          const i = Math.floor(e.data / per)
          shown.current = i
          void playSfx('page-turn')
          if (i !== cur.current) onFlip(i)
        }}
      >
        {items}
      </HTMLFlipBook>
    </div>
  )
}
