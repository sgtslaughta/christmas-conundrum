=== geese ===
{~A cloud of white feathers burst out of the dark, with an enormous honk, and the sleigh's bells shivered.|Out of the night came a great V of white shapes, flapping hard, and every one of them was honking.|The moon went dim, and across it flew a hundred wings, in tight, bossy rows, with a sound like a thousand squeaky toys.} # page # img:geese-appear
{~Every goose wore a tiny scarf and an extremely serious scowl. They hovered in a wall across the sky lane, flapping in perfect time.|There were geese above, geese below, and geese straight ahead, all in tiny scarves, all with their beaks stuck out like swords.|A gang of geese stopped dead in the air, linked wing to wing, with a tiny sign that read NO SLEYS. Somebody had spelled "sleighs" wrong, and the goose in charge looked very proud of it.}
The biggest goose flapped to the front, and the whole sky went still.
{~"HONK. This is our sky lane. HONK. You need a permit."|"HONK HONK. Nobody flies here without a goose's say-so."|"HONK. Who goes there? State your business and your snack."} # voice:goose
{~"That is the Goose Gang! They have blocked this lane for years!" # voice:elf|"Do not make eye contact! They can smell fear! And bread!" # voice:elf}
{~The geese honked in rhythm, left, right, left, and the reindeer all fell in step by accident.|All at once, the geese flapped their wings, and a blast of wind spun the sleigh around once, slowly, like a fancy dance.|The geese shuffled closer, tapping their little webbed feet on the air, like a very tiny army.} # sfx:whoosh
{~Everyone, honk like a goose! HONK HONK HONK! # act|Everybody, flap your arms and shout HONK! # act}
-> gag("hero") ->
-> take(Items.mystery_box) ->
-> geese_approach

=== geese_approach
{~Santa tried to go around, and the geese shuffled sideways. Santa tried to go over, and the geese shuffled up. It was a very honky game of keep-away.|The geese would not move. They did not even have to. They just glared and honked, as only geese can.|The lane was closed. There were geese, and they were not going anywhere, and neither was the sleigh.} # page # img:geese-approach
{~"Do you think they would like a snack?" # voice:elf|"I have never lost an argument to a goose. Until tonight." # voice:santa}
{~"HONK. Pay the toll. Or HONK. Turn around." # voice:goose|"HONK HONK. The toll is one song. A good one." # voice:goose}
* [Be brave and fly straight through the flock]
    -> who_step("bravery")
* [Be cheerful and honk a happy song at them]
    ~ nice += 1
    -> who_step("cheer")
* [Be clever and find a way to outwit them]
    -> who_step("cleverness")
* {satchel ? Items.fruitcake} [🎒 Toss {item_name(Items.fruitcake)} into the sky]
    ~ solved_by = "fruitcake"
    ~ conundrum_passed = true
    {~{grownup_name} heaved the fruitcake as far as {grownup_they} could. It sailed up, up, over the moon, and every goose went after it in a single squawking blur.|Whoosh! The fruitcake flew over the geese. They honked, they flapped, they dove after it, and the sky lane cleared in three seconds.|{hero_name} lobbed the fruitcake, and it spun through the air like a sparkly brick. The whole gang chased it, honking.} # sfx:whoosh
    {~"Come back with that! It is ours! HONK!" # voice:goose|"Fruit! Cake! Fruitcake! HONK HONK HONK!" # voice:goose}
    -> geese_after
* {satchel ? Items.sock} [🎒 Wiggle {item_name(Items.sock)} like a puppet]
    ~ nice += 1
    ~ solved_by = "sock"
    ~ conundrum_passed = true
    {~{hero_name} slipped the sock over one hand, gave it a big googly eye, and made it say, "HONK. Settle down, children." The geese snapped to attention.|The fancy sock became a puppet, a very fancy goose puppet, and when it honked in a deep, stern voice, every goose stood up straight.|The sock puppet waddled across the sleigh rail, and when it looked at the geese, the geese looked at their feet. It was clearly Mother Goose, and she was not pleased.} # sfx:raspberry
    {~"Sorry, Mother! We were only guarding the lane!" # voice:goose|"HONK. We will be good. We promise. HONK." # voice:goose}
    -> geese_after
* {satchel ? Items.mystery_box} [🎒 Roll {item_name(Items.mystery_box)} into the flock]
    ~ solved_by = "mystery_box"
    ~ conundrum_passed = true
    {~{sidekick_is_pet: {sidekick_name} pounced on the box and sent it tumbling off the sleigh.|{sidekick_name} gave the box a mighty shove.} It tumbled across the sky, honking and rattling, and every goose in the gang flew after it.|The box rolled off the rail, bounced off a goose, rattled, popped, and out burst ten thousand rubber ducks. The geese went completely mad.|{hero_name} flicked the mystery box up in the air. It hovered, rattled, and began playing a very tiny, very loud flute. The geese followed it like it was a parade.} # sfx:sparkle
    {~"What is it? It rattles! HONK! It is OURS now!" # voice:goose|"A box! A rattling box! The best box! HONK!" # voice:goose}
    -> geese_after
* [Honk a big rude honk right back at them]
    ~ nice -= 1
    {~{hero_name} cupped both hands and honked back, loud and rude. The geese gasped, all together, with their beaks wide open.|{grownup_name} blew a loud raspberry that sounded exactly like a bad goose. The geese were deeply offended.|{sidekick_name} let out a noise so awful that a nearby cloud turned around and left.} # sfx:raspberry # img:geese-approach
    {~The whole gang honked back and charged. They pecked the sleigh, tugged on the reindeer's antlers, and snatched Santa's hat. They tossed it back later, with a feather stuck in it.|All at once, a hundred geese chased the sleigh in circles, pecking at the bells. By the time it stopped, the sleigh was upside down, and the geese were cheering.}
    {~"That is NOT how you speak to a goose! HONK!" # voice:goose|"HONK. You have made a very big mistake." # voice:goose}
    -> retry

=== geese_outcome(role, stat)
{stat == "bravery":
    {passed:
        {age_of(role) == "pet": {who(role)} puffed out {their(role)} chest and dived straight at the biggest goose. The goose took one look at that face and parted the flock like a curtain. -> geese_after}
        {age_of(role) == "grandparent": {who(role)} wagged a finger at the biggest goose and said, "I raised {ad_number} children. I do not fear a goose." The gang parted, trembling. -> geese_after}
        {~{who(role)} stood on the sleigh rail and honked a mighty honk back. The geese went silent, and the biggest one gave the tiniest nod.|{who(role)} marched to the front and said, "Move it, feather-brains." Nobody had ever said that to the Goose Gang. They parted like a feathery sea.|{who(role)} flapped both arms, honked as loud as a trumpet, and flew the sleigh straight into the flock. The geese blinked and scattered.}
        {~"HONK. That one is brave. HONK. Let them pass." # voice:goose|"HONK. They have wings of steel. HONK. We respect it." # voice:goose}
        -> geese_after
    }
    {age_of(role) == "pet": {who(role)} charged the geese bravely, but a goose is a goose, and the geese were not impressed. {They(role)} slipped away in a flurry of feathers. -> geese_after}
    {age_of(role) == "teen": {who(role)} said, "Fine. I will go first." Then a goose honked in {their(role)} ear, and {they(role)} shrieked and dived under a blanket. -> geese_after}
    {~{who(role)} strode toward the flock, and a goose honked, and {who(role)} yelped, and the whole thing ended with a loud honk and a sack of presents on {their(role)} head.|{who(role)} took a brave leap, and a goose bonked {them(role)} on the head with a wing. It did not hurt, but it did sting a bit.|{who(role)} gave a brave honk. It came out as a squeak. The geese honked back, much louder. {who(role)} hid behind the reindeer.} # sfx:crash
    -> geese_after
}
{stat == "cheer":
    {passed:
        {age_of(role) == "little-kid": {who(role)} sang "{ad_sillyWord}, {ad_sillyWord}, honk, honk, honk!" at the top of {their(role)} lungs. The geese had never heard such a lovely song, and they cried. -> geese_after}
        {age_of(role) == "grandparent": {who(role)} pulled out a handful of crumbs and sang "Bread, glorious bread." The whole flock settled on the rail, cooing like pigeons. -> geese_after}
        {~{who(role)} began to do {ad_dance}, and the geese tilted their heads. One by one, they began to dance along, flapping and honking in time.|{who(role)} struck up a carol, and the geese joined in, honking the tune in four-part harmony. It was dreadful, and wonderful.|{who(role)} led everyone in a big, silly sing-along, and the geese forgot they were meant to be scary.}
        {~"HONK. That is the best toll we have ever been paid." # voice:goose|"HONK. Again! Do the silly part again!" # voice:goose}
        -> geese_after
    }
    {age_of(role) == "pet": {who(role)} gave a joyful "{ad_sound}!" The geese did not like the competition, and honked back until nobody could hear anything. -> geese_after}
    {age_of(role) == "teen": {who(role)} said, "I am not doing a song," and sang one anyway, with {their(role)} eyes shut. The geese rated it three out of five. -> geese_after}
    {~{who(role)} started a song, but the wind blew {their(role)} voice away, and what came out was a squeaky "{ad_exclamation}". The geese giggled behind their wings.|{who(role)} did a big happy dance, tripped on a sack, and slid under Santa's seat. The geese applauded, as if that was the best part.|{who(role)} began to sing, and a goose joined in from the wrong key. {who(role)} tried to match it, then the other way, and the whole song wobbled to a stop.} # sfx:raspberry
    -> geese_after
}
{passed:
    {age_of(role) == "grandparent": {who(role)} looked at the flock and said, "You are in a V, but it is lopsided. Let me fix it." The geese shuffled in, humbled. A perfect V formed, and the sleigh slid right through the middle. -> geese_after}
    {age_of(role) == "pet": {who(role)} noticed the geese all looked at one goose before they flapped. Follow the leader. {They(role)} stared at the leader, and the whole flock lost its beat. -> geese_after}
    {~{who(role)} said, "A great gang like yours needs a great leader. May I suggest a race? The winner leads the V." The geese all took off, and the sleigh slipped through the gap.|{who(role)} pointed at a pretend flock of geese in the distance and cried, "Look! Bigger geese! And they have bread!" The Goose Gang went tearing off.|{who(role)} whispered something to the biggest goose about a secret pond full of {ad_food}. The goose whispered it to the next, and the next, and the whole flock flew away to find it.}
    {~"HONK. A pond! Of snacks! We must go! HONK!" # voice:goose|"HONK. Smart one. HONK. We are late for dinner." # voice:goose}
    -> geese_after
}
{age_of(role) == "grandparent": {who(role)} began a very good plan, got halfway through, and forgot the middle. The geese waited politely. Then they took off, bored. -> geese_after}
{age_of(role) == "pet": {who(role)} had a great idea, and then ate part of it. The geese were so confused that they let everyone go. -> geese_after}
{~{who(role)} tried to trick the geese, but the geese were not tricked. They honked and the trick came out wrong, and all the presents fell into the wrong sacks.|{who(role)} suggested a game, but nobody agreed on the rules. The geese made up their own, and everybody lost.|{who(role)} pointed at the sky and shouted "Look!" The geese looked. Then they looked back. Then they pecked {who(role)}'s hat.}
{~"HONK. Nice try. HONK. Very cute." # voice:goose|"HONK. We are not that dumb. Mostly." # voice:goose}
-> geese_after

=== geese_after
{~The geese stopped honking at last, and in the quiet, all that could be heard was the soft whisper of wings.|The sky went still. The geese looked at each other, and at the sleigh, and at the little sign, and realized that they were a bit silly.|The flock settled into a long, wavy line, and the biggest goose took off her scarf, which she did not need, and sighed.} # img:geese-after
{conundrum_passed:
    {~The geese parted like a curtain, and a wide road of starlight opened up between them.|The Goose Gang formed two lines, like a guard of honor, and the sleigh swept down the middle.|The geese flapped aside, and the whole lane was clear.}
- else:
    {~The geese were still honking, but by now it sounded a lot like laughing, and the lane was no longer guarded.|It had been a bumpy meeting, but the geese were out of breath, and one by one they waved the sleigh along.|It took a while, and there were feathers in everyone's hair, but the geese finally moved over.}
}
{~"HONK. Safe flying, sleigh. HONK. And tell Santa he is on the Nice List." # voice:goose|"HONK. We will clear the sky lane all the way to the next county. HONK." # voice:goose}
{~Santa chuckled and tipped what was left of his hat.|Santa gave a deep, happy ho ho ho, and a few geese joined in.}
{~"Never argue with a goose. Always bring a snack." # voice:santa|"Ho ho! I knew the Goose Gang would come around." # voice:santa}
{~Off flew the sleigh, with a little escort of geese honking carols behind it.|Behind the sleigh, a dozen geese flapped along for a while, honking "Jingle Bells" in a very wrong key.|The geese waved with their wings until the sleigh was a spark in the dark, and the last honk faded away.} # sfx:sleigh-bells
-> delivery
