import { readFileSync } from 'node:fs'
import { Compiler, CompilerOptions } from 'inkjs/full'
import { PosixFileHandler } from 'inkjs/compiler/FileHandler/PosixFileHandler'
import { describe, expect, it } from 'vitest'
import { createEngine } from '../src/engine/engine'
import { parseTags } from '../src/engine/tags'
import type { Setup } from '../src/types'

const json = new Compiler(
  readFileSync('tests/fixtures/mini.ink', 'utf8'),
  new CompilerOptions(null, [], false, (m) => { throw new Error(m) }, new PosixFileHandler('story/')),
).Compile().ToJson()!

const p = (name: string) => ({ name, age: 'adult' as const, pronoun: 'they' as const, startItem: 1 })
const setup = (seed: number): Setup => ({
  cast: {
    hero: p('Ann'),
    sidekick: { ...p('Bo'), kind: 'person', petType: 'dog' },
    grownup: { ...p('Cy'), label: 'Aunt' },
  },
  adlibs: { sillyWord: 'x', food: 'x', animal: 'x', sound: 'x', place: 'x', adjective: 'x', number: '3', exclamation: 'x', smell: 'x', dance: 'x' },
  dedication: { owner: 'o', teller: 't' },
  seed,
})
const make = (seed: number) => createEngine(json, setup(seed), [])

describe('engine', () => {
  it('parseTags', () => expect(parseTags(['img: x', 'act'])).toEqual({ img: 'x', act: '' }))
  it('builds page 0 with img, sfx, voice', () => {
    const [p0] = make(1).pages()
    expect(p0.img).toBe('a')
    expect(p0.segments.find((s) => s.sfx.includes('bells'))?.sfx).toEqual(['bells'])
    expect(p0.segments.some((s) => s.voice === 'santa')).toBe(true)
    expect(p0.found).toBe('kazoo')
    expect(p0.choices).toHaveLength(2)
  })
  it('is deterministic per seed', () => {
    expect(JSON.stringify(make(5).pages())).toBe(JSON.stringify(make(5).pages()))
  })
  it('varies across seeds', () => {
    const words = new Set<string>()
    for (let s = 0; s < 20; s++) words.add(/red|green|blue/.exec(make(s).pages()[0].segments.map((x) => x.text).join(' '))![0])
    expect(words.size).toBeGreaterThan(1)
  })
  it('peek shows what a choice leads to, without taking it', () => {
    const e = make(1)
    const before = JSON.stringify(e.pages())
    const peeked = JSON.stringify(e.peek(1))
    expect(JSON.stringify(e.pages())).toBe(before) // nothing moved
    const n = e.pages().length
    e.choose(0, 1)
    expect(JSON.stringify(e.pages().slice(n))).toBe(peeked) // same text the real choice gives
  })
  it('locks non-last pages and finishes', () => {
    const e = make(1)
    expect(() => e.choose(5, 0)).toThrow('locked')
    e.choose(0, 1)
    expect(() => e.choose(0, 0)).toThrow('locked')
    const s = e.snapshot()
    expect(s.ending).toBe('e2')
    expect(s.satchel).toContain('kazoo')
    expect(e.done()).toBe(true)
    expect(e.pages().flatMap((x) => x.segments.map((g) => g.text)).join('')).not.toContain('{')
  })
})
