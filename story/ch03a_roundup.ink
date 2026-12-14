=== roundup ===
# chapter:roundup
{~The sky was fading, and the reindeer were scattered all over the neighborhood like dropped mittens.|Somewhere out there, the reindeer were loose in the neighborhood, and one of them was bound to be near a trash can.|Blitzen put a hoof to his ear. Far away, something went "{ad_sound}!" That would be a reindeer.} # page # img:roundup-street
{~{hero_name}, {sidekick_name}, and {grownup_name} tiptoed down the snowy street, following hoofprints and a trail of glitter.|The hoofprints led off in every direction, which was not very helpful. The glitter led off in one, which was.|The street was quiet, except for a faint jingling, a faint munching, and a faint "{ad_exclamation}!" from somewhere behind a fence.}
{~The first stop was the grumpiest garden on the block, where a neighbor's inflatable snowman stood guard.|At the end of the lane sat a garden full of tidy hedges and a sign that said KEEP OFF THE GRASS.|Behind a very neat hedge lay the neighbor's garden, which had been nicely ruled by gnomes for years.}
-> gag("sidekick") ->
{~Dasher was in the garden, snacking on the prize hedge, with a gnome stuck on one antler.|Dasher was in the garden, wearing a lawn gnome like a tiny hat and chewing the neighbor's best bush.|Dasher was standing in the birdbath, with the bath on his head.}
{~Dasher swallowed a very large leaf and looked innocent.|Dasher tried to hide behind a bush, which was much too small. The gnome helped by saying nothing.|Dasher froze, with a leaf hanging out of his mouth.}
{~"I did not eat the hedge. It is a salad. A very leafy salad."|"I am not stuck. I am being decorative."|"Shh. I am hiding. It is going very well."|"I live here now. The hedge is mine."} # voice:reindeer
Dasher was found, but the herd was still out there somewhere.
-> take(Items.hoof_polish) ->
-> hunt

= hunt
{~Beyond the hedge, the park was blue and silent, and something big was sulking on the swings.|Next came the snowy park, where a very large reindeer sat on a very small swing and would not talk to anybody.|At the park, a reindeer was wedged into a baby swing, arms crossed (well, legs crossed), looking at nothing.} # page # img:roundup-park
{~It was Vixen, and she was sulking so hard that the snow around her had gone gray.|It was Vixen, who had her nose in the air and her antlers folded in a huff.|Vixen sat with her back to the whole world, muttering and sniffling.} # sfx:reindeer-snort
{~Vixen sniffled and would not turn around.|Vixen sighed a long sigh that fogged up the whole park.|Vixen buried her nose in her own antlers.}
{~"I will not go. I am too embarrassed. I flew into a mailbox."|"Go away. I am having a very big feeling."|"Leave me here. I will become a statue. A sad, sad statue."|"Nobody likes me. And I lost a boot."} # voice:reindeer
{~Somebody was going to have to cheer her up. The question was, how?|A sulking reindeer is a very hard thing to move. Somebody needed a plan.|The herd needed Vixen, and Vixen needed a friend, or a snack, or both.}
{~Everyone, do {ad_dance} to show Vixen how it is done!|Everybody, do {ad_dance} right now, and make it big!|Everyone, wiggle and do {ad_dance} as silly as you can!} # act
* [Sit down next to her and wait]
    ~ nice += 1
    {~{hero_name} sat down beside Vixen on the swings, and said nothing at all. It worked better than anyone expected.|{grownup_name} sat down in the snow and said, "Take your time." Vixen sniffled and shuffled over to make room.|{hero_name} and {sidekick_name} sat on the snowy ground and waited. After a while, Vixen peeked over one shoulder.} # img:roundup-park
    -> wrap
* [Make her laugh. Who does it?]
    -> who_cheer
* {satchel ? Items.carrot} [🎒 Hold out {item_name(Items.carrot)}]
    ~ nice += 1
    {~{hero_name} held out the carrot. Vixen's nose twitched. Her ears went up. The sulk went crunch.|The carrot was very orange and very crunchy. Vixen ate it in one bite.|One whiff of {item_name(Items.carrot)} and Vixen forgot every sad thought she had ever had.} # sfx:reindeer-snort # img:roundup-park
    {~"Hmph. I am not hungry."|"Is that a carrot? It is not for me, is it?"|"I forgive everybody. Hand it over."} # voice:reindeer
    -> wrap
* {satchel ? Items.jingle_bell} [🎒 Ring {item_name(Items.jingle_bell)}]
    ~ nice -= 1
    {~JINGLE-JANGLE-JINGLE! Vixen leaped three feet in the air, and every dog in the neighborhood began to bark.|The bell rang so loud that Vixen shot off the swing like a startled cork. She was no longer sulking. She was running.|{grownup_name} rang the bell. It was louder than anyone expected, and Vixen was off the swing before the echo came back.} # sfx:sleigh-bells # img:roundup-park
    -> wrap
* {satchel ? Items.half_cookie} [🎒 Offer {item_name(Items.half_cookie)}]
    ~ nice += 1
    {~{grownup_name} held out half a cookie. "It is only half," {grownup_they} said. "But it is a very honest half."|Vixen sniffed the half-cookie, sighed, and ate it, though nobody had said sorry.|The half-cookie was a little stale and a little fuzzy. Vixen did not care. Vixen was moved, deeply, by the gesture.} # img:roundup-park
    {~"Apology accepted."|"It was a very good half."|"I will forgive you, but I want the other half."} # voice:reindeer
    -> wrap

= who_cheer
{~Vixen had her arms crossed and her nose in the air. Who would dare cheer her up?|Whoever tried, the reindeer would be a tough audience. Who goes?|There is a trick to cheering up a sulking reindeer. Nobody knew it yet. Who would try?} # img:roundup-park
* [{hero_name}]
    -> cheer_go("hero")
* [{sidekick_name}]
    -> cheer_go("sidekick")
* [{grownup_name}]
    -> cheer_go("grownup")

= cheer_go(role)
{~{who(role)} cleared {their(role)} throat, made a silly face, and began to do {ad_dance}.|{who(role)} stepped up to Vixen, bowed, and started to tell a very, very silly joke about {ad_animal}.|{who(role)} marched up to the swings with a big grin and started doing {ad_dance} in the snow.} # img:roundup-cheer
-> check("cheer", role, "cheer", 7) ->
{ passed:
    ~ nice += 1
    {age_of(role) == "grandparent":
        {who(role)} did such a wonderful version of {ad_dance} that Vixen laughed until she hiccuped.
        "I have not seen moves like that since the last century." # voice:reindeer
        -> wrap
    }
    {age_of(role) == "teen":
        {who(role)} did {ad_dance} so well that Vixen laughed in spite of herself. Somebody was filming it.
        "Please stop. Please. Oh, don't stop." # voice:reindeer
        -> wrap
    }
    {age_of(role) == "pet": {who(role)} did a wiggly little somersault in the snow and sneezed. Vixen laughed so hard she fell off the swing. -> wrap}
    Vixen began to giggle, then to snort, then to roar. By the end of it she was laughing so hard that she had to lie down in the snow. # sfx:reindeer-snort
    -> wrap
}
~ nice -= 1
{age_of(role) == "grandparent": {who(role)} did the dance, then slipped, then slid across the whole park on one hip, going "{ad_sound}!" Vixen laughed anyway. -> wrap}
{age_of(role) == "teen": {who(role)} gave it a try, tripped on a swing, and fell into a snowbank. It was recorded, naturally. Vixen laughed until she cried. -> wrap}
{age_of(role) == "pet": {who(role)} did a flip and landed in a snowbank with a mouthful of snow. Vixen snorted with laughter, and that counted. -> wrap}
{who(role)} tried the dance, and promptly bonked into the swing set, which went "{ad_sound}!" Vixen snorted, giggled, and finally cracked. The silly mistake worked better than the joke. # sfx:crash
-> wrap

= wrap
{~Vixen stood up, shook off the snow, and strode ahead, nose high.|Vixen stretched, sighed, and led the way across the park.|Vixen stood up and brushed off her antlers, as if nothing had happened.} # page # img:roundup-rooftop
{~"Fine. Let's find the others."|"All right. I suppose I can fly again."|"I am ready. Do not mention the mailbox."} # voice:reindeer
{~Up on the neighbors' rooftop, three more reindeer were stuck on a chimney like a very awkward kebab.|On the roof of the biggest house, the last of the reindeer were piled up in a heap, snoring.|Perched along the rooftop, the last reindeer sat in a row like birds on a wire, waiting politely to be rescued.}
{~With Vixen's help, the whole herd came down in a clatter of hooves, and a shower of shingles.|One by one, the herd slid down the roof, down the drainpipe, and into a happy pile of antlers.|The reindeer came down, one, two, three, all in a heap, and then all of them sneezed at the same time.}
{~Blitzen counted noses, hooves, and antlers. Everyone was there. One of them still had a gnome. Nobody asked.|Blitzen counted the herd twice and came up with a different number each time. He decided that was close enough.|Comet counted the herd on her hooves and got to lots. That was good enough for everyone.}
-> take(Items.snow_globe) ->
-> takeoff
