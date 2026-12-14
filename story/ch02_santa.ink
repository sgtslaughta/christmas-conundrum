=== santa ===
# chapter:santa
Santa Claus sat up in the snow, blinking, with a pine needle stuck to his nose. # img:santa-dazed # sfx:sparkle
"Ho... ho... hmm. Is it Tuesday? Why does it smell like {ad_smell}?" # voice:santa
{~Everyone, wave and shout HELLO SANTA!|Everybody shout HELLO SANTA, as loud as you can!|Wave both hands and shout HELLO SANTA!} # act
A tiny green blur zoomed out of the sleigh, bonked into the chimney, and hung by one boot. # sfx:crash
"Chief Elf Figgins Twinkletoes, reporting! I have {ad_number} problems and a very {ad_adjective} pickle. Also I am upside down." # voice:elf
"Blitzen, from the snowbank! And that's Comet. The others flew off everywhere. {ad_exclamation} One is in the pool." # voice:reindeer
{satchel ? Items.cocoa_thermos: {hero_name} poured Santa a cup from the {item_name(Items.cocoa_thermos)}, and his cheeks went rosy.}
The sky was turning a worried purple. # sfx:sleigh-bells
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
