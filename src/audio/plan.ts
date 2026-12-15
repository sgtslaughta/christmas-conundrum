import type { Cast, StoryPage } from '../types'
import { castStyle, VOICE_STYLE, type Style } from './voice'

export type Step =
  /** seg/at locate the chunk inside page.segments[seg].text for word tracking; absent for the spoken choice list. */
  | { kind: 'speak'; text: string; voice: string; seg?: number; at?: number; say?: string; style?: Style }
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

// Sound words as the TTS should say them (it spells out caps and stalls on runs of letters).
const SAYS: Record<string, string> = {
  'KA-RRRRASH': 'kuh-rash',
  'KA-BLAMMO-CRUNCH': 'kuh-blammo, crunch',
  'WHUMP-CRASH-KA-BOING': 'whump, crash, kuh-boing',
  'JINGLE-JANGLE-JINGLE': 'jingle, jangle, jingle',
  PBBBBBBT: 'pfffbbt',
  BRRRRAAAAP: 'brrraaap',
  ZZZZZT: 'bzzzt',
  SQUEEEAK: 'squeeak',
  CHOOOOO: 'choo',
  AAAH: 'aah',
  'KA-CHUNK': 'kuh-chunk',
}

/** Phonetic spelling for narration only; the page keeps the printed word. */
export function phonetic(text: string): string {
  return text
    .replace(/[A-Za-z][A-Za-z-]*[A-Za-z]/g, (w) => SAYS[w] ?? SAYS[w.toUpperCase()] ?? w)
    .replace(/\b[A-Z][A-Z'-]{2,}\b/g, (w) => w.toLowerCase()) // shouting → word, not letters
    .replace(/([a-z])\1{2,}/gi, (m) => m.slice(0, 2)) // oooooh → ooh, Rrrrrip → Rrip
}

/** Split a narrator chunk into told parts and "quoted" parts, keeping offsets. */
function quoteParts(text: string): [string, number, boolean][] {
  const out: [string, number, boolean][] = []
  for (const m of text.matchAll(/"[^"]*"|[^"]+|"/g)) {
    const t = m[0]
    if (t.trim()) out.push([t, m.index, t.length > 2 && t.startsWith('"') && t.endsWith('"')])
  }
  return out
}

/**
 * Who says a quote: a cast name in the tag after it ('"Reindeer first," said Fig.'),
 * else in the same sentence before it ('Hazel sighed. "Hush."' does not count; 'Hazel said, "Hush."' does).
 */
function speaker(text: string, start: number, end: number, cast?: Cast): Style | undefined {
  if (!cast) return
  const people = [cast.hero, cast.sidekick, cast.grownup].filter((p) => p.name.trim())
  const find = (span: string, last: boolean) => {
    let hit: [number, Style] | undefined
    for (const p of people) {
      const i = last ? span.lastIndexOf(p.name) : span.indexOf(p.name)
      if (i >= 0 && (!hit || (last ? i > hit[0] : i < hit[0]))) hit = [i, castStyle(p)]
    }
    return hit?.[1]
  }
  const after = text.slice(end).split(/[.!?…"]/)[0] // up to the end of the speech tag
  const before = text.slice(0, start).split(/[.!?…]\s/).at(-1) ?? ''
  return find(after, false) ?? find(before, true)
}

export function planPage(page: StoryPage, cast?: Cast): Step[] {
  const steps: Step[] = []
  page.segments.forEach((s, seg) => {
    const voice = s.voice && s.voice in VOICE_STYLE ? s.voice : s.act ? 'hype' : 'narrator'
    let from = 0
    if (s.text.trim())
      for (const text of chunkText(s.text)) {
        const at = s.text.indexOf(text, from)
        from = at + text.length
        const speak = (t: string, v: string, a: number, style?: Style) => {
          const say = phonetic(t)
          steps.push({ kind: 'speak', text: t, voice: v, seg, at: a, ...(say !== t && { say }), ...(style && { style }) })
        }
        if (voice !== 'narrator' && voice !== 'hype') speak(text, voice, at)
        else for (const [t, off, q] of quoteParts(text)) speak(t, q ? 'quote' : voice, at + off, q ? speaker(text, off, off + t.length, cast) : undefined)
      }
    for (const cue of s.sfx) steps.push({ kind: 'sfx', cue })
    if (s.act) steps.push({ kind: 'pause', ms: ACT_MS, seg })
  })
  const t = page.choices.map((c) => c.text.replace(/🎒\s*/u, ''))
  if (t.length) {
    const list = t.length === 1 ? t[0] : t.length === 2 ? `${t[0]}, or ${t[1]}` : `${t.slice(0, -1).join(', ')}, or ${t.at(-1)}`
    steps.push({ kind: 'speak', text: `${page.ask ?? 'Will you:'} ${list}?`, voice: 'narrator' })
  }
  return steps
}
