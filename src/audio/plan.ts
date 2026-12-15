import type { StoryPage } from '../types'
import { VOICE_STYLE } from './voice'

export type Step =
  /** seg/at locate the chunk inside page.segments[seg].text for word tracking; absent for the spoken choice list. */
  | { kind: 'speak'; text: string; voice: string; seg?: number; at?: number }
  | { kind: 'sfx'; cue: string }
  | { kind: 'pause'; ms: number; seg?: number }

const MAX_CHUNK = 200
/** Join-in pause; the on-page countdown bar uses the same length. */
export const ACT_MS = 3000

/** Split at sentence ends into chunks <= ~MAX_CHUNK chars (long utterances stall some browser voices). */
export function chunkText(text: string): string[] {
  const out: string[] = []
  let cur = ''
  // [^…]* (not +): a sentence may start on stray punctuation (e.g. `me!".`) — every char must land in a chunk.
  for (const sent of text.match(/[^.!?…]*(?:[.!?…]+["'”’)]*|$)\s*/g) ?? [text]) {
    if (cur && cur.length + sent.length > MAX_CHUNK) {
      out.push(cur.trim())
      cur = ''
    }
    cur += sent
  }
  if (cur.trim()) out.push(cur.trim())
  return out
}

export function planPage(page: StoryPage): Step[] {
  const steps: Step[] = []
  page.segments.forEach((s, seg) => {
    const voice = s.voice && s.voice in VOICE_STYLE ? s.voice : 'narrator'
    let from = 0
    if (s.text.trim())
      for (const text of chunkText(s.text)) {
        const at = s.text.indexOf(text, from)
        from = at + text.length
        steps.push({ kind: 'speak', text, voice, seg, at })
      }
    for (const cue of s.sfx) steps.push({ kind: 'sfx', cue })
    if (s.act) steps.push({ kind: 'pause', ms: ACT_MS, seg })
  })
  const t = page.choices.map((c) => c.text)
  if (t.length) {
    const list = t.length === 1 ? t[0] : t.length === 2 ? `${t[0]}, or ${t[1]}` : `${t.slice(0, -1).join(', ')}, or ${t.at(-1)}`
    steps.push({ kind: 'speak', text: `Will you: ${list}?`, voice: 'narrator' })
  }
  return steps
}
