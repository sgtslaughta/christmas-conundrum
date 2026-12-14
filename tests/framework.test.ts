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
const compile = (path: string) =>
  new Compiler(
    readFileSync(path, 'utf8'),
    new CompilerOptions(null, [], false, (m, t) => { if (t !== 1) throw new Error(m) }, new PosixFileHandler('story/')),
  ).Compile().ToJson()!
const gagJson = compile('tests/fixtures/gag.ink')
const mainJson = compile('story/main.ink')
const AGES = ['little-kid', 'big-kid', 'teen', 'adult', 'grandparent'] as const
type Age = (typeof AGES)[number]
const MARK = {
  pet: ['chased their own tail', 'stared at the pie', 'sniffed the air'],
  little: ['NOT scared', 'probably a snack', 'stomping in a puddle', 'hugged the nearest'],
  kid: ['try to whistle', 'tried to whistle', 'secret handshake', 'handstand', 'backwards'],
  teen: ['This is fine', 'sighed so deeply', 'refused to', 'not even that cool'],
  adult: ['imaginary watch', 'only came for the cocoa', 'too old for this', 'taxes', 'just one second'],
  grand: ['Back in my day', 'tissue out of', 'cheeks'],
}
const ALLOWED: Record<Age | 'pet', (keyof typeof MARK)[]> = {
  'little-kid': ['little', 'kid'], 'big-kid': ['kid'], teen: ['teen'],
  adult: ['adult'], grandparent: ['adult', 'grand'], pet: ['pet'],
}
const gagPages = (seed: number, hero: Age) => {
  const s = setup(seed)
  s.cast.hero.age = hero
  s.cast.sidekick = { ...s.cast.sidekick, kind: 'pet' }
  const pages = createEngine(gagJson, s, items as ItemDef[]).pages()
  const text = (i: number) => pages[i].segments.slice(1).map((x) => x.text).join(' ')
  return { hero: text(0), pet: text(1), heroRare: pages[0].rare }
}
const groupsIn = (t: string) => (Object.keys(MARK) as (keyof typeof MARK)[]).filter((g) => MARK[g].some((m) => t.includes(m)))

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

  it('take adds to satchel, sets found, and offers swap on the 5th', () => {
    const e = make(2)
    const pages = e.pages()
    expect(pages.some((pg) => pg.found === 'snow_globe')).toBe(true)
    const swap = pages[pages.length - 1]
    expect(e.snapshot().satchel.sort()).toEqual(['carrot', 'kazoo', 'snow_globe', 'sock'])
    expect(swap.choices.map((c) => c.text)).toEqual(
      expect.arrayContaining(['Drop The Mighty Kazoo', 'Leave it']),
    )
    expect(swap.choices).toHaveLength(5)
    const drop = swap.choices.find((c) => c.text.startsWith('Drop The Mighty'))!
    e.choose(swap.id, drop.index)
    expect(e.snapshot().satchel.sort()).toEqual(['carrot', 'half_cookie', 'snow_globe', 'sock'])
  })

  it('leaving it keeps the satchel unchanged', () => {
    const e = make(2)
    const swap = e.pages()[e.pages().length - 1]
    e.choose(swap.id, swap.choices.find((c) => c.text === 'Leave it')!.index)
    expect(e.snapshot().satchel.sort()).toEqual(['carrot', 'kazoo', 'snow_globe', 'sock'])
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

  it('gags respect age gating over 300 seeds per age (pets included)', () => {
    for (const age of AGES) {
      const own = new Set<string>()
      for (let sd = 1; sd <= 300; sd++) {
        const g = gagPages(sd, age)
        expect(g.hero.length, `${age} ${sd}`).toBeGreaterThan(0)
        expect(g.pet.length).toBeGreaterThan(0)
        for (const grp of groupsIn(g.hero)) {
          expect(ALLOWED[age], `${age} got ${grp}: ${g.hero}`).toContain(grp)
          own.add(grp)
        }
        for (const grp of groupsIn(g.pet)) expect(ALLOWED.pet, `pet got ${grp}: ${g.pet}`).toContain(grp)
      }
      for (const grp of ALLOWED[age]) expect(own.has(grp), `${age} never saw ${grp}`).toBe(true)
    }
  }, 60000)

  it('different seeds give different gag text', () => {
    const texts = new Set<string>()
    for (let sd = 1; sd <= 30; sd++) texts.add(gagPages(sd, 'adult').hero)
    expect(texts.size).toBeGreaterThan(5)
  })

  it('rare gags appear ~1/20 (2.5%-7.5% over 2000 seeds)', () => {
    let rare = 0
    for (let sd = 1; sd <= 2000; sd++) if (gagPages(sd, 'adult').heroRare) rare++
    expect(rare / 2000).toBeGreaterThan(0.025)
    expect(rare / 2000).toBeLessThan(0.075)
  }, 60000)

  it('main.ink adds starting items, skipping 0', () => {
    const sat = (starts: [number, number, number]) => {
      const s = setup(1)
      s.cast.hero.startItem = starts[0]
      s.cast.sidekick.startItem = starts[1]
      s.cast.grownup.startItem = starts[2]
      // chapter 1 offers carrot/jingle_bell; ignore them
      return createEngine(mainJson, s, items as ItemDef[]).snapshot().satchel.filter((i) => i !== 'carrot' && i !== 'jingle_bell').sort()
    }
    expect(sat([0, 0, 0])).toEqual([])
    expect(sat([1, 0, 3])).toEqual(['fruitcake', 'sock'])
    expect(sat([1, 2, 3])).toEqual(['fruitcake', 'kazoo', 'sock'])
  })
})
