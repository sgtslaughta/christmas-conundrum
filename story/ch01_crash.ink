VAR opening = ""
=== crash ===
# chapter:crash
~ opening = "crash"
{~It was Christmas Eve, and the whole house smelled like {ad("smell")} and cinnamon.|On the snowiest, sleepiest Christmas Eve ever, the house hummed with {ad("smell")} and cocoa.} # page # img:crash-roof-crash
The fire crackled. {hero_name}, {sidekick_name}, and {grownup_name} were all supposed to be asleep. None of them were.
A plate of {ad("food")} and {ad("number")} glasses of milk waited for Santa.
-> gag("hero") ->
Then, something high above the house went "{ad("sound")}." It was getting louder. # sfx:sleigh-bells
{~KA-RRRRASH!|KA-BLAMMO-CRUNCH!|WHUMP-CRASH-KA-BOING!} # sfx:crash
A big red sleigh bounced off the roof and stuck there, reindeer tumbling into the snow, and the sparkles said "ooooh." # sfx:sparkle
{~Everybody shout OOOOH, to make the sparkles stay!|Everyone shout HO HO HO to calm the reindeer!|Clap {ad("number")} times, everybody, so the sleigh stops wobbling!} # act
A tiny voice squeaked from the roof. Somebody had to get up on that roof, but how?
How will you climb up to that tiny voice? # ask
* [Fetch the ladder]
    ~ nice += 1
    {~{hero_name} dragged the ladder out of the garage, wobbling like a giraffe on ice, while {grownup_name} held it steady.|The ladder came out from behind {ad("number")} boxes of tinsel, and up they all went, one careful rung at a time.} Safety first, Santa second! # sfx:ladder
    -> santa
* [Bounce up on the trampoline]
    ~ nice -= 1
    {hero_name} dragged the trampoline against the house. Boing! Boing! BOING! Up flew {hero_name}, {sidekick_name}, and {grownup_name}, one after another, and only one boot landed in the neighbors' yard. # sfx:boing
    -> santa
* {satchel ? Items.candy_cane_hook} [🎒 Use {item_name(Items.candy_cane_hook)}]
    ~ nice += 1
    {hero_name} twirled the hook and let go. It curled around the chimney like it had always lived there, and up they all went. Even the hook looked surprised. # sfx:whoosh
    -> santa
* {satchel ? Items.rubber_chicken} [🎒 Use {item_name(Items.rubber_chicken)}]
    ~ nice -= 1
    SQUEEEAK! A small green hand caught the {item_name(Items.rubber_chicken)}, a rope came down, and up they all went, hauled by one determined elf. # sfx:raspberry
    -> santa
