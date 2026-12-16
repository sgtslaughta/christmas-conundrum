import { motion, useReducedMotion } from 'motion/react'
import endings from '../data/endings.json'
import map from '../data/storyMap.json'

const GOLD = '#c9a227'
const INK = '#f4e9d0'
const TOP = 14
const SPAN = 78
// Five fork columns, then the endings column.
const COLS = [...map.columns.map((c) => ({ title: c.title, ids: c.options.map(([id]) => id), labels: c.options.map(([, l]) => l) })),
  { title: 'Ending', ids: endings.map((e) => e.id), labels: endings.map(() => '') }]
const colX = (c: number) => 9 + c * 19.5
const rowY = (i: number, n: number) => TOP + ((i + 0.5) * SPAN) / n

function star(x: number, y: number, r: number): string {
  return Array.from({ length: 10 }, (_, k) => {
    const a = (Math.PI / 5) * k - Math.PI / 2
    const d = k % 2 ? r * 0.45 : r
    return `${(x + d * Math.cos(a)).toFixed(2)},${(y + d * Math.sin(a)).toFixed(2)}`
  }).join(' ')
}

/** Fork map: every branch of the story drawn faintly, this reading's trail lit in gold. */
export default function StoryMap({ path }: { path: string[] }) {
  const still = useReducedMotion()
  const at = COLS.map((col, c) => col.ids.indexOf(path[c] ?? ''))
  const trail = at.flatMap((i, c) => (i < 0 ? [] : [`${colX(c)},${rowY(i, COLS[c].ids.length)}`]))
  const names = at.flatMap((i, c) => (i < 0 ? [] : [COLS[c].labels[i] || endings[i].title]))
  return (
    <svg viewBox="0 0 120 96" role="img" aria-label={`Story map: your trail went ${names.join(', then ') || 'nowhere yet'}.`} className="mx-auto h-auto max-h-[42dvh] w-full max-w-xl">
      <defs>
        <filter id="fog" x="-2" y="-2" width="5" height="5"><feGaussianBlur stdDeviation="0.5" /></filter>
      </defs>
      {/* every possible fork, faint */}
      <g stroke={INK} strokeWidth={0.25} opacity={0.14}>
        {COLS.slice(1).flatMap((col, k) =>
          COLS[k].ids.flatMap((_, a) => col.ids.map((_, b) => (
            <line key={`${k}-${a}-${b}`} x1={colX(k)} y1={rowY(a, COLS[k].ids.length)} x2={colX(k + 1)} y2={rowY(b, col.ids.length)} />
          ))),
        )}
      </g>
      {trail.length > 1 && (
        <motion.polyline
          points={trail.join(' ')} fill="none" stroke={GOLD} strokeWidth={1.1} strokeLinejoin="round" strokeLinecap="round"
          initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.4 }}
        />
      )}
      {COLS.map((col, c) => (
        <g key={col.title}>
          <text x={colX(c)} y={7} textAnchor="middle" fontSize={2.7} fill={INK} opacity={0.75} fontFamily="var(--font-display)">{col.title}</text>
          {col.ids.map((id, i) => {
            const on = at[c] === i
            const y = rowY(i, col.ids.length)
            const ending = c === COLS.length - 1
            return (
              <g key={id} opacity={on ? 1 : 0.35} filter={on ? undefined : 'url(#fog)'}>
                {ending
                  ? <polygon points={star(colX(c), y, on ? 3.2 : 1.6)} fill={on ? GOLD : INK} />
                  : <circle cx={colX(c)} cy={y} r={on ? 2.2 : 1.3} fill={on ? GOLD : INK} stroke="#3b2a1a" strokeWidth={0.3} />}
                {on && !ending && (
                  <text x={colX(c)} y={y + 5.4} textAnchor="middle" fontSize={2.6} fill={INK} stroke="#1c2a1a" strokeWidth={0.9} paintOrder="stroke" fontFamily="var(--font-display)">{col.labels[i]}</text>
                )}
              </g>
            )
          })}
        </g>
      ))}
    </svg>
  )
}
