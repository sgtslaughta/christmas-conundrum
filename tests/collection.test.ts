import { describe, expect, it } from 'vitest'
import { foundEndings, recordEnding } from '../src/endings/collection'

function fake(): Storage {
  const m = new Map<string, string>()
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  } as unknown as Storage
}

describe('endings collection', () => {
  it('dedupes repeated endings', () => {
    const s = fake()
    recordEnding('yeti-party', s)
    expect(recordEnding('yeti-party', s)).toHaveLength(1)
  })
  it('accumulates distinct endings', () => {
    const s = fake()
    recordEnding('a', s)
    expect(recordEnding('b', s)).toEqual(['a', 'b'])
    expect(foundEndings(s)).toEqual(['a', 'b'])
  })
  it('treats corrupt storage as empty', () => {
    const s = fake()
    s.setItem('cc.endings', '{nope')
    expect(foundEndings(s)).toEqual([])
    s.setItem('cc.endings', '{"a":1}')
    expect(recordEnding('x', s)).toEqual(['x'])
  })
})
