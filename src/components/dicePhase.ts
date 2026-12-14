export type DicePhase = 'idle' | 'rolling' | 'done'
export type DiceEvent = 'start' | 'skip' | 'finish'

/** Pure phase machine for Dice: idle -> rolling -> done. Events out of order are ignored. */
export function dicePhase(phase: DicePhase, ev: DiceEvent): DicePhase {
  if (ev === 'start') return phase === 'idle' ? 'rolling' : phase
  if (ev === 'skip') return phase === 'idle' ? 'done' : phase
  return phase === 'rolling' ? 'done' : phase
}
