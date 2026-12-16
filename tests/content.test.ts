import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { beforeAll, describe, expect, it } from 'vitest'
import { ADLIB_POOLS, NAME_POOL } from '../src/cast/pools'
import endings from '../src/data/endings.json'
import images from '../src/data/images.json'
import items from '../src/data/items.json'
import sfx from '../src/data/sfx.json'
import type { AdlibKey, Adlibs, Person, Setup, Snapshot, StoryPage } from '../src/types'
import { walk } from './walk'

const STORY_READY = endings.length > 0
// Length guards for the short book (trim plan): read-aloud in ~10 minutes. Words use the first value of each adlib pool.
const MAX_PAGES = 16
const MAX_WORDS = 1600
const MAX_CHOICES = 8
const MAX_ROLLS = 3
const MAX_PAGE_WORDS = 150
const STUB_WORDS = 25
const SEEDS = Array.from({ length: 150 }, (_, i) => i + 1)
const VOICES = ['narrator', 'santa', 'elf', 'reindeer', 'yeti', 'accountant', 'goose']
const idOf = (e: unknown): string => (typeof e === 'string' ? e : (e as { id: string }).id)
const imgIds = new Set(images.map((i) => i.id))
const sfxIds = new Set(sfx.map((s) => s.cue))
const itemIds = new Set(items.map((i) => i.id))

const adlibs = Object.fromEntries(
  (Object.keys(ADLIB_POOLS) as AdlibKey[]).map((k) => [k, ADLIB_POOLS[k][0]]),
) as Adlibs
const person = (name: string, age: Person['age'], pronoun: Person['pronoun'], startItem: number): Person => ({ name, age, pronoun, startItem })
const mk = (hero: Person, sidekick: Setup['cast']['sidekick'], grownup: Setup['cast']['grownup']): Setup => ({
  cast: { hero, sidekick, grownup },
  adlibs,
  dedication: { owner: '', teller: '' },
  seed: 1,
})
const sidekickPerson = (n: string, a: Person['age'], p: Person['pronoun'], i: number) => ({ ...person(n, a, p, i), kind: 'person' as const, petType: 'dog' as const })
const CASTS: Record<string, Setup> = {
  'all-kids': mk(person('Pip', 'little-kid', 'she', 1), sidekickPerson('Fig', 'big-kid', 'he', 3), { ...person('Wren', 'teen', 'they', 22), label: 'Mom' }),
  'all-adults': mk(person('Olive', 'grandparent', 'she', 2), sidekickPerson('Rowan', 'adult', 'he', 5), { ...person('Hazel', 'adult', 'she', 7), label: 'Auntie' }),
  mixed: mk(person('Poppy', 'big-kid', 'she', 4), sidekickPerson('Nutmeg', 'teen', 'they', 10), { ...person('Biscuit', 'grandparent', 'he', 22), label: 'Grandpa' }),
  'pet-sidekick': mk(person('Tansy', 'little-kid', 'they', 6), { ...person('Clementine', 'little-kid', 'they', 8), kind: 'pet', petType: 'mouse' }, { ...person('Juniper', 'adult', 'they', 3), label: 'Papa' }),
}

type Result = { pages: StoryPage[]; snapshot: Snapshot }
const results: Record<string, Result[]> = {}
const t0 = Date.now()

const inkFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? inkFiles(join(dir, e.name)) : e.name.endsWith('.ink') ? [join(dir, e.name)] : [],
  )

for (const [name, setup] of Object.entries(CASTS)) {
  describe(`content: ${name}`, () => {
    beforeAll(() => {
      results[name] = SEEDS.map((s) => walk(setup, s))
    }, 30_000)

    it('text is clean', () => {
      for (const { pages } of results[name])
        for (const s of pages.flatMap((p) => p.segments))
          expect(s.text, s.text).not.toMatch(/[{}]|undefined|NaN|  /)
    })

    it('tags are known', () => {
      for (const { pages } of results[name])
        for (const p of pages) {
          if (p.img) expect(imgIds.has(p.img), `img ${p.img}`).toBe(true)
          if (p.found) expect(itemIds.has(p.found), `found ${p.found}`).toBe(true)
          for (const s of p.segments) {
            if (s.voice) expect(VOICES, `voice ${s.voice}`).toContain(s.voice)
            for (const x of s.sfx) expect(sfxIds.has(x), `sfx ${x}`).toBe(true)
          }
        }
    })

    it.skipIf(!STORY_READY)('every page has an img (except take-swap pages)', () => {
      const swap = /^(Out goes |Ah well\.|Some treasures are meant|Maybe next time, little|The satchel is a very strict)/
      for (const { pages } of results[name])
        for (const p of pages)
          if (!p.img) expect(swap.test(p.segments[0]?.text ?? ''), `no img: ${p.segments[0]?.text}`).toBe(true)
    })

    it.skipIf(!STORY_READY)('every walk ends with an ending', () => {
      for (const { pages } of results[name]) expect(pages.some((p) => p.ending)).toBe(true)
    })
  })
}

