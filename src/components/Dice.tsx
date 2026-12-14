import { useEffect, useReducer, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { Roll } from '../types'
import { dicePhase } from './dicePhase'

const STAT = { bravery: '🛡️', cheer: '✨', cleverness: '🧠' } as const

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
    const tick = setInterval(() => setFace(1 + Math.floor(Math.random() * 6)), 90)
    const end = setTimeout(() => {
      setFace(roll.value)
      dispatch('finish')
    }, 800)
    return () => {
      clearInterval(tick)
      clearTimeout(end)
    }
  }, [phase, roll.value])

  return (
    <div className="my-3 flex items-center gap-3">
      <motion.span
        className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-gilt bg-white/70 font-display text-2xl font-bold shadow"
        animate={phase === 'rolling' ? { rotate: [0, 180, 360, 540, 720], scale: [1, 1.2, 1] } : { rotate: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        aria-hidden={phase === 'rolling'}
        aria-label={`Rolled ${roll.value}`}
      >
        {phase === 'idle' ? '🎲' : face}
      </motion.span>
      <span className="text-sm">
        <span aria-hidden="true">{STAT[roll.stat]}</span> {roll.stat}
        {phase === 'done' && (
          <strong role="status" className={`ml-2 font-display ${roll.success ? 'text-holly' : 'text-berry'}`}>
            {roll.success ? 'Success!' : 'Oops!'}
          </strong>
        )}
      </span>
    </div>
  )
}
