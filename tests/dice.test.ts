import { expect, test } from 'vitest'
import { dicePhase } from '../src/components/dicePhase'

test('dice phase: idle -> rolling -> done, never stuck', () => {
  expect(dicePhase('idle', 'start')).toBe('rolling')
  // re-running start while rolling must not reset anything (the old stuck bug)
  expect(dicePhase('rolling', 'start')).toBe('rolling')
  expect(dicePhase('rolling', 'finish')).toBe('done')
  expect(dicePhase('done', 'start')).toBe('done')
  expect(dicePhase('idle', 'skip')).toBe('done')
  expect(dicePhase('idle', 'finish')).toBe('idle')
})
