import type { Setup } from '../types'

/** "This book belongs to X, told by Y" with missing parts omitted; null when both are empty. */
export function dedicationLine({ owner, teller }: Setup['dedication']): string | null {
  const o = owner.trim()
  const t = teller.trim()
  if (o && t) return `This book belongs to ${o}, told by ${t}`
  if (o) return `This book belongs to ${o}`
  if (t) return `Told by ${t}`
  return null
}
