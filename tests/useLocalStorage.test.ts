import { describe, expect, it } from 'vitest'
import { loadJSON } from '../src/hooks/useLocalStorage'
import { isValidSetup } from '../src/cast/hash'
import { randomSetup } from '../src/cast/pools'

describe('loadJSON', () => {
  it('returns fallback for null and corrupt JSON', () => {
    expect(loadJSON(null, 5)).toBe(5)
    expect(loadJSON('{nope', 5)).toBe(5)
  })
  it('parses valid JSON', () => {
    expect(loadJSON('{"a":1}', null)).toEqual({ a: 1 })
  })
  it('falls back when validation fails', () => {
    expect(loadJSON('{"a":1}', null, isValidSetup)).toBeNull()
    const s = randomSetup()
    expect(loadJSON(JSON.stringify(s), null, isValidSetup)).toEqual(s)
  })
})
