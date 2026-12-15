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
const rnd = (a: number, b: number) => a + Math.random() * (b - a)
/** One struck bell: inharmonic partials (1, 2.76, 5.4) give a real metal ring instead of a beep. */
const bell = (f: number, at: number, dur: number, vol: number) =>
  [1, 2.76, 5.4].forEach((m, i) => tone(f * m, at, dur / (i + 1), { type: 'sine', vol: vol / (i + 1) }))

/** Each recipe returns its length in seconds. */
const RECIPES: Record<string, () => number> = {
  'page-turn': () => (noise(0, 0.28, { f: 900, to: 3500, q: 0.8, vol: 0.18 }), 0.3),
  'book-close': () => (noise(0, 0.22, { f: 400, to: 120, type: 'lowpass', vol: 0.6 }), tone(90, 0, 0.2, { vol: 0.35 }), 0.25),
  sparkle: () => ([0, 4, 7, 12, 16].forEach((s, i) => bell(C6 * 2 ** (s / 12), i * 0.06, 0.5, 0.06)), 0.7),
  'golden-chime': () => ([0, 4, 7, 12, 16, 19].forEach((s, i) => bell((C6 / 2) * 2 ** (s / 12), i * 0.09, 1.3, 0.1)), 1.6),
  'sleigh-bells': () => {
    // Shaken in a trotting rhythm: clusters of small bells, each slightly detuned.
    for (let beat = 0; beat < 6; beat++) for (let k = 0; k < 3; k++) bell(rnd(2400, 3400), beat * 0.15 + k * 0.018 + rnd(0, 0.01), 0.25, 0.035)
    return 1
  },
  'dice-roll': () => ([0, 0.07, 0.16, 0.22, 0.33, 0.41].forEach((t) => (noise(t, 0.04, { f: 2500, q: 3, vol: 0.35 }), tone(rnd(700, 1100), t, 0.03, { type: 'square', vol: 0.03 }))), 0.5),
  whoosh: () => (noise(0, 0.55, { f: 250, to: 2600, q: 1.2, vol: 0.4 }), noise(0.1, 0.4, { f: 600, to: 3600, q: 3, vol: 0.12 }), 0.55),
  crash: () => {
    // Thud, then a tumble of debris and a couple of tinny clanks, like a sleigh landing on a roof.
    tone(80, 0, 0.45, { vol: 0.5, to: 35 })
    noise(0, 0.6, { f: 1800, to: 150, type: 'lowpass', vol: 0.7 })
    for (let i = 0; i < 9; i++) noise(0.08 + i * rnd(0.05, 0.09), 0.06, { f: rnd(1500, 5000), q: 4, vol: rnd(0.15, 0.35) })
    ;[0.12, 0.3, 0.5].forEach((t) => tone(rnd(1400, 2600), t, 0.18, { type: 'square', vol: 0.03, to: rnd(900, 1300) }))
    return 0.9
  },
  raspberry: () => {
    // Lip flutter: fast irregular sawtooth pulses over breathy noise.
    for (let i = 0; i < 22; i++) tone(rnd(95, 135), i * 0.024, 0.03, { type: 'sawtooth', vol: 0.16 })
    noise(0, 0.55, { f: 350, q: 2, vol: 0.18 })
    return 0.56
  },
  'dog-bark': () => ([0, 0.22].forEach((t) => (tone(520, t, 0.14, { type: 'square', vol: 0.1, to: 260 }), noise(t, 0.1, { f: 900, q: 1, vol: 0.2 }))), 0.4),
  'reindeer-snort': () => ([0, 0.2].forEach((t, i) => (noise(t, 0.18, { f: 700 - i * 150, to: 220, q: 0.7, vol: 0.45 }), tone(110, t, 0.12, { type: 'sawtooth', vol: 0.05, to: 70 }))), 0.4),
  'santa-chuckle': () => ([0, 0.24, 0.48].forEach((t, i) => tone(160 - i * 12, t, 0.18, { type: 'triangle', vol: 0.25, to: 120 - i * 10 })), 0.7),
  /** Choice button: a soft wooden tap and a bright two-note "yes!". */
  choose: () => (noise(0, 0.05, { f: 1800, q: 2, vol: 0.25 }), bell(C6 * 0.75, 0.03, 0.35, 0.07), bell(C6, 0.1, 0.45, 0.07), 0.5),
  /** Present opening: paper rustle, ribbon pop, then a rising sparkle. */
  // Action cues for choices. ponytail: synth sketches; a real mp3 in public/sfx replaces any of them.
  ladder: () => ([0, 0.28, 0.56, 0.84].forEach((t, i) => (noise(t, 0.09, { f: 500 + i * 90, q: 4, vol: 0.4 }), tone(180 + i * 25, t, 0.08, { type: 'triangle', vol: 0.12 }))), 1),
  boing: () => (tone(110, 0, 0.5, { vol: 0.3, to: 520 }), tone(220, 0.02, 0.45, { type: 'triangle', vol: 0.08, to: 900 }), 0.55),
  wind: () => (noise(0, 1.4, { f: 300, to: 900, q: 2, vol: 0.35 }), noise(0.4, 1, { f: 1200, to: 500, q: 6, vol: 0.12 }), 1.4),
  honk: () => ([0, 0.3].forEach((t) => (tone(330, t, 0.22, { type: 'sawtooth', vol: 0.08, to: 300 }), tone(495, t, 0.22, { type: 'square', vol: 0.03, to: 440 }))), 0.55),
  clang: () => (bell(240, 0, 1.2, 0.18), noise(0, 0.05, { f: 3000, q: 1, vol: 0.4 }), 1.2),
  zap: () => {
    for (let i = 0; i < 6; i++) tone(rnd(800, 2400), i * 0.05, 0.05, { type: 'sawtooth', vol: 0.05, to: rnd(200, 600) })
    noise(0, 0.32, { f: 4000, q: 0.7, vol: 0.15 })
    return 0.4
  },
  munch: () => ([0, 0.18, 0.36].forEach((t) => noise(t, 0.1, { f: rnd(1500, 2500), q: 1.5, vol: 0.35 })), 0.5),
  ratchet: () => ([0, 0.08, 0.16, 0.24, 0.5, 0.58, 0.66].forEach((t) => noise(t, 0.03, { f: 3200, q: 6, vol: 0.4 })), 0.75),
  'slide-whistle': () => (tone(1400, 0, 0.7, { vol: 0.12, to: 300 }), 0.75),
  knock: () => ([0, 0.18, 0.36].forEach((t) => (noise(t, 0.06, { f: 300, q: 2, vol: 0.6 }), tone(120, t, 0.06, { vol: 0.2 }))), 0.5),
  unlock: () => (noise(0, 0.04, { f: 3500, q: 5, vol: 0.4 }), noise(0.16, 0.05, { f: 2000, q: 4, vol: 0.5 }), bell(C6 * 1.5, 0.26, 0.5, 0.05), 0.75),
  tiptoe: () => ([0, 0.3, 0.6, 0.9].forEach((t) => noise(t, 0.06, { f: 900, q: 1.2, vol: 0.12 })), 1),
  'tape-rip': () => (noise(0, 0.45, { f: 2200, to: 5000, q: 3, vol: 0.3 }), 0.5),
  thud: () => (tone(90, 0, 0.25, { vol: 0.45, to: 45 }), noise(0, 0.12, { f: 250, type: 'lowpass', vol: 0.5 }), 0.3),
  unwrap: () => {
    for (let i = 0; i < 5; i++) noise(i * 0.06, 0.08, { f: rnd(2500, 6000), q: 0.8, vol: 0.18 })
    tone(500, 0.32, 0.08, { vol: 0.2, to: 1400 })
    ;[0, 4, 7, 12, 16, 19, 24].forEach((s, i) => bell(C6 * 2 ** (s / 12), 0.4 + i * 0.05, 0.6, 0.06))
    return 1.1
  },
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
