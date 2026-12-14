=== crash ===
# chapter:crash
{~It was Christmas Eve, and the whole house smelled like {ad_smell} and cinnamon.|On the snowiest, sleepiest Christmas Eve ever, the house hummed with {ad_smell} and cocoa.|The night before Christmas had arrived, bringing {ad_number} snowflakes per window and a strong whiff of {ad_smell}.} # page # img:crash-home
{~{hero_name}, {sidekick_name}, and {grownup_name} sat by the fire, waiting for the very quietest moment of the year.|By the fire, {hero_name}, {sidekick_name}, and {grownup_name} wriggled into the coziest spots they could find.|The fire crackled. {hero_name}, {sidekick_name}, and {grownup_name} were all supposed to be asleep. None of them were.}
{~A plate of {ad_food} sat on the table, next to a glass of milk, for a very important visitor.|On the table waited a plate of {ad_food} and a glass of milk. Nobody questioned the menu, because it was the thought that counted.|Someone had left {ad_food} out for Santa. Nobody remembered who. Everybody was a little bit proud.}
-> gag("hero") ->
Outside, the stars were blinking. Inside, {grownup_name} yawned. # sfx:sleigh-bells
Then something went "{ad_sound}" high above the house. It was getting louder.
-> take(Items.carrot) ->
// carrot offered; a take can stop the page, so the next beat starts a fresh page
-> bang

