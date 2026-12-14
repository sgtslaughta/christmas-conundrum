# The Christmas Conundrum Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Static GitHub Pages React storybook: adlib cast form → seeded, branching Ink story with satchel/stats/dice → page-flip book with narration, sfx, endings collection, print keepsake.

**Architecture:** `.ink` sources compiled to JSON by a Node script before dev/build/test. A pure-TS engine (`createEngine`) wraps `inkjs`, turns Ink output + tags into `StoryPage[]`. React UI renders pages in `react-pageflip`; narration/sfx are small browser modules. All state in React (`useReducer`) + `localStorage`. No backend.

**Tech Stack:** Vite, React 19, TypeScript, Tailwind v4 (`@tailwindcss/vite`), `motion` (`motion/react`), `react-pageflip`, `inkjs`, Vitest, `@fontsource/im-fell-english`, `@fontsource/cinzel-decorative`.

**Spec:** `docs/superpowers/specs/2026-12-14-christmas-conundrum-design.md` (read it first; §7.13 role-play, §7.14 clarifications).

## Global Constraints

- Every source file < 500 lines. Ink chapters split per file.
- Vite `base: '/christmas-conundrum/'`. Asset URLs via `import.meta.env.BASE_URL`.
- Conventional commits; end each commit message with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- `npm run check` (= lint + typecheck + test + build) must pass before every commit.
- No backend, no API keys, no router, no state library, no PDF library, no music.
- Prompts never name brands ("Disney", etc.) or trademarked characters (no "Rudolph"; Night-Before-Christmas reindeer names OK).
- Content family-friendly for ages 4–9 with adult winks.
- Missing `public/art/*.webp` or `public/sfx/*.mp3` must never break the app.
- `localStorage` keys: `cc.setup`, `cc.voice`, `cc.muted`, `cc.endings`.
- Style anchor string (verbatim, prefix of every image prompt): `golden-age fairy-tale storybook illustration, gouache and watercolor, warm candlelit palette, soft vignette, ornate gilded border feel`.

## Review Focus

1. Pronoun "they" grammar — `{hero_They} {hero_are} brave` must read correctly for he/she/they. Test in Task 3.
2. Very long or emoji names / empty optional adlibs — empty adlib falls back to a random pool value; names trimmed, max 24 chars. Test in Task 3.
3. Corrupted / old share-link hash — `decodeSetup` returns `null`, app shows the form, never crashes. Test in Task 3.
4. No `speechSynthesis` or zero voices (Firefox Linux, iOS before voiceschanged) — narration button hidden/disabled, no throw. Test in Task 12.
5. Same seed + setup → identical pages (link replay). Test in Task 4.

## Shared Types (Task 3 creates; everyone imports from `src/types.ts`)

```ts
export type AgeBracket = 'little-kid' | 'big-kid' | 'teen' | 'adult' | 'grandparent'
export type Pronoun = 'he' | 'she' | 'they'
export type PetType = 'dog' | 'cat' | 'hamster' | 'goat' | 'parrot' | 'guinea-pig'
export type Role = 'hero' | 'sidekick' | 'grownup'
export type StatName = 'bravery' | 'cheer' | 'cleverness'
export interface Person { name: string; age: AgeBracket; pronoun: Pronoun; startItem: number }
export interface Sidekick extends Person { kind: 'person' | 'pet'; petType: PetType }
export interface Grownup extends Person { label: string }
export interface Cast { hero: Person; sidekick: Sidekick; grownup: Grownup }
export type AdlibKey = 'sillyWord'|'food'|'animal'|'sound'|'place'|'adjective'|'number'|'exclamation'|'smell'|'dance'
export type Adlibs = Record<AdlibKey, string>
export interface Dedication { owner: string; teller: string }
export interface Setup { cast: Cast; adlibs: Adlibs; dedication: Dedication; seed: number }
export interface Segment { text: string; voice?: string; sfx: string[]; act: boolean }
export interface Roll { id: string; who: Role; stat: StatName; value: number; success: boolean }
export interface StoryPage {
  id: number; img?: string; chapter?: string; ending?: string; rare: boolean
  segments: Segment[]; choices: { index: number; text: string }[]; chosen?: number; roll?: Roll; found?: string
}
export interface Snapshot { satchel: string[]; stats: Record<Role, Record<StatName, number>>; nice: number; chapters: string[]; ending?: string }
```

