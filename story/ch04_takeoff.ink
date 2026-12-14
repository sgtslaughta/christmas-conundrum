VAR route = ""

=== takeoff ===
# chapter:takeoff
{~The patched-up sleigh sat on the roof, with Santa in the front, Figgins on the dashboard, and the whole herd hitched up and snorting.|Up on the roof, the sleigh creaked, rattled, and gave a hopeful little cough. Everyone was aboard, even the gnome.|The sleigh shuddered on the snowy shingles, as if it could not believe it was being asked to fly again.} # page # img:takeoff-liftoff
{~{hero_name}, {sidekick_name}, and {grownup_name} squeezed in among the sacks, with their seat belts made of tinsel.|{hero_name} sat on a sack of presents, {sidekick_name} wedged in beside it, and {grownup_name} held on to the rail with both hands.|The passengers piled in between bundles and boxes, and {grownup_name} was already muttering about the seat belts.}
{grownup_age == "grandparent":
    {~"Grandma's house is on the way, isn't it?" asked {grownup_name}. Then {grownup_they} blinked. "Oh. I am the {grownup_label}. I am already aboard. Carry on."|{grownup_name} looked at the map and said, "A detour to Grandma's? Hold on. Wait. That is a family joke, and I am the joke." {grownup_They} sat back, pleased.}
}
{~Santa took the reins and cracked them, though not too hard.|Santa gathered the reins and gave them a gentle shake.|Santa cleared his throat and took a firm grip on the reins.}
{~"Ready, Figgins?"|"All aboard? Hats on? Cookies in the pockets?"} # voice:santa
{~"Ready as I will ever be! Mostly!"|"Ready! I think! Is the squirrel gone? It is gone! Go!"} # voice:elf
{~Everyone, lean back and hold on tight! # act|Everybody, lean back and shout "{ad_exclamation}!" # act}
{~The runners slid, the bells jingled, and the whole sleigh popped up off the roof like a cork from a bottle.|The sleigh gave a mighty lurch and shot off the roof, with the chimney wobbling below.|The reindeer leaped, the sleigh lurched, and the whole house waved goodbye as it shrank away.} # sfx:sleigh-bells
-> gag("sidekick") ->
{~Below, the little street twinkled like a dropped necklace.|Below, the whole neighborhood shrank down to a handful of glitter.|Behind them, the rooftop got smaller and smaller until it was the size of a stamp.}
-> take(Items.upside_down_map) ->
-> route_choice

= route_choice
{~Santa shouted something over the wind, and Figgins cupped his hands to pass it along.|There were three ways to go, and the sleigh could only go in one.|Santa tapped the reins and looked back. It was time for somebody to pick a route.} # page # img:takeoff-route
{~"The city lights are lovely!" # voice:elf|"Let's take the shortcut by the city!" # voice:elf}
{~"Or the Northern Lights! They are very pretty, and a little bit sleety!" # voice:elf|"Northern Lights! Very glowy! Very chilly!" # voice:elf}
{~"Or Grandma's! She always has a cookie ready!" # voice:elf|"Or a quick detour to Grandma's! I smell cookies!" # voice:elf}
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
{~The city rolled out beneath them, a carpet of tiny gold squares, with cars crawling like glow-worms.|Down below, the city glowed like a giant jewelry box, and every window winked up at the sleigh.|The sleigh swooped over the city, and every skyscraper wore a Christmas hat made of lights.} # page # img:takeoff-city
{~A taxi honked at them in a voice that was pure {ad_animal}, which seemed unfair, since they were in the sky.|A flock of pigeons gave the sleigh a very rude look and flew off in a huff.|Somebody on a balcony shouted something that sounded a lot like {ad_exclamation} and waved, and then looked at the cup in their hand, and then waved again, slowly.}
{~The reindeer pulled steadily, but the sleigh felt a bit sluggish after the crash.|Comet puffed. Blitzen puffed harder. The sleigh was heavier than it looked.|They were going nicely, but not nearly fast enough.}
{~"We have a lot of houses to visit. Anyone know a faster way?" # voice:santa|"Slow and steady is fine. Fast and steady would be better." # voice:santa}
* [Just keep going steadily]
    ~ nice += 1
    {~Santa patted the reins, the city slid by, and the reindeer settled into a happy rhythm.|{hero_name} gave the reindeer a thumbs-up. It was not fast, but it was steady, and steady got them there.} # img:takeoff-city
    "Steady as she goes!" # voice:santa
    -> rejoin
* [Race the taxi down below]
    ~ nice -= 1
    {~{hero_name} stuck out a tongue at the taxi, and the reindeer, who love a race, dashed ahead. Santa pretended not to notice.|{hero_name} dared the reindeer to beat the taxi, and the reindeer did, with a lot of "{ad_sound}" and snorting. Santa coughed into his glove.} # img:takeoff-city
    -> rejoin
* {satchel ? Items.hoof_polish} [🎒 Polish the hooves with {item_name(Items.hoof_polish)}]
    {~{hero_name} leaned over the side and dabbed a bit of polish on Blitzen's hooves. They sparkled like diamonds.|{grownup_name} handed over the polish, and {hero_name} painted a quick stripe on each hoof. Blitzen's hooves glittered, and so did his smile.} # img:takeoff-city
    {~"Oooh. Fancy. I feel faster already!" # voice:reindeer|"My hooves! They are dazzling! Hold on tight!" # voice:reindeer}
    {~The reindeer surged ahead, and the whole city streaked past in a golden blur.|The sleigh shot forward like a pea from a pea shooter, and the skyline was gone in a wink.} # sfx:whoosh
    -> rejoin

= aurora
{~Higher and higher they climbed, until the sky turned green, then pink, then purple, in great shimmering curtains.|The Northern Lights rippled overhead like a giant ribbon shaken by an invisible hand.|North they flew, and the sky filled up with shimmering ribbons of green and violet.} # page # img:takeoff-aurora
{~It was the prettiest thing anyone in the sleigh had ever seen, and the air smelled of {ad_smell}, which nobody could explain.|The lights danced, and even the reindeer slowed down to watch.|Everyone gasped. Even Figgins, who has seen it a thousand times, gasped.}
{~Something small and paper-ish fluttered up from the sleigh floor. It was a tiny umbrella, left behind by a very prepared elf.|Tucked under the seat was a tiny paper umbrella, just the size of a cocktail.|A tiny paper umbrella rolled out from under a sack of presents and bumped into somebody's boot.}
-> take(Items.tiny_umbrella) ->
-> sleet

= sleet
{~Then the pretty lights turned out to have a cold side, and out of the glow fell a shower of freezing sleet.|Splat! Splat! A shower of sleet fell out of the glowing sky, and it fell sideways.|The Northern Lights are lovely to look at, but they spit sleet when nobody is looking.} # page # img:takeoff-sleet
{~Sleet pinged off the antlers, drummed on the sleigh, and slid down Santa's collar.|The sleet came down so hard that Santa's beard turned into a small icicle.|Sleet pelted the sleigh, and every passenger hunched down like a turtle.} # sfx:whoosh
{~"It is a bit wet up here!" # voice:santa|"Oh, it is wintry! Very wintry!" # voice:santa}
* [Duck down and wait it out]
    ~ nice += 1
    {~{hero_name}, {sidekick_name}, and {grownup_name} squashed together under a blanket, and everyone stayed fairly dry.|Everyone tucked in tight under the blanket, shivering and giggling, until the sleet moved on.} # img:takeoff-sleet
    -> rejoin
* [Catch sleet on your tongue]
    ~ nice -= 1
    {~{hero_name} stuck out a tongue to catch sleet. It tasted like cold {ad_food}, and then like a brain freeze.|{grownup_name} said it was unwise. Then {grownup_they} tried it too. Brain freeze for everyone.} # img:takeoff-sleet
    -> rejoin
* {satchel ? Items.tiny_umbrella} [🎒 Open {item_name(Items.tiny_umbrella)}]
    {~Pop! {hero_name} opened the tiny umbrella. It was only as big as a saucer, but somehow it covered the whole sleigh.|The tiny umbrella went up, and the sleet bounced off it in every direction. It was a very tough umbrella for a tiny one.} # img:takeoff-sleet
    {~"How is it doing that?" # voice:elf|"I do not know, and I do not want to ask." # voice:elf}
    -> rejoin

= grandmas
{~A little house with a bright porch light sat at the edge of town, and a warm smile of smoke curled out of its chimney.|The sleigh landed in a snowy yard in front of a little house that smelled of cinnamon and warm bread.|Santa steered the sleigh toward a little house with a wreath on the door, and a cat in the window.} # page # img:takeoff-grandmas
{grownup_age == "grandparent":
    {~"Hey! That is my front door," said {grownup_name}. "I live in this house, and I am also in the sleigh. Is there a way to be two places at once?"|{grownup_name} peered down. "So that is what the house looks like from above. I never realized it needed so much paint."}
}
{~The kitchen light flicked on, and the door opened a crack. A tiny, cheerful Grandma peered out in her slippers.|Grandma was already at the door, wearing her slippers and holding a plate of warm cookies.|A cozy old Grandma opened the window and leaned out into the cold.}
She wagged a finger, but it was a loving wag.
{~"Goodness, you are late!"|"Goodness, I was expecting you hours ago!"|"I heard the bells. Come in, come in, you are letting in the cold."} # voice:narrator
{~She stuffed cookies into every pocket, passed a thermos up to Santa, and gave each reindeer a kiss on the nose.|Grandma pressed cookies and {ad_food} into everyone's hands, and then pressed more cookies into their hands, just in case.|She handed out cookies, pinched cheeks, and gave Santa a big hug that lifted him right off the ground.}
{~Santa blushed from his hat to his boots.|Santa took a big bite and closed his eyes.}
{~"Ho ho... thank you, ma'am."|"Best cookies on the whole route."} # voice:santa
* [Say thank you and wave goodbye]
    ~ nice += 1
    {~{hero_name} waved so hard the sleigh wobbled. Grandma waved back, and kept waving until the sleigh was a speck.|Everyone waved, and shouted "Thank you!" until the little house was a dot of golden light.} # img:takeoff-grandmas
    -> rejoin
* [Sneak an extra cookie for the road]
    ~ nice -= 1
    {~{hero_name} took a second cookie when nobody was looking. Grandma was looking. She winked and let it slide.|{sidekick_name} sneaked a cookie and tried to look innocent. It did not work, but Grandma did not mind.} # img:takeoff-grandmas
    -> rejoin
* {satchel ? Items.upside_down_map} [🎒 Check {item_name(Items.upside_down_map)}]
    {~{hero_name} unrolled the map and turned it upside down, and suddenly it made perfect sense. There was the quick way, right there, upside down, where it should be.|The map was upside down, obviously. Held right way up, it was useless. Held upside down, it showed a hidden shortcut through the clouds.} # img:takeoff-grandmas
    {~"Ha! That is the way!" # voice:elf|"Of course! Why did nobody think of holding it upside down?" # voice:elf}
    -> rejoin

= rejoin
{~Higher the sleigh climbed, up above the clouds, where the moon was big, the stars were crisp, and the air was thin and cold.|Up above the clouds, somewhere over {ad_place}, everything was quiet and silver, and the sleigh slid across the sky like a spoon through cream.|The sleigh rose through the clouds and burst out into the moonlight, as if somebody had turned the lights on.} # page # img:takeoff-clouds
{~Behind them, the sacks rattled, the bells jingled, and every present in the sleigh seemed to be humming along.|In the back, the presents rattled and rolled, and one of them went "{ad_sound}" all by itself.|Every present jingled and jostled in the back, as if they all wanted to see where they were going.}
Santa gave a happy sigh.
{~"That went rather well."|"Smooth sailing from here on, I hope."} # voice:santa
{~But far ahead, a dark shape rose up out of the clouds, and a cold wind blew down from it.|But far ahead, something big and dark loomed in the moonlight, and the reindeer slowed down.|But up ahead, the clouds went an ominous shade of gray, and something in them was moving.}
{~Blitzen's ears went flat.|Comet gulped.}
{~"Uh-oh. I do not like the look of that."|"That is not a cloud. Clouds do not have eyes."} # voice:reindeer
-> conundrum
