=== accountant ===
{~Ahead, the clouds froze into a wall of ice, and in the middle of it sat a tall frosty snowman at a tiny desk, floating in the air.|A great white shape floated into the sky lane, with a desk, a lamp, and a tall stack of papers drifting along behind it.|A chill crept over the sleigh, and out of the mist came a very tall snowman, in a very small pair of spectacles, riding a cloud shaped like a filing cabinet.} # page # img:accountant-appear
{~He wore a button-down scarf, an ice-blue tie, and a tiny pair of round spectacles, perched on a carrot nose. In one hand he held an abacus. In the other, a clipboard.|He was the tallest, frostiest, most serious snowman in the sky, with an abacus in one mitten and a clipboard in the other.|His eyes were two neat lumps of coal, and his glasses were so small they looked like a joke. He was not joking.}
{~"Halt. I am the Abominable Snow Accountant. Please step away from the reindeer."|"Good evening. I am the Abominable Snow Accountant. This is an audit."} # voice:accountant
Santa went pale, which is a hard thing for Santa to do.
{~"Oh no. Not him. He audits everybody."|"He found a mistake in my list once. It was three hundred years ago and I still think about it."} # voice:santa
{~The snowman licked a pencil, though snowmen should not lick anything, and flipped open the clipboard.|The snowman clicked the abacus once. Click. Then again. Click. It was the scariest sound in the world, which is to say not very scary at all.|The snowman pushed his tiny glasses up his carrot nose, and the paperwork rustled like a sleeping dragon.}
{~"I have questions about the list. Cookies, claimed: one billion plates. Receipts: none. Explain."|"Reindeer mileage: nine hundred billion miles. Was a logbook kept? I see no logbook."|"One sleigh, 'home office'? One beard, 'business expense'? Santa, we need to talk."} # voice:accountant
{~Everyone, gasp and shout OH NO, THE AUDIT! # act|Everybody, put on your most official face and say HMMMM! # act}
-> gag("grownup") ->
-> take(Items.mystery_box) ->
-> accountant_approach

=== accountant_approach
{~Santa was shaking, his beard was damp, and the reindeer were all looking at the clouds as if trying to look innocent.|The paperwork blew up into the sleigh. There were forms, and forms about forms, and one form with a very small drawing of a {ad_animal}.|The accountant would not let them pass without a stamp. A stamp needs a signature. A signature needs a form. This could go on all night.} # page # img:accountant-approach
{~"Was the {ad_food} listed as a deduction? And if so, in which column?" # voice:accountant|"Please sign here, here, here, and also here. Initial here. Smile here." # voice:accountant}
* [Be brave and stand up to the audit]
    -> who_step("bravery")
* [Be cheerful and give him a big holiday hug]
    ~ nice += 1
    -> who_step("cheer")
* [Be clever and find a loophole]
    -> who_step("cleverness")
* {satchel ? Items.pinecone_of_wisdom} [🎒 Consult {item_name(Items.pinecone_of_wisdom)}]
    ~ solved_by = "pinecone_of_wisdom"
    ~ conundrum_passed = true
    {~{hero_name} held the pinecone up. It hummed, glowed, and whispered every number in the whole audit, in the right order, with the right decimal points.|The pinecone glowed softly and recited the exact total of every cookie, every mile, and every ribbon. It even apologized for the ribbons.|The pinecone shivered, spun, and floated up to the clipboard. It tapped each line with a tiny scale and, one by one, every number agreed.} # sfx:golden-chime
    {~"Remarkable. Everything adds up. I have never seen that happen." # voice:accountant|"Not a single error! I feel faint. I feel... jolly?" # voice:accountant}
    -> accountant_after
* {satchel ? Items.mystery_box} [🎒 File {item_name(Items.mystery_box)} as an expense]
    ~ solved_by = "mystery_box"
    ~ conundrum_passed = true
    {~{grownup_name} slid the rattling box across the desk. "Item forty-two," said {grownup_they}. The accountant opened it, and a tiny marching band burst out and played "{ad_sillyWord}" as loud as it could.|The box rattled, hopped, and popped open on its own, and out poured confetti, balloons, and three hundred little rubber stamps that all said APPROVED.|The accountant lifted the lid. Inside was a very small receipt for another, even smaller box. He opened that one. It had a receipt for an even smaller one. He could not stop.} # sfx:sparkle
    {~"This is highly irregular. I love it." # voice:accountant|"Unitemized, unlabeled, and untaxable. How wonderful!" # voice:accountant}
    -> accountant_after
* {satchel ? Items.whoopee_cushion} [🎒 Slip {item_name(Items.whoopee_cushion)} on his chair]
    ~ nice -= 1
    ~ solved_by = "whoopee_cushion"
    ~ conundrum_passed = true
    {~{grownup_name} crept up and slipped the cushion onto the accountant's tiny stool, then crept right back. The accountant sat down. PBBBBBBT!|{hero_name} tucked the whoopee cushion under the snowman's chair. The snowman sat down with great dignity. PBBBBBBT!|The cushion went onto the chair as smoothly as a magic trick. The accountant lowered himself onto it, very proper, very stiff. PBBBBBBT!} # sfx:raspberry
    {~The accountant froze. His coal eyes went wide. Then a tiny crack of a grin spread across his face, and he began to wheeze with laughter.|The snowman went very pink, which is rare in a snowman. Then he laughed, a big, fluttery, snowy laugh, and his papers flew everywhere.|The snowman went red to his ears, if snowmen have ears. Then he snorted, and the snort grew into a giggle, and the giggle grew into a bellow.}
    {~"I declare this audit... a draw. Pardon me, I must lie down." # voice:accountant|"That was an unauthorized noise. I approve of it." # voice:accountant}
    -> accountant_after
* [Hand him a crayon receipt and hope for the best]
    ~ nice -= 1
    {~{hero_name} scribbled a "receipt" in crayon and handed it over. It said COOKIES: A LOT and was signed with a smiley face.|{hero_name} found a napkin, drew a cookie on it, and wrote "PAID" across the top in wobbly letters.|{grownup_name} wrote "RECEIPT" on a sticky note, stuck it to a candy cane, and passed it over with a straight face.} # img:accountant-approach
    {~The accountant read it, nodded slowly, and then wrote a bill for fourteen candy canes for "fraudulent crayon work."|The accountant inspected it through a magnifying glass, and noted that the cookie was "poorly drawn and likely not deductible." Santa winced.}
    {~"That is a fine. And so is this. And this one too." # voice:accountant|"Crayon is not legal tender. Please try again." # voice:accountant}
    -> retry

=== accountant_outcome(role, stat)
{stat == "bravery":
    {passed:
        {age_of(role) == "pet": {who(role)} hopped onto the desk and sat on the clipboard so nobody could audit anything. The accountant stared, then gave up and scratched {their(role)} chin. -> accountant_after}
        {age_of(role) == "teen": {who(role)} said, "Dude. It is Christmas Eve. Nobody audits Christmas Eve." The accountant opened his mouth, closed it, and put his pencil away. Very cool. -> accountant_after}
        {~{who(role)} looked the snowman square in his spectacles and said, "This is Christmas. You cannot audit joy." The abacus fell silent.|{who(role)} marched up to the desk, slapped the clipboard shut, and said, "Santa is on a deadline. Let him through."|{who(role)} stood tall and said, "Excuse me. Some things are not deductible. Kindness, for one." The accountant lowered his pencil.}
        {~"Hm. That is a valid point. I do not like it, but it is valid." # voice:accountant|"Nobody has stood up to me in four hundred years. It is rather refreshing." # voice:accountant}
        -> accountant_after
    }
    {age_of(role) == "grandparent": {who(role)} began a speech about the good old days, when audits were done on napkins and everybody trusted each other. The snowman fell asleep standing up. -> accountant_after}
    {age_of(role) == "pet": {who(role)} puffed up, barked, honked, squeaked, or did something very loud and very small. The accountant was only a little bit scared, but his abacus fell off the cloud. -> accountant_after}
    {~{who(role)} cleared {their(role)} throat to say something brave, and the words came out as "Mm-mm-mm, excuse, um, form?" The accountant gave {them(role)} a form.|{who(role)} stood up, pointed a finger, and said, "I... I... {ad_exclamation}!" Then sat down again. The accountant wrote it down.|{who(role)} took one big step forward, tripped over a stack of paperwork, and landed in an empty filing drawer. It closed with a clunk.} # sfx:crash
    -> accountant_after
}
{stat == "cheer":
    {passed:
        {age_of(role) == "little-kid": {who(role)} hugged the accountant's frosty knee so hard, and so long, that the snowman had to put down his pencil. Nobody had ever done that before. -> accountant_after}
        {age_of(role) == "grandparent": {who(role)} pulled a plate of {ad_food} from {their(role)} bag and said, "You look thin. Sit. Eat." The accountant sat. The audit melted away. -> accountant_after}
        {~{who(role)} did the {ad_dance} on top of the paperwork, and the accountant's cold coal eyes began to twinkle.|{who(role)} led everyone in a holiday song, a little off-key, and the snowman tapped his pencil along on the abacus. Click, click, click.|{who(role)} threw a handful of confetti into the air, and the paperwork floated down like snow. The accountant had never seen paperwork look so happy.}
        {~"I... I think I am smiling. Is it supposed to feel like this?" # voice:accountant|"Oh dear. Joy. It is on line forty-seven. It is not deductible." # voice:accountant}
        -> accountant_after
    }
    {age_of(role) == "pet": {who(role)} spotted the snowman's carrot nose and went for a hug, or a nibble, or both. The accountant held onto his nose with both mittens. -> accountant_after}
    {age_of(role) == "teen": {who(role)} said, "Merry Christmas, Mister Accountant!" with so much sarcasm that it came out sounding like a sneeze. The snowman looked confused, and a bit hopeful. -> accountant_after}
    {~{who(role)} tried a cheerful dance, and slipped on a form. Feet up, head down, paperwork flying in all directions.|{who(role)} sang a carol, but got the words mixed up with the tax code, and the whole thing came out "Fa la la, line {ad_number}."|{who(role)} gave the biggest, brightest smile, and the snowman's cold eyes rolled slowly away, like marbles.} # sfx:raspberry
    -> accountant_after
}
{passed:
    {age_of(role) == "grandparent": {who(role)} peered over the clipboard, found one tiny mistake in the accountant's own math, and said, "Young man, you carried the one wrong." The snowman went stiff, and then red. -> accountant_after}
    {age_of(role) == "pet": {who(role)} knocked the abacus off the desk. Beads rolled everywhere. The accountant dived after them, and in the confusion the sleigh slid right on past. -> accountant_after}
    {~{who(role)} flipped through the clipboard and found a tiny clause: "No audits on Christmas Eve, per the Snowman Code, page {ad_number}." The accountant read it twice and slumped.|{who(role)} pointed out that the sleigh was not a business, but a family. Families do not get audited. The accountant checked his rule book. He was sad to find it was true.|{who(role)} said, "If you audit Santa, you must audit the cookies. All {ad_number} billion of them." The accountant looked at the pile, and chose to let the whole thing go.}
    {~"A loophole. A real loophole. I have to sit down." # voice:accountant|"Per the rules, this is perfectly legal. I hate it. I respect it." # voice:accountant}
    -> accountant_after
}
{age_of(role) == "grandparent": {who(role)} tried to cite a rule, but could not find {their(role)} glasses. They were on {their(role)} head. By the time {they(role)} found them, the snowman had moved on. -> accountant_after}
{age_of(role) == "pet": {who(role)} thought about the loophole, then thought about the {ad_food}, then thought about nothing at all. Very peaceful. -> accountant_after}
{~{who(role)} said, "I have a loophole," pulled out a paper, and it turned out to be a grocery list. The accountant read it very carefully.|{who(role)} tried to prove a point with a very complicated chart, and the chart blew away over the cloud. The snowman chased it, and so did Santa.|{who(role)} argued so cleverly that everyone, including {them(role)}, got lost halfway through. The snowman made a note: "Inconclusive."}
{~"That is not a loophole. That is a sandwich recipe." # voice:accountant|"Well argued, but not quite correct. Please try to follow the form." # voice:accountant}
-> accountant_after

=== accountant_after
{~The accountant took off his spectacles, polished them on his scarf, and sighed a long, frosty sigh.|The accountant looked down at his desk, at the paperwork, at the reindeer, and then at the long, cold night ahead of him.|The accountant set down his pencil. For the first time in centuries, he looked like he had nothing to do.} # page # img:accountant-after
{conundrum_passed:
    {~Suddenly, he stamped the paper with a loud KA-CHUNK. APPROVED, it said, in shiny red ink.|He pulled out a rubber stamp and, with a flourish, stamped the whole sleigh. It said APPROVED, and a gold star on top.|He signed every form with a flourish, stacked them all in a neat pile, and gave the pile a firm pat.}
- else:
    {~He tried to stamp the papers, but the stamp stuck to his mitten, and then the mitten stuck to the clipboard, and then the clipboard stuck to his nose. He gave up and waved the sleigh through.|It was not exactly tidy. It was not exactly legal. But the snowman had given up, and had cried "Fine! Fine!" and stamped something anyway.|The stamp slipped, the ink smeared, and the whole thing turned out to say "ABOUT RIGHT." Close enough.}
}
{~"I was only doing my job. Nobody ever invites me to the party."|"Every year, I audit. Every year, nobody says thank you. Not once."} # voice:accountant
{~Santa hopped down and shook the snowman's mitten.|Santa tucked a candy cane into the snowman's pocket.}
{~"Come along, old friend. There is a cookie in it for you."|"Accounting is the backbone of Christmas. We could not do it without you."} # voice:santa
{~The accountant sniffled. He blew his carrot nose into a tiny handkerchief, which was hard, as it was also a carrot.|The accountant blinked behind his tiny glasses and looked suspiciously like he might be about to smile.|The accountant gave the stiffest, politest little wave anyone had ever seen.}
{~Off flew the sleigh, with the bells ringing and the receipts fluttering behind it like a tail of paper doves.|Past the filing-cabinet cloud they zoomed, and a single stamp fluttered down after them, saying APPROVED.|On the sleigh went, light as a feather, free as a bird, and almost entirely audit-proof.} # sfx:sleigh-bells
-> delivery
