const KEY = 'cc.endings'

const store = (): Storage | undefined => (typeof localStorage === 'undefined' ? undefined : localStorage)

export function foundEndings(s: Storage | undefined = store()): string[] {
  try {
    const v: unknown = JSON.parse(s?.getItem(KEY) ?? '[]')
    return Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === 'string'))] : []
  } catch {
    return []
  }
}

/** Adds an ending id (deduped) and returns every ending found so far. */
export function recordEnding(id: string, s: Storage | undefined = store()): string[] {
  const all = foundEndings(s)
  if (all.includes(id)) return all
  all.push(id)
  try {
    s?.setItem(KEY, JSON.stringify(all))
  } catch {
    /* storage blocked: in-memory result only */
  }
  return all
}
