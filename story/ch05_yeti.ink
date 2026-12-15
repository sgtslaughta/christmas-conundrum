=== yeti ===
{~Out of the gray cloud blew a blizzard so thick the sleigh bells froze mid-jingle.|The clouds closed in, and the whole sky turned into a snow globe somebody was shaking.} # page # chapter:conundrum # img:yeti-appear
A yeti loomed in the swirl, big as a barn and shaggy as a haystack, with a nose like a cherry. Two bare toes poked out of the fur, blue as ice and grumpier than any {ad_animal}.
"AAAH... AAAH... CHOOOOO!" # voice:yeti
The sneeze spun the sleigh like a top, and the snow tasted faintly of {ad_food}. Santa's hat popped off with a loud "{ad_sound}!" # sfx:whoosh
Everyone, shiver and shout "{ad_exclamation}" # act
-> who_setup ->
* [{hero_name}]
    -> attempt("hero", stat_name())
* [{sidekick_name}]
    -> attempt("sidekick", stat_name())
* [{grownup_name}]
    -> attempt("grownup", stat_name())
* {satchel ? Items.snow_globe} [🎒 Shake {item_name(Items.snow_globe)} at the blizzard]
    ~ solved_by = "snow_globe"
    ~ conundrum_passed = true
    {~{hero_name} shook the little snow globe, and the great blizzard turned into a tiny one, right inside the glass. The yeti peered in, delighted.|One shake, and the wind took a deep breath and tucked itself inside the globe. The sky went clear and sparkly.} # sfx:sparkle
    "My storm! In a ball! I love it!" # voice:yeti
    -> yeti_after
* {satchel ? Items.fruitcake} [🎒 Offer {item_name(Items.fruitcake)}]
    ~ nice += 1
    ~ solved_by = "fruitcake"
    ~ conundrum_passed = true
    {~{grownup_name} held up the fruitcake. The yeti took a bite, chewed for a very long time, and burst into happy tears.|The yeti took the fruitcake in two fingers like a fancy jewel. He had never had a snack that fought back, and he loved it.} # sfx:munch
    "Best. Snack. Ever. It is like chewing a brick of sunshine!" # voice:yeti
    -> yeti_after
* {satchel ? Items.sock} [🎒 Hand over {item_name(Items.sock)}]
    ~ nice += 1
    ~ solved_by = "sock"
    ~ conundrum_passed = true
    {~{grownup_name} held out the sock. The yeti looked at it, looked at his blue toes, and pulled it onto his enormous foot. It stretched. It fit. It looked fabulous.|The yeti gasped, snatched the sock, and wiggled it onto one giant toe, and the toe lit up like a lamp.} # sfx:sparkle
    "My toe! It is warm! It is fancy!" # voice:yeti
    -> yeti_after
