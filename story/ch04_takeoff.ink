VAR route = ""

=== takeoff ===
# chapter:takeoff
{~The patched-up sleigh stood ready in the snow, creaking, with {hero_name}, {sidekick_name}, and {grownup_name} tucked in among the sacks.|Out in the snow, the sleigh gave a hopeful little cough. {hero_name}, {sidekick_name}, and {grownup_name} piled in between the bundles, with seat belts made of tinsel.} # page # img:takeoff-liftoff
The reindeer leaped, and the whole sleigh popped into the air like a cork, with a loud "{ad("sound")}!" from somewhere in the back. # sfx:sleigh-bells
"Hold on to your hats!" # voice:santa
"Hats are on! I checked {ad("number")} times! Go!" # voice:elf
{late > 0:Santa gulped. The sky was already going pink!|Santa checked the sky. Still dark. Phew!}
Everyone, lean back and shout "{ad("exclamation")}" # act
"Three ways, three troubles! Geese guard the city, a yeti lives in the Northern Lights, and the Snow Accountant counts Granny Frost's cookies!" # voice:elf
Which way should the sleigh fly? # ask
* [Over the city lights, past the geese]
    ~ route = "city"
    -> city
* [Through the Northern Lights, past the yeti]
    ~ route = "aurora"
    -> aurora
* [To Granny Frost's, past the Snow Accountant]
    ~ route = "grandmas"
    -> grandmas

= city
{~The city rolled out below, a carpet of tiny gold squares, and every window winked up at the sleigh.|Down below, the city glowed like a giant jewelry box, and every skyscraper wore a Christmas hat made of lights.} # img:takeoff-city # sfx:wind
A taxi honked at them in a voice that was pure {ad("animal")}, which seemed unfair, since they were in the sky.
{satchel ? Items.hoof_polish: {hero_name} leaned over and dabbed {item_name(Items.hoof_polish)} on Blitzen's hooves, and the sleigh shot ahead in a golden blur.|The reindeer puffed. The sleigh was heavier than it looked, and the city went by at a very polite speed.}
-> rejoin

= aurora
{~Higher and higher they climbed, until the sky turned green, then pink, then purple, in great shimmering curtains.|The Northern Lights rippled overhead like a giant ribbon shaken by an invisible hand.} # img:takeoff-aurora # sfx:sparkle
The air smelled of {ad("smell")}, which nobody could explain. Then the pretty lights turned out to have a cold side, and a shower of sleet fell sideways.
{satchel ? Items.tiny_umbrella: Pop! {hero_name} opened {item_name(Items.tiny_umbrella)}. It was only as big as a saucer, but somehow it covered the whole sleigh.|Sleet pinged off the antlers and slid down Santa's collar, and everyone squashed under a blanket, shivering and giggling.}
-> rejoin

= grandmas
{~A little house with a bright porch light sat at the edge of town, and a warm smile of smoke curled from its chimney.|The sleigh landed in a snowy yard in front of a little house that smelled of cinnamon and warm bread.} # img:takeoff-grandmas # sfx:knock
Granny Frost was already at the door in her slippers.
"Goodness, you are late! Come in, come in, you are letting in the cold." # voice:narrator
She stuffed cookies and {ad("food")} into every pocket and hugged Santa right off the ground.
{satchel ? Items.upside_down_map: {hero_name} turned {item_name(Items.upside_down_map)} upside down, and it showed a shortcut through the clouds.}
The reindeer kissed her nose, and the sleigh swooped off.
-> rejoin

= rejoin
{~Above the clouds, the moon was big and the air was cold.|The sleigh burst into moonlight, as if somebody had flipped a switch.}
But far ahead, a dark shape rose from the clouds, and a cold wind blew down. Blitzen's ears went flat.
"Uh-oh. That is not a cloud. Clouds do not have eyes." # voice:reindeer
-> conundrum
