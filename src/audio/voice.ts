export interface VoiceInfo { name: string; lang: string }

export const VOICE_STYLE: Record<string, { pitch: number; rate: number }> = {
  narrator: { pitch: 1, rate: 0.9 },
  santa: { pitch: 0.6, rate: 0.8 },
  elf: { pitch: 1.6, rate: 1.15 },
  reindeer: { pitch: 0.8, rate: 0.85 },
  yeti: { pitch: 0.5, rate: 0.75 },
  accountant: { pitch: 1.1, rate: 1.2 },
  goose: { pitch: 1.8, rate: 1.3 },
}

const PREFERRED = ['Google UK English Female', 'Sonia', 'Libby', 'Kate', 'Serena', 'Female']

export function pickVoice(voices: VoiceInfo[], saved?: string): string | null {
  if (saved && voices.some((v) => v.name === saved)) return saved
  const gb = voices.filter((v) => v.lang === 'en-GB')
  const pref = gb.find((v) => PREFERRED.some((p) => v.name.includes(p)))
  return (pref ?? gb[0] ?? voices[0])?.name ?? null
}
