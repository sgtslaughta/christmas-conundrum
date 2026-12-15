import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react'
import { kokoroProgress, kokoroSlow, kokoroState, onKokoro } from '../audio/kokoro'
import { narratorWaiting, onNarratorWaiting, type Narrator } from '../audio/narrator'
import { isMuted, setMuted } from '../audio/sfx'

interface Props {
  narrator: Narrator
  mode: 'idle' | 'page' | 'all'
  onReadPage: () => void
  onReadAll: () => void
  onStop: () => void
  onNewCast: () => void
  onNewStory: () => void
  /** Page turning lives in the same dock: one place for every control. */
  page: number
  pages: number
  onFlip: (i: number) => void
  onEnd?: () => void
  satchel: ReactNode
}

// One stroke family (24px grid, 2px round strokes) so the toolbar reads as a set.
const PATHS = {
  speak: 'M4 9v6h4l5 4V5L8 9H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11',
  stop: 'M7 7h10v10H7z',
  book: 'M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5zM12 6v13',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16zM10 20.5a2 2 0 0 0 4 0',
  mute: 'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16zM4 4l16 16',
  pencil: 'M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3',
  shuffle: 'M3 7h3c4 0 6 10 10 10h4M3 17h3c1.6 0 2.8-1.6 3.9-3.6M14.1 9.6C15.2 7.6 16.4 7 18 7h2M17 4l3 3-3 3M17 14l3 3-3 3',
  back: 'M15 5l-7 7 7 7',
  next: 'M9 5l7 7-7 7',
}

function Btn({ icon, tip, onClick, live, disabled }: { icon: keyof typeof PATHS; tip: string; onClick: () => void; live?: boolean; disabled?: boolean }) {
  return (
    <button type="button" className={`tool${live ? ' live' : ''}`} data-tip={tip} aria-label={tip} onClick={onClick} disabled={disabled}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={PATHS[icon]} />
      </svg>
    </button>
  )
}

export default function Controls({ narrator, mode, onReadPage, onReadAll, onStop, onNewCast, onNewStory, page, pages, onFlip, onEnd, satchel }: Props) {
  const last = page >= pages - 1
  const slow = useSyncExternalStore(onKokoro, kokoroSlow)
  const waiting = useSyncExternalStore(onNarratorWaiting, narratorWaiting)
  const neural = useSyncExternalStore(onKokoro, () => (kokoroState() === 'loading' ? Math.round(kokoroProgress() * 100) : -1))
  const [muted, setM] = useState(isMuted)
  const [voices, setVoices] = useState(() => narrator.voices())
  const [voice, setVoice] = useState(() => narrator.voice())
  useEffect(
    () =>
      narrator.onVoicesChanged(() => {
        setVoices(narrator.voices())
        setVoice(narrator.voice())
      }),
    [narrator],
  )
  return (
    <div className="dock toolbar fixed inset-x-0 bottom-[max(0.5rem,env(safe-area-inset-bottom))] z-30 mx-auto flex w-fit max-w-[calc(100%-1rem)] items-center justify-center gap-1 rounded-full p-1.5" role="toolbar" aria-label="Story controls">
      <Btn icon="back" tip="Previous page" onClick={() => onFlip(page - 1)} disabled={page === 0} />
      <span className="dock-sep" aria-hidden="true" />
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
              className="tool-select max-sm:hidden"
              aria-label="Narrator voice"
              title="Narrator voice"
              value={voices.includes(voice) ? voice : ''}
              onChange={(e) => {
                setVoice(e.target.value)
                narrator.setVoice(e.target.value)
              }}
            >
              <option value="" disabled>Voice…</option>
              {narrator.voiceGroups().map(([g, names]) => names.length > 0 && (
                <optgroup key={g} label={g}>
                  {names.map((v) => <option key={v}>{v}</option>)}
                </optgroup>
              ))}
            </select>
          )}
          <span className="dock-sep" aria-hidden="true" />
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
      {satchel}
      <Btn icon="shuffle" tip="New story, same cast" onClick={onNewStory} />
      <Btn icon="pencil" tip="Change the cast" onClick={onNewCast} />
      {slow && (
        <span className="fade-note px-1 font-display text-xs whitespace-nowrap text-ink/70" role="status">
          Using the device voice: faster here
        </span>
      )}
      {neural >= 0 && (
        <span className="voice-wait" role="status" title="Downloading the storyteller's voice (first time only)">
          <Dots /> Warming up voice… {neural}%
        </span>
      )}
      {neural < 0 && waiting && (
        <span className="voice-wait" role="status">
          <Dots /> Getting ready…
        </span>
      )}
      <span className="dock-sep" aria-hidden="true" />
      <span className="min-w-10 text-center font-display text-sm text-ink/70 tabular-nums max-sm:hidden" aria-live="polite">
        {page + 1}
      </span>
      {onEnd && last ? (
        <button type="button" className="btn-gilt the-end pop !px-4 !py-2 text-sm" onClick={onEnd}>
          The End <span aria-hidden="true">✦</span>
        </button>
      ) : (
        <Btn icon="next" tip="Next page" onClick={() => onFlip(page + 1)} disabled={last} />
      )}
    </div>
  )
}

/** Three bouncing dots, like someone about to speak. */
const Dots = () => (
  <span className="dots" aria-hidden="true">
    <i />
    <i />
    <i />
  </span>
)
