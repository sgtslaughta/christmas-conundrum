import type { StoryPage } from '../types'
import { VOICE_STYLE } from './voice'

export type Step =
  | { kind: 'speak'; text: string; voice: string }
  | { kind: 'sfx'; cue: string }
  | { kind: 'pause'; ms: number }

export function planPage(page: StoryPage): Step[] {
  const steps: Step[] = []
  for (const s of page.segments) {
    const voice = s.voice && s.voice in VOICE_STYLE ? s.voice : 'narrator'
    if (s.text.trim()) steps.push({ kind: 'speak', text: s.text, voice })
    for (const cue of s.sfx) steps.push({ kind: 'sfx', cue })
    if (s.act) steps.push({ kind: 'pause', ms: 3000 })
  }
  const t = page.choices.map((c) => c.text)
  if (t.length) {
    const list = t.length === 1 ? t[0] : t.length === 2 ? `${t[0]}, or ${t[1]}` : `${t.slice(0, -1).join(', ')}, or ${t.at(-1)}`
    steps.push({ kind: 'speak', text: `Will you: ${list}?`, voice: 'narrator' })
  }
  return steps
}
