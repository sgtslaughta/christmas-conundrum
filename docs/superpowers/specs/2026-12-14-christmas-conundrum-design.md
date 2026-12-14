# The Christmas Conundrum — Design

Date: 2026-12-14 · Repo: `sgtslaughta/christmas-conundrum` · Site: `https://sgtslaughta.github.io/christmas-conundrum/`

## 1. Intent

A family Christmas tradition revisited **every year**. A parent reads aloud (or lets the narrator read) an illustrated, page-flipping storybook to kids ~4–9 with adults in the room. The family's real names fill an adlib-style form; the story branches on choices (choose-your-own-adventure) and randomizes heavily so every reading is new and funny. Because it's yearly, the story must be **easy to extend each December** (new chapters, gags, endings) without touching React code.

Feel: classic golden-age fairy-tale / animated-classic storybook. Warm, magical, silly.

## 2. Goals

- Polished book: realistic page flip, parchment, drop caps, gilded borders.
- Adlib form for a fixed cast + comedy words; 🎲 random fill per field and "fill all".
- High-entropy story: millions of distinct readings.
- Humor that lands for kids **and** adults (slapstick + adult winks).
- Pre-generated illustrations shipped in the repo; the project produces the image-gen prompts.
- Browser TTS narration, warm British female voice preferred, character voices.
- Sound effects on cues; kid participation moments.
- Keepsake output (print/PDF, Santa letter, dedication).
- Free static hosting on GitHub Pages.

## 3. Non-goals

- No backend, no accounts, no runtime LLM calls, no API keys.
- No holidays besides Christmas (for now).
- No variable-size cast.
- No background music.
- No word-by-word TTS highlighting (browser support patchy).
- No router.

## 4. Anti-goals (failure even if it "works")

- Content that's inappropriate for young kids.
- Images that clash in style or depict specific real/copyrighted characters or brands.
- Prompts naming "Disney" or other brands.
- Extending the story next year requires editing React code.
- Broken experience when some images/sfx files are still missing.
- Feels like a web form instead of a book.

## 5. Constraints

- Static site, GitHub Pages, base path `/christmas-conundrum/`.
- Files ideally < 500 lines each (user rule).
- Semantic versioning (`v0.1.0` tags) + conventional commits.
- CI must pass before commits.
- TTS voices depend on the user's OS/browser — cannot guarantee a voice.

## 6. Approaches considered (story authoring)

| Approach | Trade-off | Verdict |
|---|---|---|
| **A. Ink (`.ink` files) + `inkjs` runtime** | Purpose-built branching language; built-in shuffle variants `{~a\|b}`, conditionals, variables, tags; free Inky editor for yearly authoring. New mini-language. | **Chosen** — yearly extension should be writing, not coding; Ink already covers randomness, choices, score, conditions, tags. |
| B. TypeScript data + custom engine | Fully type-checked; but re-implements what Ink gives; yearly additions = code edits. | Rejected |
| C. Markdown/YAML + custom parser | Friendly to write; custom engine *and* parser to maintain. | Rejected |

## 7. Decisions (as decided with the user)

### 7.1 Stack
- Vite + React 19 + TypeScript, Tailwind v4, Motion (formerly Framer Motion), Vitest.
- `react-pageflip` (wraps `page-flip`; last published 2022, no React peer pin) for the flip — **wrapped in a single `Book` component** so it can be swapped.
- `inkjs` runtime. `.ink` sources compiled to JSON **at build time** (Vite plugin or prebuild script using `inkjs/full` Compiler); runtime ships only the light `inkjs` player.
- Deploy: GitHub Actions → GitHub Pages.

### 7.2 Cast & adlib form
- Fixed cast: **Hero** (child name), **Sidekick** (another name, or a pet), **Grown-up** (name + label e.g. "Mom", "Uncle").
- Each character: name, **age bracket** (little kid / big kid / teen / adult / grandparent), **pronouns** (he / she / they). Sidekick additionally: person or pet (pet type).
- Age bracket drives role, dialogue, descriptors, and which gags are eligible.
- ~10 comedy adlib slots (e.g. silly word, food, animal, sound, place, adjective, body part-safe-for-kids, number, exclamation, smell).
- Every field: 🎲 random fill. Plus "🎲 Fill all".
- Last cast remembered in `localStorage`; "Clear" button.
- **Dedication** fields: "This book belongs to ___", "Told by ___"; year auto-filled.

