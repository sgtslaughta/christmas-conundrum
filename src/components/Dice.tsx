import { useEffect, useReducer, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { Roll } from '../types'
import { dicePhase } from './dicePhase'
import { playSfx } from '../audio/sfx'

const STAT = { bravery: '🛡️', cheer: '✨', cleverness: '🧠' } as const

// Pip positions on a 3×3 grid (cells 0–8), per face. Drawn pips, not a numeral: Cinzel's "1" reads as "I".
const PIPS: Record<number, number[]> = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }
const Face = ({ n }: { n: number }) => (
  <span className="grid h-9 w-9 grid-cols-3 grid-rows-3 place-items-center">
    {Array.from({ length: 9 }, (_, i) => (
      <span key={i} className={PIPS[n]?.includes(i) ? 'h-2 w-2 rounded-full bg-berry shadow-[inset_0_1px_1px_rgb(0_0_0/0.35)]' : ''} />
    ))}
  </span>
)

const played = new Set<string>()
export const resetDice = () => played.clear()

/** Tumbles ~800 ms once `active` first becomes true, ending on the rolled value. */
export default function Dice({ roll, active }: { roll: Roll; active: boolean }) {
  const reduced = useReducedMotion()
  const [phase, dispatch] = useReducer(dicePhase, undefined, () => (played.has(roll.id) ? 'done' : 'idle'))
  const [face, setFace] = useState(roll.value)

  // Start once when first active.
  useEffect(() => {
    if (!active || phase !== 'idle') return
    played.add(roll.id)
    dispatch(reduced ? 'skip' : 'start')
  }, [active, phase, reduced, roll.id])

  // Timers live only while rolling; phase changing to 'done' is the sole cleanup trigger.
  useEffect(() => {
    if (phase !== 'rolling') return
    void playSfx('dice-roll')
    const tick = setInterval(() => setFace(1 + Math.floor(Math.random() * 6)), 90)
    const end = setTimeout(() => dispatch('finish'), 800)
    return () => {
      clearInterval(tick)
      clearTimeout(end)
    }
  }, [phase])

  return (
    <div className="my-3 flex items-center gap-3">
      <motion.span
        className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-gilt bg-[#fffaf0] text-2xl shadow-[0_4px_8px_-2px_rgb(80_50_10/0.4)]"
        animate={phase === 'rolling' ? { rotate: [0, 180, 360, 540, 720], scale: [1, 1.2, 1] } : { rotate: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        aria-hidden={phase === 'rolling'}
        role="img"
        aria-label={`Rolled ${roll.value}`}
      >
        {/* Done always shows the real value: a stray shuffle tick can land after the roll ends. */}
        {phase === 'idle' ? '🎲' : <Face n={phase === 'done' ? roll.value : face} />}
      </motion.span>
      <span className="text-sm leading-tight">
        <span className="block capitalize">
          <span aria-hidden="true">{STAT[roll.stat]}</span> {roll.stat} roll
        </span>
        {phase === 'done' && (
          <span className="flex flex-col">
            {roll.bonus !== undefined && roll.target !== undefined && (
              // The maths, so kids see their power counted: 🎲 3 + 🧠 4 = 7 (needed 7)
              <span className="text-sm tabular-nums" aria-label={`Rolled ${roll.value} plus ${roll.stat} ${roll.bonus} makes ${roll.value + roll.bonus}. Needed ${roll.target}.`}>
                <span aria-hidden="true">
                  🎲 {roll.value} + {STAT[roll.stat]} {roll.bonus} = <strong>{roll.value + roll.bonus}</strong>
                  <span className="text-ink/60"> (needed {roll.target})</span>
                </span>
              </span>
            )}
            <strong role="status" className={`pop self-start font-display text-base ${roll.success ? 'text-holly' : 'text-berry'}`}>
              {roll.success ? 'It worked!' : 'Not quite, but what a try!'}
            </strong>
          </span>
        )}
      </span>
    </div>
  )
}
