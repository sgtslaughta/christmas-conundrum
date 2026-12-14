import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

test('ink compiles to story.json', () => {
  execSync('node scripts/compile-ink.mjs', { stdio: 'pipe' })
  const json = JSON.parse(readFileSync('src/story/story.json', 'utf8'))
  expect(json.inkVersion).toBeTypeOf('number')
})