### 7.3 Story structure & entropy
- One reading ≈ 10–14 pages, 5–10 min aloud (enforced by length guards in `tests/content.test.ts`: ≤ 16 pages, ≤ 1,500 words, ≤ 150 words/page).
- 5–6 choice points, 2–3 options each; branch-and-rejoin (diamond) structure.
- 8–10 endings.
- 3–5 text variants per beat (Ink shuffle).
- ~40 random gags, filtered by age bracket.
- **Rare golden pages**: ~1/40 chance; sparkle + "You found a rare page!"
- **Naughty/Nice meter**: hidden Ink variable nudged by choices; Santa's verdict at the end flavors the ending.
- All authored content written by Claude; family-friendly with adult winks.
- Ink variables carry cast names, pronoun forms (`hero_they`, `hero_them`, `hero_their`…), age brackets, adlibs.

### 7.4 Ink tag conventions (content → app contract)
- `# img:<id>` — illustration for the page.
- `# sfx:<cue>` — sound effect at that point in the text.
- `# voice:<character>` — line spoken in a character voice (santa, elf, reindeer, narrator…).
- `# act:<text>` — participation pause ("Everyone shout HO HO HO!").
- `# page` — page break.
- `# rare` — golden page.
- `# ending:<id>` — ending reached.
(Exact syntax for mid-paragraph cues is left to the builder; must be documented in `story/README.md`.)

### 7.5 Reproducibility & sharing
- Seed + cast + adlibs encoded in URL hash → same link replays the same story.
- Ink randomness seeded from that seed.

### 7.6 Book UI
- Cover with falling snow + twinkling light border (CSS; disabled under reduced motion).
- Dedication page.
- Desktop: two-page spread — illustration left, text + choices right; drop cap; parchment texture; gilded border.
- Mobile: single page, image above text.
- Choices are real `<button>`s on the page.
- Reduced motion → crossfade instead of flip. Arrow keys turn pages.
- Book-close "thud" at the end.

### 7.7 Ending spread
- "You found ending N of M!"
- **Story map**: path taken lit; unexplored branches fogged.
- **Santa's verdict** (from Naughty/Nice).
- **Letter from Santa**: printable page addressed to the hero, referencing their choices.
- Buttons: Read again (same cast, new seed) · New cast · Copy share link · Print / Save PDF.
- **Endings collection** persisted in `localStorage` (across years, per device).

### 7.8 Keepsake print
- Native browser print with a print stylesheet: dedication, every page of the read story with images, Santa letter. No PDF library.

### 7.9 Narration (TTS)
- Web Speech API.
- Voice auto-pick: known British female voices (Google UK English Female; Microsoft Sonia/Libby; Apple Kate/Serena) → any `en-GB` → default. Voice dropdown; choice saved in `localStorage`.
- Slightly slower storyteller rate.
- Reads current page incl. choices. "Read whole story" mode: auto-turns pages, pauses at choices.
- Narration chunked at tags: speak chunk → play sfx → continue; `voice:` chunks change pitch/rate; `act:` chunks pause for a few seconds.
- No word highlighting.

### 7.10 Sound effects
- CC0 files from freesound.org / Pixabay Sounds, downloaded by the user into `public/sfx/<cue>.mp3`.
- ~12 cues (sleigh bells, reindeer snort, Santa chuckle, crash, magic sparkle, dog bark, raspberry, page turn, book close, golden-page chime, etc.).
- `public/sfx/SOURCES.md` lists each cue with exact search terms + license column for the user to fill.
- Missing file = silent. Single mute toggle. Subtle page-turn sound.

### 7.11 Illustrations
- One image per beat (shared across its text variants) + cover + one per ending ≈ 75; ~30 flagged **core** so the site works with partial art.
- Family shown as **generic storybook figures**: from behind, silhouette, small in frame, bundled in winter gear. Scenes focus on Santa, elves, reindeer, setting, magic.
- Adlib words never appear in images (text only).
- Portrait 3:4, `.webp`, at `public/art/<id>.webp`. Missing → themed placeholder.
- Every image has descriptive alt text authored next to its prompt.
- Style anchor (prefix on every prompt): *"golden-age fairy-tale storybook illustration, gouache and watercolor, warm candlelit palette, soft vignette, ornate gilded border feel"*. No brand names.
- Target tool: likely Gemini — prompts are plain text, tool-agnostic, aspect ratio stated in words.
- Workflow at top of `prompts/images.md`: generate cover first as style anchor; attach it to every later prompt with "match this illustration style".
- Script lists missing images (and missing sfx).

