=== roundup ===
# chapter:roundup
{~{hero_name}, {sidekick_name}, and {grownup_name} tiptoed down the snowy street, following hoofprints and a trail of glitter.|The hoofprints led off in every direction, which was not very helpful. The glitter led off in one, which was.} # img:roundup-park
{~At the snowy park, a very large reindeer sat wedged in a very small swing, looking at nothing.|In the blue, silent park, something big was sulking on the baby swings, antlers folded in a huff.} # sfx:reindeer-snort
{~"Go away. I flew into a mailbox. I am going to become a statue. A sad, sad statue."|"I will not go. I am too embarrassed. I am having a very big feeling."} # voice:reindeer
-> gag("sidekick") ->
{~Everyone, do {ad_dance} to show Vixen how it is done!|Everybody, do {ad_dance} right now, and make it big!} # act
* [Sit down next to her and wait]
    ~ nice += 1
    {~{hero_name} sat down beside Vixen and said nothing at all. It worked better than anyone expected.|{grownup_name} sat down in the snow and said, "Take your time." Vixen sniffled and shuffled over to make room.}
    -> wrap
* [{hero_name}]
    -> cheer_go("hero")
* [{sidekick_name}]
    -> cheer_go("sidekick")
* [{grownup_name}]
    -> cheer_go("grownup")
* {satchel ? Items.carrot} [🎒 Hold out {item_name(Items.carrot)}]
    ~ nice += 1
    {~One whiff of the carrot and Vixen forgot every sad thought she had ever had.|The carrot was very orange and very crunchy. Vixen ate it in one bite, and the sulk went crunch.} # sfx:reindeer-snort
    "I forgive everybody. Hand it over." # voice:reindeer
    -> wrap
* {satchel ? Items.jingle_bell} [🎒 Ring {item_name(Items.jingle_bell)}]
    ~ nice -= 1
    JINGLE-JANGLE-JINGLE! Vixen shot off the swing like a startled cork, and every dog in the neighborhood began to bark. # sfx:sleigh-bells
    -> wrap
* {satchel ? Items.half_cookie} [🎒 Offer {item_name(Items.half_cookie)}]
    ~ nice += 1
    {grownup_name} held out half a cookie. "It is only half," {grownup_they} said. "But it is a very honest half."
    "Apology accepted." # voice:reindeer
    -> wrap

= cheer_go(role)
{~{who(role)} cleared {their(role)} throat, made a silly face, and began to do {ad_dance}.|{who(role)} marched up to the swings, bowed, and told a very, very silly joke about {ad_animal}.}
-> check("cheer", role, "cheer", 7) ->
{ passed:
    ~ nice += 1
    {age_of(role) == "grandparent":
        {who(role)} did such a wonderful version of {ad_dance} that Vixen laughed until she hiccuped.
        "I have not seen moves like that since the last century." # voice:reindeer
        -> wrap
    }
    {age_of(role) == "teen":
        {who(role)} was so good that Vixen laughed in spite of herself. Somebody was filming it.
        "Please stop. Oh, don't stop." # voice:reindeer
        -> wrap
    }
    {age_of(role) == "pet": {who(role)} did a wiggly little somersault in the snow and sneezed. Vixen laughed so hard she fell off the swing. -> wrap}
    Vixen began to giggle, then to snort, then to roar. By the end she was laughing so hard that she had to lie down in the snow. # sfx:reindeer-snort
    -> wrap
}
~ nice -= 1
{age_of(role) == "grandparent": {who(role)} slipped and slid across the whole park on one hip, going "{ad_sound}!" Vixen laughed anyway. -> wrap}
{age_of(role) == "teen": {who(role)} tripped on a swing and fell into a snowbank. It was recorded, naturally. Vixen laughed until she cried. -> wrap}
{age_of(role) == "pet": {who(role)} did a flip and landed in a snowbank with a mouthful of snow. Vixen snorted with laughter, and that counted. -> wrap}
{who(role)} bonked into the swing set, which went "{ad_sound}!" Vixen snorted, giggled, and finally cracked. The silly mistake worked better than the joke. # sfx:crash
-> wrap

= wrap
{~Vixen stood up, shook off the snow, and strode ahead, nose high.|Vixen stretched, sighed, and led the way across the park.} # img:roundup-cheer
"Fine. Let's find the others. Do not mention the mailbox." # voice:reindeer
{~On the neighbors' roof, the last reindeer sat in a row like birds on a wire, waiting politely to be rescued.|On a rooftop nearby, the rest of the herd lay in a snoring heap.} One by one, they slid down into a happy pile of antlers.
Blitzen counted noses, hooves, and antlers. Everyone was there. One of them still had a gnome. Nobody asked.
-> take(Items.snow_globe) ->
-> takeoff
