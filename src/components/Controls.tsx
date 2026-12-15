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

// One stroke family (24px grid, 2px round strokes) so the toolbar reads as a set.
const PATHS = {
  speak: 'M4 9v6h4l5 4V5L8 9H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11',
  stop: 'M7 7h10v10H7z',
  book: 'M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5zM12 6v13',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16zM10 20.5a2 2 0 0 0 4 0',
  mute: 'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16zM4 4l16 16',
  pencil: 'M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3',
}

function Btn({ icon, tip, onClick, live }: { icon: keyof typeof PATHS; tip: string; onClick: () => void; live?: boolean }) {
  return (
    <button type="button" className={`tool${live ? ' live' : ''}`} data-tip={tip} aria-label={tip} onClick={onClick}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={PATHS[icon]} />
      </svg>
    </button>
  )
}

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
    <div className="toolbar sticky top-2 z-30 mx-auto mb-3 flex w-fit max-w-full items-center justify-center gap-1 rounded-full p-1.5 max-[899px]:ms-2 max-[899px]:me-auto max-[899px]:max-w-[calc(100%-5.5rem)]" role="toolbar" aria-label="Story controls">
      {narrator.supported && (
        <>
          {mode === 'idle' ? (
            <>
              <Btn icon="speak" tip="Read this page aloud" onClick={onReadPage} />
              <Btn icon="book" tip="Read the whole story" onClick={onReadAll} />
            </>
          ) : (
            <Btn icon="stop" tip="Stop reading" onClick={onStop} live />
          )}
          {voices.length > 0 && (
            <select
              className="tool-select"
              aria-label="Narrator voice"
              title="Narrator voice"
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
          <span className="mx-1 h-6 w-px bg-gilt/50" aria-hidden="true" />
        </>
      )}
      <Btn
        icon={muted ? 'mute' : 'bell'}
        tip={muted ? 'Turn sound effects on' : 'Turn sound effects off'}
        onClick={() => {
          setMuted(!muted)
          setM(!muted)
        }}
      />
      <Btn icon="pencil" tip="Change the cast" onClick={onNewCast} />
    </div>
  )
}
