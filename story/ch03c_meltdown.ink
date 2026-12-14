=== meltdown ===
# chapter:meltdown
{~There was a very odd noise coming from the kitchen. It sounded like an elf having a very big feeling.|From the kitchen came a whimper, a clatter, and a sound like a kettle falling down the stairs.|The kitchen door burst open, and out rolled a cloud of sprinkles and one wailing elf.} # page # img:meltdown-kitchen
{~Figgins was in the middle of the floor, wailing, surrounded by spilled cocoa, flour, and {ad_number} jars of sprinkles.|There were sprinkles on the ceiling, sprinkles on the fridge, and one extremely sad elf in the middle, sitting in a puddle of cocoa.|The kitchen looked like a rainbow had sneezed. In the middle sat Figgins, with a spatula in each hand and no hope at all.}
Figgins threw his arms up and wailed.
{~"It is all ruined! The list! The map! The sleigh! The cocoa! Everything!"|"I can't do it! I am too small! And the clipboard is too big!"|"Christmas is doomed! And so are all the snacks!"} # voice:elf
-> gag("hero") ->
{~Santa sat down beside him, and the whole floor creaked.|Santa lowered himself to the kitchen floor with a tremendous whump.|Santa tried to hug Figgins, but the elf was too sprinkly and slipped right out of his arms.}
{~"There, there."|"There, there, little friend."|"Oh dear. Oh dear me. Sprinkles."} # voice:santa
{~{grownup_name} took one look at the mess, one look at Figgins, and said quietly, "Let me find a towel."|{sidekick_name} tiptoed in, and slipped on a sprinkle, and slid all the way across the room, going "{ad_sound}!"|{hero_name} looked at the kitchen, and the kitchen looked back. Nobody knew where to start.}
-> take(Items.fruitcake) ->
-> calm

= calm
{~Figgins sat in a puddle of cocoa, shaking so hard that his hat bells made a tune.|Figgins hugged his clipboard and shook so hard that the sprinkles slid off his shoulders in tiny avalanches.|Figgins hiccuped, and a cloud of sprinkles puffed up out of his hat.} # page # img:meltdown-hug
{~Somebody was going to have to get him to calm down before dawn.|Nothing was going to get done until Figgins stopped shaking.|The Chief Elf was the one who knew where everything was. He had to stop panicking, and fast.}
{~Everyone, take a big calm breath... and out!|Everybody, breathe in slowly... and out with a big whoosh!|Everyone, take a deep breath, hold it, hold it... and out!} # act
{~"I can't find the list! I can't find my other boot! I can't find my CALM!"|"I have been in charge for four hundred years and I am doing it all wrong!"|"There is too much going on! It is all going on at once!"} # voice:elf
* [Pass him a clean towel and a quiet minute]
    ~ nice += 1
    {~{grownup_name} handed Figgins a warm towel and said nothing at all. Slowly, the shaking turned to sniffles, and the sniffles turned to sighs.|{hero_name} sat down on the floor beside Figgins, and the two of them breathed in and out together. In, out. In, out.|{grownup_name} fetched a cup of milk and set it down. Figgins sipped, hiccuped, and blinked twice.} # img:meltdown-hug
    -> wrap
* [Stand up to the panic. Who does it?]
    -> who_calm
* {satchel ? Items.elf_hat} [🎒 Put the {item_name(Items.elf_hat)} on and say "Chief Elf, we need you."]
    ~ nice += 1
    {~{hero_name} popped on the elf hat, saluted, and said, "Chief Elf, we need you." Figgins gasped, saluted back, and stood up straight.|The spare hat fit {hero_name} perfectly. Figgins gave a wobbly little smile.|{hero_name} stood up tall in the elf hat, and everyone else stood up tall beside {hero_them}. Figgins looked at the lineup and pulled himself together, one jingle at a time.} # sfx:sleigh-bells # img:meltdown-hug
    {~"Oh. I am needed."|"You are one of us now."|"Chief Elf reporting. Sprinkles and all."} # voice:elf
    -> wrap
* {satchel ? Items.kazoo} [🎒 Play {item_name(Items.kazoo)}]
    ~ nice -= 1
    {~{grownup_name} played a mighty note on the kazoo. BRRRRAAAAP! Figgins stopped mid-wail, mouth open, and then burst out laughing.|The kazoo went "{ad_sound}!" so loudly that all the sprinkles jumped off the ceiling at once.|{hero_name} played "Jingle Bells" on the kazoo, very badly. Figgins stared, then giggled, then wept happily.} # sfx:raspberry # img:meltdown-hug
    -> wrap
