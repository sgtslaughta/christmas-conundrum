=== santa ===
# chapter:santa
{~Santa Claus sat up in the snow, blinking, with a pine needle stuck to his nose.|The big man in red sat up, wobbled, and said, "Why is the sky on the ground?"|Santa rubbed his head, looked around, and said, "Is it Tuesday?"} # page # img:santa-dazed
{~"Ho... ho... hmm. Where am I? Is this the North Pole? It smells like {ad_smell}."|"Ho ho... whoa. Did somebody move my sleigh? Or my head?"|"Ho. Ho. Oh dear. Did I park on a roof? I did, didn't I?"} # voice:santa
{~His beard was full of sparkles. His belt was on backwards. He looked wonderful and terrible.|He had a candy cane in one ear and a pinecone in the other, and he did not seem to mind.|His hat sat sideways, his boots were on the wrong feet, and his beard glittered like a disco ball.}
-> gag("sidekick") ->
{~{grownup_name} whispered, "Wave, everyone." So everyone waved at Santa. Santa waved back, at the wrong chimney.|{hero_name} waved. {sidekick_name} waved. {grownup_name} waved. Santa waved back, but at a bird.|Everyone waved, and Santa waved back, but at a snowman who was not there.}
{~Everyone, wave and shout HELLO SANTA!|Everybody shout HELLO SANTA, as loud as you can!|Wave both hands and shout HELLO SANTA!} # act
Then Santa gasped.
"{hero_name}, {sidekick_name}, and {grownup_name}! You are on the Nice List! Or maybe the Naughty one. I can't read my own writing." # voice:santa
* [Say hello and help him up]
    ~ nice += 1
    {~{hero_name} and {grownup_name} each took an arm and heaved. Santa came up with a pop, like a cork.|Everybody pulled together, and Santa rose out of the snow in one big red wobble.|{sidekick_name} tugged his sleeve, {hero_name} pushed from behind, and up went Santa.} # img:santa-dazed
    -> elf
* {satchel ? Items.cocoa_thermos} [🎒 Pour Santa a cup from the {item_name(Items.cocoa_thermos)}]
    ~ nice += 1
    {~Steam curled up. Santa sniffed, sipped, and his eyes went wide. "Cocoa!" he said, and he stood right up.|One sip of bottomless cocoa and Santa's cheeks went rosy. He had not been this awake since 1823.|Santa drank the whole cup in one gulp. The thermos refilled itself, politely.} # sfx:sparkle # img:santa-dazed
    -> elf

= elf
A tiny green blur zoomed out of the sleigh and bonked into the chimney. # page # img:santa-elf # sfx:crash
{~A tiny green blur zoomed out of the sleigh, bonked into the chimney, and hung by one boot.|The blur slid down a drainpipe and stopped, upside down, in front of the family.|A tiny someone dangled from the gutter, covered in soot and dignity.}
{~"Chief Elf Figgins Twinkletoes, reporting for duty! Sort of. I am upside down."|"Figgins Twinkletoes, Chief Elf, at your service!"|"Chief Elf Figgins Twinkletoes! Don't mind the soot. It is the latest fashion."} # voice:elf
{~Figgins had a big green hat, tiny boots, and a clipboard with {ad_number} problems on it.|Figgins was only as tall as a loaf of bread, and wore a hat that jingled like a bag of spoons.|Figgins was about the size of a teapot, and was carrying a clipboard that was bigger than all of him.}
{~"The magic is scrambled! The reindeer are scattered! The presents are all mixed up!"|"It is a disaster! Presents in the wrong sacks, reindeer in the wrong zip codes, and the cookies are on strike!"|"We are in a pickle! An extremely large {ad_adjective} pickle! And the dawn is coming!"} # voice:elf
Santa nodded gravely.
{~"And all the presents must go out before dawn."|"We have to deliver every gift before sunrise. That is the rule."|"Before the sun comes up. That is the ONLY rule. Well, one of {ad_number}."} # voice:santa
{~Figgins pointed at the hat on his own head, and then at {hero_name}'s head, and then at the hat again.|Figgins squinted at {hero_name}, nodded, and pulled a spare hat out of nowhere.|Figgins held out a spare green hat. "You'll need this," he said. "Every helper needs a hat."}
-> take(Items.elf_hat) ->
-> reindeer

= reindeer
Two shaggy heads popped up out of the snowbank, and then a whole tangle of antlers. # page # img:santa-reindeer # sfx:reindeer-snort
{~One shook snow out of his ears and pointed a hoof at the other.|One snorted a puff of glitter and nodded toward the other, who was upside down.|One reindeer saluted with a hoof. The other was too tangled to salute.}
{~"Blitzen! And that's Comet. She's upside down."|"I'm Blitzen, and this is Comet. We have been tumbling since the second chimney."|"Blitzen, reporting! Comet is here too. Comet is mostly here."} # voice:reindeer
{~Comet sneezed a puff of glitter, stood up, fell down, and stood up again.|Comet shook out her antlers and glitter rained over everyone.|Comet blinked and looked around the roof very slowly.}
{~"The others flew off in all directions. I think one is in the pool."|"Somebody lost the sleigh bell. Also the map. Also my lunch."|"Dancer is in the pond. Prancer is on the garage. The rest are... around."} # voice:reindeer
{~{sidekick_is_pet: {sidekick_name} sniffed noses with Blitzen, and the two of them became best friends in the blink of an eye.|{sidekick_name} gave Blitzen a very serious hug, and Blitzen looked at the sky for help.}|{grownup_name} patted Comet on the nose and said, "There, there."|{hero_name} scratched Blitzen behind the ear, and Blitzen's back leg started thumping.}
The sky was turning from midnight blue to a worried kind of purple. # sfx:sleigh-bells
Santa smiled a very small smile.
"So, where shall we begin?" # voice:santa
* [Round up the scattered reindeer]
    ~ nice += 1
    {~"Reindeer first," said {hero_name}. "They know the way." Blitzen gave a happy snort.|"Let's find the herd," said {hero_name}. Comet's ears went up, up, up.|"Reindeer first," said {hero_name}, and {grownup_name} nodded, because it made sense.} # img:santa-reindeer
    -> roundup
* [Fix the sleigh in the garage]
    {~"Sleigh first," said {hero_name}. "We can't go anywhere without it." Santa tapped his nose, which meant yes.|"Let's fix the sleigh," said {hero_name}. Figgins saluted with the wrong hand.|"We need the sleigh," said {hero_name}. {grownup_name} reached for a wrench, and a roll of tape.} # img:santa-reindeer
    -> garage
* [Calm poor Figgins down]
    ~ nice += 1
    {~"Figgins first," said {hero_name}. "He looks like he could use a hug." From the kitchen came a loud, soggy sniffle.|"Figgins needs a minute," said {hero_name}. Behind the kitchen door, a tiny wail went up, and a pan went clang.|"First, Figgins," said {hero_name}, and picked up a tissue. Santa nodded and pointed at the kitchen, where a small green elf was sobbing into a muffin.} # img:santa-elf
    -> meltdown