## Ink ↔ App Contract (all story tasks follow this)

- Tags are `# key:value`; parse by first `:`; trim both sides. Known keys: `img`, `sfx`, `voice`, `act` (no value), `page` (no value), `rare` (no value), `chapter`, `ending`, `found`, `roll`.
- One Ink line = one `Segment`. `voice`/`act` apply to that line; `sfx` plays **after** the line. Split lines to place mid-sentence cues.
- A line tagged `page` starts a new page. A choice set ends the page; text after a choice starts a new page.
- `roll` tag value: `<checkId>:<role>:<stat>:<value>:<pass|fail>` (dynamic tag).
- `found` tag value: item name from `Items` list (page shows a sparkle + "Added to satchel").
- Variables the app sets (all declared in `story/vars.ink`): `seed`; per role `R` in hero/sidekick/grownup: `R_name, R_they, R_They, R_them, R_their, R_are, R_is_pet`(bool), `R_age`, `R_bravery, R_cheer, R_cleverness`, `R_start` (int item value); `sidekick_pet`, `grownup_label`; adlibs as `ad_<key>` (e.g. `ad_food`).
- `main.ink` first statement: `~ SEED_RANDOM(seed)`. All randomness (shuffles `{~a|b}`, `RANDOM()`) flows from it.
- Inventory: `LIST Items = fruitcake, kazoo, sock, …` (order = `value` in `items.json`, 1-based). `VAR satchel = ()`. Start: `~ satchel += Items(hero_start)` etc. Max 3 items (author swap choices).
- Naughty/Nice: `VAR nice = 0`.

---

### Task 1: Scaffold, CI, deploy

**Files:** Create via `npm create vite@latest . -- --template react-ts`; modify `vite.config.ts`, `package.json`, `src/App.tsx`, `src/index.css`; create `.github/workflows/ci.yml`, `.gitignore` additions, `tests/smoke.test.ts`.

- [ ] Step 1: Scaffold Vite react-ts in repo root (keep `docs/`). Install: `tailwindcss @tailwindcss/vite motion react-pageflip inkjs @fontsource/im-fell-english @fontsource/cinzel-decorative`; dev: `vitest`.
- [ ] Step 2: `vite.config.ts`: plugins `react()`, `tailwindcss()`; `base: '/christmas-conundrum/'`; `test: { include: ['tests/**/*.test.ts'] }`. `src/index.css` starts `@import "tailwindcss";`.
- [ ] Step 3: Scripts: `"ink": "node scripts/compile-ink.mjs"`, `"predev"/"prebuild"/"pretest": "npm run ink"`, `"test": "vitest run"`, `"typecheck": "tsc -b --noEmit"`, `"check": "npm run lint && npm run typecheck && npm test && npm run build"`. (Task 2 creates the script; until then make it `"ink": "echo skip"`.)
- [ ] Step 4: `tests/smoke.test.ts`: `expect(1+1).toBe(2)`. Run `npm run check` → PASS.
- [ ] Step 5: `ci.yml`: on push/PR to `main` → `npm ci && npm run check`; on push to `main` additionally deploy job using `actions/configure-pages`, `actions/upload-page-artifact` (path `dist`), `actions/deploy-pages`, permissions `pages: write, id-token: write`.
- [ ] Step 6: Commit `chore: scaffold vite react app with ci and pages deploy`.

### Task 2: Ink compile pipeline

**Files:** Create `scripts/compile-ink.mjs`, `story/main.ink`, `story/vars.ink`; gitignore `src/story/story.json`; test `tests/ink-compile.test.ts`.
**Produces:** `src/story/story.json` (compiled bytecode) imported as `import storyJson from './story/story.json'`.

