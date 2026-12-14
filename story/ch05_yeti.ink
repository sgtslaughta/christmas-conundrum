=== yeti ===
{~Out of the gray cloud blew a blizzard so thick that the sleigh bells froze mid-jingle.|The clouds closed in, the wind howled, and the whole sky turned into a snow globe somebody was shaking.|The snow came sideways, and then it came upside down, and then it came out of nowhere at all.} # page # img:yeti-appear
{~Through the whirling white stood a shape as big as a barn, covered in shaggy fur, with enormous blue eyes and a very red nose.|A giant furry figure rose out of the storm, with feet like sofas, fur like a haystack, and a nose like a cherry.|Right in the middle of the sky lane stood a yeti, tall as a house and fluffy as a cloud, with icicles in his whiskers.}
The yeti took a great shuddering breath, and the whole sleigh tilted.
{~"AAAAH... AAAAH... CHOOOOO!"|"HAAAH... HAAAH... ACHOOOOO!"} # voice:yeti
{~The sneeze blew the sleigh backward, and a thousand snowflakes bounced off Santa's belly.|Santa's hat flew off, did a loop, and landed on Comet's antlers.|Snow blasted over the sleigh, and every present rattled like a drawer of spoons.} # sfx:whoosh
{~"Gah! I do not like it when the weather sneezes at me!" # voice:santa|"Hold on to your hats! And your cookies!" # voice:santa}
{~Everyone, sneeze along! Say AH... AH... CHOO! # act|Everybody, shiver and shout BRRRRR! # act}
-> gag("sidekick") ->
{~The yeti sniffled, and a snowball the size of a beach ball dropped off his nose.|The yeti hugged himself and rubbed his arms. He did not look angry. He looked cold, and grumpy, and a little bit lost.|The yeti stamped a foot, and the clouds shook. Then he looked down at that foot and wiggled the toes, which were bare and blue.}
Under all that fur, two enormous bare toes poked out into the cold, and they were bright blue.
-> take(Items.mystery_box) ->
-> yeti_approach

=== yeti_approach
{~There was no way around the yeti, and the sleigh could not go through him.|The yeti blocked the whole sky lane, and the reindeer were beginning to wobble.|Santa had no idea what to do. The yeti stared. The yeti sniffled. Something had to happen.} # page # img:yeti-approach
{~"He's very big!" # voice:elf|"Is it too late to go the long way around?" # voice:elf}
{~"I am a bit cold and a lot grumpy! Go away, little sleigh!" # voice:yeti|"Nobody ever visits! And now you are in my blizzard!" # voice:yeti}
* [Be brave and fly right up to him]
    -> who_step("bravery")
* [Be cheerful and sing him a song]
    ~ nice += 1
    -> who_step("cheer")
* [Be clever and work out what is wrong]
    -> who_step("cleverness")
* {satchel ? Items.snow_globe} [🎒 Shake {item_name(Items.snow_globe)} at the blizzard]
    ~ solved_by = "snow_globe"
    ~ conundrum_passed = true
    {~{hero_name} shook the little snow globe, and the great blizzard turned into a tiny one, right inside the glass. The yeti peered in, delighted.|The snow globe swirled, and the real blizzard sucked itself into it with a sound like a bathtub draining.|One shake, and the wind took a deep breath and tucked itself inside the globe. The sky went clear and sparkly.} # sfx:sparkle
    {~"My storm! In a ball! I love it!" # voice:yeti|"Ooooh! A little blizzard to take home!" # voice:yeti}
    -> yeti_after
* {satchel ? Items.fruitcake} [🎒 Offer {item_name(Items.fruitcake)}]
    ~ nice += 1
    ~ solved_by = "fruitcake"
    ~ conundrum_passed = true
    {~{grownup_name} held up the fruitcake. The yeti sniffed it, took a bite, chewed for a very long time, and then burst into happy tears.|The yeti took the fruitcake in two fingers like a fancy jewel. He had never had a snack that fought back, and he loved it.|The fruitcake was heavy, shiny, and a bit mysterious. The yeti gobbled it up, then licked the plate, then licked the sleigh.}
    {~"Best. Snack. Ever. It is like chewing a brick of sunshine!" # voice:yeti|"Is it a cake? Is it a rock? Who cares! Yum!" # voice:yeti}
    -> yeti_after
* {satchel ? Items.sock} [🎒 Hand over {item_name(Items.sock)}]
    ~ nice += 1
    ~ solved_by = "sock"
    ~ conundrum_passed = true
    {~{grownup_name} held out the sock. The yeti looked at it, looked at his blue toes, and pulled it onto his enormous foot. It stretched. It fit. It looked fabulous.|The yeti gasped, snatched the sock, and wiggled it onto one giant toe, and the toe lit up like a lamp.|{hero_name} offered the fancy sock. The yeti put it on his left foot, then his right foot, then his left again, because he was not sure.} # sfx:sparkle
    {~"My toe! It is warm! It is fancy!" # voice:yeti|"A sock! The finest sock in the whole sky!" # voice:yeti}
    -> yeti_after
* [Stick out your tongue and blow a raspberry at him]
    ~ nice -= 1
    {~{hero_name} stuck out a tongue and blew a loud raspberry. For a moment, the wind went silent.|{sidekick_name} stuck out a tongue and went "{ad_sound}!" at the yeti. It seemed like a good idea.|{grownup_name} blew a raspberry that rattled the reindeer's antlers. Nobody expected that.} # sfx:raspberry # img:yeti-approach
    {~The yeti blinked. Then he took a tremendous breath and sneezed the sleigh into a spin. Round and round it went, until everyone was dizzy and one reindeer was facing backward.|The yeti blinked, sniffed, and sneezed, and the sleigh spun like a top. Santa lost his hat, and it landed on Comet's antlers like a tiny party.}
    {~"Oh dear. That went worse than I thought." # voice:santa|"Maybe let us try something with fewer raspberries." # voice:santa}
    -> retry

=== yeti_outcome(role, stat)
{stat == "bravery":
    {passed:
        {age_of(role) == "pet": {who(role)} marched right up to the yeti's toes and stood there, not afraid of a thing. The yeti could not help but grin. -> yeti_after}
        {age_of(role) == "grandparent": {who(role)} walked straight up to the yeti and said, "Young man, where is your scarf?" The yeti froze, and then shuffled his feet like a little boy. -> yeti_after}
        {~{who(role)} flew right up to the giant, nose to nose, and did not blink. The yeti blinked first, and then he looked a bit ashamed of himself.|{who(role)} stood up in the sleigh and shouted, "We are just passing through!" so bravely that the wind forgot to blow.|{who(role)} marched to the front, planted both feet, and stared the blizzard down. The blizzard flinched.}
        {~"Oh. You are not scared of me." # voice:yeti|"Nobody ever stares back at me!" # voice:yeti}
        -> yeti_after
    }
    {age_of(role) == "pet": {who(role)} charged boldly forward, skidded on the ice, and slid under the yeti's legs and out the other side. The yeti turned around, confused. -> yeti_after}
    {age_of(role) == "teen": {who(role)} said, "Whatever, I'm not afraid," and then the yeti sneezed, and {who(role)} shrieked and went flying into a snowbank. Very brave. Very loud. -> yeti_after}
    {~{who(role)} puffed up and charged forward, and the yeti sneezed. Up went {who(role)}, over the sleigh, and into a snowbank with a soft whump.|{who(role)} took one brave step and the wind blew {their(role)} hat over {their(role)} face. {They(role)} marched on, bravely, straight into a reindeer.|{who(role)} said, "I am NOT scared," in a voice like a squeaky door. The yeti leaned in, and {who(role)} fell backward into the sacks.} # sfx:crash
    -> yeti_after
}
{stat == "cheer":
    {passed:
        {age_of(role) == "little-kid": {who(role)} began to sing "{ad_sillyWord}, {ad_sillyWord}, {ad_sillyWord}" at the top of {their(role)} lungs. The yeti sat down in the snow and clapped along, and the blizzard calmed to a hush. -> yeti_after}
        {age_of(role) == "grandparent": {who(role)} sang a lullaby from long, long ago. The yeti's eyes drooped, and his nose stopped running, and the blizzard sighed itself away. -> yeti_after}
        {~{who(role)} did {ad_dance} in the middle of the sleigh, and the yeti began to copy, shaking the whole sky with his big feet.|{who(role)} started a song about warm socks and hot cocoa. The yeti hummed along, and every snowflake slowed down to listen.|{who(role)} leaned over and shouted, "Happy holidays, big friend!" The yeti's whole face lit up like a lantern.}
        {~"Nobody has ever sung to me before!" # voice:yeti|"Again! Again! Do the dance again!" # voice:yeti}
        -> yeti_after
    }
    {age_of(role) == "pet": {who(role)} did {their(role)} very best cheer. It was mostly {ad_sound}, then some more {ad_sound}, and then a sneeze. The yeti sneezed back, and everyone laughed. -> yeti_after}
    {age_of(role) == "teen": {who(role)} began a cheer, saw everyone looking, went bright red, and finished it in a whisper. The yeti clapped slowly anyway. -> yeti_after}
    {~{who(role)} began to sing, but the wind stole the words and tied them in a knot. What came out was "{ad_exclamation}", and then a hiccup.|{who(role)} bowed too low, and the wind took {their(role)} hat. A snowflake landed on {their(role)} tongue, and the whole song came out as "bleh."|{who(role)} gave the loudest cheer {they(role)} could, and the sneeze blew it back into {their(role)} face. The yeti laughed so hard he forgot to sniffle.} # sfx:raspberry
    -> yeti_after
}
{passed:
    {age_of(role) == "grandparent": {who(role)} looked at the bare blue toes and said, "He needs a sock. I knew it." {They(role)} {are(role)} always right about socks. The yeti sniffed, and his eyes shone. -> yeti_after}
    {age_of(role) == "pet": {who(role)} sniffed the air, tilted {their(role)} head, and led everyone's eyes to the yeti's blue toes. Of course. He was freezing. -> yeti_after}
    {~{who(role)} stared and stared. Then it came to {them(role)}: those bare blue toes! The yeti was not grumpy. The yeti was cold.|{who(role)} watched the yeti shiver, and pieced it all together. Cold toes, sneezes, crankiness. The big furry fellow just needed a warm foot.|{who(role)} snapped {their(role)} fingers. "He is not mean," {they(role)} said. "He is freezing. Look at his toes!"}
    {~"Yes! My toes! They are icicles!" # voice:yeti|"Nobody ever noticed my toes before!" # voice:yeti}
    -> yeti_after
}
{age_of(role) == "grandparent": {who(role)} thought and thought, then fell asleep on the thinking part. The yeti yawned too, and then he, too, nodded off. Somebody had to nudge them both. -> yeti_after}
{age_of(role) == "pet": {who(role)} tried to think but got distracted by a snowflake, then a bigger snowflake, then a snowflake that looked like lunch. Nobody blamed {them(role)}. -> yeti_after}
{~{who(role)} thought so hard that a snowflake landed on {their(role)} forehead and did not melt. No brilliant plan came. Just a very cold forehead.|{who(role)} came up with three ideas, and all of them were about cocoa. Not one of them helped, but they all sounded delicious.|{who(role)} looked at the yeti, then the sleigh, then the yeti again. After a long silence, {they(role)} said, "Hm." That was all. It was a very thoughtful Hm.}
{~"It is not your fault. Thinking is hard in a blizzard." # voice:santa|"Do not worry. Sometimes the best plan is a long pause." # voice:santa}
-> yeti_after

=== yeti_after
{~In the end, the yeti was not scary at all. He was just a big, soft, shivering fellow who had been alone for a very long time.|It turned out that the yeti was only a lonely giant with a runny nose and cold toes, and that was all.|The yeti was no monster. He was a big, furry softy with a sneeze problem.} # img:yeti-after
{conundrum_passed:
    {~The blizzard drifted off, the clouds opened, and the stars came out to see what the fuss was.|The wind sighed, the snow settled, and a patch of clear sky opened up like a window.|The storm quieted, the snowflakes slowed, and the sleigh slid into calm, sparkly air.}
- else:
    {~The blizzard stayed a little while, but the yeti was too embarrassed to keep sneezing, so the storm blew itself out.|It was not the neatest of victories, but the yeti was laughing now, and a laughing yeti makes a very poor blizzard.|It was messy, and it was loud, and somebody was still missing a mitten. But the storm fizzled out all the same.}
}
{~The yeti scooped up the sleigh in his enormous hands, set it down on a cloud, and gave the reindeer a gentle scratch behind the ears.|The yeti made a little pile of snow and shaped it into a tiny snowman, just for Santa. Santa saluted it.|The yeti rubbed his nose, waved a hairy hand, and puffed a path through the clouds, one big breath at a time.}
{~"Thank you for stopping by. Come back soon! Or never! Whichever you like!" # voice:yeti|"I will sneeze you a tailwind. Mind the ice!" # voice:yeti}
{~"A friend in the cold is a friend worth keeping." # voice:santa|"Ho ho! Good job, everybody. On we go." # voice:santa}
{~The sleigh lifted off, the reindeer snorted, and the yeti's blue eyes followed them across the sky. He waved until they were a speck.|On sped the sleigh, with the snow behind it and the bells ringing in front of it. The yeti waved goodbye, with one fancy toe wiggling.} # sfx:sleigh-bells
-> delivery
