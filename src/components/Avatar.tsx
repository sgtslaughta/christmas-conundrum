import { useState } from 'react'
import type { Person, Sidekick } from '../types'

const PET: Record<string, string> = { dog: '🐶', cat: '🐱', mouse: '🐭' }
const AGE: Record<string, string> = { 'little-kid': '🧒', 'big-kid': '🧒', teen: '🧑', adult: '🧑', grandparent: '🧓' }
const isPet = (p: Person | Sidekick): p is Sidekick => 'kind' in p && p.kind === 'pet'

/** Portrait looks on offer: people neutral / female / male, pets young / old. */
export const looks = (p: Person | Sidekick): string[] => (isPet(p) ? ['Young', 'Old'] : ['Neutral', 'Girl / woman', 'Boy / man'])

/** File id for a cast member's portrait (public/art/avatar-<id>.webp). */
export function avatarId(p: Person | Sidekick, look = p.look ?? 0): string {
  if (isPet(p)) return `${p.petType}-${look === 1 ? 'old' : 'young'}`
  return `${p.age}${['', '-f', '-m'][look] ?? ''}`
}

/** Painted portrait for a cast member; emoji if the art is missing. */
export default function Avatar({ p, look, className = 'h-12 w-12' }: { p: Person | Sidekick; look?: number; className?: string }) {
  const id = avatarId(p, look)
  const [broken, setBroken] = useState('')
  if (broken === id) return <span className={`${className} grid place-items-center rounded-full border-2 border-gilt bg-white/50 text-3xl`} aria-hidden="true">{isPet(p) ? PET[p.petType] : AGE[p.age]}</span>
  return (
    <img
      src={`${import.meta.env.BASE_URL}art/avatar-${id}.webp`}
      alt=""
      className={`${className} shrink-0 rounded-full border-2 border-gilt object-cover shadow-[0_2px_6px_-2px_rgb(80_50_10/0.5)]`}
      onError={() => setBroken(id)}
    />
  )
}