- [ ] Step 1: Test: run `execSync('node scripts/compile-ink.mjs')`; assert `src/story/story.json` exists and `JSON.parse` has `inkVersion`.
- [ ] Step 2: Run → FAIL.
- [ ] Step 3: Script: read `story/main.ink`, compile with `inkjs/full` `Compiler(src, { fileHandler: new PosixFileHandler('story/'), errorHandler })`; collect errors; on any error print all and `process.exit(1)`; else write `story.ToJson()`. `vars.ink`: declare every variable from the Contract with placeholder defaults. `main.ink`: `INCLUDE vars.ink`, `~ SEED_RANDOM(seed)`, one line `Hello {hero_name}. # page`, `-> END`.
- [ ] Step 4: Test PASS. Restore `"ink"` script to real one. `npm run check` PASS.
- [ ] Step 5: Commit `build: compile ink stories to json before dev/build/test`.

### Task 3: Setup model — pools, ink vars, URL hash, storage

**Files:** Create `src/types.ts` (Shared Types verbatim), `src/cast/pools.ts`, `src/cast/inkVars.ts`, `src/cast/hash.ts`, `src/cast/stats.ts`; test `tests/cast.test.ts`.
**Produces:**
- `pools.ts`: `NAME_POOL: string[]`, `LABEL_POOL`, `ADLIB_POOLS: Record<AdlibKey,string[]>` (≥12 kid-safe funny values each), `randomFrom<T>(arr: T[]): T`, `randomSetup(): Setup`, `normalizeSetup(s: Setup): Setup` (trim names, max 24 chars, empty adlib → random pool value).
- `stats.ts`: `baseStats(age: AgeBracket | 'pet'): Record<StatName, number>` — table: little-kid {b2,ch4,cl1}, big-kid {3,3,2}, teen {3,1,3}, adult {3,2,3}, grandparent {1,3,4}, pet {4,3,1}; `statsFor(p: Person|Sidekick, items: ItemDef[])` adds start item's `bonus`.
- `inkVars(setup: Setup, items: ItemDef[]): Record<string, string|number|boolean>` — every Contract variable. They/He/She: `they/They/them/their/are`: he→he/He/him/his/is, she→she/She/her/her/is, they→they/They/them/their/are.
- `hash.ts`: `encodeSetup(s: Setup): string` (base64url JSON with version `v:1`), `decodeSetup(h: string): Setup | null` (null on any error/shape mismatch/other version).

- [ ] Step 1: Tests: (a) `inkVars` for `pronoun:'they'` gives `hero_They:'They', hero_are:'are'`; for `'she'` gives `hero_them:'her', hero_are:'is'`. (b) `decodeSetup(encodeSetup(s))` deep-equals `s`. (c) `decodeSetup('garbage')`, `decodeSetup('')`, and a hash of `{v:2}` → `null`. (d) `normalizeSetup` with name `'  ' + 'x'.repeat(40)` → length 24; empty `adlibs.food` → value in `ADLIB_POOLS.food`. (e) `baseStats('grandparent').cleverness === 4`.
- [ ] Step 2: Run → FAIL. Step 3: Implement. Step 4: PASS (items param: pass `[]` in tests; `ItemDef` from Task 5 — define `ItemDef` in `src/types.ts` now: `{ id: string; value: number; name: string; desc: string; emoji: string; bonus?: { stat: StatName; amount: number } }`).
- [ ] Step 5: Commit `feat(cast): setup model, pronoun vars, share-link hash`.

### Task 4: Story engine

