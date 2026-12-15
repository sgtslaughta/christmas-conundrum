import { expect, test } from 'vitest'
import { createNarrator } from '../src/audio/narrator'
import { chunkText, phonetic, planPage } from '../src/audio/plan'
import { pickVoice, VOICE_STYLE } from '../src/audio/voice'
import type { StoryPage } from '../src/types'

const gb = (name: string) => ({ name, lang: 'en-GB' })
const page = (p: Partial<StoryPage>): StoryPage => ({ id: 1, rare: false, segments: [], choices: [], ...p })

test('pickVoice', () => {
  expect(pickVoice([], undefined)).toBeNull()
  expect(pickVoice([gb('Daniel'), gb('Google UK English Female')])).toBe('Google UK English Female')
  expect(pickVoice([gb('Daniel'), gb('Google UK English Female')], 'Daniel')).toBe('Daniel')
  expect(pickVoice([{ name: 'Alex', lang: 'en-US' }, gb('Daniel')])).toBe('Daniel')
  expect(pickVoice([{ name: 'Alex', lang: 'en-US' }])).toBe('Alex')
})

test('createNarrator unsupported in node', () => {
  const n = createNarrator()
  expect(n.supported).toBe(false)
  expect(n.voices()).toEqual([])
  n.stop()
  let done = false
  n.speakPage(page({}), () => (done = true))
  expect(done).toBe(true)
})

test('planPage order, sfx after line, act pause', () => {
  const steps = planPage(page({
    segments: [
      { text: 'Hi', sfx: ['bell'], act: false },
      { text: 'Ho', voice: 'santa', sfx: [], act: true },
      { text: 'Yo', voice: 'nobody', sfx: [], act: false },
    ],
  }))
  expect(steps).toEqual([
    { kind: 'speak', text: 'Hi', voice: 'narrator', seg: 0, at: 0 },
    { kind: 'sfx', cue: 'bell' },
    { kind: 'speak', text: 'Ho', voice: 'santa', seg: 1, at: 0 },
    { kind: 'pause', ms: 3000, seg: 1 },
    { kind: 'speak', text: 'Yo', voice: 'narrator', seg: 2, at: 0 },
  ])
  expect(VOICE_STYLE.santa).toMatchObject({ male: true })
  expect(VOICE_STYLE.santa.pitch).toBeLessThan(0.85) // deep, but not a giant
})

test('planPage choices phrasing', () => {
  const c = (...t: string[]) => t.map((text, index) => ({ index, text }))
  const last = (p: StoryPage) => planPage(p).at(-1)
  expect(last(page({ choices: c('A', 'B') }))).toEqual({ kind: 'speak', text: 'Will you: A, or B?', voice: 'narrator' })
  expect(last(page({ choices: c('A', 'B', 'C') }))).toEqual({ kind: 'speak', text: 'Will you: A, B, or C?', voice: 'narrator' })
})

test('planPage 0/1 choices and blank text', () => {
  expect(planPage(page({}))).toEqual([])
  expect(planPage(page({ choices: [{ index: 0, text: 'A' }] }))).toEqual([{ kind: 'speak', text: 'Will you: A?', voice: 'narrator' }])
  expect(planPage(page({ segments: [{ text: '  ', sfx: ['x'], act: false }] }))).toEqual([{ kind: 'sfx', cue: 'x' }])
})

test('onVoicesChanged no-op in node', () => {
  const off = createNarrator().onVoicesChanged(() => {})
  expect(() => off()).not.toThrow()
})

