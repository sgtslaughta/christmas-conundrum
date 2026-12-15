VAR delivered_by = ""
VAR secret_kept = false

=== delivery ===
# chapter:delivery
{late >= 2:The sun was peeking up! Santa pulled the EMERGENCY ZOOM lever, and everybody's cheeks flapped.|{late == 1:A pink glow crept along the sky. Santa cracked his knuckles and flew faster.|Still dark and starry. Thanks to the crew, Santa was right on time.}} # page # img:delivery-home
{~The sleigh raced the sunrise, dropping presents everywhere, even in {ad("place")}. That made {ad("number")} chimneys!|Chimney after chimney whizzed by, and somebody even left a present in {ad("place")}. The count stood at {ad("number")}.}
The elves checked the list so fast their pencils smoked. # sfx:sleigh-bells
{obstacle == "yeti":
    Far below, a furry figure waved one toe, which is yeti for "good luck."
}
{obstacle == "accountant":
    A stamp flashed behind them, saying DELIVERED.
}
{obstacle == "geese":
    Behind them, the geese sent a rude, friendly goodbye.
}
Everybody, shout HO HO HO! # act
The sleigh dipped toward a crooked chimney. It was their very own house!
{~"Last stop, your house. I am too round for that chimney. Somebody small and sneaky, please!" # voice:santa|"The last one is yours! I am far too round for that chimney. Somebody small and sneaky, please!" # voice:santa}
Who will sneak down the chimney? # ask # power:cleverness
* [{hero_name}]
    -> sneak("hero")
* [{sidekick_name}]
    -> sneak("sidekick")
* [{grownup_name}]
    -> sneak("grownup")
* [Chuck the whole sack down the chimney and run]
    ~ nice -= 1
    -> chuck
* {satchel ? Items.magic_key} [🎒 Use {item_name(Items.magic_key)}]
    ~ delivered_by = "key"
    ~ nice += 1
    {hero_name} held up {item_name(Items.magic_key)}, glowing like a tiny lighthouse, and asked a question. # sfx:unlock
    {~"Why not use the front door?" # voice:narrator|"Santa, have you ever tried the front door?" # voice:narrator}
    Santa blinked.
    {~"The front door! In all these years, I never thought of that." # voice:santa|"The door! I have been going down chimneys since the dawn of time!" # voice:santa}
    Click! The magic key turned like it had been waiting its whole life, and every present tiptoed in past the sleeping {ad("animal")} slippers and under the tree. # sfx:sparkle
    {~"No soot. No chimney. No stuck. Genius!" # voice:elf|"We could have done this for centuries!" # voice:elf}
    -> dawn
* {satchel ? Items.sock} [🎒 Hang {item_name(Items.sock)} on the mantel]
    ~ delivered_by = "sock"
    ~ nice += 1
    The mantel had a row of stockings and one empty nail. Very gently, {hero_name} hung {item_name(Items.sock)} on it, and it fit like it had always lived there. # sfx:thud
    Santa took off his hat and filled the sock to the brim, with a candy cane on top.
    {~"That nail has been empty since the house was built. The sock was the missing piece." # voice:elf|"I have been looking for that stocking for years. It was always yours." # voice:elf}
    -> dawn

= sneak(role)
~ delivered_by = role
{age_of(role) == "pet":
    {who(role)} wriggled up beside the chimney with a sack of presents tied on, and peered down.
- else:
    {who(role)} took a sack of presents and crept up to the chimney's edge.
}
-> check("delivery-cleverness", role, "cleverness", 7) ->
{passed:
    -> win(role)
}
-> flop(role)

= win(role)
{age_of(role):
- "pet":
    {~{who(role)} slipped down the chimney like a sneaky shadow and towed the sack all the way to the tree.|{who(role)} wriggled down without a sound and came out in a puff of soot, with every present after.} # sfx:tiptoe
- "little-kid":
    {~{who(role)} slid down in a giggling whoosh, landed on a cushion, and tiptoed as if the floor were eggs.|{who(role)} went down headfirst, came up the right way, and not one present went "crunch."} # sfx:whoosh
- "teen":
    {~{who(role)} dropped into the fireplace without a sound and gave everyone a lazy thumbs-up.|{who(role)} slid down silently, mouthed "easy," and honestly, it was a pretty good drop.} # sfx:thud
- "grandparent":
    {~{who(role)} slid down like a much younger person and arranged every present like a professional.|{who(role)} came down without a hitch. Nobody dared ask how.} # sfx:tiptoe
- else:
    {~{who(role)} lowered {them(role)}self down with a careful plan and landed so quietly that a mouse sat up and clapped.|{who(role)} slipped down as smooth as a spoon and reached the tree with every present in one piece.} # sfx:tiptoe
}
{~"Perfect! Not a creak!" # voice:elf|"Textbook delivery. I am putting that in the brochure." # voice:elf}
~ nice += 1
-> dawn

= chuck
~ delivered_by = "chuck"
{hero_name} swung the whole sack over the chimney, squeezed both eyes shut, and let go. THUMP, thump, WHUMP! # sfx:crash
Figgins covered his eyes with his clipboard.
{~"That is not in the manual!" # voice:elf|"Nobody saw that. Nobody saw that!" # voice:elf}
The presents landed under the tree a little squashed, but with a bow on every one.
-> dawn

= flop(role)
{age_of(role):
- "pet":
    {~{who(role)} tumbled down the chimney in a big black whoosh and left sooty tracks across the whole white rug.|{who(role)} landed in the ashes with a puff, then walked in a big circle, leaving sooty tracks everywhere.}
- "little-kid":
    {~{who(role)} got stuck halfway, giggled, and fell asleep right there. Santa had to hum a lullaby to keep the chimney quiet.|{who(role)} slipped on a loose brick, flipped twice, and landed in the fireplace as a very small, very sooty snowman.}
- "teen":
    {~{who(role)} pulled out a phone to film the moment and dropped it with a clang. The whole chimney said "BONG."|{who(role)} filmed a "behind the scenes" video on the way down, tripped on a ledge, and landed in the soot.}
- "grandparent":
    {~{who(role)} got stuck in the middle with both elbows out and said it was just resting. It took Santa, Figgins, and butter to get {them(role)} out.|{who(role)} wedged tight and began to tell a story. A good one, but not the time.}
- else:
    {~{who(role)} got stuck halfway with both feet kicking. Santa grabbed one boot, Figgins the other, and out {they(role)} came with a loud POP.|{who(role)} got turned around and ended up in the fireplace with a lot of soot and a very surprised face.}
}
{~The presents landed under the tree anyway, with only a little soot on the star.|Nobody woke up, even when a stocking went "boing."} # sfx:crash
{~"Tidy enough! We will call the soot a special effect!" # voice:elf|"Ho ho... that will do. Nobody ever checks the soot." # voice:santa}
-> dawn

= dawn
~ secret_kept = nice >= 1
The sun peeked up. A very early bird went "{ad("sound")}!" and the world smelled of {ad("smell")} and morning. # img:delivery-dawn
{secret_kept:
    {~"You were the best crew a Santa ever had. Keep this our little secret, and I will be very proud." # voice:santa|"Not a word to anybody, now. A good crew keeps a good secret." # voice:santa}
- else:
    {~"You were the best crew a Santa ever had. Tell everyone at breakfast. Nobody will believe you!" # voice:santa|"Spill it all at breakfast if you must. I will deny everything!" # voice:santa}
}
Santa winked, the reindeer stamped, and the whole sky turned pink and gold. # sfx:sleigh-bells
-> endings
