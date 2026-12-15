import { useSpoken } from '../audio/cursor'
import { useCast } from '../cast/CastContext'
import { ACT_MS } from '../audio/plan'
import { VOICE_STYLE } from '../audio/voice'
import { curly } from '../text'
import type { Segment } from '../types'

/** Shouted sound words ("KA-RRRRASH!", "WHUMP-CRASH-KA-BOING!") get the comic-book treatment. */
const BOOM = /^[A-Z][A-Z-]{3,}[!?]*$/

/** Char ranges in `text` holding words the family typed in (names, ad-libs), so kids spot "their" words. */
function useMine(text: string): [number, number][] {
  const setup = useCast()
  if (!setup) return []
  const { hero, sidekick, grownup } = setup.cast
  const words = [hero.name, sidekick.name, grownup.name, grownup.label, ...Object.values(setup.adlibs)]
    .map((w) => w.trim())
    .filter((w) => w.length > 1)
    .sort((a, b) => b.length - a.length) // longest first: "Aunt Hazel" before "Hazel"
  if (!words.length) return []
  const esc = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')
  return [...text.matchAll(new RegExp(`(?<![\\p{L}])(?:${esc})(?![\\p{L}])`, 'giu'))].map((m) => [m.index, m.index + m[0].length])
}

/**
 * Segment text as word spans; the word narration is on glows (see audio/cursor).
 * Offsets index the raw text; curly() swaps quotes 1:1, so they stay valid.
 */
function Words({ text, page, seg }: { text: string; page: number; seg: number }) {
  const char = useSpoken(page, seg)
  const mine = useMine(text)
  let at = 0
  return text.split(/(\s+)/).map((tok, i) => {
    const start = at
    at += tok.length
    if (!tok.trim()) return tok
    const on = char >= start && char < at + 1
    const boom = BOOM.test(tok)
    const adlib = mine.some(([a, b]) => start < b && at > a)
    return (
      <span key={i} className={`w${on ? ' on' : ''}${boom ? ' boom' : ''}${adlib ? ' adlib' : ''}`} style={boom ? { animationDelay: `${(i % 5) * 0.08}s` } : undefined}>
        {curly(tok)}
      </span>
    )
  })
}

/** Join-in moment: its own card, a waving hand, and a countdown bar while the narrator waits. */
function JoinIn({ s, page, seg }: { s: Segment; page: number; seg: number }) {
  const waiting = useSpoken(page, seg) === -2
  return (
    <div className={`join-in my-3 ${waiting ? 'waiting' : ''}`}>
      <p className="mb-1 flex items-center gap-2 font-display text-[0.8em] font-bold tracking-wide text-gilt">
        <span className="wave" aria-hidden="true">✋</span>
        {waiting ? 'Your turn!' : 'Join in!'}
      </p>
      <p className="m-0 text-[1.1em] leading-snug font-bold text-parchment">
        <Words text={s.text} page={page} seg={seg} />
      </p>
      {waiting && <span className="countdown" style={{ animationDuration: `${ACT_MS}ms` }} aria-hidden="true" />}
    </div>
  )
}

export function Para({ s, seg, page, first }: { s: Segment; seg: number; page: number; first: boolean }) {
  if (s.act) return <JoinIn s={s} page={page} seg={seg} />
  const italic = s.voice && s.voice in VOICE_STYLE && s.voice !== 'narrator'
  return (
    <p className={`${first ? 'dropcap' : ''} mb-[0.5em] ${italic ? 'italic' : ''}`}>
      <Words text={s.text} page={page} seg={seg} />
    </p>
  )
}

/** Santa's lines on the letter page, laid out as the letter itself, sealed in wax. */
export function Letter({ lines, page }: { lines: [Segment, number][]; page: number }) {
  return (
    <blockquote className="letter relative mx-1 my-3 rotate-[-0.6deg] px-5 pt-4 pb-6 italic">
      {lines.map(([s, seg]) =>
        s.text.trim() === 'Santa Claus' ? (
          <p key={seg} className="signature">Santa Claus</p>
        ) : (
          <p key={seg} className="mb-1.5">
            <Words text={s.text} page={page} seg={seg} />
          </p>
        ),
      )}
      <span className="seal" aria-hidden="true">S</span>
    </blockquote>
  )
}
