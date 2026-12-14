=== santa ===
# chapter:santa
{~Santa Claus sat up in the snow, blinking, with a pine needle stuck to his nose.|The big man in red sat up, wobbled, and said, "Why is the sky on the ground?"|Santa rubbed his head, looked around, and said, "Is it Tuesday?"} # page # img:santa-dazed
{~"Ho... ho... hmm," he said. "Where am I? Is this the North Pole? It smells like {ad_smell}."|"Ho ho... whoa," said Santa. "Did somebody move my sleigh? Or my head?"|"Ho. Ho. Oh dear," said Santa. "Did I park on a roof? I did, didn't I?"} # voice:santa
{~His beard was full of sparkles. His belt was on backwards. He looked wonderful and terrible.|He had a candy cane in one ear and a pinecone in the other, and he did not seem to mind.|His hat sat sideways, his boots were on the wrong feet, and his beard glittered like a disco ball.}
-> gag("sidekick") ->
{~"Everyone, wave and say hello!" said {grownup_name}. So everyone waved at Santa. Santa waved back, at the wrong chimney.|{hero_name} waved. {sidekick_name} waved. {grownup_name} waved. Santa waved back, but at a bird.|Everybody shout HELLO SANTA! Even the reindeer shouted back, in their own way.} # act
Then Santa gasped.
"{hero_name}, {sidekick_name}, and {grownup_name}! You are on the Nice List! Or maybe the Naughty one. I can't read my own writing." # voice:santa
-> elf

= elf
A tiny green blur zoomed out of the sleigh and bonked into the chimney. # page # img:santa-elf # sfx:crash
{~"Chief Elf Figgins Twinkletoes, reporting for duty!" it squeaked. "Sort of. I am upside down."|"Figgins Twinkletoes, Chief Elf, at your service!" squeaked the blur, which was now hanging by one boot.|"Chief Elf Figgins Twinkletoes!" it squeaked, sliding down a drainpipe. "Don't mind the soot. It is the latest fashion."} # voice:elf
{~Figgins had a big green hat, tiny boots, and a clipboard with {ad_number} problems on it.|Figgins was only as tall as a loaf of bread, and wore a hat that jingled like a bag of spoons.|Figgins was about the size of a teapot, and was carrying a clipboard that was bigger than all of him.}
{~"The magic is scrambled!" said Figgins. "The reindeer are scattered! The presents are all mixed up!"|"It is a disaster!" cried Figgins. "Presents in the wrong sacks, reindeer in the wrong zip codes, and the cookies are on strike!"|"We are in a pickle!" wailed Figgins. "An extremely large {ad_adjective} pickle! And the dawn is coming!"} # voice:elf
{~Santa nodded gravely. "And all the presents must go out before dawn."|"We have to deliver every gift before sunrise," said Santa, very quietly, so as not to scare anyone.|"Before the sun comes up," said Santa. "That is the rule. The ONLY rule. Well, one of {ad_number}."} # voice:santa
{~Figgins pointed at the hat on his own head, and then at {hero_name}'s head, and then at the hat again.|Figgins squinted at {hero_name}, nodded, and pulled a spare hat out of nowhere.|Figgins held out a spare green hat. "You'll need this," he said. "Every helper needs a hat."}
-> take(Items.elf_hat) ->
-> reindeer

= reindeer
Two shaggy heads popped up out of the snowbank, and then a whole tangle of antlers. # page # img:santa-reindeer # sfx:reindeer-snort
{~"Blitzen!" said one, shaking snow out of his ears. "And that's Comet. She's upside down."|"I'm Blitzen," said one, "and this is Comet. We have been tumbling since the second chimney."|"Blitzen, reporting!" said one reindeer. "Comet is here too. Comet is mostly here."} # voice:reindeer
{~Comet sneezed a puff of glitter. "The others flew off in all directions. I think one is in the pool."|Comet stood up, fell down, and stood up again. "Somebody lost the sleigh bell. Also the map. Also my lunch."|"We don't know where the others went," said Comet. "Dancer is in the pond. Prancer is on the garage. The rest are... around."} # voice:reindeer
{~{sidekick_is_pet: {sidekick_name} sniffed noses with Blitzen, and the two of them became best friends in the blink of an eye.|{sidekick_name} gave Blitzen a very serious hug, and Blitzen looked at the sky for help.}|{grownup_name} patted Comet on the nose and said, "There, there."|{hero_name} scratched Blitzen behind the ear, and Blitzen's back leg started thumping.}
The sky was turning from midnight blue to a worried kind of purple. # sfx:sleigh-bells
"So," said Santa, with a very small smile. "Where shall we begin?" # voice:santa
* [Round up the scattered reindeer]
    ~ nice += 1
    {~"Reindeer first," said {hero_name}. "They know the way." Blitzen gave a happy snort.|"Let's find the herd," said {hero_name}. Comet's ears went up, up, up.|"Reindeer first," said {hero_name}, and {grownup_name} nodded, because it made sense.}
    -> roundup
* [Fix the sleigh in the garage]
    {~"Sleigh first," said {hero_name}. "We can't go anywhere without it." Santa tapped his nose, which meant yes.|"Let's fix the sleigh," said {hero_name}. Figgins saluted with the wrong hand.|"We need the sleigh," said {hero_name}. {grownup_name} reached for a wrench, and a roll of tape.}
    -> garage
* [Calm Santa's big meltdown]
    ~ nice += 1
    {~"Santa first," said {hero_name}. "He looks like he could use a hug." Santa sniffled and said, "I could."|"Santa needs a minute," said {hero_name}. Santa sat on the sleigh and wept into his beard.|"First, Santa," said {hero_name}, and handed him a tissue. Santa blew his nose like a trumpet.}
    -> meltdown

// stub — replaced in 8c
=== roundup ===
-> END

// stub — replaced in 8c
=== garage ===
-> END

// stub — replaced in 8c
=== meltdown ===
-> END