**Files:** Create `src/engine/tags.ts`, `src/engine/engine.ts`; test `tests/engine.test.ts`, fixture `tests/fixtures/mini.ink` (compiled in test via `inkjs/full` Compiler directly).
**Consumes:** Task 3 `inkVars`. **Produces:**
- `parseTags(tags: string[]): Record<string, string>` (`act`/`page`/`rare` → `''`).
- `createEngine(storyJson: object | string, setup: Setup, items: ItemDef[]): Engine` where `Engine = { pages(): StoryPage[]; choose(pageId: number, index: number): void; snapshot(): Snapshot; done(): boolean }`.
- Behavior: sets all `inkVars` before first `Continue()`; continues until choices or end, building pages per Contract; `choose` only allowed on the last page and only once (sets `chosen`; earlier pages locked → throw `Error('locked')`); `snapshot` reads `satchel` InkList → item names via `orderedItems`, stats vars, `nice`, chapter tags seen, ending tag.

- [ ] Step 1: `mini.ink`: two pages, one `# img:a`, one line with `# sfx:bells`, one `# voice:santa`, a choice of 2 leading to `# ending:e1` / `# ending:e2`, a shuffle `{~red|green|blue}`, `~ satchel += Items.kazoo` with `# found:kazoo`.
- [ ] Step 2: Tests: `parseTags(['img: x','act'])` → `{img:'x', act:''}`; pages()[0].img === 'a'; sfx segment has `sfx:['bells']`; same setup+seed twice → `JSON.stringify(pages())` equal; different seed over 20 seeds yields >1 distinct shuffle word; `choose` on a non-last page throws `'locked'`; after choice `snapshot().ending` set and `satchel` contains `'kazoo'`; text never contains `'{'`.
- [ ] Step 3: FAIL → implement → PASS.
- [ ] Step 4: Commit `feat(engine): ink runtime wrapper producing story pages`.

### Task 5: Asset data + prompt/missing-asset scripts

**Files:** Create `src/data/images.json`, `src/data/items.json`, `src/data/sfx.json`, `src/data/endings.json`, `src/data/storyMap.json`, `scripts/gen-prompts.mjs`, `scripts/missing-assets.mjs`, `prompts/images.md` (generated), `public/sfx/SOURCES.md` (generated by same script); test `tests/data.test.ts`.
**Shapes:**
- images: `{ id, kind: 'scene'|'icon', core: boolean, prompt, alt }[]` (prompt excludes style anchor; script prepends it + `"Portrait 3:4 aspect ratio."` for scenes, `"Square, single object, transparent background."` for icons).
- items: `ItemDef[]` — the 22 items in Task 7's list, `value` 1..22 in that order, icon image id `item-<id>`.
- sfx: `{ cue, file, search, license: '' }[]` cues: `sleigh-bells, reindeer-snort, santa-chuckle, crash, sparkle, dog-bark, raspberry, page-turn, book-close, golden-chime, dice-roll, whoosh`.
- endings: `{ id, title }[]` (9, filled in Task 9). storyMap: `{ nodes: {id,label,x,y}[], edges: [from,to][] }` matching Task 8 chapter ids (fill in Task 9).
- [ ] Step 1: Tests: image ids unique; every item has an `item-<id>` icon image; no prompt matches `/disney|pixar|rudolph/i`; ≥30 `core`; every endings id unique.
- [ ] Step 2: `gen-prompts.mjs` writes `prompts/images.md`: header with Gemini workflow (1. generate `cover` first; 2. attach cover to every later prompt with "Match this illustration style exactly."; 3. save as `public/art/<id>.webp`), then core first, each as `### <id>` + prompt block + alt. Also writes `public/sfx/SOURCES.md` table (cue, file, freesound/Pixabay search, license blank). Add npm script `"prompts"`.
- [ ] Step 3: `missing-assets.mjs` lists ids without files in `public/art` / `public/sfx`; npm script `"missing"`. Exit 0 always.
- [ ] Step 4: Write real prompts + alt text now for `cover` and all 22 item icons; story tasks append scene images. Tests PASS. Commit `feat(data): image/item/sfx manifests and prompt generator`.

### Task 6: Content check harness

