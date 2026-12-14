import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { Compiler, CompilerOptions } from 'inkjs/full'
import { PosixFileHandler } from 'inkjs/compiler/FileHandler/PosixFileHandler'

const errors = []
const warnings = []
const errorHandler = (msg, type) => (type === 1 ? warnings : errors).push(msg)
const src = readFileSync('story/main.ink', 'utf8').replace(/^\uFEFF/, '')
const options = new CompilerOptions(null, [], false, errorHandler, new PosixFileHandler('story/'))
let json
try {
  json = new Compiler(src, options).Compile().ToJson()
} catch (e) {
  errors.push(String(e))
}
warnings.forEach((w) => console.warn(w))
if (errors.length) {
  errors.forEach((e) => console.error(e))
  process.exit(1)
}
mkdirSync('src/story', { recursive: true })
writeFileSync('src/story/story.json', json)
console.log('ink: compiled src/story/story.json')