### 7.12 Repo & delivery
- Git init in this folder; GitHub `sgtslaughta/christmas-conundrum`.
- GitHub Actions: lint, typecheck, test, build, deploy Pages.
- SemVer tags, conventional commits.

## 7.13 Role-play layer (user-approved)

### Navigation
- Choices **lock** once made. Readers may flip back to **reread only**; past choices shown as chosen. Replay to try other paths. No Ink state history needed.

### Satchel (inventory) — Ink `LIST`
- **Starting kit**: on the form each character draws 1 of 3 random item cards (🎲 allowed).
- **Finds**: certain pages offer items ("take the Glittering Hoof Polish?").
- **Limit 3** items; full satchel → funny swap choice.
- **Use**: special choices appear only when holding the right item ("🎒 Use the Kazoo to wake the Yeti"). Some items look useless and pay off rarely (the sock always matters eventually).
- Endings + Santa letter reference carried items.
- ~20–25 items, each with name, funny description, icon.
- UI: satchel ribbon on book edge → item cards. Narrator announces finds; sparkle sfx.
- Item icons: extra ~20–25 prompts, same style, transparent background, emoji placeholder until art exists.

### "Who does it?"
- Certain moments ask which cast member acts ("Who climbs down the chimney?"). Family votes. Outcome varies by chosen character's age bracket/pet type and stats.

### Stats (Claude's calls on details)
- Per character: **Bravery 🛡️, Cheer ✨, Cleverness 🧠** (pets: same three, pet-flavored text).
- Starting values from age bracket (e.g. grandparent: Cleverness high, Bravery low; little kid: Cheer high) + starting item bonus.
- Story events nudge stats up/down.
- **Stat checks** on "Who does it?" moments: stat + seeded dice roll (d6, animated dice on page, sfx). Success and failure both funny — failure usually funnier. Never a dead end.
- Shown on character cards inside the satchel panel.
- Separate from party-level Naughty/Nice meter (stays hidden until the verdict).
- Content check additionally asserts: every item has ≥1 use site; every stat check has both outcomes authored.

## 7.14 Builder-check clarifications (Claude's calls, user may override)

- **One seed drives all story randomness**: Ink shuffles, gags, golden pages, Santa letter lines. Use Ink's own RNG (`SEED_RANDOM` / state seed) — no separate PRNG. 🎲 form fills are unseeded (their results land in the URL anyway).
- **Gag eligibility**: each gag tagged with eligible age brackets inside Ink; every gag slot has universal (all-bracket) fallbacks so the pool never runs empty. Content check asserts this for every bracket.
- **Content check scale**: exhaustive walk of every choice path (branch-and-rejoin keeps it ~hundreds) × 3 seeds × a small fixed set of casts (all-kids, all-adults, mixed, pet sidekick). Must stay under ~30 s in CI.
- **Images**: strictly one image per beat; branch-specific moments are their own beats. `core` flag + prompt + alt text live in the image data file, not Ink.
- **Grown-up label**: free text with 🎲 suggestions (Mom, Dad, Grandma, Uncle…); display only — pronouns come from the pronoun picker.
- **Pet sidekick**: fixed list (dog, cat, hamster, goat, parrot, guinea pig…) with 🎲, so pet gags can be authored per type; pet has no age bracket.
- **Santa letter**: choices set Ink variables; the letter is authored Ink text that reads those variables.
- **Print order**: cover → dedication → pages of the path read → ending → Santa letter, each on its own sheet.

## 8. Single source of truth for image prompts

Image prompts and alt text live in one place (builder's call: Ink tags pointing at entries in a data file, or the data file generated from Ink) and `prompts/images.md` is **generated** from it so prompts, alt text and image IDs cannot drift.

## 9. Testing expectations

- Content check (Vitest): compile all Ink; walk every choice path with several seeds; assert every path reaches an ending, no unresolved `{var}`, every `img:`/`sfx:`/`voice:` id is known, every ending reachable.
- Small unit tests for voice picking and URL hash encode/decode.

## 10. Left to the builder

- Exact file/folder layout (keep files < 500 lines).
- Ink→JSON build integration (Vite plugin vs. prebuild script).
- Exact tag syntax for mid-paragraph cues.
- Pronoun/age helper design inside Ink (functions vs. variables).
- Page pagination (how Ink output maps to physical book pages).
- Specific gag/chapter content within the structure above.
- Visual details within the stated feel.
