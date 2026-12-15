import { expect, test } from 'vitest'
import { createNarrator } from '../src/audio/narrator'
import { chunkText, planPage } from '../src/audio/plan'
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
  expect(VOICE_STYLE.santa).toEqual({ pitch: 0.6, rate: 0.8 })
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