**Files:** Create `tests/content.test.ts`, `tests/walk.ts`.
**Consumes:** `createEngine`, data JSON. **Produces:** `walk(setup, pickRng): { pages; snapshot }` — random choice each step, max 400 choices else fail.
- [ ] Step 1: Casts: all-kids, all-adults (grandparent hero), mixed, pet-sidekick (they pronouns). For each cast × seeds 1..150 run walk (choice RNG seeded from seed).
- [ ] Step 2: Assert per walk: ends with `ending` tag; no segment text contains `{`, `}`, `undefined`, `NaN`, or `  `; every `img` ∈ images.json, `sfx` ∈ sfx.json, `voice` ∈ `['narrator','santa','elf','reindeer','yeti','accountant','goose']`, `found` ∈ items.
- [ ] Step 3: Assert aggregate: every endings.json id reached; every `roll` checkId seen with both `pass` and `fail`; static: for every item id, `story/**/*.ink` contains `satchel ? Items.<id>` (or `satchel has`) at least once; test finishes < 30 s.
- [ ] Step 4: Until story exists, mark aggregate `it.todo` until Task 9, then enable. Commit `test: content walker for story paths`.

### Task 7: Story framework — cast helpers, gags, items, checks

**Files:** Create `story/cast.ink`, `story/gags.ink`, `story/items.ink`, `story/checks.ink`; modify `story/main.ink`.
Spec (author decides prose):
- `cast.ink` functions: `who(role)` → name; `desc(role)` → age-flavored epithet shuffle (e.g. grandparent: "the legendary", teen: "the deeply unimpressed"); pet flavor when `sidekick_is_pet`.
- `gags.ink`: ~40 gags as stitches `gag_1..`; function `random_gag(role)` picks eligible by `R_age` with universal fallbacks (≥10 universal). 2–3 gags marked rare (`# rare`, ~1/40 via `RANDOM(1,40)==1`). Gags use adlibs liberally.
- `items.ink`: `LIST Items = fruitcake, kazoo, sock, hoof_polish, duct_tape, jingle_bell, reading_glasses, magic_key, candy_cane_hook, snow_globe, rubber_chicken, cocoa_thermos, upside_down_map, light_tangle, pinecone_of_wisdom, carrot, ugly_sweater, whoopee_cushion, tiny_umbrella, half_cookie, elf_hat, mystery_box`; `VAR satchel = ()`; knot `take(item)` → if `LIST_COUNT(satchel) >= 3` offer swap choices (one per held item + "leave it") else add; emits `# found:<item>` + `# sfx:sparkle`. Starting kit: three random items per role offered on form = app side; ink just adds `Items(R_start)`.
- `checks.ink`: function `check(id, role, stat, dc)` → `r = RANDOM(1,6)`, total = stat var + r, success = total >= dc; emits `# roll:{id}:{role}:{stat}:{r}:{pass/fail}` + `# sfx:dice-roll`; returns success. Stat nudge function `nudge(role, stat, delta)`.
- [ ] Step 1: Write files; `main.ink` includes them. Step 2: `npm run ink` → no errors; `npm test` PASS. Commit `feat(story): cast helpers, gag pool, satchel, dice checks`.

### Tasks 8a–8f: Story chapters (one task each; same steps)

Each chapter: own file `story/chNN_<name>.ink` (< 500 lines), tagged `# chapter:<id>` on first line, every beat has `# img:<id>` + appended entry in `images.json` (prompt shows family only as generic figures: from behind/silhouette/small/bundled; no adlib words), 3–5 shuffle variants per beat, ≥1 gag call, ≥1 `voice` line, ≥1 `act` participation line, sfx cues where natural, choices nudge `nice` (+1 kind / −1 cheeky). "Who does it?" = choice listing `{hero_name}`, `{sidekick_name}`, `{grownup_name}` then `check(...)`.

Premise: Christmas Eve, Santa's sleigh crash-lands on the family's roof; magic scrambled; reindeer scattered; family must help deliver presents before dawn. Cast: Santa (`voice:santa`), Chief Elf Figgins Twinkletoes (`elf`), reindeer Blitzen & Comet (`reindeer`).

