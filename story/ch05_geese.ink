=== geese ===
{~A cloud of white feathers burst out of the dark with an enormous honk, and the sleigh's bells shivered.|Out of the night came a great V of white shapes, flapping hard, and every one of them was honking.} # page # chapter:conundrum # img:geese-appear
Every goose wore a tiny scarf and an extremely serious scowl, and they smelled strongly of {ad("smell")}. Their sign read NO SLEYS, and the biggest goose had already banned {ad("number")} sleighs and looked very proud of the spelling.
"HONK. This is our sky lane. You need a permit, and also some {ad("food")}." # voice:goose
Everybody, flap your arms and shout "{ad("sound")}!" # act
-> who_setup ->
* [{hero_name}]
    -> attempt("hero", stat_name())
* [{sidekick_name}]
    -> attempt("sidekick", stat_name())
* [{grownup_name}]
    -> attempt("grownup", stat_name())
* {satchel ? Items.fruitcake} [🎒 Toss {item_name(Items.fruitcake)} into the sky]
    ~ solved_by = "fruitcake"
    ~ conundrum_passed = true
    {~{grownup_name} heaved the fruitcake as far as {grownup_they} could. It sailed over the moon, and every goose went after it in a single squawking blur.|{hero_name} lobbed the fruitcake, and it spun through the air like a sparkly brick. The whole gang chased it, honking.} # sfx:whoosh
    "Fruit! Cake! Fruitcake! HONK HONK HONK!" # voice:goose
    -> geese_after
* {satchel ? Items.sock} [🎒 Wiggle {item_name(Items.sock)} like a puppet]
    ~ nice += 1
    ~ solved_by = "sock"
    ~ conundrum_passed = true
    {~{hero_name} slipped the sock over one hand, gave it a big googly eye, and made it say, "HONK. Settle down, children." The geese snapped to attention.|The fancy sock became a very fancy goose puppet, and when it honked in a deep, serious voice, every goose stood up straight.} # sfx:raspberry
    "Sorry, Mother! We were only guarding the lane!" # voice:goose
    -> geese_after
* {satchel ? Items.mystery_box} [🎒 Roll {item_name(Items.mystery_box)} into the flock]
    ~ solved_by = "mystery_box"
    ~ conundrum_passed = true
    {~{sidekick_is_pet: {sidekick_name} pounced on the box and sent it tumbling off the sleigh.|{sidekick_name} gave the box a mighty shove.} It tumbled across the sky, honking and rattling, and every goose in the gang flew after it.|The box rolled off the rail, bounced off a goose, popped, and out burst ten thousand rubber ducks. The geese went completely mad.} # sfx:sparkle
    "A box! A rattling box! The best box! HONK!" # voice:goose
    -> geese_after
* [Honk a big rude honk right back at them]
    ~ nice -= 1
    ~ solved_by = ""
    ~ conundrum_passed = false
    {~{hero_name} cupped both hands and honked back, loud and rude. The geese gasped, all together, with their beaks wide open.|{grownup_name} blew a loud raspberry that sounded exactly like a bad goose. The geese were deeply offended.} # sfx:honk
    The whole gang charged, pecking the sleigh, tugging the reindeer's antlers, and snatching Santa's hat. They tossed it back later, with a feather stuck in it.
    "That is NOT how you speak to a goose! HONK!" # voice:goose
    -> geese_after

=== geese_outcome(role, stat)
{stat == "bravery":
    {passed:
        {age_of(role) == "pet": {who(role)} puffed out {their(role)} chest and dived straight at the biggest goose. The goose took one look at that face and parted the flock like a curtain. # sfx:honk -> geese_after}
        {age_of(role) == "grandparent": {who(role)} wagged a finger at the biggest goose and said, "I raised {ad("number")} children. I do not fear a goose." The gang parted, trembling. # sfx:thud -> geese_after}
        {~{who(role)} stood on the sleigh rail and honked a mighty honk back. The geese went silent, and the biggest one gave the tiniest nod.|{who(role)} marched to the front and said, "Move it, feather-brains." Nobody had ever said that to the Goose Gang. They parted like a feathery sea.|{who(role)} flapped both arms, honked as loud as a trumpet, and flew the sleigh straight into the flock. The geese blinked and scattered.} # sfx:whoosh
        {~"HONK. That one is brave. HONK. Let them pass." # voice:goose|"HONK. They have wings of steel. HONK. We respect it." # voice:goose}
        -> geese_after
    }
    {age_of(role) == "pet": {who(role)} charged the geese bravely, but a goose is a goose, and the geese were not impressed. {They(role)} slipped away in a flurry of feathers. # sfx:slide-whistle -> geese_after}
    {age_of(role) == "teen": {who(role)} said, "Fine. I will go first." Then a goose honked in {their(role)} ear, and {they(role)} shrieked and dived under a blanket. # sfx:honk -> geese_after}
    {~{who(role)} strode toward the flock, and a goose honked, and {who(role)} yelped. The whole thing ended with a loud honk and a sack of presents on {their(role)} head.|{who(role)} took a brave leap, and a goose bonked {them(role)} on the head with a wing. It did not hurt, but it did sting a bit.|{who(role)} gave a brave honk. It came out as a squeak. The geese honked back, much louder. {who(role)} hid behind the reindeer.} # sfx:crash
    -> geese_after
}
{stat == "cheer":
    {passed:
        {age_of(role) == "little-kid": {who(role)} sang "{ad("sillyWord")}, honk, honk, honk!" at the top of {their(role)} lungs. The geese had never heard such a lovely song, and they honked happy tears. # sfx:honk -> geese_after}
        {age_of(role) == "grandparent": {who(role)} pulled out a handful of crumbs and sang "Bread, glorious bread." The whole flock settled on the rail, cooing like pigeons. # sfx:munch -> geese_after}
        {~{who(role)} began to do {ad("dance")}, and the geese tilted their heads. One by one, they began to dance along, flapping and honking in time.|{who(role)} struck up a carol, and the geese joined in, honking the tune in four-part harmony. It was dreadful, and wonderful.|{who(role)} led everyone in a big, silly sing-along, and the geese forgot they were meant to be scary.} # sfx:sleigh-bells
        {~"HONK. That is the best toll we have ever been paid." # voice:goose|"HONK. Again! Do the silly part again!" # voice:goose}
        -> geese_after
    }
    {age_of(role) == "pet": {who(role)} gave a joyful "{ad("sound")}!" The geese did not like the competition, and honked back until nobody could hear anything. # sfx:honk -> geese_after}
    {age_of(role) == "teen": {who(role)} said, "I am not doing a song," and sang one anyway, with {their(role)} eyes shut. The geese rated it three out of five. # sfx:santa-chuckle -> geese_after}
    {~{who(role)} started a song, but the wind blew {their(role)} voice away, and what came out was a squeaky "{ad("exclamation")}" instead. The geese giggled behind their wings.|{who(role)} did a big happy dance, tripped on a sack, and slid under Santa's seat. The geese applauded, as if that was the best part.|{who(role)} began to sing, and a goose joined in from the wrong key. {who(role)} tried to match it, then the other way, and the whole song wobbled to a stop.} # sfx:raspberry
    -> geese_after
}
{passed:
    {age_of(role) == "grandparent": {who(role)} looked at the flock and said, "You are in a V, but it is lopsided. Let me fix it." The geese shuffled in, humbled. A perfect V formed, and the sleigh slid right through the middle. # sfx:whoosh -> geese_after}
    {age_of(role) == "pet": {who(role)} noticed the geese all looked at one goose before they flapped. Follow the leader. {They(role)} stared at the leader, and the whole flock lost its beat. # sfx:thud -> geese_after}
    {~{who(role)} said, "A great gang like yours needs a great leader. May I suggest a race? The winner leads the V." The geese all took off, and the sleigh slipped through the gap.|{who(role)} pointed at a pretend flock of geese in the distance and called, "Look! Bigger geese! And they have bread!" The Goose Gang went tearing off.|{who(role)} whispered something to the biggest goose about a secret pond full of {ad("food")}. The goose whispered it to the next, and the next, and the whole flock flew away to find it.} # sfx:wind
    {~"HONK. A pond! Of snacks! We must go! HONK!" # voice:goose|"HONK. Smart one. HONK. We are late for dinner." # voice:goose}
    -> geese_after
}
{age_of(role) == "grandparent": {who(role)} began a very good plan, got halfway through, and forgot the middle. The geese waited politely. Then they took off, bored. # sfx:whoosh -> geese_after}
{age_of(role) == "pet": {who(role)} had a great idea, and then ate part of it. The geese were so confused that they let everyone go. # sfx:munch -> geese_after}
{~{who(role)} tried to trick the geese, but the geese were not tricked. They honked, the trick came out wrong, and all the presents fell into the wrong sacks.|{who(role)} suggested a game, but nobody agreed on the rules. The geese made up their own, and everybody lost.|{who(role)} pointed at the sky and shouted "Look!" The geese looked. Then they looked back. Then they pecked {who(role)}'s hat.} # sfx:honk
{~"HONK. Nice try. HONK. Very cute." # voice:goose|"HONK. We are not that dumb. Mostly." # voice:goose}
-> geese_after

=== geese_after
{conundrum_passed:
    {~The geese parted like a curtain, and a wide road of starlight opened up between them.|The Goose Gang formed two lines like a guard of honor, and the sleigh swept down the middle.} # img:geese-after
- else:
    {~The geese were still honking, but by now it sounded a lot like laughing, and the lane was no longer guarded.|There were feathers in everyone's hair, but one by one the geese waved the sleigh along.} # img:geese-after
}
"HONK. Safe flying, sleigh. HONK. Tell Santa he is on the Nice List." # voice:goose
{~Off flew the sleigh, with a little escort of geese honking carols behind it.|Behind the sleigh, a dozen geese honked "Jingle Bells" in a very wrong key until the last honk faded away.} # sfx:sleigh-bells
-> stowaway
