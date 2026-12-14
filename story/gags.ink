// Gag pool. Tunnel: -> gag("hero") ->
// 1-14 universal | 15-18 little-kid | 19-22 kids | 23-26 teen | 27-31 adult/grandparent
// 32-34 grandparent | 35-37 pet | 38-40 rare (a call is rare with p = 1/40, uniform over 38-40)
=== function gag_ok(k, age)
{k <= 14:
    ~ return true
}
{k <= 18:
    ~ return age == "little-kid"
}
{k <= 22:
    ~ return age == "little-kid" || age == "big-kid"
}
{k <= 26:
    ~ return age == "teen"
}
{k <= 31:
    ~ return age == "adult" || age == "grandparent"
}
{k <= 34:
    ~ return age == "grandparent"
}
~ return age == "pet"

=== gag(role)
{ RANDOM(1, 40) == 1:
    -> gags.run(RANDOM(38, 40), role)
}
-> gag_pick(role) ->
->->

=== gag_pick(role)
~ temp k = RANDOM(1, 37)
{ not gag_ok(k, age_of(role)):
    -> gag_pick(role) ->
    ->->
}
-> gags.run(k, role)

=== gags
= run(k, r)
{k == 1: -> g1(r)}
{k == 2: -> g2(r)}
{k == 3: -> g3(r)}
{k == 4: -> g4(r)}
{k == 5: -> g5(r)}
{k == 6: -> g6(r)}
{k == 7: -> g7(r)}
{k == 8: -> g8(r)}
{k == 9: -> g9(r)}
{k == 10: -> g10(r)}
{k == 11: -> g11(r)}
{k == 12: -> g12(r)}
{k == 13: -> g13(r)}
{k == 14: -> g14(r)}
{k == 15: -> g15(r)}
{k == 16: -> g16(r)}
{k == 17: -> g17(r)}
{k == 18: -> g18(r)}
{k == 19: -> g19(r)}
{k == 20: -> g20(r)}
{k == 21: -> g21(r)}
{k == 22: -> g22(r)}
{k == 23: -> g23(r)}
{k == 24: -> g24(r)}
{k == 25: -> g25(r)}
{k == 26: -> g26(r)}
{k == 27: -> g27(r)}
{k == 28: -> g28(r)}
{k == 29: -> g29(r)}
{k == 30: -> g30(r)}
{k == 31: -> g31(r)}
{k == 32: -> g32(r)}
{k == 33: -> g33(r)}
{k == 34: -> g34(r)}
{k == 35: -> g35(r)}
{k == 36: -> g36(r)}
{k == 37: -> g37(r)}
{k == 38: -> g38(r)}
{k == 39: -> g39(r)}
{k == 40: -> g40(r)}
->->

