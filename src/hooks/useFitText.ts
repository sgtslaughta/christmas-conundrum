import { useLayoutEffect, type RefObject } from 'react'

const MIN_PX = 12

/**
 * Shrinks the box's font-size (from its CSS size) until its content fits without scrolling.
 * Re-fits when `key` changes (new page / choice made) and when the box resizes.
 * ponytail: linear 0.5px steps, ~20 reflows worst case; binary search if pages ever get long.
 */
export function useFitText(ref: RefObject<HTMLElement | null>, key: string): void {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    let w = 0
    let h = 0
    const fit = () => {
      if (el.clientWidth === w && el.clientHeight === h) return
      w = el.clientWidth
      h = el.clientHeight
      el.style.fontSize = ''
      let px = parseFloat(getComputedStyle(el).fontSize)
      while (el.scrollHeight > el.clientHeight + 1 && px > MIN_PX) {
        px = Math.max(MIN_PX, px - 0.5) // CSS start size is fractional; never step past the floor
        el.style.fontSize = `${px}px`
      }
      more()
    }
    // Still too long at the floor size: fade the bottom edge until the reader scrolls to the end.
    const more = () => el.toggleAttribute('data-more', el.scrollTop + el.clientHeight < el.scrollHeight - 2)
    el.addEventListener('scroll', more, { passive: true })
    fit()
    // Web fonts swap in after first paint and change line lengths: measure again once they're in.
    void document.fonts?.ready.then(() => {
      w = 0
      fit()
    })
    // Refit next frame: changing font-size inside the observer callback trips "ResizeObserver loop" warnings.
    let raf = 0
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(fit)
    })
    ro.observe(el)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      el.removeEventListener('scroll', more)
    }
  }, [ref, key])
}
