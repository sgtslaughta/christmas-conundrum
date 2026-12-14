import { useEffect, useState } from 'react'
import type { Narrator } from '../audio/narrator'
import { isMuted, setMuted } from '../audio/sfx'

interface Props {
  narrator: Narrator
  mode: 'idle' | 'page' | 'all'
  onReadPage: () => void
  onReadAll: () => void
  onStop: () => void
  onNewCast: () => void
}

const btn = 'rounded-md border-2 border-gilt bg-parchment/90 px-3 py-1 text-lg focus-visible:outline-3 focus-visible:outline-gilt disabled:opacity-50'

export default function Controls({ narrator, mode, onReadPage, onReadAll, onStop, onNewCast }: Props) {
  const [muted, setM] = useState(isMuted)
  const [voices, setVoices] = useState(() => narrator.voices())
  const [voice, setVoice] = useState(() => {
    try {
      return localStorage.getItem('cc.voice') ?? ''
    } catch {
      return ''
    }
  })
  useEffect(() => narrator.onVoicesChanged(() => setVoices(narrator.voices())), [narrator])
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 p-2" role="toolbar" aria-label="Story controls">
      {narrator.supported && (
        <>
          <button type="button" className={btn} onClick={onReadPage} disabled={mode === 'page'} aria-label="Read this page aloud">🔊</button>
          <button type="button" className={btn} onClick={onStop} disabled={mode === 'idle'} aria-label="Stop reading">⏹</button>
          <button type="button" className={btn} onClick={onReadAll} disabled={mode === 'all'} aria-label="Read whole story">📖</button>
          {voices.length > 0 && (
            <select
              className="field !w-auto max-w-44"
              aria-label="Narrator voice"
              value={voices.includes(voice) ? voice : ''}
              onChange={(e) => {
                setVoice(e.target.value)
                narrator.setVoice(e.target.value)
              }}
            >
              <option value="" disabled>Voice…</option>
              {voices.map((v) => <option key={v}>{v}</option>)}
            </select>
          )}
        </>
      )}
      <button
        type="button"
        className={btn}
        aria-pressed={muted}
        aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
        onClick={() => {
          setMuted(!muted)
          setM(!muted)
        }}
      >
        {muted ? '🔇' : '🔔'}
      </button>
      <button type="button" className={btn} onClick={onNewCast} aria-label="New cast">✏️</button>
    </div>
  )
}