= bang
{~KA-RRRRASH!|KA-BLAMMO-CRUNCH!|WHUMP-CRASH-KA-BOING!} # page # img:crash-roof-crash # sfx:crash
{~A sleigh came screaming out of the sky and landed right on the roof.|Down from the stars dropped a big red sleigh, which bounced twice on the roof and stuck there.|A shiny red sleigh crash-landed on the rooftop, skidding to a stop beside the chimney.}
{~Golden sparkles burst everywhere, like a hundred birthday candles blown out at once.|Golden sparkles popped and fizzled over the snow, and every one of them said "ooooh."|A fountain of sparkles went up, and a few of them landed on {grownup_name}'s hat and refused to leave.} # sfx:sparkle
{~Reindeer tumbled through the air, head over hooves, going "{ad_sound}!"|One reindeer did a somersault, and another did a cartwheel. Neither of them meant to.|The reindeer flipped and flopped and tumbled into a snowdrift, all legs and antlers.}
{~A tiny voice from the roof squeaked out of the sparkles.|A tiny voice from somewhere on the roof wailed over the noise.|A tiny voice rang out from behind the chimney.}
{~Everybody shout OOOOH, to make the sparkles stay!|Everyone shout HO HO HO to calm the reindeer!|Clap {ad_number} times, everybody, so the sleigh stops wobbling!} # act
The crash was so loud that {~a tiny jingle bell rolled down the shingles and landed at {hero_name}'s feet.|a jingle bell bounced off the roof and landed in the snow, still jingling.|a jingle bell came rolling off the roof and went jingle-jingle-{ad_sillyWord}.} # sfx:sleigh-bells
-> take(Items.jingle_bell) ->
-> choose

= choose
{~There it was, on the roof: a real sleigh! But how in the world do you get up there?|The sleigh sat on the rooftop, steaming and smoking. Time to climb, but how?|There was no doubt about it: a sleigh sat on the roof. Someone had to go up there. But how?} # page # img:crash-ladder
{~{grownup_name} looked up, then down, then up again. "Well, somebody has to," {grownup_they} said.|{grownup_name} pointed at the garage, the fireplace, and the backyard, in that order.|{sidekick_name} hopped from foot to foot, which meant "up, up, UP!"{sidekick_is_pet: in {sidekick_their} own language}.}
* [Fetch the ladder]
    ~ nice += 1
    {~{hero_name} dragged the ladder out of the garage, wobbling like a giraffe on ice.|The ladder was in the garage, behind {ad_number} boxes of tinsel. It took a while to get out.|{grownup_name} held the ladder steady while {hero_name} climbed. It only wobbled {ad_number} times.} # img:crash-ladder
    Up they went, one careful rung at a time. {~Safety first, Santa second!|The ladder only creaked a little. Hardly at all, really.|It was a very good ladder. Mostly.}
    -> arrive
* [Climb up the chimney. Who does it?]
    -> who_chimney
* [Bounce up on the trampoline]
    ~ nice -= 1
    {~The trampoline was in the back yard, under {ad_number} inches of snow. Perfect.|{hero_name} dragged the trampoline right up against the house. This was a wonderful idea and a terrible idea at the same time.|The trampoline sprang from the snow with a great big "{ad_sound}!" which was a very good sign.} # img:crash-ladder
    Boing! Boing! BOING! Up, up, and onto the roof flew {hero_name}, {sidekick_name}, and {grownup_name}, one after another.
    {~Only one of them landed on the chimney. The chimney was fine. {grownup_name} was fine too.|One of them bounced twice. That one was {ad_adjective} about it.|Everyone landed on the roof, except for one boot, which landed in the neighbors' yard.} # sfx:whoosh
    -> arrive
* {satchel ? Items.candy_cane_hook} [🎒 Use {item_name(Items.candy_cane_hook)}]
    ~ nice += 1
    {~Whoosh! The hook sailed up and caught the gutter on the first try.|The candy-cane hook went up and curled around the chimney like it had always lived there.|{hero_name} twirled the hook, let go, and it stuck fast to the roof. Even the hook looked surprised.} # img:crash-ladder
    A quick climb, hand over hand, and everyone was up. It was the easiest roof in history.
    -> arrive
* {satchel ? Items.rubber_chicken} [🎒 Use {item_name(Items.rubber_chicken)}]
    ~ nice -= 1
    {~{sidekick_name} squeezed the {item_name(Items.rubber_chicken)}. SQUEEEAK! A tiny elf peeked over the edge of the roof to see what was wrong.|SQUEEEAK! The {item_name(Items.rubber_chicken)} always knows what to do. Usually it just screams.|{hero_name} tossed the {item_name(Items.rubber_chicken)} up to the roof. A small green hand caught it and, a moment later, a rope came down.} # img:crash-ladder
    The rope was tied to the sleigh, and up they went, hauled by one very determined elf.
    -> arrive

= who_chimney
{~Up the chimney! Everyone agreed it was a terrible idea. Someone had to do it.|The chimney was the only way up that Santa would approve of. Who is brave enough?|It was dark, narrow, and covered in soot. Of course it was the chimney. Who goes?} # img:crash-ladder
* [{hero_name}]
    -> chimney_go("hero")
* [{sidekick_name}]
    -> chimney_go("sidekick")
* [{grownup_name}]
    -> chimney_go("grownup")

= chimney_go(role)
{~Sooty shoes squeaked as {who(role)} wriggled into the fireplace.|{who(role)} stuck {their(role)} head up the chimney, wiggled, and began to climb.|{who(role)} grabbed the bricks and started up. It was very dark, and very {ad_adjective}.} # img:crash-ladder
-> check("chimney", role, "bravery", 6) ->
{ passed:
    ~ nice += 1
    {age_of(role) == "grandparent": {who(role)} climbed like a champion, humming the whole way, and popped out the top with a cheer. "Not bad for an old {ad_animal}," {they(role)} said. -> arrive}
    {age_of(role) == "teen": {who(role)} climbed up in seconds and popped out of the chimney. "Don't tell anyone I did this," {they(role)} muttered, filming it. -> arrive}
    {age_of(role) == "pet": {who(role)} scampered up the chimney as if {they(role)} owned it. Soot flew everywhere. {They(role)} sneezed once, proudly. -> arrive}
    {who(role)} popped out of the chimney top like a cork from a bottle, covered in soot and smiling. # sfx:whoosh
    -> arrive
}
~ nice -= 1
{age_of(role) == "grandparent": {who(role)} got stuck halfway up. "I am not stuck," {they(role)} said. "I am resting." Everyone had to push, and it took ages. -> arrive}
{age_of(role) == "teen": {who(role)} got stuck, and the whole thing was filmed. By {who(role)}. For later. Everyone had to pull {them(role)} out by the ankles. -> arrive}
{age_of(role) == "pet": {who(role)} climbed up, ate the evidence, and then slid right back down in a puff of soot. A second try worked much better. -> arrive}
{who(role)} slipped, slid back down in a big puff of soot, and landed in the fireplace with a "{ad_sound}!" {They(role)} tried again, and this time it worked. # sfx:crash
-> arrive

= arrive
{~And there they all were: standing on the roof, next to a smoking sleigh, under a sky full of stars.|The roof was cold and the sleigh was warm and a little bit on fire, but only in a cozy way.|Everyone stood on the rooftop, and the stars winked at them as if to say, "Finally."} # page # img:crash-arrive # sfx:sparkle
{~A big, round shape in a red suit lay face-down in the snow, going "mmmf."|A big shape in red lay half under the sleigh, wiggling its boots. "Mmmf!" it said.|Beneath a pile of presents, a red-suited somebody groaned. "Mmmf. Somebody. Help."}
{~Somebody very, very important had fallen out of that sleigh.|The snow was stirring. Someone was waking up.|Reindeer snorted. Sleigh bells jingled. The big shape in the snow stirred.} # sfx:sleigh-bells
-> santa
