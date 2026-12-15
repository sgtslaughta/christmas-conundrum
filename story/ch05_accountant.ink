=== accountant ===
{~Ahead, the clouds froze into a wall of ice, and in the middle sat a tall frosty snowman at a tiny desk, floating in the air.|A chill crept over the sleigh, and out of the mist rode a snowman in tiny spectacles, on a cloud shaped like a filing cabinet, with a tiny desk floating beside him.} # page # chapter:conundrum # img:accountant-appear
He wore an ice-blue tie and held an abacus in one mitten and a clipboard in the other. He was not joking. Paperwork blew in: forms, forms about forms, and one with a drawing of the {ad("animal")}.
"Halt. I am the Abominable Snow Accountant. This is an audit. Cookies, claimed: {ad("number")} billion plates. Receipts: none. Please explain the {ad("food")}." # voice:accountant
Everyone, gasp and shout "{ad("exclamation")}" # act
-> who_setup ->
* [{hero_name}]
    -> attempt("hero", stat_name())
* [{sidekick_name}]
    -> attempt("sidekick", stat_name())
* [{grownup_name}]
    -> attempt("grownup", stat_name())
* {satchel ? Items.pinecone_of_wisdom} [🎒 Consult {item_name(Items.pinecone_of_wisdom)}]
    ~ solved_by = "pinecone_of_wisdom"
    ~ conundrum_passed = true
    {~{hero_name} held the pinecone up. It hummed, glowed, and whispered every number in the whole audit, in the right order.|The pinecone floated up to the clipboard and tapped each line with a tiny scale, and one by one, every number agreed.} # sfx:golden-chime
    "Not a single error! I feel faint. I feel... jolly?" # voice:accountant
    -> accountant_after
* {satchel ? Items.mystery_box} [🎒 File {item_name(Items.mystery_box)} as an expense]
    ~ solved_by = "mystery_box"
    ~ conundrum_passed = true
    {~{grownup_name} held out the rattling box. "Item forty-two," said {grownup_they}. The accountant opened it, and a tiny marching band burst out and played "{ad("sillyWord")}" as loud as it could.|The box popped open on its own, and out poured confetti, balloons, and three hundred little rubber stamps that all said APPROVED.} # sfx:sparkle
    "Unitemized, unlabeled, and untaxable. How wonderful!" # voice:accountant
    -> accountant_after
* {satchel ? Items.whoopee_cushion} [🎒 Slip {item_name(Items.whoopee_cushion)} under him]
    ~ nice -= 1
    ~ solved_by = "whoopee_cushion"
    ~ conundrum_passed = true
    {~{grownup_name} crept up and slipped the cushion under the accountant, then crept right back. The accountant sat down. PBBBBBBT!|{hero_name} tucked the whoopee cushion under the snowman. He sat down with great dignity. PBBBBBBT!} # sfx:raspberry
    The snowman went pink, which is rare in a snowman. Then he laughed, a big, fluttery, snowy laugh, and his papers flew everywhere.
    "I declare this audit... a draw. Pardon me, I must lie down." # voice:accountant
    -> accountant_after
* [Hand him a crayon receipt and hope for the best]
    ~ nice -= 1
    ~ solved_by = ""
    ~ conundrum_passed = false
    {~{hero_name} scribbled a "receipt" in crayon. It said COOKIES: A LOT and was signed with a smiley face.|{grownup_name} wrote "RECEIPT" in crayon on a napkin and passed it over with a straight face.} # sfx:unwrap
    The accountant inspected it through a magnifying glass, and wrote a bill for fourteen candy canes for "fraudulent crayon work."
    "Crayon is not legal tender. That is a fine, and so is this." # voice:accountant
    -> accountant_after

