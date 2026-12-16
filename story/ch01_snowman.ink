=== snowman ===
# chapter:crash
~ opening = "snowman"
{~It was Christmas Eve, and the house smelled like {ad("smell")}.|On the snowiest Christmas Eve ever, the house hummed with {ad("smell")}.} # page # img:crash-snowman-sleigh
{hero_name}, {sidekick_name}, and {grownup_name} were all supposed to be asleep. None of them were.
-> gag("hero") ->
Then, something high above the house went "{ad("sound")}." It was getting louder. # sfx:sleigh-bells
{~SPLOOOOSH-THUD!|KA-FLUMPH-BOINK!|WHUMP-CRUNCH-SPLAT!} # sfx:crash
A red sleigh skidded across the garden right through the snowman! His head rolled away, and the reindeer got tangled in the fairy lights.
{~Everybody shout OOOOH, to keep the fairy lights twinkling!|Everyone shout HO HO HO to calm the reindeer!|Clap {ad("number")} times, everybody, so the snowman stops rolling!} # act
The head stopped by the fence. "Hello?" it squeaked, in a tiny voice. "It's dark in here! Somebody please help!"
How will you help the tiny voice? # ask
* [Roll the head back]
    ~ nice += 1
    {hero_name} and {sidekick_name} rolled the head back through the snow while {grownup_name} cheered. Plop! It sat back on the snowman, and out peeked a small green elf, grinning. # sfx:thud
    -> santa
* [Dig the head open with your mittens]
    ~ nice -= 1
    {hero_name} dug in with both mittens. Snow flew everywhere, and {sidekick_name} got a face full. A tiny elf popped out, shook off the snow, and gave a big thumbs up. # sfx:whoosh
    -> santa
* {satchel ? Items.carrot} [🎒 Use {item_name(Items.carrot)}]
    ~ nice += 1
    {hero_name} gave the {item_name(Items.carrot)} a good wiggle in the snowman's nose. The head said "ACHOO!" and a little elf shot out like a sneeze. # sfx:zap
    -> santa
* {satchel ? Items.light_tangle} [🎒 Use {item_name(Items.light_tangle)}]
    ~ nice -= 1
    {sidekick_name} untangled the reindeer with the {item_name(Items.light_tangle)}, and the lights snapped back and bonked the snowman's head open. Out hopped one dizzy elf, and the reindeer clapped their hooves. # sfx:clang
    -> santa