| Task | File / chapter id | Beats | Choices (each a branch or flavor) | Items offered | Check |
|---|---|---|---|---|---|
| 8a | `ch01_crash` / `crash` | 4 | How to reach roof: ladder / chimney (who does it) / trampoline | jingle_bell, carrot | chimney: bravery dc6 |
| 8b | `ch02_santa` / `santa` | 3 | Mission first → `roundup` / `garage` / `meltdown` | elf_hat | — |
| 8c | `ch03a_roundup`, `ch03b_garage`, `ch03c_meltdown` (3 files, rejoin → `takeoff`) | 3 each | 1 choice + 1 who-does-it each | 2 per branch from remaining list | one per branch (cheer/cleverness/bravery dc7) |
| 8d | `ch04_takeoff` / `takeoff` | 3 | Route: `city` / `aurora` / `grandmas` (detour) | upside_down_map, tiny_umbrella | — |
| 8e | `ch05_conundrum` / `conundrum` | 4 | Random obstacle (shuffle): Yeti in blizzard / Snow Accountant auditing Santa / Goose Gang. Options: brave / cheerful / clever / 🎒 item-use choices (≥6 item uses total across obstacles; sock must have one) | mystery_box | stat check per option dc8 |
| 8f | `ch06_delivery` / `delivery` | 3 | Last house is your own house; who delivers (who does it); keep the secret / tell | — | cleverness dc7 |

Ensure across 8a–8f every one of the 22 items has ≥1 `satchel ? Items.<id>` use site (mostly in 8c/8e/8f). For each task:
- [ ] Step 1: Write chapter file(s) + image entries. Step 2: `npm run ink` no errors. Step 3: `npm test` PASS. Step 4: Commit `feat(story): chapter <id>`.

### Task 9: Endings, verdict, Santa letter, story map

**Files:** `story/endings.ink`, `story/letter.ink`; complete `src/data/endings.json`, `src/data/storyMap.json`; enable Task 6 aggregate asserts.
- Endings (pick via route + `nice` + flags): `honorary-elf`, `new-reindeer` (grownup), `pet-sleigh-team`, `smells-like-adlib` (`ad_smell`), `yeti-party`, `audit-passed`, `grandmas-feast`, `santa-retires` (grandparent in cast or highest cleverness), `golden-sock` (rare: sock in satchel + nice ≥4).
- Verdict: `nice` ≤−2 "gloriously naughty", −1..1 "nice-ish, with a cookie-shaped exception", 2..3 "properly nice", ≥4 "nicest on record" — each with shuffle variants, `voice:santa`.
- Letter: knot `santa_letter`, tagged `# page` + `# chapter:letter`, addresses hero, references ≥3 things from vars (route, item carried, a stat check result, verdict).
- [ ] Steps: write → `npm test` with aggregate asserts enabled PASS (all 9 endings reachable, all rolls both outcomes, all items used) → commit `feat(story): endings, santa verdict and letter`.

### Task 10: Theme + cover

**Files:** `src/theme.css` (imported by `index.css`), `src/components/Cover.tsx`, `src/components/Snow.tsx`.
- Tailwind `@theme` tokens: parchment `#f4e9d0`, ink `#3b2a1a`, holly `#2f5d3a`, berry `#9b1d20`, gilt `#c9a227`; fonts `--font-display: 'Cinzel Decorative'`, `--font-body: 'IM Fell English'`.
- Parchment texture via CSS gradients (no image); gilt double border; drop-cap class `.dropcap::first-letter` (3 lines, display font, berry).
- `Snow`: ~40 absolutely positioned CSS-animated dots; render nothing when `prefers-reduced-motion`. Cover: title, `cover` image (fallback placeholder), twinkling border, "Begin" button.
- [ ] Steps: build, eyeball in `npm run dev`, run `mcp__21st__check` on changed files and fix, commit `feat(ui): storybook theme and cover`.

