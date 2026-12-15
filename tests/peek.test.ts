import { expect, it } from 'vitest'
import { createEngine } from '../src/engine/engine'
import { randomSetup } from '../src/cast/pools'
import items from '../src/data/items.json'
import storyJson from '../src/story/story.json'
import type { ItemDef } from '../src/types'

// Voice pre-rendering peeks every choice before the reader picks; the peek must match the real outcome
// (same dice, same random text) or the pre-rendered audio would be wasted.
it('peek matches the real outcome across the whole story', () => {
  for (let seed = 1; seed <= 25; seed++) {
    const e = createEngine(storyJson, { ...randomSetup(), seed }, items as ItemDef[])
    for (let n = 0; n < 60 && !e.done(); n++) {
      const pages = e.pages()
      const last = pages[pages.length - 1]
      if (!last.choices.length) break
      const peeks = last.choices.map((c) => JSON.stringify(e.peek(c.index)))
      const pick = last.choices[(seed + n) % last.choices.length]
      const len = pages.length
      e.choose(last.id, pick.index)
      expect(JSON.stringify(e.pages().slice(len)), `seed ${seed} step ${n}`).toBe(peeks[last.choices.indexOf(pick)])
    }
  }
})