test('chunkText splits long text at sentence ends', () => {
  expect(chunkText('Short one.')).toEqual(['Short one.'])
  const long = Array.from({ length: 12 }, (_, i) => `This is sentence number ${i}!`).join(' ')
  const chunks = chunkText(long)
  expect(chunks.length).toBeGreaterThan(1)
  expect(chunks.every((c) => c.length <= 200 && /[.!?]$/.test(c))).toBe(true)
  expect(chunks.join(' ')).toBe(long)
  const steps = planPage(page({ segments: [{ text: long, voice: 'santa', sfx: ['bell'], act: false }] }))
  expect(steps.filter((s) => s.kind === 'speak').length).toBe(chunks.length)
  expect(steps.at(-1)).toEqual({ kind: 'sfx', cue: 'bell' })
  // chunk offsets point back into the segment text, for word highlighting
  for (const st of steps) if (st.kind === 'speak') expect(long.slice(st.at, st.at! + st.text.length)).toBe(st.text)
})

test('word-tracking offsets hold on the real story', async () => {
  const { walk } = await import('./walk')
  const { randomSetup } = await import('../src/cast/pools')
  for (let seed = 1; seed <= 40; seed++) {
    for (const p of walk(randomSetup(), seed).pages) {
      for (const st of planPage(p)) {
        if (st.kind !== 'speak' || st.seg === undefined) continue
        expect(p.segments[st.seg].text.slice(st.at, st.at! + st.text.length)).toBe(st.text)
      }
    }
  }
})

test('chunks cover every character, even punctuation after a closing quote', () => {
  const t = 'A squeaky "Mercy me!". The geese giggled.'
  expect(chunkText(t).join(' ')).toBe(t)
})

test('phonetic: sound words are spoken, not spelled out; print stays as written', () => {
  expect(phonetic('KA-BLAMMO-CRUNCH! went the sleigh')).toBe('kuh-blammo, crunch! went the sleigh')
  expect(phonetic('the sparkles said "ooooooh."')).toBe('the sparkles said "ooh."')
  expect(phonetic('HONK HONK!')).toBe('honk honk!')
  expect(phonetic('Rrrrrip went the paper')).toBe('Rrip went the paper')
})

test('quoted dialogue in narration gets the lifted quote voice, offsets intact', () => {
  const text = 'Santa sighed. "Oh dear," he said.'
  const page: StoryPage = { id: 0, rare: false, segments: [{ text, sfx: [], act: false }], choices: [] }
  const speaks = planPage(page).filter((s) => s.kind === 'speak')
  expect(speaks.map((s) => s.voice)).toContain('quote')
  for (const s of speaks) if (s.kind === 'speak') expect(text.slice(s.at!, s.at! + s.text.length)).toBe(s.text)
})

test('quoted lines take the voice of the cast member who says them', () => {
  const cast = {
    hero: { name: 'Fig', age: 'little-kid', pronoun: 'she', startItem: 1 },
    sidekick: { name: 'Rex', age: 'adult', pronoun: 'he', startItem: 1, kind: 'pet', petType: 'mouse' },
    grownup: { name: 'Hazel', age: 'grandparent', pronoun: 'he', startItem: 1, label: 'Grandpa' },
  } as const
  const text = '"Reindeer first," said Fig. "Hush now, Fig," said Hazel.'
  const page: StoryPage = { id: 0, rare: false, segments: [{ text, sfx: [], act: false }], choices: [] }
  const quotes = planPage(page, cast as never).filter((s) => s.kind === 'speak' && s.voice === 'quote')
  const [fig, hazel] = quotes.map((s) => (s.kind === 'speak' ? s.style : undefined))
  expect(fig?.pitch).toBeGreaterThan(1.5) // little kid: high
  expect(hazel?.male).toBe(true) // grandpa: male voice, low and slow
  expect(hazel!.pitch).toBeLessThan(1)
})

test('action calls are read in the revved-up narrator voice', () => {
  const steps = planPage(page({ segments: [{ text: 'Everybody shout HELLO SANTA!', voice: undefined, sfx: [], act: true }] }))
  expect(steps[0]).toMatchObject({ kind: 'speak', voice: 'hype' })
  expect(VOICE_STYLE.hype.rate).toBeGreaterThan(VOICE_STYLE.narrator.rate)
})
