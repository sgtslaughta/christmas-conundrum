export interface VoiceInfo { name: string; lang: string }

import type { Person, Sidekick } from '../types'

/** male: read with a male system voice when the device has one (pitch alone can't make Santa deep). */
export interface Style { pitch: number; rate: number; male?: boolean; /** Kokoro voice id when the neural narrator is on. */ kokoro?: string }

export const VOICE_STYLE: Record<string, Style> = {
  // A touch quick and bright: storytelling, not reading a list.
  narrator: { pitch: 1.06, rate: 1.02, kokoro: 'af_heart' },
  // Action calls ("Everyone shout HELLO SANTA!"): same storyteller, revved up, like a cheerleader.
  hype: { pitch: 1.25, rate: 1.18, kokoro: 'af_heart' },
  /** Quoted dialogue with no known speaker: a lifted, livelier read so speech stands apart from telling. */
  quote: { pitch: 1.15, rate: 0.98, kokoro: 'bf_lily' },
  // Warm, deep grandad, not a giant: natural voice drops only ~10% (playback 0.9), pace near normal.
  santa: { pitch: 0.75, rate: 0.9, male: true, kokoro: 'bm_george' },
  elf: { pitch: 1.8, rate: 1.25, kokoro: 'af_sky' },
  reindeer: { pitch: 0.7, rate: 0.85, male: true, kokoro: 'bm_lewis' },
  yeti: { pitch: 0.2, rate: 0.68, male: true, kokoro: 'am_onyx' },
  accountant: { pitch: 1.2, rate: 1.25, male: true, kokoro: 'bm_daniel' },
  goose: { pitch: 2, rate: 1.35, kokoro: 'af_nicole' },
}

const AGE_STYLE: Record<string, Style> = {
  'little-kid': { pitch: 1.75, rate: 1.05, kokoro: 'af_heart' },
  'big-kid': { pitch: 1.5, rate: 1.02, kokoro: 'af_heart' },
  teen: { pitch: 1.2, rate: 1, kokoro: 'bf_alice' },
  adult: { pitch: 1, rate: 0.95, kokoro: 'bf_isabella' },
  grandparent: { pitch: 0.85, rate: 0.82, kokoro: 'bf_isabella' },
}
const PET_STYLE: Record<string, Style> = {
  dog: { pitch: 1.3, rate: 1.15, kokoro: 'am_puck' },
  cat: { pitch: 1.45, rate: 0.9, kokoro: 'af_nova' },
  mouse: { pitch: 2, rate: 1.3, kokoro: 'af_sky' },
}

/** A cast member's speaking voice, from their age (or pet type, young/old) and pronoun. */
export function castStyle(p: Person | Sidekick): Style {
  if ('kind' in p && p.kind === 'pet') {
    const s = PET_STYLE[p.petType] ?? PET_STYLE.dog
    return p.look === 1 ? { ...s, pitch: s.pitch * 0.8, rate: s.rate * 0.85 } : s
  }
  const s = AGE_STYLE[p.age] ?? AGE_STYLE.adult
  const grown = p.age === 'adult' || p.age === 'grandparent' || p.age === 'teen'
  // Grown-up "he" voices drop and use a male voice; "she" lifts a touch; kids stay as they are.
  if (grown && p.pronoun === 'he') return { pitch: s.pitch * 0.75, rate: s.rate, male: true, kokoro: p.age === 'grandparent' ? 'bm_fable' : p.age === 'teen' ? 'am_puck' : 'am_michael' }
  if (grown && p.pronoun === 'she') return { ...s, pitch: s.pitch * 1.1 }
  return s
}

const MALE = ['Google UK English Male', 'Daniel', 'George', 'Arthur', 'Ryan', 'Oliver', 'Thomas', 'Guy', 'David', 'Mark', 'Male']
/** Best male English voice, or undefined. */
export function pickMale<V extends VoiceInfo>(voices: V[]): V | undefined {
  for (const n of MALE) {
    const v = voices.find((x) => x.name.includes(n) && !/female/i.test(x.name))
    if (v) return v
  }
}

const PREFERRED = ['Google UK English Female', 'Sonia', 'Libby', 'Kate', 'Serena', 'Female']

export function pickVoice(voices: VoiceInfo[], saved?: string): string | null {
  if (saved && voices.some((v) => v.name === saved)) return saved
  const gb = voices.filter((v) => v.lang === 'en-GB')
  const pref = gb.find((v) => PREFERRED.some((p) => v.name.includes(p)))
  return (pref ?? gb[0] ?? voices[0])?.name ?? null
}
