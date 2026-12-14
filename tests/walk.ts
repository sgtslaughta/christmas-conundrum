import { createEngine } from '../src/engine/engine'
import items from '../src/data/items.json'
import storyJson from '../src/story/story.json'
import type { ItemDef, Setup, Snapshot, StoryPage } from '../src/types'

const MAX_CHOICES = 400

function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Play one random path through the story; throws past 400 choices. */
export function walk(setup: Setup, seed: number): { pages: StoryPage[]; snapshot: Snapshot } {
  const rng = mulberry32(seed)
  const engine = createEngine(storyJson, { ...setup, seed }, items as ItemDef[])
  for (let n = 0; !engine.done(); n++) {
    if (n >= MAX_CHOICES) throw new Error(`walk exceeded ${MAX_CHOICES} choices (seed ${seed})`)
    const pages = engine.pages()
    const last = pages[pages.length - 1]
    if (!last.choices.length) break
    engine.choose(last.id, last.choices[Math.floor(rng() * last.choices.length)].index)
  }
  return { pages: engine.pages(), snapshot: engine.snapshot() }
}