* [Stick out your tongue and blow a raspberry at him]
    ~ nice -= 1
    ~ solved_by = ""
    ~ conundrum_passed = false
    {~{hero_name} blew a loud raspberry, and for a moment the wind went silent.|{grownup_name} blew a raspberry that rattled the reindeer's antlers. Nobody expected that.} # sfx:raspberry
    The yeti blinked, took a tremendous breath, and sneezed the sleigh into a spin, until one reindeer was facing backward.
    "Maybe let us try something with fewer raspberries." # voice:santa
    -> yeti_after

=== yeti_outcome(role, stat)
{stat == "bravery":
    {passed:
        {age_of(role) == "pet": {who(role)} marched right up to the yeti's toes and stood there, not afraid of a thing. The yeti could not help but grin. # sfx:santa-chuckle -> yeti_after}
        {age_of(role) == "grandparent": {who(role)} walked straight up to the yeti and said, "Young man, where is your scarf?" The yeti froze, and then shuffled his feet like a little boy. # sfx:thud -> yeti_after}
        {~{who(role)} flew right up to the giant, nose to nose, and did not blink. The yeti blinked first, and then he looked a bit ashamed of himself.|{who(role)} stood up in the sleigh and shouted, "We are just passing through!" so bravely that the wind forgot to blow.|{who(role)} marched to the front, planted both feet, and stared the blizzard down. The blizzard flinched.} # sfx:wind
        {~"Oh. You are not scared of me." # voice:yeti|"Nobody ever stares back at me!" # voice:yeti}
        -> yeti_after
    }
    {age_of(role) == "pet": {who(role)} charged boldly forward, skidded on the ice, and slid under the yeti's legs and out the other side. The yeti turned around, confused. # sfx:slide-whistle -> yeti_after}
    {age_of(role) == "teen": {who(role)} said, "Whatever, I'm not afraid," and then the yeti sneezed, and {who(role)} shrieked and went flying into a snowbank. Very brave. Very loud. # sfx:whoosh -> yeti_after}
    {~{who(role)} puffed up and charged forward, and the yeti sneezed. Up went {who(role)}, over the sleigh, and into a snowbank with a soft whump.|{who(role)} took one brave step, and the wind blew {their(role)} hat over {their(role)} face. {They(role)} marched on, bravely, straight into a reindeer.|{who(role)} said, "I am NOT scared," in a voice like a squeaky door. The yeti leaned in, and {who(role)} fell backward into the sacks.} # sfx:crash
    -> yeti_after
}
{stat == "cheer":
    {passed:
        {age_of(role) == "little-kid": {who(role)} began to sing "{ad_sillyWord}, {ad_sillyWord}, {ad_sillyWord}" at the top of {their(role)} lungs. The yeti sat down in the snow and clapped along, and the blizzard calmed to a hush. # sfx:thud -> yeti_after}
        {age_of(role) == "grandparent": {who(role)} sang a lullaby from long, long ago. The yeti's eyes drooped, and his nose stopped running, and the blizzard sighed itself away. # sfx:sparkle -> yeti_after}
        {~{who(role)} did {ad_dance} in the middle of the sleigh, and the yeti began to copy, shaking the whole sky with his big feet.|{who(role)} started a song about warm socks and hot cocoa. The yeti hummed along, and every snowflake slowed down to listen.|{who(role)} leaned over and shouted, "Happy holidays, big friend!" The yeti's whole face lit up like a lantern.} # sfx:sleigh-bells
        {~"Nobody has ever sung to me before!" # voice:yeti|"Again! Again! Do the dance again!" # voice:yeti}
        -> yeti_after
    }
    {age_of(role) == "pet": {who(role)} did {their(role)} very best cheer. It was mostly {ad_sound}, then some more {ad_sound}, and then a sneeze. The yeti sneezed back, and everyone laughed. # sfx:dog-bark -> yeti_after}
    {age_of(role) == "teen": {who(role)} began a cheer, saw everyone looking, went bright red, and finished it in a whisper. The yeti clapped slowly anyway. # sfx:thud -> yeti_after}
    {~{who(role)} began to sing, but the wind stole the words and tied them in a knot. What came out was "{ad_exclamation}", and then a hiccup.|{who(role)} bowed too low, and the wind took {their(role)} hat. A snowflake landed on {their(role)} tongue, and the whole song came out as "bleh."|{who(role)} gave the loudest cheer {they(role)} could, and the sneeze blew it back into {their(role)} face. The yeti laughed so hard he forgot to sniffle.} # sfx:raspberry
    -> yeti_after
}
{passed:
    {age_of(role) == "grandparent": {who(role)} looked at the bare blue toes and said, "He needs a sock. I knew it." {They(role)} {are(role)} always right about socks. The yeti sniffed, and his eyes shone. # sfx:santa-chuckle -> yeti_after}
    {age_of(role) == "pet": {who(role)} sniffed the air, tilted {their(role)} head, and led everyone's eyes to the yeti's blue toes. Of course. He was freezing. # sfx:reindeer-snort -> yeti_after}
    {~{who(role)} stared and stared. Then it came to {them(role)}: those bare blue toes! The yeti was not grumpy. The yeti was cold.|{who(role)} watched the yeti shiver, and pieced it all together. Cold toes, sneezes, crankiness. The big furry fellow just needed a warm foot.|{who(role)} snapped {their(role)} fingers. "He is not mean," {they(role)} said. "He is freezing. Look at his toes!"} # sfx:sparkle
    {~"Yes! My toes! They are icicles!" # voice:yeti|"Nobody ever noticed my toes before!" # voice:yeti}
    -> yeti_after
}
{age_of(role) == "grandparent": {who(role)} thought and thought, then fell asleep on the thinking part. The yeti yawned too, and then he, too, nodded off. Somebody had to nudge them both. # sfx:slide-whistle -> yeti_after}
{age_of(role) == "pet": {who(role)} tried to think but got distracted by a snowflake, then a bigger snowflake, then a snowflake that looked like lunch. Nobody blamed {them(role)}. # sfx:thud -> yeti_after}
{~{who(role)} thought so hard that a snowflake landed on {their(role)} forehead and did not melt. No brilliant plan came. Just a very cold forehead.|{who(role)} came up with three ideas, and all of them were about cocoa. Not one of them helped, but they all sounded delicious.|{who(role)} looked at the yeti, then the sleigh, then the yeti again. After a long silence, {they(role)} said, "Hm." That was all. It was a very thoughtful Hm.} # sfx:santa-chuckle
{~"It is not your fault. Thinking is hard in a blizzard." # voice:santa|"Do not worry. Sometimes the best plan is a long pause." # voice:santa}
-> yeti_after

=== yeti_after
In the end, the yeti was no monster, just a big, soft, shivering fellow with a sneeze problem. # img:yeti-after
{conundrum_passed:
    {~The blizzard drifted off, and the stars came out to see what the fuss was.|The wind sighed, the snow settled, and a patch of clear sky opened like a window.}
- else:
    {~It was messy, and loud, and somebody was missing a mitten, but the storm fizzled out all the same.|The storm fizzled out, because the yeti was too embarrassed to keep sneezing.}
}
"Come back soon! Or never! Whichever you like! I will sneeze you a tailwind." # voice:yeti
{~{solved_by == "sock": The sleigh lifted off, and the yeti waved until the sleigh was a speck, with one fancy toe wiggling.|The sleigh lifted off, and the yeti waved until the sleigh was a speck.}|On sped the sleigh, with the snow behind it and the bells ringing in front of it.} # sfx:sleigh-bells
-> delivery