### Task 11: Cast form

**Files:** `src/components/CastForm.tsx`, `src/components/ItemDraw.tsx`, `src/hooks/useLocalStorage.ts`.
**Consumes:** pools, items, `normalizeSetup`, `encodeSetup`. **Produces:** `<CastForm initial={Setup|null} onSubmit={(s: Setup) => void} />`.
- Sections: Hero, Sidekick (person/pet toggle; pet → `PetType` select), Grown-up (+ label with suggestions `<datalist>`), Comedy words (10 adlibs), Dedication. Each field has 🎲 button; header "🎲 Fill all". Age and pronoun are `<select>`.
- `ItemDraw`: per role shows 3 random item cards (emoji + name + desc + stat bonus); clicking picks `startItem`; 🎲 re-draw.
- On submit: `normalizeSetup`, new random `seed`, save `cc.setup`, call `onSubmit`. "Clear" removes `cc.setup` and resets.
- All inputs labelled; `maxLength=24` on names.
- [ ] Steps: implement, check in dev on desktop + 375 px width, `mcp__21st__check`, commit `feat(ui): adlib cast form with dice fill and item draw`.

### Task 12: Narration + sound

**Files:** `src/audio/voice.ts`, `src/audio/narrator.ts`, `src/audio/sfx.ts`; test `tests/voice.test.ts`.
**Produces:**
- `pickVoice(voices: {name:string; lang:string}[], saved?: string): string | null` — order: saved name if present → first name containing any of `['Google UK English Female','Sonia','Libby','Kate','Serena','Female']` with lang `en-GB` → any `en-GB` → first voice → `null` when empty.
- `VOICE_STYLE: Record<string,{pitch:number; rate:number}>` narrator {1,0.9}, santa {0.6,0.8}, elf {1.6,1.15}, reindeer {0.8,0.85}, yeti {0.5,0.75}, accountant {1.1,1.2}, goose {1.8,1.3}.
- `createNarrator(): { supported: boolean; speakPage(page: StoryPage, onDone: () => void): void; stop(): void; setVoice(name: string): void; voices(): string[] }` — queues one utterance per segment; after each segment plays its `sfx`; `act` segments wait 3000 ms after speaking; choices read as "Will you: A, or B?". Guard `typeof speechSynthesis === 'undefined'` → `supported:false`, no throw; listen to `voiceschanged`.
- `playSfx(cue: string): Promise<void>` — `new Audio(BASE_URL + 'sfx/' + cue + '.mp3')`; resolve on `ended` or on any error (silent); no-op when muted (`cc.muted`).
- [ ] Step 1 tests: `pickVoice([], undefined) === null`; prefers `{name:'Google UK English Female',lang:'en-GB'}` over `{name:'Daniel',lang:'en-GB'}`; saved name wins; falls back to any en-GB; `createNarrator()` in node env → `supported === false`.
- [ ] Step 2 FAIL → implement → PASS → commit `feat(audio): british narrator voice picking, character voices, sfx`.

### Task 13: Book, pages, satchel, dice

