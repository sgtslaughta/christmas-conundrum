import type { AdlibKey, AgeBracket, Pronoun, PetType, Setup } from '../types'

export const NAME_POOL = ['Pip', 'Juniper', 'Bramble', 'Wren', 'Tansy', 'Fig', 'Clementine', 'Rowan', 'Marzipan', 'Olive', 'Biscuit', 'Hazel', 'Nutmeg', 'Poppy']
export const LABEL_POOL = ['Grandma', 'Grandpa', 'Mom', 'Dad', 'Auntie', 'Uncle', 'Nana', 'Papa', 'Mama', 'Pop-Pop', 'Abuela', 'Abuelo']

export const ADLIB_POOLS: Record<AdlibKey, string[]> = {
  sillyWord: ['snorkleblat', 'wibblewobble', 'flibbertigibbet', 'bumblesnoot', 'kerfuffle', 'razzmatazz', 'zigglepuff', 'doodlewhack', 'skedaddle', 'gobbledygook', 'hullabaloo', 'noodlenoggin'],
  food: ['fruitcake', 'gingerbread', 'mashed potatoes', 'cranberry jelly', 'candy canes', 'cheese puffs', 'eggnog', 'pickles', 'sugar cookies', 'spaghetti', 'butterscotch pudding', 'meatballs'],
  animal: ['walrus', 'penguin', 'llama', 'hedgehog', 'moose', 'goose', 'sloth', 'raccoon', 'platypus', 'octopus', 'chicken', 'badger'],
  sound: ['honk', 'squeak', 'boing', 'splat', 'kaboom', 'toot', 'bloop', 'squelch', 'twang', 'ding-dong', 'whoosh', 'burp'],
  place: ['the attic', 'the laundry room', 'the bathtub', 'the garage', 'the snowy porch', 'the pantry', 'the cookie jar', 'the chimney', 'the sock drawer', 'the bus stop', 'the fridge', 'the barn'],
  adjective: ['squishy', 'sparkly', 'grumpy', 'wobbly', 'fuzzy', 'sticky', 'ridiculous', 'soggy', 'enormous', 'tickly', 'crunchy', 'shiny'],
  number: ['seven', 'forty-two', 'nineteen', 'three hundred', 'eleventy', 'twelve', 'a gazillion', 'five', 'ninety-nine', 'thirteen', 'sixty', 'one million'],
  exclamation: ['Holy hot cocoa!', 'Great galloping gumdrops!', 'Jingle my bells!', 'Oh, fiddlesticks!', 'Yikes and yodel!', 'Mercy me!', 'Sizzling snowballs!', 'Well, butter my biscuit!', 'Zoinks!', 'Gadzooks!', 'Fa-la-la-lawsy!', 'Holy mackerel!'],
  smell: ['stinky socks', 'burnt toast', 'wet dog', 'peppermint', 'old cheese', 'pine needles', 'gym shoes', 'warm cookies', 'cabbage', 'cinnamon', 'moldy bread', 'skunk'],
  dance: ['the chicken dance', 'the moonwalk', 'the robot', 'the worm', 'the macarena', 'the jig', 'the twist', 'the floss', 'the waltz', 'the sprinkler', 'the cha-cha', 'the hokey pokey'],
}

export const AGES: AgeBracket[] = ['little-kid', 'big-kid', 'teen', 'adult', 'grandparent']
export const PRONOUNS: Pronoun[] = ['he', 'she', 'they']
export const PETS: PetType[] = ['dog', 'cat', 'hamster', 'goat', 'parrot', 'guinea-pig']
const MAX_ITEM = 12 // ponytail: item count lives in items.json (Task 5); random start picks 1..MAX_ITEM

export const randomFrom = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]

export function randomSetup(): Setup {
  const person = () => ({
    name: randomFrom(NAME_POOL),
    age: randomFrom(AGES),
    pronoun: randomFrom(PRONOUNS),
    startItem: 1 + Math.floor(Math.random() * MAX_ITEM),
  })
  return {
    cast: {
      hero: { ...person(), age: randomFrom(['little-kid', 'big-kid'] as AgeBracket[]) },
      sidekick: { ...person(), kind: 'person', petType: randomFrom(PETS) },
      grownup: { ...person(), age: randomFrom(['adult', 'grandparent'] as AgeBracket[]), label: randomFrom(LABEL_POOL) },
    },
    adlibs: Object.fromEntries(
      (Object.keys(ADLIB_POOLS) as AdlibKey[]).map((k) => [k, randomFrom(ADLIB_POOLS[k])]),
    ) as Setup['adlibs'],
    dedication: { owner: '', teller: '' },
    seed: 1 + Math.floor(Math.random() * 0x7fffffff),
  }
}

const clean = (s: string, fallback: () => string) => s.trim().slice(0, 24) || fallback()

export function normalizeSetup(s: Setup): Setup {
  const { hero, sidekick, grownup } = s.cast
  const n = (p: { name: string }) => clean(p.name, () => randomFrom(NAME_POOL))
  return {
    ...s,
    cast: {
      hero: { ...hero, name: n(hero) },
      sidekick: { ...sidekick, name: n(sidekick) },
      grownup: { ...grownup, name: n(grownup), label: clean(grownup.label, () => randomFrom(LABEL_POOL)) },
    },
    adlibs: Object.fromEntries(
      (Object.keys(ADLIB_POOLS) as AdlibKey[]).map((k) => [k, clean(s.adlibs[k] ?? '', () => randomFrom(ADLIB_POOLS[k]))]),
    ) as Setup['adlibs'],
    dedication: { owner: s.dedication.owner.trim().slice(0, 24), teller: s.dedication.teller.trim().slice(0, 24) },
  }
}
