# Story authoring guide (yearly)

The story is [Ink](https://github.com/inkle/ink) in `story/*.ink`, compiled to JSON by `npm run ink` (auto-run before dev, build and test). Edit, then run `npm test`: it plays the whole story on 4 casts x 150 seeds and complains about anything broken.

Play-testing: open `story/main.ink` in the [Inky](https://github.com/inkle/inky) editor. Set the defaults in `vars.ink` (names, ages, `*_bravery`, `*_start`, `ad_*`) to try a cast. Set `seed` to repeat a run.

## Ink basics used here

- `=== knot ===` is a chapter or scene; `= stitch` is a beat inside it. `-> knot` diverts.
- `{~a|b|c}` picks one at random (seeded). Use 3-5 variants per beat, whole sentences.
- `{cond: yes | no}` inline condition. `~ nice += 1` runs code.
- `* [Choice]` is a choice; `* {satchel ? Items.kazoo} [Use it]` only shows with the item.
- `-> gag("hero") ->` and `-> take(Items.carrot) ->` are tunnels (they return with `->->`).
- Helpers: `who(role)`, `They(r)/they(r)/them(r)/their(r)/are(r)`, `item_name(item)`, `nudge(role, stat, delta)`, `-> check("id","hero","bravery",6) ->` then branch on `passed`.

## Ink <-> App Contract

- Tags are `# key:value`; parse by first `:`; trim both sides. Known keys: `img`, `sfx`, `voice`, `act` (no value), `page` (no value), `rare` (no value), `chapter`, `ending`, `found`, `roll`.
- One Ink line = one `Segment`. `voice`/`act` apply to that line; `sfx` plays **after** the line. Split lines to place mid-sentence cues.
- A line tagged `page` starts a new page. A choice set ends the page; text after a choice starts a new page.
- `roll` tag value: `<checkId>:<role>:<stat>:<value>:<pass|fail>` (dynamic tag).
- `found` tag value: item name from `Items` list (page shows a sparkle + "Added to satchel").
- Variables the app sets (all declared in `story/vars.ink`): `seed`; per role `R` in hero/sidekick/grownup: `R_name, R_they, R_They, R_them, R_their, R_are, R_is_pet`(bool), `R_age`, `R_bravery, R_cheer, R_cleverness`, `R_start` (int item value); `sidekick_pet`, `grownup_label`; adlibs as `ad_<key>` (e.g. `ad_food`).
- `main.ink` first statement: `~ SEED_RANDOM(seed)`. All randomness (shuffles `{~a|b}`, `RANDOM()`) flows from it.
- Inventory: `LIST Items = fruitcake, kazoo, sock, ...` (order = `value` in `items.json`, 1-based). `VAR satchel = ()`. Start: `~ satchel += Items(hero_start)` etc. Max 3 items (author swap choices).
- Naughty/Nice: `VAR nice = 0`.

Ad-lib keys: `sillyWord food animal sound place adjective number exclamation smell dance`.

## House rules

- **Voice lines are quote-only.** A `# voice:` line holds only the quoted speech. Narration goes on its own untagged line.
  - Wrong: `"Ho ho," he said. # voice:santa`
  - Right: `Santa rubbed his head.` then `"Ho... ho... hmm." # voice:santa`
  - Voices: `santa elf reindeer narrator yeti accountant goose`. Neighbours and relatives speak as `narrator`. `# act` lines (audience participation) carry only the instruction. Every chapter needs at least one.
- **One `# img:` per page.** The last wins, so a second tag wastes art. Every page needs one.
- **No `# page` right after an outcome.** Text after a choice already starts a new page; let outcome and continuation share it and tag it `# img:`. Put `# page` on the first line of each beat otherwise.
- **One `take` per page**, and a chapter's first line is `# chapter:<id>`. Max one `# sfx` per line.
- **Plural-safe ad-libs.** Any noun phrase can come back ("cookies", "a very large goat"). Never write "the {ad_food} is". Don't assume the value's nature ("it was an odd snack").
- **Pet-safe wording.** Six pet types (dog, cat, hamster, goat, parrot, guinea-pig): no legs, paws or purring unless gated by `{sidekick_is_pet: ... | ...}`. A person sidekick is not a pet.
- **Gender-neutral grandparents.** A grandparent cast member may be Grandma or Grandpa. Use `{R_name}` / `{grownup_label}`, never hardcode "Grandma" or he/she (use the pronoun helpers).
- **Cheeky option.** Most choice sets offer a kind choice (`~ nice += 1`) and a cheeky one (`~ nice -= 1`). Failures are funnier than successes, never dead ends.
- **At least 4 different `ad_*` per chapter**, at least 1 `-> gag(...) ->`, and at least 1 item use.
- **Item uses.** Items are used with `* {satchel ? Items.<id>} [Use {item_name(Items.<id>)}]`.
- **One "who does it?" beat** per chapter: a choice per cast member, then `check`, with outcomes that vary by `*_age`.
- No brands or trademarked characters (no "Rudolph"; Blitzen and Comet are fine). Family-friendly for ages 4-9, with the odd adult wink.
- Keep each `.ink` file under 500 lines.

## Add a chapter

1. Create `story/ch07_snowball.ink`:

```ink
=== snowball ===
# chapter:snowball
{~Snow began to fall in fat, silly clumps.|The sleigh hit a cloud shaped like {ad_food}.|A snowball whizzed past {hero_name}'s ear.} # page # img:snowball-fight
{~Everyone, throw an invisible snowball and shout {ad_exclamation}!|Everybody shout {ad_exclamation} as loud as you can!} # act
-> gag("sidekick") ->
"Who throws first?" # voice:elf
* [{hero_name}] -> throw("hero")
* [{sidekick_name}] -> throw("sidekick")
* {satchel ? Items.tiny_umbrella} [🎒 Use {item_name(Items.tiny_umbrella)}]
    ~ nice += 1
    The umbrella popped open and the snowballs bounced away. # img:snowball-umbrella
    -> end_snowball

= throw(role)
-> check("snowball", role, "bravery", 5) ->
{passed:
    {who(role)} threw a perfect snowball. # img:snowball-win
- else:
    {who(role)} slipped and threw it straight up. It came back down on {their(role)} hat. # img:snowball-fail
}
-> end_snowball

= end_snowball
-> END   // replace with the next chapter's knot
```

2. In `story/main.ink` add `INCLUDE ch07_snowball.ink` (before `endings.ink`), and divert the previous chapter's last line to `-> snowball`.
3. In `src/data/storyMap.json` add a node `{ "id": "snowball", "label": "Snowball Fight", "x": 60, "y": 50 }` (id = the `# chapter:` value; x/y are percentages) and edges such as `["takeoff", "snowball"]`, `["snowball", "conundrum"]`.
4. In `src/data/images.json` add one entry per `# img:` id:

```json
{ "id": "snowball-fight", "kind": "scene", "core": true,
  "prompt": "small bundled figures from behind in a sleigh, fat snowflakes, elves lobbing snowballs, a reindeer with a snowy nose",
  "alt": "Elves and small figures in a sleigh trade snowballs in a snowstorm." }
```

   Scene prompts: no names, no adlib words, no brands, no style words (the script prepends the style anchor), family as generic figures from behind. `core: true` for the first beat of each chapter and big moments (about 40% of beats).
5. `npm run prompts` (refresh `prompts/images.md`), then `npm test`.

## Add a gag

Commons are picked by `gag_pick` (`RANDOM(1, 37)`, filtered by `gag_ok`); rares 38-40 are picked in `gag` (`RANDOM(1, 40) == 1`, then `RANDOM(38, 40)`). Adding a common gag shifts the rares, so do all of this in `story/gags.ink` (verified to compile):

1. Renumber the rares: stitches `= g40(r)` to `g41`, `g39` to `g40`, `g38` to `g39` (do 40 first), and the matching `run` branches `{k == 40: -> g40(r)}` to `41`, and so on.
2. Add the new common as `= g38(r)` just above the `// ---- rare (tagged) ----` comment, ending in `->->`:

```ink
= g38(r)
{who(r)} found {ad_number} buttons and no coat. # sfx:sparkle
->->
```

3. Add `{k == 38: -> g38(r)}` to `run`, after the `k == 37` line.
4. `gag_pick`: `RANDOM(1, 37)` becomes `RANDOM(1, 38)`.
5. `gag`: `RANDOM(1, 40) == 1` becomes `RANDOM(1, 41) == 1`, and `RANDOM(38, 40)` becomes `RANDOM(39, 41)`.
6. `gag_ok` falls through to `age == "pet"` for any k above 34, so give 38 an explicit branch just before the final `~ return age == "pet"`. Universal: `{k == 38: ~ return true}` (written multi-line). For an age-limited gag, return the age test instead, e.g. `~ return age == "teen"`.
7. Update the header comment (`38 new | 39-41 rare ...`) and run `npm test`.

Gags need no images or JSON, but a new `# sfx:` cue must exist in `src/data/sfx.json` (see below).

## Add an item

1. Append the id to the END of `LIST Items` in `story/items.ink`. The LIST order must match the `value` order in `items.json` (no test links them), so never reorder.
2. Add a branch to `item_name`, above the final `~ return "a mystery"` (a missing branch silently shows "a mystery"):

```ink
{item == Items.snow_hat:
    ~ return "Hat of Many Snows"
}
```

3. Add to the end of `src/data/items.json` (value = next integer):

```json
{ "id": "snow_hat", "value": 23, "name": "Hat of Many Snows",
  "desc": "Keeps your head warm and your sock cold.", "emoji": "🎩",
  "bonus": { "stat": "cheer", "amount": 1 } }
```

4. Add an icon to `src/data/images.json`: `{ "id": "item-snow_hat", "kind": "icon", "core": true, "prompt": "a floppy knitted hat dusted with snow", "alt": "A floppy knitted hat dusted with snow." }`.
5. Offer it somewhere: `-> take(Items.snow_hat) ->` (the tunnel handles a full satchel).
6. Use it somewhere (required): `* {satchel ? Items.snow_hat} [🎒 Use {item_name(Items.snow_hat)}]`.
7. If it should be droppable when the satchel is full, add a `* {satchel ? Items.snow_hat} [Drop ...]` choice in `take`, like its neighbours.

## Add an ending

1. In `story/endings.ink` append `e_cookie` to `LIST EndPool`, add its eligibility in the `endings` knot (`~ pool += EndPool.e_cookie`) and a dispatch (`{pool == EndPool.e_cookie: -> cookie_party}`).
2. Add the knot, tagged and ending with `-> verdict`:

```ink
=== cookie_party
{~The elves rolled out a table of cookies.|Figgins wheeled in a cookie the size of a door.} # page # img:ending-cookie-party # ending:cookie-party
{~"Every cookie is for you!" # voice:elf|"Eat! Eat! It is the law!" # voice:elf}
-> verdict
```

3. Add to `src/data/endings.json`: `{ "id": "cookie-party", "title": "The Great Cookie Party" }`.
4. Add `{ "id": "ending-cookie-party", ... }` to `images.json` (kind `scene`, `core: true`).

## New sound cues

A new `# sfx:<cue>` needs an entry in `src/data/sfx.json` (`{ "cue": "...", "file": "<cue>.mp3", "search": "...", "license": "" }`), or the "tags are known" test fails. Then `npm run prompts` refreshes `public/sfx/SOURCES.md`.

## What the tests will tell you

`npm test` (also part of `npm run check` and CI):

- `tests/content.test.ts` walks 4 casts (all-kids, all-adults, mixed, pet-sidekick) x 150 seeds and checks:
  - text is clean (no stray `{` `}`, `undefined`, `NaN` or double spaces) and tags are known (an `img`, `found`, `sfx` or `voice` value missing from `images.json`, `items.json`, `sfx.json` or the voice list fails);
  - every page has an `img` (only the item-swap pages of `take` are exempt);
  - every walk reaches an ending;
  - every ending in `endings.json` is reached (an unreachable ending, or an id mismatch between `# ending:` and `endings.json`, fails);
  - every `check` id both passes and fails across seeds (tune the DC, or a stat bonus, if it never flips);
  - every item has a `satchel ? Items.<id>` use site;
  - every scene image in `images.json` is displayed somewhere (an orphan image fails; `cover` is exempt);
  - voice lines hold only quoted speech (`letter.ink` is exempt);
  - the whole run finishes under 30 seconds.
- `tests/data.test.ts`: image and ending ids unique, every item has an `item-<id>` icon, item values run 1..N in order, no brand names in prompts, at least 30 core images.
- `tests/framework.test.ts` and `tests/ink-compile.test.ts`: the satchel, checks and compile pipeline.

If the build fails with an Ink error, run `npm run ink` for the message and line number.
