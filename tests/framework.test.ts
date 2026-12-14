import { readFileSync } from 'node:fs'
import { Compiler, CompilerOptions } from 'inkjs/full'
import { PosixFileHandler } from 'inkjs/compiler/FileHandler/PosixFileHandler'
import { describe, expect, it } from 'vitest'
import { createEngine } from '../src/engine/engine'
import items from '../src/data/items.json'
import type { ItemDef, Setup } from '../src/types'

const json = new Compiler(
  readFileSync('tests/fixtures/framework.ink', 'utf8'),
  new CompilerOptions(null, [], false, (m, t) => { if (t !== 1) throw new Error(m) }, new PosixFileHandler('story/')),
).Compile().ToJson()!

const p = (name: string, age: 'adult' | 'teen' = 'adult') => ({ name, age, pronoun: 'they' as const, startItem: 0 })
const setup = (seed: number): Setup => ({
  cast: {
    hero: p('Ann', 'teen'),
    sidekick: { ...p('Bo'), kind: 'person', petType: 'dog' },
    grownup: { ...p('Cy'), label: 'Aunt' },
  },
  adlibs: { sillyWord: 'blorp', food: 'pie', animal: 'moose', sound: 'boing', place: 'attic', adjective: 'soggy', number: '3', exclamation: 'yikes', smell: 'socks', dance: 'jig', },
  dedication: { owner: 'o', teller: 't' },
  seed,
})
const make = (seed: number) => createEngine(json, setup(seed), items as ItemDef[])
const finish = (seed: number) => {
  const e = make(seed)
  while (!e.done()) {
    const last = e.pages()[e.pages().length - 1]
    if (!last.choices.length) break
    e.choose(last.id, last.choices[0].index)
  }
  return e
}

describe('story framework', () => {
  it('check emits a parseable roll', () => {
    const roll = make(1).pages().find((pg) => pg.roll)?.roll
    expect(roll).toBeDefined()
    expect(['hero', 'sidekick', 'grownup']).toContain(roll!.who)
    expect(['bravery', 'cheer', 'cleverness']).toContain(roll!.stat)
    expect(roll!.value).toBeGreaterThanOrEqual(1)
    expect(roll!.value).toBeLessThanOrEqual(6)
  })

  it('take adds to satchel, sets found, and offers swap on the 4th', () => {
    const e = make(2)
    const pages = e.pages()
    expect(pages.some((pg) => pg.found === 'sock')).toBe(true)
    const swap = pages[pages.length - 1]
    expect(e.snapshot().satchel.sort()).toEqual(['carrot', 'kazoo', 'sock'])
    expect(swap.choices.map((c) => c.text)).toEqual(
      expect.arrayContaining(['Drop The Mighty Kazoo', 'Leave it']),
    )
    expect(swap.choices).toHaveLength(4)
    const drop = swap.choices.find((c) => c.text.startsWith('Drop The Mighty'))!
    e.choose(swap.id, drop.index)
    expect(e.snapshot().satchel.sort()).toEqual(['carrot', 'snow_globe', 'sock'])
  })

  it('leaving it keeps the satchel unchanged', () => {
    const e = make(2)
    const swap = e.pages()[e.pages().length - 1]
    e.choose(swap.id, swap.choices.find((c) => c.text === 'Leave it')!.index)
    expect(e.snapshot().satchel.sort()).toEqual(['carrot', 'kazoo', 'sock'])
  })

  it('same seed gives the same gag text; gag plays to the end', () => {
    const txt = (s: number) => JSON.stringify(finish(s).pages())
    expect(txt(7)).toBe(txt(7))
    const last = finish(7).pages().at(-1)!
    expect(last.segments.length).toBeGreaterThan(0)
  })

  it('a dc-6 check both passes and fails across 200 seeds', () => {
    const results = new Set<boolean>()
    for (let s = 1; s <= 200; s++) {
      const r = make(s).pages().find((pg) => pg.roll)?.roll
      if (r) results.add(r.success)
    }
    expect(results).toEqual(new Set([true, false]))
  })
})
