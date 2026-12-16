=== chimney ===
# chapter:crash
~ opening = "chimney"
{~It was Christmas Eve, and the house smelled like {ad("smell")}.|On the snowiest Christmas Eve ever, the house hummed with {ad("smell")}.} # page # img:crash-chimney-stuck
{hero_name}, {sidekick_name}, and {grownup_name} were all supposed to be asleep. None of them were.
-> gag("hero") ->
Then, something high above the house went "{ad("sound")}." It was getting louder. # sfx:sleigh-bells
Something soft went "{~FWUMP!|FLUMPH!|WHUMP-SCRRRRITCH!}" down in the chimney, and a cloud of soot puffed into the room. # sfx:thud
Two big black boots dangled out of the fireplace, wiggling. "Ho... ho?" said the chimney. "Ho ho HMMM. I seem to be a little bit stuck."
{~Everybody shout HO HO HO, to cheer Santa up!|Everyone shout PUSH, PULL, WIGGLE, all together!|Clap {ad("number")} times, everybody, so Santa knows help is coming!} # act
A tiny voice squeaked from the roof, "Hold on, boss! I'll hold the sleigh!"
How will you get Santa unstuck? # ask
* [Pull his boots]
    ~ nice += 1
    {hero_name}, {sidekick_name}, and {grownup_name} grabbed one boot each and pulled. "One, two, {ad("number")}!" POP! Out shot Santa like a cork, and he landed in a snowbank outside, soot and all. # sfx:whoosh
    -> santa
* [Tickle his feet]
    ~ nice -= 1
    {hero_name} tickled one boot, and then the other. "HA HA HA! Hoo hoo! Stop! Oh, {ad("exclamation")}!" Santa laughed so hard that he shot out of the chimney and rolled into the snow. # sfx:santa-chuckle
    -> santa
* {satchel ? Items.candy_cane_hook} [🎒 Use {item_name(Items.candy_cane_hook)}]
    ~ nice += 1
    {hero_name} hooked the {item_name(Items.candy_cane_hook)} around one boot and gave a gentle tug. Santa slid out like a very jolly sausage and plopped into the snow. # sfx:slide-whistle
    -> santa
* {satchel ? Items.whoopee_cushion} [🎒 Use {item_name(Items.whoopee_cushion)}]
    ~ nice -= 1
    {sidekick_name} slid the {item_name(Items.whoopee_cushion)} under one boot. PBBBBTHHHT! Santa jumped so high that he popped out of the chimney and landed in the snowbank, giggling. # sfx:raspberry
    -> santa
