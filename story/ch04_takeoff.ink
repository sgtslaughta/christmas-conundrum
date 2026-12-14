VAR route = ""

=== takeoff ===
# chapter:takeoff
{~The patched-up sleigh sat on the snowy roof, creaking, with {hero_name}, {sidekick_name}, and {grownup_name} tucked in among the sacks.|Up on the roof, the sleigh gave a hopeful little cough. {hero_name}, {sidekick_name}, and {grownup_name} piled in between the bundles, with seat belts made of tinsel.} # page # img:takeoff-liftoff
The reindeer leaped, and the whole sleigh popped off the roof like a cork, with a loud "{ad_sound}!" from somewhere in the back. # sfx:sleigh-bells
"Hold on to your hats!" # voice:santa
"Hats are on! I checked {ad_number} times! Go!" # voice:elf
Everyone, lean back and shout "{ad_exclamation}" # act
"Three ways to go! Over the city, through the Northern Lights, or a quick stop at Grandma's for {ad_food}!" # voice:elf
* [Over the city lights]
    ~ route = "city"
    -> city
* [Through the Northern Lights]
    ~ route = "aurora"
    -> aurora
* [A detour to Grandma's house]
    ~ route = "grandmas"
    -> grandmas

= city
{~The city rolled out below, a carpet of tiny gold squares, and every window winked up at the sleigh.|Down below, the city glowed like a giant jewelry box, and every skyscraper wore a Christmas hat made of lights.} # img:takeoff-city
A taxi honked at them in a voice that was pure {ad_animal}, which seemed unfair, since they were in the sky.
{satchel ? Items.hoof_polish: {hero_name} leaned over and dabbed {item_name(Items.hoof_polish)} on Blitzen's hooves, and the sleigh shot ahead in a golden blur.|The reindeer puffed. The sleigh was heavier than it looked, and the city went by at a very polite speed.}
-> rejoin

= aurora
{~Higher and higher they climbed, until the sky turned green, then pink, then purple, in great shimmering curtains.|The Northern Lights rippled overhead like a giant ribbon shaken by an invisible hand.} # img:takeoff-aurora
The air smelled of {ad_smell}, which nobody could explain. Then the pretty lights turned out to have a cold side, and a shower of sleet fell sideways.
{satchel ? Items.tiny_umbrella: Pop! {hero_name} opened {item_name(Items.tiny_umbrella)}. It was only as big as a saucer, but somehow it covered the whole sleigh.|Sleet pinged off the antlers and slid down Santa's collar, and everyone squashed under a blanket, shivering and giggling.}
-> rejoin

= grandmas
{~A little house with a bright porch light sat at the edge of town, and a warm smile of smoke curled from its chimney.|The sleigh landed in a snowy yard in front of a little house that smelled of cinnamon and warm bread.} # img:takeoff-grandmas
Grandma was already at the door in her slippers, holding a plate of warm cookies.
"Goodness, you are late! Come in, come in, you are letting in the cold." # voice:narrator
She stuffed cookies and {ad_food} into every pocket, gave each reindeer a kiss on the nose, and hugged Santa right off the ground.
{satchel ? Items.upside_down_map: {hero_name} unrolled {item_name(Items.upside_down_map)} and turned it upside down, and suddenly it showed a hidden shortcut through the clouds.}
-> rejoin

= rejoin
{~Up above the clouds, somewhere over {ad_place}, the moon was big, the stars were crisp, and the air was thin and cold.|The sleigh burst out of the clouds into the moonlight, somewhere over {ad_place}, as if somebody had turned the lights on.}
But far ahead, a dark shape rose out of the clouds, and a cold wind blew down from it. Blitzen's ears went flat.
"Uh-oh. That is not a cloud. Clouds do not have eyes." # voice:reindeer
-> conundrum
