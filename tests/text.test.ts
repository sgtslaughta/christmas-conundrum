import { describe, expect, it } from 'vitest'
import { chapterTitle, curly } from '../src/text'
import sfx from '../src/data/sfx.json'
import { SYNTH_CUES } from '../src/audio/synth'

describe('curly', () => {
  it('opens and closes double and single quotes', () => {
    expect(curly('"Fa-la!" she said')).toBe('“Fa-la!” she said')
    expect(curly('went "whoosh." Then')).toBe('went “whoosh.” Then')
    expect(curly("Granny Frost's 'best'")).toBe('Granny Frost’s ‘best’')
  })
})

describe('chapterTitle', () => {
  it('maps ink ids to map labels, passes unknown through', () => {
    expect(chapterTitle('crash')).toBe('The Crash')
    expect(chapterTitle('nope')).toBe('nope')
  })
})


describe('synth sfx fallback', () => {
  it('has a recipe for every cue the story can play', () => {
    const cues = (sfx as { cue: string }[]).map((s) => s.cue)
    expect(cues.filter((c) => !SYNTH_CUES.includes(c))).toEqual([])
  })
})
