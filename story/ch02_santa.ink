VAR job = ""
=== santa ===
# chapter:santa
Santa Claus sat up in the snow, blinking, with a pine needle stuck to his nose. # img:santa-dazed # sfx:sparkle
"Ho... ho... hmm. Is it Tuesday? Why does it smell like {ad("smell")}?" # voice:santa
{~Everyone, wave and shout HELLO SANTA!|Everybody shout HELLO SANTA, as loud as you can!|Wave both hands and shout HELLO SANTA!} # act
{snowman: The tiny elf from the snowman's head zoomed up the path, straight into the fence.|A tiny green blur zoomed out of the sleigh and bonked into the chimney.} # sfx:crash
"Chief Elf Figgins Twinkletoes, reporting! I have {ad("number")} problems and a very {ad("adjective")} pickle!" # voice:elf
"Blitzen, from the snowbank! The others flew off everywhere. {ad("exclamation")}" # voice:reindeer
{satchel ? Items.cocoa_thermos: {hero_name} poured Santa a cup from the {item_name(Items.cocoa_thermos)}, and his cheeks went rosy.}
The sky was turning a worried purple. # sfx:sleigh-bells
"Every present delivered by sunrise, or the magic fizzles! Where do we begin?" # voice:santa
What should you help with first? # ask
* [Round up the reindeer]
    ~ nice += 1
    "Reindeer first," said {hero_name}. "They know the way." Blitzen gave a happy snort. # sfx:reindeer-snort
    -> roundup
* [Fix the sleigh]
    "Sleigh first," said {hero_name}. "We can't go anywhere without it." Santa tapped his nose. # sfx:ratchet
    -> garage
* [Calm Figgins down]
    ~ nice += 1
    "Figgins first," said {hero_name}. The little elf had already slid off to the kitchen, sniffling. # sfx:slide-whistle
    -> meltdown
