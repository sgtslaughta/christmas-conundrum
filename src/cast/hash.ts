import type { Setup } from '../types'

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null

export function encodeSetup(s: Setup): string {
  const bytes = new TextEncoder().encode(JSON.stringify({ v: 1, ...s }))
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function decodeSetup(h: string): Setup | null {
  try {
    const b = h.replace(/-/g, '+').replace(/_/g, '/')
    const bin = atob(b + '='.repeat((4 - (b.length % 4)) % 4))
    const { v, ...s } = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))))
    if (v !== 1 || !isObj(s.cast) || !isObj(s.adlibs) || !isObj(s.dedication) || typeof s.seed !== 'number') return null
    if (!isObj(s.cast.hero) || !isObj(s.cast.sidekick) || !isObj(s.cast.grownup)) return null
    return s as unknown as Setup
  } catch {
    return null
  }
}
