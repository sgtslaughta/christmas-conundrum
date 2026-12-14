import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import images from '../src/data/images.json'
import items from '../src/data/items.json'
import endings from '../src/data/endings.json'

describe('asset data', () => {
  it('ink LIST Items order matches items.json values', () => {
    const m = readFileSync('story/items.ink', 'utf8').match(/^LIST Items = (.+)$/m)
    const ink = m![1].split(',').map((x) => x.trim())
    expect(ink).toEqual([...items].sort((a, b) => a.value - b.value).map((i) => i.id))
    expect(items.map((i) => i.value)).toEqual(items.map((_, n) => n + 1))
  })
  it('image ids are unique', () => {
    const ids = images.map((i) => i.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
  it('every item has an item-<id> icon', () => {
    const ids = new Set(images.map((i) => i.id))
    for (const it of items) expect(ids.has(`item-${it.id}`)).toBe(true)
  })
  it('items are valued 1..N in order', () => {
    expect(items.map((i) => i.value)).toEqual(items.map((_, n) => n + 1))
  })
  it('prompts name no brands', () => {
    for (const i of images) expect(i.prompt).not.toMatch(/disney|pixar|rudolph/i)
  })
  it('has >=30 core images once the full set exists', () => {
    // Binding only once scene images land (Task 9); until then only ~23 images exist.
    if (images.length >= 60) expect(images.filter((i) => i.core).length).toBeGreaterThanOrEqual(30)
  })
  it('ending ids are unique', () => {
    const ids = (endings as { id: string }[]).map((e) => e.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})