describe.skipIf(!STORY_READY)('content: aggregate', () => {
  const all = () => Object.values(results).flat()
  it('reaches every ending', () => {
    const seen = new Set(all().flatMap((r) => r.pages.map((p) => p.ending).filter(Boolean)))
    for (const e of endings) expect(seen.has(idOf(e)), `ending ${idOf(e)}`).toBe(true)
  })
  it('every roll id passes and fails', () => {
    const outcomes = new Map<string, Set<boolean>>()
    for (const r of all().flatMap((x) => x.pages.map((p) => p.roll).filter(Boolean)))
      outcomes.set(r!.id, (outcomes.get(r!.id) ?? new Set()).add(r!.success))
    expect(outcomes.size, 'no rolls seen').toBeGreaterThan(0)
    for (const [id, set] of outcomes) expect(set.size, `roll ${id}`).toBe(2)
  })
  it('every item has a use site', () => {
    const src = inkFiles('story').map((f) => readFileSync(f, 'utf8')).join('\n')
    for (const id of itemIds)
      expect(new RegExp(`satchel\\s*\\?\\s*Items\\.${id}\\b|satchel\\s+has\\s+Items\\.${id}\\b`).test(src), `item ${id}`).toBe(true)
  })
  it('every scene image is displayed somewhere', () => {
    const shown = new Set(all().flatMap((r) => r.pages.map((p) => p.img)))
    // cover (print) and welcome-storybook (splash) live outside the story pages
    const unseen = images.filter((i) => i.kind === 'scene' && !['cover', 'welcome-storybook'].includes(i.id) && !shown.has(i.id)).map((i) => i.id)
    expect(unseen, 'scene images never displayed').toEqual([])
  })
  it('voice lines hold only quoted speech', () => {
    const bad: string[] = []
    // letter.ink is Santa's letter read aloud: every line is his speech, so it is exempt
    for (const f of inkFiles('story').filter((f) => !f.endsWith('letter.ink')))
      for (const line of readFileSync(f, 'utf8').split('\n')) {
        const m = line.match(/^(.*?)#\s*voice:/)
        if (!m) continue
        // ad-lib calls ({ad("food")}) count as words inside the quote; drop quoted speech and shuffle/logic syntax, then require no words left
        const rest = m[1].replace(/\{ad3?\("\w+"\)\}/g, 'X').replace(/"[^"]*"/g, '').replace(/[{}|~<>-]|[a-z_]+\s*:|\bnot\b|\bor\b|\band\b|[A-Za-z_.]+\s*[=!]=\s*\w+|\w+\([^)]*\)/g, '').replace(/[\s,.!?—…]/g, '')
        if (rest) bad.push(`${f}: ${line.trim()}`)
      }
    expect(bad).toEqual([])
  })
  it('stays within length guards', () => {
    const wc = (t: string) => t.split(/\s+/).filter(Boolean).length
    const pageWords = (p: StoryPage) => p.segments.reduce((n, x) => n + wc(x.text), 0) + p.choices.reduce((n, c) => n + wc(c.text), 0)
    const med = (a: number[]) => [...a].sort((x, y) => x - y)[a.length >> 1]
    const pages: number[] = []
    const words: number[] = []
    const choices: number[] = []
    const rolls: number[] = []
    let stubs = 0
    for (const [name, rs] of Object.entries(results))
      rs.forEach(({ pages: ps }, i) => {
        const w = ps.map(pageWords)
        const at = `${name} seed ${SEEDS[i]}`
        pages.push(ps.length)
        words.push(w.reduce((a, b) => a + b, 0))
        choices.push(ps.filter((p) => p.choices.length).length)
        rolls.push(ps.filter((p) => p.roll).length)
        stubs += w.filter((n) => n < STUB_WORDS).length
        expect(w.filter((n) => n < STUB_WORDS).length, `pages<${STUB_WORDS}w (${at})`).toBeLessThanOrEqual(1)
        w.forEach((n, j) => expect(n, `words/page (${at}, page ${j}: ${ps[j].segments[0]?.text.slice(0, 40)})`).toBeLessThanOrEqual(MAX_PAGE_WORDS))
        expect(rolls[rolls.length - 1], `rolls (${at})`).toBeLessThanOrEqual(MAX_ROLLS)
      })
    expect(pages.length, 'no readings walked (filtered run?)').toBeGreaterThan(0)
    console.log(
      `length: pages med ${med(pages)} max ${Math.max(...pages)} | words med ${med(words)} max ${Math.max(...words)} | choices med ${med(choices)} max ${Math.max(...choices)} | rolls med ${med(rolls)} max ${Math.max(...rolls)} | pages<${STUB_WORDS}w ${stubs}`,
    )
    expect(Math.max(...pages), 'pages/reading').toBeLessThanOrEqual(MAX_PAGES)
    expect(med(pages), 'median pages').toBeGreaterThanOrEqual(11)
    expect(med(pages), 'median pages').toBeLessThanOrEqual(14)
    expect(Math.max(...words), 'words/reading').toBeLessThanOrEqual(MAX_WORDS)
    expect(med(words), 'median words').toBeLessThanOrEqual(1500)
    expect(Math.max(...choices), 'choice points/reading').toBeLessThanOrEqual(MAX_CHOICES)
    expect(med(choices), 'median choice points').toBeGreaterThanOrEqual(5)
    expect(med(choices), 'median choice points').toBeLessThanOrEqual(8) // 7th: leave-out-for-Santa, 8th: stowaway twist
  })
  it('endings, verdict and letter stay kind', () => {
    const files = ['endings.ink', 'letter.ink', 'ch06_delivery.ink', ...readdirSync('story').filter((f) => f.startsWith('ch05_'))]
    const src = files.map((f) => readFileSync(join('story', f), 'utf8')).join('\n')
    expect(src).not.toMatch(/naughty|\bcoal\b|menace|disappoint|forgiven|in pencil|\bcr(y|ies|ied|ying)\b|\bsob(s|bed|bing)?\b|\bwe(e)?pt?\b|\bsad\b|\bstern\b|in trouble|punish|scold|choked/i)
  })
  it('page cap holds with the longest adlib values and names', () => {
    const wc = (t: string) => t.split(/\s+/).filter(Boolean).length
    const longest = (xs: string[]) => [...xs].sort((a, b) => wc(b) - wc(a) || b.length - a.length)[0]
    const long = Object.fromEntries((Object.keys(ADLIB_POOLS) as AdlibKey[]).map((k) => [k, longest(ADLIB_POOLS[k])])) as Adlibs
    const name = longest(NAME_POOL)
    let n = 0
    const over = new Set<string>()
    for (const [cn, setup] of Object.entries(CASTS)) {
      const { hero, sidekick, grownup } = setup.cast
      const lsetup: Setup = { ...setup, adlibs: long, cast: { hero: { ...hero, name }, sidekick: { ...sidekick, name }, grownup: { ...grownup, name } } }
      for (const seed of SEEDS) {
        n++
        for (const [j, p] of walk(lsetup, seed).pages.entries()) {
          const w = p.segments.reduce((a, x) => a + wc(x.text), 0) + p.choices.reduce((a, c) => a + wc(c.text), 0)
          if (w > MAX_PAGE_WORDS) over.add(`${w}w (${cn} seed ${seed}, page ${j}): ${p.segments[0]?.text.slice(0, 40)}`)
        }
      }
    }
    expect(n, 'no long-adlib readings walked').toBeGreaterThan(0)
    expect([...over], 'pages over the cap with longest adlibs').toEqual([])
  }, 30_000)
  it('finishes under 30s', () => expect(Date.now() - t0).toBeLessThan(30_000))
})

it('every choice is introduced by a question (# ask) that ends with "?"', async () => {
  const { walk } = await import('./walk')
  const { randomSetup } = await import('../src/cast/pools')
  for (let seed = 1; seed <= 60; seed++) {
    for (const p of walk(randomSetup(), seed).pages) {
      if (!p.choices.length) continue
      expect(p.ask, `page ${p.chapter ?? p.id}: ${p.choices.map((c) => c.text).join(' / ')}`).toMatch(/\?["”]?$/)
    }
  }
})
