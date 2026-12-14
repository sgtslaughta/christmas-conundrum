=== santa ===
# chapter:santa
{~Soon they all stood on the roof, beside a smoking sleigh.|And there they all were, on a cold roof next to a warm sleigh that was only a little bit on fire.} # img:santa-dazed # sfx:sparkle
{~Santa Claus sat up in the snow, blinking, with a pine needle stuck to his nose.|Santa rubbed his head, looked around, and said, "Is it Tuesday?"}
{~"Ho... ho... hmm. Where am I? It smells like {ad_smell}."|"Ho. Ho. Oh dear. Did I park on a roof? I did, didn't I?"} # voice:santa
{~Everyone, wave and shout HELLO SANTA!|Everybody shout HELLO SANTA, as loud as you can!|Wave both hands and shout HELLO SANTA!} # act
A tiny green blur zoomed out of the sleigh, bonked into the chimney, and hung by one boot. # sfx:crash
"Chief Elf Figgins Twinkletoes, reporting for duty! Sort of. I am upside down." # voice:elf
Two shaggy heads popped out of the snowbank in a tangle of antlers.
{~"Blitzen! And that's Comet. The others flew off in all directions. I think one is in the pool."|"I'm Blitzen, and this is Comet. Somebody lost the sleigh bell. Also the map. Also my lunch."} # voice:reindeer
{satchel ? Items.cocoa_thermos: {hero_name} poured Santa a cup from the {item_name(Items.cocoa_thermos)}. One sip, and his cheeks went rosy. The thermos refilled itself, politely.}
The sky was turning from midnight blue to a worried kind of purple. # sfx:sleigh-bells
"So, where shall we begin?" # voice:santa
* [Round up the scattered reindeer]
    ~ nice += 1
    "Reindeer first," said {hero_name}. "They know the way." Blitzen gave a happy snort.
    -> roundup
* [Fix the sleigh in the garage]
    "Sleigh first," said {hero_name}. "We can't go anywhere without it." Santa tapped his nose, which meant yes.
    -> garage
* [Calm poor Figgins down]
    ~ nice += 1
    "Figgins first," said {hero_name}. The little elf had already slid off to the kitchen, where a loud, soggy sniffle began.
    -> meltdown