// ---- universal ----
= g1(r)
{who(r)} sneezed so hard that {ad_food} flew out of {their(r)} pocket. Nobody asked where it had been. # sfx:crash
->->
= g2(r)
Somewhere nearby, one very small {ad_animal} said "{ad_sound}!" and then pretended it had not.
->->
= g3(r)
The whole place smelled like {ad_smell}. {who(r)} blamed the {ad_animal}. The {ad_animal} blamed {who(r)}. # sfx:raspberry
->->
= g4(r)
{who(r)} did a brave little round of {ad_dance} to cheer everybody up. It did not cheer anybody up, but it was extremely committed.
->->
= g5(r)
"{ad_exclamation}!" cried {who(r)}, which was not helpful, but it did feel good to say.
->->
= g6(r)
A speck of glitter landed on {who(r)}'s nose. Then another. Then {ad_number} more. {They(r)} {are(r)} now officially a glitter parking lot.
->->
= g7(r)
Out of nowhere came a sound like a squeaky {ad_sillyWord}. Everyone looked at everyone else. Nobody confessed. # sfx:raspberry
->->
= g8(r)
Rule number {ad_number} of the North Pole: never trust anything that winks first.
->->
= g9(r)
{who(r)} found a candy cane in {their(r)} hat and could not remember putting it there. Best mystery of the week.
->->
= g10(r)
A distant bell went jingle-jingle. Then it went jingle-jingle-{ad_sillyWord}. That was NOT a normal bell. # sfx:sleigh-bells
->->
= g11(r)
{who(r)} slipped, spun around {ad_number} times, and landed perfectly on {their(r)} feet. Then fell over anyway. # sfx:crash
->->
= g12(r)
Behind something large and dark, someone whispered, "Is it safe?" and someone else whispered, "It is never safe, but it is festive."
->->
= g13(r)
A goose honked in the distance. Nobody knew why there was a goose. Nobody wanted to find out.
"HONK!" # voice:goose
->->
= g14(r)
The wind whistled a tune that sounded suspiciously like {ad_sillyWord}. {who(r)} hummed along. It was catchy, unfortunately.
->->
// ---- little kids ----
= g15(r)
{who(r)} announced, "I am NOT scared," in a voice the size of a mouse in a mitten.
->->
= g16(r)
{who(r)} looked at the {ad_food} and decided it was probably a snack. Snack decisions are very serious at this age.
->->
= g17(r)
{who(r)} spent a whole minute stomping in a puddle of {ad_food}. Best minute ever. # sfx:crash
->->
= g18(r)
{who(r)} hugged the nearest {ad_animal} with {their(r)} whole body. The {ad_animal} allowed it, but looked at the sky for help.
->->
// ---- kids ----
= g19(r)
{who(r)} tried to whistle. What came out was a sound like a goose with the hiccups. # sfx:raspberry
->->
= g20(r)
{who(r)} made up a secret handshake with {ad_number} steps. Nobody could ever do it twice.
->->
= g21(r)
"I can do a handstand!" said {who(r)}. {They(r)} could not. It was still a spectacular tumble. # sfx:crash
->->
= g22(r)
{who(r)} discovered that if you say "{ad_sillyWord}" backwards, it somehow sounds even sillier. That is how you know it is a good word.
->->
// ---- teens ----
= g23(r)
"This is fine," said {who(r)}, in the voice of someone for whom it was not fine.
->->
= g24(r)
{who(r)} sighed so deeply that something nearby fell over from secondhand embarrassment. # sfx:crash
->->
= g25(r)
{who(r)} refused to do {ad_dance}. Then, when nobody was looking, did a quick one anyway. We saw it. We will not tell.
->->
= g26(r)
{who(r)} said the whole adventure was "not even that cool," while holding a glowing, jingling, sparkling thing very carefully.
->->
// ---- adults / grandparents ----
= g27(r)
{who(r)} checked an imaginary watch. {They(r)} {are(r)} not late for anything. It is just a habit.
->->
= g28(r)
"I only came for the cocoa," muttered {who(r)}, who had clearly come for the adventure.
->->
= g29(r)
{who(r)} stood very still, holding a cup of something hot, and said, "I am too old for this." Then went right on.
->->
= g30(r)
{who(r)} knew a lot about taxes and nothing about {ad_animal} wrangling. Both skills turned out to matter more than expected.
->->
= g31(r)
{who(r)} sat down for "just one second." A full minute later, the {ad_animal} politely lifted {their(r)} hat to check on {them(r)}.
->->
// ---- grandparents ----
= g32(r)
"Back in my day," began {who(r)}, "{ad_food} came in only {ad_number} flavors and we were THANKFUL." No one believed a word of it.
->->
= g33(r)
{who(r)} pulled a tissue out of {their(r)} sleeve. And a second one. And a spare pair of glasses. And a butterscotch candy for emergencies.
->->
= g34(r)
{who(r)} patted everyone's cheeks and said, "You are all far too thin," including the snowman.
->->
// ---- pets ----
= g35(r)
{who(r)} chased {their(r)} own tail for {ad_number} laps, then looked proud, then looked dizzy.
->->
= g36(r)
{who(r)} stared at the {ad_food} for a long time. The {ad_food} stared back. {who(r)} won.
->->
= g37(r)
{who(r)} sniffed the air, sneezed, and gave everyone a look that said, "I knew about the {ad_smell} before you did."
->->
// ---- rare (tagged) ----
= g38(r)
Just then, a tiny elf popped out of nowhere and handed everyone a plate of {ad_food}. # rare
"{ad_exclamation}" # voice:elf
Then the elf vanished, and so did the plates.
->->
= g39(r)
For one golden second, every bell, every snowflake, and every {ad_animal} in the world stopped to listen to the quiet. Then somebody hiccupped. # rare # sfx:golden-chime
->->
= g40(r)
One of the reindeer recited the rules. # rare
"Rule number {ad_number}: if anyone says '{ad_sillyWord}' three times, the whole herd must do {ad_dance}. It is very hard on the antlers." # voice:reindeer
->->
