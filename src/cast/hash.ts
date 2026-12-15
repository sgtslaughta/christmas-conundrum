import type { Setup } from '../types'
import { ADLIB_POOLS, AGES, MAX_ITEM, PETS, PRONOUNS } from './pools'

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null

const str = (x: unknown) => typeof x === 'string'
const oneOf = (list: readonly string[], x: unknown) => typeof x === 'string' && list.includes(x)

function validPerson(p: unknown): p is Record<string, unknown> {
  return isObj(p) && str(p.name) && oneOf(AGES, p.age) && oneOf(PRONOUNS, p.pronoun) && Number.isInteger(p.startItem) && (p.startItem as number) >= 0 && (p.startItem as number) <= MAX_ITEM &&
    (p.look === undefined || (Number.isInteger(p.look) && (p.look as number) >= 0 && (p.look as number) <= 2))
}

export function isValidSetup(s: unknown): s is Setup {
  if (!isObj(s)) return false
  const { cast, adlibs, dedication } = s
  if (!Number.isInteger(s.seed) || !isObj(cast) || !isObj(adlibs) || !isObj(dedication)) return false
  const { hero, sidekick, grownup } = cast
  return (
    validPerson(hero) && validPerson(sidekick) && validPerson(grownup) &&
    oneOf(['person', 'pet'], sidekick.kind) && oneOf(PETS, sidekick.petType) && str(grownup.label) &&
    Object.keys(ADLIB_POOLS).every((k) => str(adlibs[k])) &&
    str(dedication.owner) && str(dedication.teller)
  )
}

export function encodeSetup(s: Setup): string {
  const bytes = new TextEncoder().encode(JSON.stringify({ v: 1, ...s }))
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function decodeSetup(h: string): Setup | null {
  try {
    const b = h.replace(/-/g, '+').replace(/_/g, '/')
    const bin = atob(b + '='.repeat((4 - (b.length % 4)) % 4))
    const { v, ...s } = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))))
    // Links made before pets were trimmed to dog/cat/mouse: keep the link working with a dog.
    const sk = s?.cast?.sidekick
    if (sk && ['hamster', 'goat', 'parrot', 'guinea-pig'].includes(sk.petType)) sk.petType = 'dog'
    if (v !== 1 || !isValidSetup(s)) return null
    return s as unknown as Setup
  } catch {
    return null
  }
}
