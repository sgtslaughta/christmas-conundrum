import items from '../data/items.json'
import type { AdlibKey, AgeBracket, Pronoun, PetType, Setup } from '../types'

export const NAME_POOL = ['Pip', 'Juniper', 'Bramble', 'Wren', 'Tansy', 'Fig', 'Clementine', 'Rowan', 'Marzipan', 'Olive', 'Biscuit', 'Hazel', 'Nutmeg', 'Poppy']
export const LABEL_POOL = ['Grandma', 'Grandpa', 'Mom', 'Dad', 'Auntie', 'Uncle', 'Nana', 'Papa', 'Mama', 'Pop-Pop', 'Abuela', 'Abuelo']

export const ADLIB_POOLS: Record<AdlibKey, string[]> = {
  sillyWord: ['snorkleblat', 'wibblewobble', 'flibbertigibbet', 'bumblesnoot', 'kerfuffle', 'razzmatazz', 'zigglepuff', 'doodlewhack', 'skedaddle', 'gobbledygook', 'hullabaloo', 'noodlenoggin', 'bamboozle', 'bonkers', 'cattywampus', 'snickerdoodle', 'higgledy-piggledy', 'lollygag', 'fiddle-faddle', 'whippersnapper', 'discombobulate', 'bumbershoot', 'jibber-jabber', 'muckle-wuckle', 'zibberzap', 'blunderbuss', 'piffle-paffle', 'gigglesnort', 'snazzleberry', 'flapdoodle', 'thingamabob', 'whatchamacallit', 'hubbub', 'poppycock', 'tomfoolery', 'shenanigans', 'baloney', 'jabberwocky', 'squiggledy', 'floofle', 'wobblegog', 'mumblecrumb', 'tickleboo', 'picklewick', 'fuzzlebump', 'ziggywump', 'dillydally', 'gobsmacked', 'bibbidy-bop', 'nincompoop', 'ooey-gooey'],
  food: ['fruitcake', 'gingerbread', 'mashed potatoes', 'cranberry jelly', 'candy canes', 'cheese puffs', 'eggnog', 'pickles', 'sugar cookies', 'spaghetti', 'butterscotch pudding', 'meatballs', 'soggy waffles', 'jelly beans', 'marshmallows', 'hot cocoa', 'chocolate coins', 'pancakes', 'popcorn', 'gumdrops', 'noodle soup', 'toasted cheese', 'pumpkin pie', 'peppermint bark', 'fudge', 'sprinkles', 'cheesy nachos', 'banana pudding', 'waffle fries', 'buttery biscuits', 'apple fritters', 'lumpy oatmeal', 'snow cones', 'cinnamon rolls', 'jam sandwiches', 'bacon bits', 'donut holes', 'chicken nuggets', 'gravy', 'macaroni', 'licorice twists', 'caramel apples', 'pretzels', 'toasty s\'mores', 'pizza rolls', 'rainbow sherbet', 'turkey drumsticks', 'chewy taffy', 'gooey brownies', 'cupcakes', 'wiggly jello', 'mini muffins'],
  animal: ['walrus', 'penguin', 'llama', 'hedgehog', 'moose', 'goose', 'sloth', 'raccoon', 'platypus', 'octopus', 'chicken', 'badger', 'alpaca', 'narwhal', 'wombat', 'flamingo', 'porcupine', 'otter', 'hippo', 'giraffe', 'armadillo', 'polar bear', 'squirrel', 'pigeon', 'puffin', 'beaver', 'bunny', 'goat', 'turkey', 'piglet', 'duckling', 'kangaroo', 'manatee', 'lemur', 'ostrich', 'capybara', 'chinchilla', 'pelican', 'seal', 'yak', 'koala', 'gecko', 'tortoise', 'donkey', 'reindeer', 'snow owl', 'lobster', 'ferret', 'sheep', 'toad', 'panda', 'snow goose'],
  sound: ['honk', 'squeak', 'boing', 'splat', 'kaboom', 'toot', 'bloop', 'squelch', 'twang', 'ding-dong', 'whoosh', 'burp', 'kerplunk', 'zing', 'bonk', 'plink', 'ribbit', 'wheeze', 'fwoomp', 'blorp', 'clang', 'thwack', 'poof', 'zoink', 'kazoo', 'honk-honk', 'splish', 'sproing', 'crinkle', 'fizz', 'gloop', 'hiccup', 'jingle', 'bzzzt', 'thump', 'yodel', 'woo-hoo', 'oink', 'moo', 'quack', 'screech', 'flop', 'clunk', 'glug', 'snort', 'tweet', 'zap', 'pop', 'ka-ching', 'bing-bong', 'giggle', 'snicker', 'boop', 'wahoo'],
  place: ['the attic', 'the laundry room', 'the bathtub', 'the garage', 'the snowy porch', 'the pantry', 'the cookie jar', 'the chimney', 'the sock drawer', 'the bus stop', 'the fridge', 'the barn', 'the toy box', 'the snow fort', 'the pillow fort', 'the broom closet', 'the bakery', 'the treehouse', 'the sandbox', 'the toboggan hill', 'the frozen pond', 'the library', 'the playground', 'the car wash', 'the bunk bed', 'the cookie factory', 'the pumpkin patch', 'the duck pond', 'the mitten pile', 'the snowman factory', 'the toothbrush cup', 'the old oak tree', 'the candy shop', 'the hay loft', 'the sleepy cave', 'the hot tub', 'the jelly aisle', 'the lost sock pile', 'the parade route', 'the bouncy castle', 'the mud puddle', 'the cocoa stand', 'the flower pot', 'the cornfield', 'the ice rink', 'the school bus', 'the noodle factory', 'the tinsel closet', 'the farmers market', 'the kitchen sink', 'the fort of blankets', 'the sledding hill'],
  adjective: ['squishy', 'sparkly', 'grumpy', 'wobbly', 'fuzzy', 'sticky', 'ridiculous', 'soggy', 'enormous', 'tickly', 'crunchy', 'shiny', 'bouncy', 'slippery', 'lumpy', 'giggly', 'wiggly', 'goofy', 'bumpy', 'frosty', 'gooey', 'jolly', 'silly', 'squeaky', 'fluffy', 'clumsy', 'jiggly', 'slimy', 'wonky', 'snazzy', 'zippy', 'itchy', 'sneezy', 'cranky', 'floppy', 'stripy', 'glittery', 'dizzy', 'puffy', 'chunky', 'sleepy', 'bubbly', 'crinkly', 'spotty', 'speedy', 'cuddly', 'rumbly', 'toasty', 'splendid', 'jumbo', 'polka-dotted'],
  number: ['seven', 'forty-two', 'nineteen', 'three hundred', 'eleventy', 'twelve', 'a gazillion', 'five', 'ninety-nine', 'thirteen', 'sixty', 'one million', 'twenty-seven', 'eighty-eight', 'six hundred', 'umpteen', 'a zillion', 'a bazillion', 'seventeen', 'fifty-three', 'one hundred', 'nine', 'forty', 'eleven', 'four thousand', 'eight', 'thirty-six', 'two hundred', 'fourteen', 'ninety', 'seventy-seven', 'twenty', 'a bajillion', 'a jillion', 'sixteen', 'three', 'twenty-three', 'one thousand', 'sixty-four', 'eleventy-one', 'thirty', 'fifteen', 'a trillion', 'ten thousand', 'eighteen', 'two', 'fifty', 'ninety-one', 'four', 'eighty', 'eighty-one', 'forty-four'],
  exclamation: ['Holy hot cocoa!', 'Galloping gumdrops!', 'Jingle my bells!', 'Oh, fiddlesticks!', 'Yikes and yodel!', 'Mercy me!', 'Sizzling snowballs!', 'Well, butter my biscuit!', 'Zoinks!', 'Gadzooks!', 'Fa-la-la-lawsy!', 'Holy mackerel!', 'Cinnamon and sprinkles!', 'Leaping lollipops!', 'Jumping jellybeans!', 'Crumbs and cookies!', 'Oh, for pete\'s sake!', 'Mashed marshmallows!', 'Hoppin\' hiccups!', 'Snowflakes and sausages!', 'Goodness gracious!', 'Tinsel and tangles!', 'Holy toboggan!', 'Merry mayhem!', 'Whoopsie-daisy!', 'Stars and stockings!', 'Sleigh bells, spaghetti!', 'Hot diggity dog!', 'Gingerbread gracious!', 'Oh, my stars!', 'Fuzzy fiddlesticks!', 'Great googly moogly!', 'Flapping flapjacks!', 'Jolly jumping jingle!', 'Candy cane crumbs!', 'Sufferin\' succotash!', 'Wowie wow wow!', 'Bless my mittens!', 'Dingle-dangle!', 'Hurrah and hooray!', 'Oh, banana bread!', 'Frosty fudge!', 'Yippee-ki-yay-yay!', 'Tickle my toes!', 'Hickory dickory!', 'Blimey and biscuits!', 'Pickles and parsnips!', 'Roly-poly reindeer!', 'Pudding and pie!', 'Whiskers and waffles!'],
  smell: ['stinky socks', 'burnt toast', 'wet dog', 'peppermint', 'old cheese', 'pine needles', 'gym shoes', 'warm cookies', 'cabbage', 'cinnamon', 'moldy bread', 'skunk', 'boiled broccoli', 'wet mittens', 'campfire smoke', 'fresh snow', 'pickle juice', 'soggy cereal', 'sweaty sneakers', 'roasted chestnuts', 'spicy meatballs', 'damp towels', 'garlic bread', 'bubble gum', 'mothballs', 'buttered toast', 'melted crayons', 'stinky cheese', 'lavender soap', 'fresh paint', 'old pizza', 'hay and horses', 'sugar plums', 'clementines', 'burnt marshmallows', 'dirty laundry', 'vanilla frosting', 'toasted waffles', 'leftover soup', 'fishy fish sticks', 'candle wax', 'wet wool', 'banana peels', 'lemon cleaner', 'bacon', 'eggy sandwiches', 'pine tar', 'syrupy pancakes'],
  dance: ['the chicken dance', 'the moonwalk', 'the robot', 'the worm', 'the macarena', 'the jig', 'the twist', 'the floss', 'the waltz', 'the sprinkler', 'the cha-cha', 'the hokey pokey', 'the wobbly jelly shuffle', 'the penguin waddle', 'the snowflake spin', 'the noodle wiggle', 'the sleigh bell shimmy', 'the reindeer prance', 'the sock slide', 'the disco duck', 'the jingle jive', 'the tinsel twirl', 'the gingerbread strut', 'the elf hop', 'the frosty flop', 'the pretzel twist', 'the bunny hop', 'the conga line', 'the limbo', 'the polka', 'the cookie shake', 'the snowman stomp', 'the pickle polka', 'the tippy-toe tango', 'the marshmallow bounce', 'the squirrel scurry', 'the goose strut', 'the mitten mambo', 'the spaghetti swirl', 'the jolly jig', 'the toasty tap dance', 'the flapjack flip', 'the yodel yank', 'the sleepy sloth slide', 'the bumblebee buzz', 'the giggle jiggle', 'the snow angel swish', 'the pillow plop', 'the cocoa shuffle', 'the candy cane sway', 'the llama lunge'],
}

export const AGES: AgeBracket[] = ['little-kid', 'big-kid', 'teen', 'adult', 'grandparent']
export const PRONOUNS: Pronoun[] = ['he', 'she', 'they']
export const PETS: PetType[] = ['dog', 'cat', 'mouse']
export const MAX_ITEM = items.length

export const randomFrom = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]

export function randomSetup(): Setup {
  const names = [...NAME_POOL].sort(() => Math.random() - 0.5) // three different names: "Hazel and Hazel" confuses choices
  const person = () => ({
    name: names.pop()!,
    age: randomFrom(AGES),
    pronoun: randomFrom(PRONOUNS),
    startItem: 1 + Math.floor(Math.random() * MAX_ITEM),
    look: Math.floor(Math.random() * 3),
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
