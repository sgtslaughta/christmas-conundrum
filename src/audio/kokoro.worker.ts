// One Kokoro instance off the main thread. Several of these run in parallel (see kokoro.ts); each renders one
// line at a time, and the app hands the next line to whichever is free.
import { KokoroTTS } from 'kokoro-js'

let tts: Promise<KokoroTTS> | undefined

type Msg = { type: 'load'; device: 'webgpu' | 'wasm' } | { type: 'say'; id: number; text: string; voice: string; speed: number }

self.onmessage = async (e: MessageEvent<Msg>) => {
  const m = e.data
  if (m.type === 'load') {
    tts ??= KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', {
      // WebGPU wants fp32 (~330MB) and is many times faster; WASM gets the small q8 model (~86MB).
      dtype: m.device === 'webgpu' ? 'fp32' : 'q8',
      device: m.device,
      progress_callback: (p) => {
        if (p.status === 'progress') self.postMessage({ type: 'progress', file: p.file, loaded: p.loaded, total: p.total })
      },
    })
    try {
      await tts
      self.postMessage({ type: 'ready' })
    } catch (err) {
      tts = undefined
      self.postMessage({ type: 'failed', error: String(err) })
    }
    return
  }
  try {
    const t0 = performance.now()
    const raw = await (await tts!).generate(m.text, { voice: m.voice as never, speed: m.speed })
    const audio = raw.audio as Float32Array
    self.postMessage({ type: 'audio', id: m.id, audio, rate: raw.sampling_rate, ms: performance.now() - t0 }, { transfer: [audio.buffer] })
  } catch {
    self.postMessage({ type: 'audio', id: m.id, audio: null, rate: 0 })
  }
}