**Files:** `src/components/Book.tsx` (only file importing `react-pageflip`), `src/components/StoryPageView.tsx`, `src/components/Illustration.tsx`, `src/components/Satchel.tsx`, `src/components/Dice.tsx`, `src/components/Controls.tsx`, `src/App.tsx`.
**Consumes:** `createEngine`, narrator, sfx, data. Layout per spec §7.6.
- `App` state via `useReducer`: `{ screen: 'cover'|'form'|'book'|'end'; setup?: Setup; pages: StoryPage[] }`. Startup: if `location.hash` decodes → book directly; else if `cc.setup` → form prefilled; else cover. On form submit: create engine, set `location.hash = encodeSetup(setup)`.
- `Book`: props `{ pages: StoryPage[]; spread: boolean; onChoose(pageId, i) }`. Desktop (`min-width: 900px` → `spread`): each StoryPage → two flip pages (Illustration left, text right). Mobile: one flip page (image top). Page children must be `forwardRef` components. When `pages.length` grows, remount via `key={pages.length + String(spread)}` with `startPage` at the new page and play `page-turn`. Reduced motion → render current page only with `motion` crossfade (no pageflip). Arrow keys → flipPrev/flipNext. If TS demands all `HTMLFlipBook` props, build a `flipProps` object typed `React.ComponentProps<typeof HTMLFlipBook>` with library defaults.
- `StoryPageView`: drop cap on first paragraph; dialogue voices styled italic; `act` lines in a ribbon "✋ Join in!"; `found` → sparkle + "Added to satchel"; `rare` → gold glow + "✨ You found a rare page!" + `golden-chime`; `roll` → `<Dice>` (Motion tumble 800 ms ending on `value`, then pass/fail label); choices as `<button>`; chosen choice shown highlighted, others disabled (locked).
- `Illustration`: `<img src={BASE_URL+'art/'+id+'.webp'} alt={images[id].alt}>`; `onError` → placeholder (gilt frame, emoji ❄️, alt text as caption).
- `Satchel`: ribbon on book edge → panel with item cards (from `snapshot().satchel`) and 3 character cards with 🛡️✨🧠 stats.
- `Controls`: 🔊 read page / ⏹ stop / 📖 read whole story (auto-advance, pauses at choices), voice `<select>` (saved `cc.voice`; hidden when unsupported), mute toggle, ✏️ new cast.
- [ ] Steps: implement; manual run through a full story on desktop + mobile width + reduced-motion emulation; verify back-flip shows locked choices; `mcp__21st__check`; `npm run check`; commit `feat(ui): page-flip book with choices, satchel, dice, narration controls`.

### Task 14: Ending spread, collection, share, print

**Files:** `src/components/EndSpread.tsx`, `src/components/StoryMap.tsx`, `src/components/PrintView.tsx`, `src/print.css`; test `tests/collection.test.ts`, `src/endings/collection.ts`.
- `collection.ts`: `recordEnding(id: string, store?: Storage): string[]` (dedupe; returns all), `foundEndings(store?): string[]`. Test with a fake `Storage` map: recording twice → length 1.
- `EndSpread`: "The End" + `book-close` sfx; "You found ending N of M!" (N = index in collection, M = endings.json length); verdict text comes from the story; `StoryMap` SVG from storyMap.json, visited chapters lit gilt, others fogged (blur + 30 % opacity); buttons: Read again (same setup, new seed), New cast, Copy share link (`navigator.clipboard.writeText(location.href)` → "Copied!"), Print / Save PDF (`window.print()`).
- `PrintView` hidden on screen, shown in `@media print`: cover → dedication ("This book belongs to {owner}, told by {teller}, Christmas {year}") → each page (image + text) → ending → letter; `break-after: page` each; hide app chrome.
- [ ] Steps: test FAIL → implement → PASS; manual print preview check; commit `feat(ui): ending spread, endings collection, story map, print keepsake`.

### Task 15: Docs + release

**Files:** `README.md`, `story/README.md`.
- README: what it is, `npm i && npm run dev`, `npm run prompts`, `npm run missing`, image + sfx workflow, deploy (push to main; Pages source = GitHub Actions).
- `story/README.md`: yearly authoring guide — Ink basics used here, Contract (copy section above), how to add a chapter/gag/item/ending (+ which JSON to update), run `npm test`, Inky editor tip (set vars in `vars.ink` defaults to play-test).
- [ ] Step 1: Write docs; `npm run check` PASS; commit `docs: readme and yearly story authoring guide`.
- [ ] Step 2: Set `package.json` version `0.1.0`; commit `chore(release): 0.1.0`; `git tag v0.1.0`.
- [ ] Step 3: **Ask the user** before creating the GitHub repo `sgtslaughta/christmas-conundrum` and pushing (`gh repo create sgtslaughta/christmas-conundrum --public --source . --push`), then enable Pages (source: GitHub Actions).