* {satchel ? Items.ugly_sweater} [🎒 Wrap him in {item_name(Items.ugly_sweater)}]
    ~ nice += 1
    {~The sweater was so big and so soft and so awfully ugly that Figgins disappeared inside it.|{grownup_name} wrapped the sweater around Figgins like a burrito. The wailing stopped. The sprinkles settled.|The sweater had reindeer on it, and a sleigh, and a candle that blinked. Figgins stared at it and forgot all about being sad.} # img:meltdown-hug
    {~"Oh, this is nice."|"Mmm. Warm."|"I am a burrito now. I accept this."} # voice:elf
    -> wrap

= who_calm
{~Somebody had to wade into the sprinkles and face the panic. Who had the courage?|The kitchen was a mess, the elf was a mess, and the clock was ticking. Who would go in?|It took courage to step into that mess. Who would do it?} # img:meltdown-kitchen
* [{hero_name}]
    -> calm_go("hero")
* [{sidekick_name}]
    -> calm_go("sidekick")
* [{grownup_name}]
    -> calm_go("grownup")

= calm_go(role)
{~{who(role)} took a big breath, rolled up {their(role)} sleeves, and waded into the cocoa puddle.|{who(role)} marched across the sticky floor, past a mountain of sprinkles, straight toward the wailing elf.|{who(role)} crunched across the sprinkles, knelt down, and looked Figgins right in the eye.} # img:meltdown-hug
-> check("calm", role, "bravery", 7) ->
{ passed:
    ~ nice += 1
    {age_of(role) == "grandparent": {who(role)} sat down on the sticky floor, took Figgins on {their(role)} lap, and hummed a lullaby. Figgins was asleep in a minute, and woke up perfectly calm. -> wrap}
    {age_of(role) == "teen": {who(role)} sat on the floor beside Figgins, said, "Okay, deep breaths, dude," and actually meant it. It was the nicest thing anybody did all night. -> wrap}
    {age_of(role) == "pet": {who(role)} curled up in Figgins' lap and purred, or panted, or whatever {they(role)} did. Figgins stopped shaking at once. -> wrap}
    {who(role)} held out both arms, and Figgins fell into them with a squeak. The wailing stopped. The sprinkles stopped falling. The whole kitchen took a long breath. # sfx:sparkle
    -> wrap
}
~ nice -= 1
{age_of(role) == "grandparent": {who(role)} sat down for a cuddle, and then could not get back up. Santa had to haul {them(role)} up. Somewhere in there, Figgins forgot to cry. -> wrap}
{age_of(role) == "teen": {who(role)} said, "Okay, deep breaths, dude," then slipped in the cocoa and landed in the cake. Figgins laughed so hard he forgot to be upset. -> wrap}
{age_of(role) == "pet": {who(role)} started to help, then spotted the sprinkles and ate every one in sight. Figgins stopped crying out of sheer astonishment. -> wrap}
{who(role)} took one step into the cocoa, slid on a sprinkle, and went "{ad_sound}!" all the way across the floor into the fridge. Figgins burst out laughing, which was exactly the point. # sfx:crash
-> wrap

= wrap
{~Figgins sniffed, wiped his nose on his hat, and stood up in the sprinkles, taller than before.|Figgins gave one last hiccup, and a single sprinkle popped out of his ear.|Figgins took a deep breath, blew it out, and blew a sprinkle clean across the room.} # page # img:meltdown-calm
{~"Thank you. I forgot that everything is easier with friends."|"I am sorry. I just got a bit scrunched. Let us go and save Christmas."|"I am better now. I am almost completely better. Let's go."} # voice:elf
{~Together they scraped, swept, and mopped, until the kitchen was almost clean. The sprinkles on the ceiling stayed. They looked pretty.|Everyone grabbed a mop, a rag, or a spoon, and in five minutes the kitchen was nearly spotless. Nearly.|Santa swept, {grownup_name} wiped, and {hero_name} found sprinkles in places sprinkles should not be.}
{~Figgins checked his clipboard, ticked off {ad_number} items, and for the first time in hours, smiled.|Figgins ticked a box on his clipboard. It was the first box he had ticked all night, and it felt wonderful.|Figgins fixed his hat, straightened his boots, and tucked the clipboard under his arm like a captain.} # sfx:sleigh-bells
-> take(Items.pinecone_of_wisdom) ->
-> takeoff
