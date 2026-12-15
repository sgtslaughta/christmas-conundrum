// Web Audio stand-ins for every sfx cue, used when public/sfx/<cue>.mp3 is missing or fails.
// ponytail: tiny tone/noise recipes, no assets. Drop a real CC0 mp3 in public/sfx and it wins.

let ctx: AudioContext | undefined
const ac = () => (ctx ??= new AudioContext())

interface ToneOpts { type?: OscillatorType; vol?: number; to?: number }
function tone(f: number, at: number, dur: number, { type = 'sine', vol = 0.2, to = f }: ToneOpts = {}) {
  const c = ac()
  const o = c.createOscillator()
  const g = c.createGain()
  const t = c.currentTime + at
  o.type = type
  o.frequency.setValueAtTime(f, t)
  o.frequency.exponentialRampToValueAtTime(to, t + dur)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(c.destination)
  o.start(t)
  o.stop(t + dur + 0.02)
}

interface NoiseOpts { f?: number; to?: number; q?: number; vol?: number; type?: BiquadFilterType }
function noise(at: number, dur: number, { f = 1200, to, q = 1, vol = 0.3, type = 'bandpass' }: NoiseOpts = {}) {
  const c = ac()
  const buf = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  const src = c.createBufferSource()
  const flt = c.createBiquadFilter()
  const g = c.createGain()
  const t = c.currentTime + at
  src.buffer = buf
  flt.type = type
  flt.Q.value = q
  flt.frequency.setValueAtTime(f, t)
  flt.frequency.exponentialRampToValueAtTime(to ?? f, t + dur)
  g.gain.setValueAtTime(vol, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  src.connect(flt).connect(g).connect(c.destination)
  src.start(t)
}

const C6 = 1047
/** Each recipe returns its length in seconds. */
const RECIPES: Record<string, () => number> = {
  'page-turn': () => (noise(0, 0.28, { f: 900, to: 3500, q: 0.8, vol: 0.18 }), 0.3),
  'book-close': () => (noise(0, 0.22, { f: 400, to: 120, type: 'lowpass', vol: 0.6 }), tone(90, 0, 0.2, { vol: 0.35 }), 0.25),
  sparkle: () => ([0, 4, 7, 12, 16].forEach((s, i) => tone(C6 * 2 ** (s / 12), i * 0.06, 0.35, { vol: 0.08 })), 0.6),
  'golden-chime': () => ([0, 4, 7, 12, 16, 19].forEach((s, i) => tone((C6 / 2) * 2 ** (s / 12), i * 0.09, 1.1, { type: 'triangle', vol: 0.12 })), 1.5),
  'sleigh-bells': () => {
    for (let i = 0; i < 14; i++) tone(2600 + Math.random() * 1400, i * 0.055 + Math.random() * 0.02, 0.12, { vol: 0.05 })
    return 0.9
  },
  'dice-roll': () => ([0, 0.07, 0.16, 0.22, 0.33, 0.41].forEach((t) => noise(t, 0.04, { f: 2500, q: 3, vol: 0.35 })), 0.5),
  whoosh: () => (noise(0, 0.5, { f: 300, to: 2400, q: 1.5, vol: 0.35 }), 0.5),
  crash: () => (noise(0, 0.7, { f: 2000, to: 200, type: 'lowpass', vol: 0.7 }), tone(70, 0, 0.4, { vol: 0.4, to: 40 }), 0.7),
  raspberry: () => (tone(110, 0, 0.5, { type: 'sawtooth', vol: 0.15, to: 80 }), noise(0, 0.5, { f: 300, q: 4, vol: 0.2 }), 0.5),
  'dog-bark': () => ([0, 0.22].forEach((t) => tone(480, t, 0.14, { type: 'square', vol: 0.12, to: 260 })), 0.4),
  'reindeer-snort': () => ([0, 0.18].forEach((t) => noise(t, 0.16, { f: 600, to: 250, q: 0.7, vol: 0.4 })), 0.35),
  'santa-chuckle': () => ([0, 0.24, 0.48].forEach((t) => tone(150, t, 0.18, { type: 'triangle', vol: 0.25, to: 120 })), 0.7),
}

/** Plays the synthesized cue; resolves when it has finished. Unknown cue or no Web Audio: resolves at once. */
export function synthSfx(cue: string): Promise<void> {
  const r = RECIPES[cue]
  if (!r || typeof AudioContext === 'undefined') return Promise.resolve()
  try {
    void ac().resume()
    const secs = r()
    return new Promise((res) => setTimeout(res, secs * 1000))
  } catch {
    return Promise.resolve()
  }
}

export const SYNTH_CUES = Object.keys(RECIPES)
