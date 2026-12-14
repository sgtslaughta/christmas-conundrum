import type { AgeBracket, ItemDef, Person, Sidekick, StatName } from '../types'

type Stats = Record<StatName, number>

const TABLE: Record<AgeBracket | 'pet', Stats> = {
  'little-kid': { bravery: 2, cheer: 4, cleverness: 1 },
  'big-kid': { bravery: 3, cheer: 3, cleverness: 2 },
  teen: { bravery: 3, cheer: 1, cleverness: 3 },
  adult: { bravery: 3, cheer: 2, cleverness: 3 },
  grandparent: { bravery: 1, cheer: 3, cleverness: 4 },
  pet: { bravery: 4, cheer: 3, cleverness: 1 },
}

export function baseStats(age: AgeBracket | 'pet'): Stats {
  return { ...TABLE[age] }
}

export function statsFor(p: Person | Sidekick, items: ItemDef[]): Stats {
  const s = baseStats('kind' in p && p.kind === 'pet' ? 'pet' : p.age)
  const b = items.find((i) => i.value === p.startItem)?.bonus
  if (b) s[b.stat] += b.amount
  return s
}
