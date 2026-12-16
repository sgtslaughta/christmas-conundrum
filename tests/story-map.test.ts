import { expect, it } from 'vitest'
import endings from '../src/data/endings.json'
import map from '../src/data/storyMap.json'
import { randomSetup } from '../src/cast/pools'
import { walk } from './walk'

it('every finished story lights one node in each fork-map column', () => {
  const cols = [...map.columns.map((c) => c.options.map(([id]) => id)), endings.map((e) => e.id)]
  const seen = cols.map(() => new Set<string>())
  for (let seed = 1; seed <= 200; seed++) {
    const { path } = walk(randomSetup(), seed).snapshot
    expect(path).toHaveLength(cols.length)
    path.forEach((id, c) => {
      expect(cols[c], `seed ${seed} col ${c}`).toContain(id)
      seen[c].add(id)
    })
  }
  // every fork option is reachable (endings: pet-sleigh-team needs a pet sidekick, which randomSetup never makes)
  seen.slice(0, -1).forEach((s, c) => expect([...s].sort()).toEqual([...cols[c]].sort()))
})
