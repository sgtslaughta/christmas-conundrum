=== crash ===
# chapter:crash
{~It was Christmas Eve, and the whole house smelled like {ad_smell} and cinnamon.|On the snowiest, sleepiest Christmas Eve ever, the house hummed with {ad_smell} and cocoa.} # page # img:crash-roof-crash
{~{hero_name}, {sidekick_name}, and {grownup_name} sat by the fire, waiting for the quietest moment of the year.|The fire crackled. {hero_name}, {sidekick_name}, and {grownup_name} were all supposed to be asleep. None of them were.}
{~A plate of {ad_food} sat out for Santa, next to a glass of milk. It was the thought that counted.|Someone had left {ad_food} out for Santa. Nobody remembered who. Everybody was a little bit proud.}
-> gag("hero") ->
Then something high above the house went "{ad_sound}." It was getting louder. # sfx:sleigh-bells
{~KA-RRRRASH!|KA-BLAMMO-CRUNCH!|WHUMP-CRASH-KA-BOING!} # sfx:crash
A big red sleigh bounced off the roof and stuck there, reindeer tumbling into the snow, and the sparkles said "ooooh." # sfx:sparkle
{~Everybody shout OOOOH, to make the sparkles stay!|Everyone shout HO HO HO to calm the reindeer!|Clap {ad_number} times, everybody, so the sleigh stops wobbling!} # act
A tiny voice squeaked from the chimney. Somebody had to get up on that roof, but how?
* [Fetch the ladder]
    ~ nice += 1
    {~{hero_name} dragged the ladder out of the garage, wobbling like a giraffe on ice, while {grownup_name} held it steady.|The ladder came out from behind {ad_number} boxes of tinsel, and up they all went, one careful rung at a time.} Safety first, Santa second!
    -> santa
* [Bounce up on the trampoline]
    ~ nice -= 1
    {hero_name} dragged the trampoline against the house. Boing! Boing! BOING! Up flew {hero_name}, {sidekick_name}, and {grownup_name}, one after another, and only one boot landed in the neighbors' yard. # sfx:whoosh
    -> santa
* {satchel ? Items.candy_cane_hook} [🎒 Use {item_name(Items.candy_cane_hook)}]
    ~ nice += 1
    {hero_name} twirled the hook and let go. It curled around the chimney like it had always lived there, and up they all went. Even the hook looked surprised.
    -> santa
* {satchel ? Items.rubber_chicken} [🎒 Use {item_name(Items.rubber_chicken)}]
    ~ nice -= 1
    SQUEEEAK! The {item_name(Items.rubber_chicken)} always knows what to do. A small green hand caught it, a rope came down, and up they all went, hauled by one very determined elf.
    -> santa
