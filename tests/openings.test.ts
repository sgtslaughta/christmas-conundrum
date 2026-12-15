import { expect, it } from 'vitest'
import { createEngine } from '../src/engine/engine'
import { randomSetup } from '../src/cast/pools'
import items from '../src/data/items.json'
import storyJson from '../src/story/story.json'
import type { ItemDef } from '../src/types'

// A fresh seed should be able to open the story three different ways (roof crash, chimney, snowman).
it('seeds reach every opening', () => {
  const seen = new Set<string>()
  for (let seed = 1; seed <= 40; seed++) {
    const p = createEngine(storyJson, { ...randomSetup(), seed }, items as ItemDef[]).pages()
    const text = p.flatMap((x) => x.segments.map((s) => s.text)).join(' ')
    seen.add(/chimney/i.test(text.slice(0, 600)) && /boots/i.test(text) ? 'chimney' : /snowman/i.test(text) ? 'snowman' : 'crash')
  }
  expect([...seen].sort()).toEqual(['chimney', 'crash', 'snowman'])
})
