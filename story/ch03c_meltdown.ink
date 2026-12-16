=== meltdown ===
# chapter:meltdown
~ job = "meltdown"
Figgins sat in the middle of the kitchen floor, wailing, surrounded by spilled cocoa, {ad("food")}, and {ad("number")} jars of sprinkles. # img:meltdown-hug
"It is all ruined! The list! The map! The sleigh! Everything is {ad("adjective")}! The clipboard is too big!" # voice:elf
-> gag("hero") ->
Santa tried to hug Figgins, but the elf was too sprinkly and slipped right out of his arms.
{~Somebody had to get him calm before dawn. He was the one who knew where everything was.|Nothing was going to get done until Figgins stopped shaking.}
{~Everyone, take a big calm breath... and out!|Everybody, breathe in slowly... and out with a big whoosh!} # act
Who will help Figgins feel better? # ask # power:bravery
* [Pass him a clean towel and a quiet minute]
    ~ nice += 1
    {~{grownup_name} handed Figgins a warm towel and said nothing at all. Slowly, the shaking turned to sniffles, and the sniffles turned to sighs.|{hero_name} wrapped a clean towel around Figgins, sat down on the floor beside him, and the two of them breathed in and out together. In, out. In, out.} # sfx:tiptoe
    -> wrap
* [{hero_name}]
    -> calm_go("hero")
* [{sidekick_name}]
    -> calm_go("sidekick")
* [{grownup_name}]
    -> calm_go("grownup")
* {satchel ? Items.elf_hat} [🎒 Put on {item_name(Items.elf_hat)} and say "Chief Elf, we need you."]
    ~ nice += 1
    {hero_name} popped on the elf hat, saluted, and said, "Chief Elf, we need you." Figgins gasped, saluted back, and stood up straight. # sfx:sleigh-bells
    "Oh. I am needed." # voice:elf
    -> wrap
* {satchel ? Items.kazoo} [🎒 Play {item_name(Items.kazoo)}]
    ~ nice -= 1
    {grownup_name} played a mighty note on the kazoo. BRRRRAAAAP! Figgins stopped mid-wail, mouth open, and then burst out laughing. # sfx:raspberry
    -> wrap
* {satchel ? Items.ugly_sweater} [🎒 Wrap him in {item_name(Items.ugly_sweater)}]
    ~ nice += 1
    {grownup_name} wrapped the sweater around Figgins like a burrito. The wailing stopped. The sprinkles settled. # sfx:whoosh
    "I am a burrito now. I accept this." # voice:elf
    -> wrap

= calm_go(role)
{~{who(role)} took a big breath and waded into the cocoa puddle.|{who(role)} crunched across the sprinkles and looked Figgins right in the eye.}
-> check("calm", role, "bravery", 7) ->
{ passed:
    ~ nice += 1
    {age_of(role) == "grandparent": {who(role)} sat down on the sticky floor, took Figgins on {their(role)} lap, and hummed a lullaby. Figgins was asleep in a minute, and woke up perfectly calm. # sfx:sleigh-bells -> wrap}
    {age_of(role) == "teen": {who(role)} sat beside Figgins, said, "Okay, deep breaths, dude," and actually meant it. It was the nicest thing anybody did all night. # sfx:santa-chuckle -> wrap}
    {age_of(role) == "pet": {who(role)} curled up in Figgins' lap, and Figgins stopped shaking at once. # sfx:thud -> wrap}
    {who(role)} held out both arms, and Figgins fell into them with a squeak. The wailing stopped. The whole kitchen took a long breath. # sfx:sparkle
    -> wrap
}
~ nice -= 1
{age_of(role) == "grandparent": {who(role)} sat down for a cuddle, and then could not get back up. Santa had to haul {them(role)} up. Somewhere in there, Figgins forgot to cry. # sfx:thud -> wrap}
{age_of(role) == "teen": {who(role)} said, "Okay, deep breaths, dude," then slipped in the cocoa and landed in the cake. Figgins laughed so hard he forgot to be upset. # sfx:slide-whistle -> wrap}
{age_of(role) == "pet": {who(role)} spotted the sprinkles and ate every one in sight. Figgins stopped crying out of sheer astonishment. # sfx:munch -> wrap}
{who(role)} took one step, slid on a sprinkle, and went "{ad("sound")}!" all the way across the floor into the fridge. Figgins burst out laughing, which was exactly the point. # sfx:crash
-> wrap

= wrap
{~Figgins sniffed, wiped his nose on his hat, and stood up in the sprinkles, taller than before.|Figgins gave one last hiccup, and a single sprinkle popped out of his ear.} # img:meltdown-calm
"{ad("exclamation")} Thank you. I forgot that everything is easier with friends. Let us go and save Christmas." # voice:elf
Together, they scraped, swept, and mopped until the kitchen was almost clean. The sprinkles on the ceiling stayed. They looked pretty.
-> take(Items.fruitcake) ->
-> takeoff
