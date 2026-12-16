=== roundup ===
# chapter:roundup
~ job = "roundup"
{hero_name}, {sidekick_name}, and {grownup_name} tiptoed down the snowy street, following hoofprints that went off in {ad("number")} directions, and one trail of glitter. # img:roundup-park
In the blue, silent park, a very large reindeer sat wedged in a very small swing. It was Vixen, and she looked {ad("adjective")} and sorry for herself. # sfx:reindeer-snort
{~"{ad("exclamation")} I flew into a mailbox. I am going to become a statue. A sad, sad statue."|"{ad("exclamation")} I will not go. I am too embarrassed. I am having a very big feeling."} # voice:reindeer
-> gag("sidekick") ->
{~Everyone, do {ad("dance")} to show Vixen how it is done!|Everybody, do {ad("dance")} right now, and make it big!} # act
Who will coax Vixen off the swing? # ask # power:cheer
* [Sit down next to her and wait]
    ~ nice += 1
    {~{hero_name} sat down beside Vixen and said nothing at all. It worked better than anyone expected.|{grownup_name} sat down in the snow, patient as a snowman. Vixen sniffled and shuffled over to make room.} # sfx:thud
    -> wrap
* [{hero_name}]
    -> cheer_go("hero")
* [{sidekick_name}]
    -> cheer_go("sidekick")
* [{grownup_name}]
    -> cheer_go("grownup")
* {satchel ? Items.carrot} [🎒 Hold out {item_name(Items.carrot)}]
    ~ nice += 1
    {~One whiff of the carrot, and Vixen forgot every sad thought she had ever had.|The carrot was very orange and very crunchy. Vixen ate it in one bite, and the sulk went crunch.} # sfx:reindeer-snort
    "I forgive everybody. Hand it over." # voice:reindeer
    -> wrap
* {satchel ? Items.jingle_bell} [🎒 Ring {item_name(Items.jingle_bell)}]
    ~ nice -= 1
    JINGLE-JANGLE-JINGLE! Vixen shot off the swing like a startled cork, and every dog in the neighborhood began to bark. # sfx:sleigh-bells
    -> wrap
* {satchel ? Items.half_cookie} [🎒 Offer {item_name(Items.half_cookie)}]
    ~ nice += 1
    {grownup_name} held out half a cookie. "It is only half," {grownup_they} said. "But it is a very honest half." # sfx:munch
    "Apology accepted." # voice:reindeer
    -> wrap

= cheer_go(role)
{ age_of(role) == "pet":
    {who(role)} bounced up to the swings and did {ad("dance")} in {their(role)} own special way.
- else:
    {~{who(role)} cleared {their(role)} throat, made a silly face, and began to do {ad("dance")}.|{who(role)} marched up to the swings, bowed, and told a very, very silly joke about the {ad("animal")}.}
}
-> check("cheer", role, "cheer", 7) ->
{ passed:
    ~ nice += 1
    {age_of(role) == "grandparent":
        {who(role)} did such a wonderful version of {ad("dance")} that Vixen laughed until she hiccuped. # sfx:reindeer-snort
        "I have not seen moves like that since the last century." # voice:reindeer
        -> wrap
    }
    {age_of(role) == "teen":
        {who(role)} was so good that Vixen laughed in spite of herself. Somebody was filming it. # sfx:sparkle
        "Please stop. Oh, don't stop." # voice:reindeer
        -> wrap
    }
    {age_of(role) == "pet": {who(role)} did a wiggly little somersault in the snow and sneezed. Vixen laughed so hard she fell off the swing. # sfx:thud -> wrap}
    Vixen began to giggle, then to snort, then to roar. By the end, she was laughing so hard that she had to lie down in the snow. # sfx:reindeer-snort
    -> wrap
}
~ nice -= 1
{age_of(role) == "grandparent": {who(role)} slipped and slid across the whole park on one hip, going "{ad("sound")}!" Vixen laughed anyway. # sfx:slide-whistle -> wrap}
{age_of(role) == "teen": {who(role)} tripped on a swing and fell into a snowbank. It was recorded, naturally. Vixen laughed until she cried. # sfx:thud -> wrap}
{age_of(role) == "pet": {who(role)} did a flip and landed in a snowbank with a mouthful of snow. Vixen snorted with laughter, and that counted. # sfx:boing -> wrap}
{who(role)} bonked into the swing set, which went "{ad("sound")}!" Vixen snorted, giggled, and finally cracked. The silly mistake worked better than the joke. # sfx:crash
-> wrap

= wrap
{~Vixen stood up, shook off the snow, and strode ahead, nose high.|Vixen stretched, sighed, and led the way across the park.} # img:roundup-cheer
"Fine. Let's find the others. Do not mention the mailbox." # voice:reindeer
On a neighbor's roof, the rest of the herd sat in a row like birds on a wire. One by one, they slid down into a happy pile of antlers.
Blitzen counted noses, hooves, and antlers. Everyone was there. One of them still had a gnome. Nobody asked.
-> take(Items.snow_globe) ->
-> takeoff
