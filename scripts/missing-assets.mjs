// Lists art/sfx ids with no file in public/. Always exits 0.
import fs from 'node:fs'
const read = (f) => JSON.parse(fs.readFileSync(new URL(`../src/data/${f}.json`, import.meta.url), 'utf8'))
const has = (p) => fs.existsSync(new URL(`../public/${p}`, import.meta.url))
const art = read('images').filter((i) => !has(`art/${i.id}.webp`)).map((i) => i.id)
const sfx = read('sfx').filter((s) => !has(`sfx/${s.file}`)).map((s) => s.file)
console.log(`Missing art (${art.length}):\n${art.join('\n') || '-'}`)
console.log(`\nMissing sfx (${sfx.length}):\n${sfx.join('\n') || '-'}`)
