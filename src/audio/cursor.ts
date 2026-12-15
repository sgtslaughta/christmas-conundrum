import { useSyncExternalStore } from 'react'

/** Where narration is right now. `char` is an offset into segments[seg].text; `act` marks a join-in pause. */
export interface Cursor { page: number; seg: number; char: number; act?: boolean }

// ponytail: module-level store, one narrator per app. Lives outside React so per-word updates
// re-render only the paragraph being read, never react-pageflip's page list.
let cur: Cursor | null = null
const subs = new Set<() => void>()

export function setCursor(c: Cursor | null): void {
  if (c === cur || (c && cur && c.page === cur.page && c.seg === cur.seg && c.char === cur.char && c.act === cur.act)) return
  cur = c
  subs.forEach((f) => f())
}

const subscribe = (f: () => void) => {
  subs.add(f)
  return () => void subs.delete(f)
}

/** Char offset being spoken in this paragraph, -1 if elsewhere, -2 while its join-in pause runs. */
export function useSpoken(page: number, seg: number): number {
  return useSyncExternalStore(subscribe, () => (cur && cur.page === page && cur.seg === seg ? (cur.act ? -2 : cur.char) : -1))
}
