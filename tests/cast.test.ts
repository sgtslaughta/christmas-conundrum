import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { decodeSetup, encodeSetup } from '../src/cast/hash'
import { dedicationLine } from '../src/cast/dedication'
import { inkVars } from '../src/cast/inkVars'
import { ADLIB_POOLS, normalizeSetup, randomSetup } from '../src/cast/pools'
import { baseStats, statsFor } from '../src/cast/stats'
import type { Pronoun, Setup } from '../src/types'

const withPronoun = (p: Pronoun): Setup => {
  const s = randomSetup()
  s.cast.hero.pronoun = p
  return s
}

test('pronoun vars', () => {
  const they = inkVars(withPronoun('they'), [])
  expect(they.hero_They).toBe('They')
  expect(they.hero_are).toBe('are')
  const she = inkVars(withPronoun('she'), [])
  expect(she.hero_them).toBe('her')
  expect(she.hero_are).toBe('is')
})

test('hash roundtrip', () => {
  const s = randomSetup()
  s.cast.hero.name = 'Zoë 🎄'
  expect(decodeSetup(encodeSetup(s))).toEqual(s)
})

test('decode rejects bad input', () => {
  expect(decodeSetup('garbage')).toBeNull()
  expect(decodeSetup('')).toBeNull()
  const v2 = btoa(JSON.stringify({ v: 2 })).replace(/=+$/, '')
  expect(decodeSetup(v2)).toBeNull()
})

test('decode rejects malformed shapes', () => {
  const enc = (o: unknown) => btoa(JSON.stringify(o)).replace(/=+$/, '')
  const s = randomSetup()
  const bad = (f: (x: any) => void) => {
    const c = structuredClone(s)
    f(c)
    return decodeSetup(enc({ v: 1, ...c }))
  }
  expect(bad((c) => (c.cast.hero = {}))).toBeNull()
  expect(bad((c) => (c.cast.hero.pronoun = 'xe'))).toBeNull()
  expect(bad((c) => (c.cast.grownup.age = 'ancient'))).toBeNull()
  expect(bad((c) => (c.adlibs.food = 5))).toBeNull()
  expect(bad((c) => (c.cast.sidekick.petType = 'dragon'))).toBeNull()
  expect(bad((c) => (c.cast.sidekick.petType = 'goat'))?.cast.sidekick.petType).toBe('dog') // retired pet: old links still open
  expect(bad((c) => (c.cast.hero.startItem = 1.5))).toBeNull()
  expect(bad((c) => (c.cast.hero.startItem = 999))).toBeNull()
  expect(bad((c) => (c.seed = 0.5))).toBeNull()
  expect(bad(() => {})).toEqual(s)
})

test('normalizeSetup', () => {
  const s = randomSetup()
  s.cast.hero.name = '  ' + 'x'.repeat(40)
  s.adlibs.food = ''
  const n = normalizeSetup(s)
  expect(n.cast.hero.name).toHaveLength(24)
  expect(ADLIB_POOLS.food).toContain(n.adlibs.food)
})

test('pools have 12+ values', () => {
  for (const v of Object.values(ADLIB_POOLS)) expect(v.length).toBeGreaterThanOrEqual(12)
})

test('stats', () => {
  expect(baseStats('grandparent').cleverness).toBe(4)
  const s = randomSetup()
  s.cast.hero.age = 'adult'
  s.cast.hero.startItem = 2
  const item = { id: 'k', value: 2, name: 'K', desc: '', emoji: '', bonus: { stat: 'cheer' as const, amount: 2 } }
  expect(statsFor(s.cast.hero, [item]).cheer).toBe(4)
  expect(statsFor(s.cast.hero, []).cheer).toBe(2)
})

test('pet sidekick', () => {
  const s = randomSetup()
  s.cast.sidekick.kind = 'pet'
  const v = inkVars(s, [])
  expect(v.sidekick_age).toBe('pet')
  expect(v.sidekick_is_pet).toBe(true)
  expect(v.sidekick_bravery).toBe(4 + 0)
  expect(v.hero_is_pet).toBe(false)
})

test('inkVars keys are all declared in vars.ink', () => {
  const ink = readFileSync('story/vars.ink', 'utf8')
  const keys = Object.keys(inkVars(randomSetup(), []))
  for (const k of keys) expect(ink).toMatch(new RegExp(`^VAR ${k} =`, 'm'))
  expect(keys).toHaveLength(ink.match(/^VAR /gm)!.length - 1) // all but ink-owned `nice`
})

test('normalizeSetup fills empty adlib from decoded hash', () => {
  const s = randomSetup()
  s.adlibs.food = '  '
  const d = decodeSetup(encodeSetup(s))!
  expect(normalizeSetup(d).adlibs.food.trim()).not.toBe('')
})

test('dedicationLine omits empty parts', () => {
  expect(dedicationLine({ owner: 'Pip', teller: 'Nana' })).toBe('This book belongs to Pip, told by Nana')
  expect(dedicationLine({ owner: 'Pip', teller: ' ' })).toBe('This book belongs to Pip')
  expect(dedicationLine({ owner: '', teller: 'Nana' })).toBe('Told by Nana')
  expect(dedicationLine({ owner: '', teller: '' })).toBeNull()
})
