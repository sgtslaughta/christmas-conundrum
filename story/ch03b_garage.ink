=== garage ===
# chapter:garage
{~The family garage was cold, dusty, and full of things nobody had touched since last summer.|The garage door rattled up, and there it sat: one bent sleigh among the bikes, the paint cans, and a lonely lawn flamingo.|Everyone shuffled into the garage, where the sleigh had been hauled in and parked between the lawnmower and a canoe.} # page # img:garage-sleigh
{~The sleigh had a crooked runner, a wobbly seat, and a smoking engine that sounded like a sad accordion.|One runner was bent like a pretzel, the seat spun in circles, and the magic dial said "Maybe."|The sleigh creaked, wheezed, and went "{ad_sound}" every time anybody leaned on it.}
{~Figgins climbed onto the front and tapped the dashboard with a tiny wrench. A spring went "boing" and flew out of the side.|Figgins popped open a hatch, peered inside, and closed it again.|Figgins unrolled a repair manual that was longer than he was. It was written entirely in {ad_adjective} handwriting.}
-> gag("grownup") ->
Figgins hopped down and wrung his tiny hands.
{~"Hm. That is a lot of hm."|"Oh dear. Oh dear. Oh, dear."|"We do not have the right parts. We have no sleigh parts. We have the parts of a garage."|"I need {ad_number} sleigh screws and a gizmo. I will take whatever junk you have."|"The sleigh can be fixed with anything, if you believe in it. And a bit of glue."} # voice:elf
{~{grownup_name} rolled up {grownup_their} sleeves and began to dig through a box marked STUFF.|{hero_name} found a toolbox, and {sidekick_name} found a tin of something that might have been paint.|The family began to rummage through shelves, boxes, and a bucket of mystery bolts.}
-> take(Items.magic_key) ->
-> fix

