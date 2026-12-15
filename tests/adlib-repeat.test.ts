import { describe, expect, it } from 'vitest'
import { ADLIB_POOLS, randomSetup } from '../src/cast/pools'
import type { AdlibKey } from '../src/types'
import { walk } from './walk'

// An ad-lib is funny twice; by the sixth time it's wallpaper. Counts lines ("the X blamed the X" is one joke).
const CAP = 3
const keys = Object.keys(ADLIB_POOLS) as AdlibKey[]

describe('ad-lib repetition', () => {
  it(`no ad-lib appears more than ${CAP} times in one story`, () => {
    const worst: Record<string, number> = {}
    for (let seed = 1; seed <= 200; seed++) {
      const setup = randomSetup()
      for (const k of keys) setup.adlibs[k] = `Zq${k}`
      const text = walk(setup, seed).pages.flatMap((p) => [...p.segments.map((s) => s.text), ...p.choices.map((c) => c.text)])
      for (const k of keys) worst[k] = Math.max(worst[k] ?? 0, text.filter((l) => l.includes(`Zq${k}`)).length)
    }
    expect(Object.entries(worst).filter(([, n]) => n > CAP)).toEqual([])
  })
})
