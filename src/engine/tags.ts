/** Parse `key:value` tags (first colon splits, both sides trimmed). */
export function parseTags(tags: string[]): Record<string, string> {
  const out: Record<string, string> = {}
  for (const t of tags) {
    const i = t.indexOf(':')
    if (i < 0) out[t.trim()] = ''
    else out[t.slice(0, i).trim()] = t.slice(i + 1).trim()
  }
  return out
}