= fix
{~On the workbench lay a heap of household junk, and every piece of it looked, to the right eye, like an upgrade.|The workbench was piled high with the tools of a thousand weekends, and a few that had never been used at all.|Somewhere in all that junk was exactly the right thing. The trick was to find it before dawn.} # page # img:garage-bench
{~Santa peered over the heap and nodded slowly.|Santa tapped the sleigh with one finger, and a piece of it fell off.|Santa scratched his beard and stared into the middle distance.}
{~"I have flown on worse. Not much worse, but worse."|"That is probably fine."|"In my day, we fixed sleighs with candy canes and good luck."} # voice:santa
{~One runner needed to be straightened, and one seat needed to stay put.|The runner was bent, the dial was stuck, and something under the seat was ticking.|The sleigh had three problems, and one of them was a squirrel.}
{~Everyone, make your best sleigh-engine noise!|Everybody, go "{ad_sound}" like a sleigh that wants to fly!|Everyone, rev up the sleigh with your loudest engine noise!} # act
* [Hammer it flat and hope for the best]
    ~ nice -= 1
    {~{grownup_name} grabbed a hammer and gave the runner a good whack. BONG! The sleigh straightened up, and so did everyone's hair.|{hero_name} hit the runner with a mallet, and a very good "{ad_sound}!" came out. The runner was straight. It was also a little bit flat.|Bang, clang, wham! By the time the dust settled, the runner was straight, and the hammer was bent.} # sfx:crash # img:garage-bench
    -> wrap
* [Rig up a clever gadget. Who does it?]
    -> who_fix
* {satchel ? Items.duct_tape} [🎒 Wrap it up with {item_name(Items.duct_tape)}]
    ~ nice += 1
    {~Rrrrrip! Everyone agreed there was nothing duct tape could not fix. The sleigh looked like a mummy, but it held.|{hero_name} wrapped the runner in tape, then the seat, then the dial, then Figgins, by accident.|Round and round went the tape, until the sleigh was one big shiny silver lump. It had never looked better.} # img:garage-bench
    -> wrap
* {satchel ? Items.light_tangle} [🎒 Wire it up with {item_name(Items.light_tangle)}]
    ~ nice += 1
    {~The tangle of lights was plugged into the sleigh, and every bulb went on at once. The magic dial stopped saying "Maybe" and said "Yes!"|{grownup_name} plugged in the lights. ZZZZZT! The sleigh hummed, glowed, and played a little jingle.|The twinkly lights wound around the runners and, to everyone's surprise, held them straight.} # sfx:sparkle # img:garage-bench
    -> wrap
* {satchel ? Items.reading_glasses} [🎒 Read the manual with {item_name(Items.reading_glasses)}]
    ~ nice += 1
    {~{grownup_name} perched the glasses on {grownup_their} nose, and the tiny writing went big. "Oh," said {grownup_name}. "The dial is just upside down."|The glasses made the manual's small print jump out like a jack-in-the-box. Page 3 said, in huge letters, "TURN THE KNOB."|{hero_name} put on the glasses and the whole garage turned bright and bold. The manual had a very clear diagram. It was of a duck. Nobody knew why.} # img:garage-bench
    -> wrap

= who_fix
{~Hidden in the junk was a way to fix the sleigh. The trick was seeing it. Who would try?|It was a job for a very clever somebody. A somebody who could turn junk into magic. Who?|One brain, one pile of junk, and one sleigh. Who would put them together?} # img:garage-bench
* [{hero_name}]
    -> fix_go("hero")
* [{sidekick_name}]
    -> fix_go("sidekick")
* [{grownup_name}]
    -> fix_go("grownup")

= fix_go(role)
{~{who(role)} stared at the heap, squinted, and grabbed a whisk, a toaster, and a garden hose.|{who(role)} picked up a pair of garden shears, a lunchbox, and the {ad_food}-stained funnel, and had an idea.|{who(role)} held up a coat hanger, a bicycle bell, and a very large spoon. "I can use these," {they(role)} said.} # img:garage-gadget
-> check("fix", role, "cleverness", 7) ->
{ passed:
    ~ nice += 1
    {age_of(role) == "grandparent": {who(role)} took one look and said, "Back in my day, we used worse." In a minute, the toaster was a thruster and the sleigh was humming. -> wrap}
    {age_of(role) == "teen": {who(role)} put it all together in about forty seconds without looking up from a phone. "It's just physics," {they(role)} said, pretty smug. -> wrap}
    {age_of(role) == "pet": {who(role)} nudged the right lever, pressed the right button, and the whole sleigh hummed. Nobody asked how. -> wrap}
    Click, clack, twist! In no time at all, the gadget was done, and the sleigh purred like a cat. Even Figgins clapped. # sfx:sparkle
    -> wrap
}
~ nice -= 1
{age_of(role) == "grandparent": {who(role)} built the gizmo, pressed the button, and the sleigh played "Jingle Bells" backwards and shot confetti out of the exhaust. It worked, sort of. -> wrap}
{age_of(role) == "teen": {who(role)} built a gizmo, filmed it, and then flipped the wrong switch. The sleigh started playing music, very loud. It was fixed, but it was also a disco. -> wrap}
{age_of(role) == "pet": {who(role)} chewed through exactly the wrong wire. The sleigh squeaked. Then it giggled. Then it worked fine. -> wrap}
{who(role)} twisted a wrong knob and the sleigh went "{ad_sound}!" and sneezed a cloud of sparks over the whole garage. Somehow, that fixed it. # sfx:crash
-> wrap

= wrap
{~The sleigh gave a long, happy shudder, and every bolt in it rattled into place.|The sleigh coughed, wheezed, and then hummed like a happy cat.|The sleigh gave a wobble, a wheeze, and a long happy sigh, and it was whole again.} # page # img:garage-fixed
{~The magic dial swung from "Maybe" to "Definitely," and the whole garage lit up gold.|The dial spun, the bells jingled, and one last spark popped out of the engine like a firecracker.|A stream of golden sparkles poured out of the runners and settled all over the lawn flamingo.} # sfx:sparkle
Figgins did a little dance on the dashboard.
{~"Brilliant! Perfectly, absolutely, probably safe!"|"It is fixed! It is mostly fixed! It is as fixed as a sleigh can be!"|"Hooray! Nobody say anything about the squirrel."} # voice:elf
{~Santa gave the sleigh a pat, and it purred back.|Santa climbed up into the seat, and the seat, for once, stayed where it was.|Santa gave the sleigh a good-luck kiss on the nose, and the sleigh blushed a little.}
-> take(Items.whoopee_cushion) ->
-> takeoff