=== accountant_outcome(role, stat)
{stat == "bravery":
    {passed:
        {age_of(role) == "pet": {who(role)} hopped onto the desk and sat on the clipboard so nobody could audit anything. The accountant stared, then gave up and scratched his own chin. # sfx:thud -> accountant_after}
        {age_of(role) == "teen": {who(role)} said, "Dude. It is Christmas Eve. Nobody audits Christmas Eve." The accountant opened his mouth, closed it, and put his pencil away. Very cool. # sfx:sparkle -> accountant_after}
        {~{who(role)} looked the snowman square in his spectacles and said, "This is Christmas. You cannot audit joy." The abacus fell silent.|{who(role)} marched up to the desk, slapped the clipboard shut, and said, "Santa is on a deadline. Let him through."|{who(role)} stood tall and said, "Excuse me. Some things are not deductible. Kindness, for one." The accountant lowered his pencil.} # sfx:whoosh
        {~"Hm. That is a valid point. I do not like it, but it is valid." # voice:accountant|"Nobody has stood up to me in four hundred years. It is rather refreshing." # voice:accountant}
        -> accountant_after
    }
    {age_of(role) == "grandparent": {who(role)} began a speech about the good old days, when audits were done on napkins and everybody trusted each other. The snowman fell asleep standing up. # sfx:thud -> accountant_after}
    {age_of(role) == "pet": {who(role)} puffed up, barked, honked, squeaked, or did something very loud and very small. The accountant was only a little bit scared, but his abacus fell off the cloud. # sfx:dog-bark -> accountant_after}
    {~{who(role)} cleared {their(role)} throat to say something brave, and the words came out as "Mm-mm-mm, excuse, um, form?" The accountant gave {them(role)} a form.|{who(role)} stood up, pointed a finger, and said, "I... I... {ad("exclamation")}" Then sat down again. The accountant wrote it down.|{who(role)} took one big step forward, tripped over a stack of paperwork, and landed in an empty filing drawer. It closed with a clunk.} # sfx:crash
    -> accountant_after
}
{stat == "cheer":
    {passed:
        {age_of(role) == "little-kid": {who(role)} hugged the accountant's frosty knee so hard, and so long, that the snowman had to put down his pencil. Nobody had ever done that before. # sfx:sparkle -> accountant_after}
        {age_of(role) == "grandparent": {who(role)} pulled a plate of {ad("food")} from {their(role)} bag and said, "You look thin. Sit. Eat." The accountant sat. The audit melted away. # sfx:munch -> accountant_after}
        {~{who(role)} did {ad("dance")} on top of the paperwork, and the accountant's cold button eyes began to twinkle.|{who(role)} led everyone in a holiday song, a little off-key, and the snowman tapped his pencil along on the abacus. Click, click, click.|{who(role)} threw a handful of confetti into the air, and the paperwork floated down like snow. The accountant had never seen paperwork look so happy.} # sfx:sleigh-bells
        {~"I... I think I am smiling. Is it supposed to feel like this?" # voice:accountant|"Oh dear. Joy. It is on line forty-seven. It is not deductible." # voice:accountant}
        -> accountant_after
    }
    {age_of(role) == "pet": {who(role)} spotted the snowman's carrot nose and went for a hug, or a nibble, or both. The accountant held onto his nose with both mittens. # sfx:munch -> accountant_after}
    {age_of(role) == "teen": {who(role)} said, "Merry Christmas, Mister Accountant!" with so much sarcasm that it came out sounding like a sneeze. The snowman looked confused, and a bit hopeful. # sfx:slide-whistle -> accountant_after}
    {~{who(role)} tried a cheerful dance, and slipped on a form. Feet up, head down, paperwork flying in all directions.|{who(role)} sang a carol, but got the words mixed up with the tax code, and the whole thing came out "Fa la la, line {ad("number")}."|{who(role)} gave the biggest, brightest smile, and the snowman's cold eyes rolled slowly away, like marbles.} # sfx:raspberry
    -> accountant_after
}
{passed:
    {age_of(role) == "grandparent": {who(role)} peered over the clipboard, found one tiny mistake in the accountant's own math, and said, "Young man, you carried the one wrong." The snowman went stiff, and then red. # sfx:ratchet -> accountant_after}
    {age_of(role) == "pet": {who(role)} knocked the abacus off the desk. Beads rolled everywhere. The accountant dived after them, and in the confusion the sleigh slid right on past. # sfx:clang -> accountant_after}
    {~{who(role)} flipped through the clipboard and found a tiny clause: "No audits on Christmas Eve, per the Snowman Code, page {ad("number")}." The accountant read it twice and blinked in surprise.|{who(role)} pointed out that the sleigh was not a business, but a family. Families do not get audited. The accountant checked his rule book. He was delighted to find it was true.|{who(role)} said, "If you audit Santa, you must audit the cookies. All {ad("number")} billion of them." The accountant looked at the pile, and chose to let the whole thing go.} # sfx:unlock
    {~"A loophole. A real loophole. I have to sit down." # voice:accountant|"Per the rules, this is perfectly legal. I hate it. I respect it." # voice:accountant}
    -> accountant_after
}
{age_of(role) == "grandparent": {who(role)} tried to cite a rule, but could not find {their(role)} glasses. They were on {their(role)} head. By the time {they(role)} found them, the snowman had moved on. # sfx:santa-chuckle -> accountant_after}
{age_of(role) == "pet": {who(role)} thought about the loophole, then thought about the {ad("food")}, then thought about nothing at all. Very peaceful. # sfx:thud -> accountant_after}
{~{who(role)} said, "I have a loophole," pulled out a paper, and it turned out to be a grocery list. The accountant read it very carefully.|{who(role)} tried to prove a point with a very complicated chart, and the chart blew away over the cloud. The snowman chased it, and so did Santa.|{who(role)} argued so cleverly that everyone, including {them(role)}, got lost halfway through. The snowman made a note: "Inconclusive."} # sfx:slide-whistle
{~"That is not a loophole. That is a sandwich recipe." # voice:accountant|"Well argued, but not quite correct. Please try to follow the form." # voice:accountant}
-> accountant_after

=== accountant_after
{conundrum_passed:
    {~The accountant stamped the whole sleigh with a loud KA-CHUNK. APPROVED, it said, in shiny red ink.|He signed every form with a flourish, stacked them in a neat pile, and gave the pile a firm pat.} # img:accountant-after
- else:
    {~The stamp stuck to his mitten, and the mitten stuck to the clipboard, and the clipboard stuck to his nose. He gave up and waved the sleigh through.|The stamp slipped, the ink smeared, and the whole thing said "ABOUT RIGHT." Close enough.} # img:accountant-after
}
"I was only doing my job. But a Christmas party sounds lovely!" # voice:accountant
{~Santa plopped a party hat on the snowman and tucked a candy cane in his pocket, and the accountant gave the happiest little wave anyone had ever seen.|Santa shook the snowman's mitten, and the accountant beamed from ear to ear.} # sfx:sleigh-bells
-> delivery
