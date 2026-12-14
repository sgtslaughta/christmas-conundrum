LIST EndPool = e_elf, e_reindeer, e_pets, e_smell, e_yeti, e_audit, e_feast, e_retire
VAR pool = ()

=== function has_grandparent()
~ return hero_age == "grandparent" || sidekick_age == "grandparent" || grownup_age == "grandparent"

=== function max_cleverness()
~ temp m = hero_cleverness
{sidekick_cleverness > m:
    ~ m = sidekick_cleverness
}
{grownup_cleverness > m:
    ~ m = grownup_cleverness
}
~ return m

// Selector: golden-sock overrides; otherwise a seeded uniform pick among eligible endings (honorary-elf joins when fewer than 2 others are eligible).
=== endings ===
{(satchel ? Items.sock || delivered_by == "sock") && nice >= 4:
    -> golden_sock
}
~ pool = ()
{sidekick_is_pet && RANDOM(1, 2) == 1:
    ~ pool += EndPool.e_pets
}
{delivered_by == "grownup":
    ~ pool += EndPool.e_reindeer
}
{obstacle == "yeti":
    ~ pool += EndPool.e_yeti
}
{obstacle == "accountant" && conundrum_passed:
    ~ pool += EndPool.e_audit
}
{route == "grandmas":
    ~ pool += EndPool.e_feast
}
{(has_grandparent() || max_cleverness() >= 5) && RANDOM(1, 2) == 1:
    ~ pool += EndPool.e_retire
}
{nice <= 1:
    ~ pool += EndPool.e_smell
}
{LIST_COUNT(pool) < 2:
    ~ pool += EndPool.e_elf
}
~ pool = LIST_RANDOM(pool)
{pool == EndPool.e_pets:
    -> pet_sleigh_team
}
{pool == EndPool.e_reindeer:
    -> new_reindeer
}
{pool == EndPool.e_yeti:
    -> yeti_party
}
{pool == EndPool.e_audit:
    -> audit_passed
}
{pool == EndPool.e_feast:
    -> grandmas_feast
}
{pool == EndPool.e_retire:
    -> santa_retires
}
{pool == EndPool.e_smell:
    -> smells_like_adlib
}
-> honorary_elf

=== honorary_elf
{~Figgins marched up with a tiny scroll and a tinier hat, and cleared his throat for a very long time.|Figgins Twinkletoes climbed onto a snowbank, waved his clipboard, and called for silence.|A trumpet of three jingle bells sounded, and Figgins unrolled a certificate as long as his arm.} # page # img:ending-honorary-elf # ending:honorary-elf
{~"By the power of the North Pole, I name {hero_name}, {sidekick_name}, and {grownup_name} Honorary Elves, First Class!" # voice:elf|"Let it be written in glitter: {hero_name}, {sidekick_name}, and {grownup_name} are officially elves, with full snack rights!" # voice:elf}
{~Three little pointy hats appeared, and every one of them fit, which is the first sign of real magic.|Each hat came with a tiny bell, a tiny badge, and a tiny speech about {ad_food} safety.|{hero_name} wore the hat to the table. So did {sidekick_name}. So did {grownup_name}, who said it was for warmth.}
{~The whole workshop cheered and did the {ad_dance}, and the {ad_adjective} elves taught everybody the secret handshake.|Then the elves taught everyone their favorite dance, the {ad_dance}, and nobody was allowed to be bad at it.|Somebody shouted "{ad_exclamation}!" and a hundred elves threw {ad_food} into the air in celebration.}
{~Best of all, the badge said ELF-IN-TRAINING, and it never, ever came off.|{hero_name} decided right then that this was the best job on Earth, with the best uniform.|It was the most official thing that had ever happened, and it was entirely made of tinsel.}
-> verdict

=== new_reindeer
{~The reindeer huddled in a circle and whispered, which is hard to do with antlers.|Blitzen and Comet stamped in the snow and looked at {grownup_name} for a very long moment.|Santa cleared his throat and the whole reindeer team stopped chewing at once.} # page # img:ending-new-reindeer # ending:new-reindeer
{~"After that chimney, a new reindeer is needed. Somebody with strong legs, a big heart, and absolutely no fear of roofs." # voice:santa|"The team is short one set of antlers. {grownup_name}, you have shown great hoof-work tonight." # voice:santa}
{~A pair of felt antlers, jingle bells, and a very small red nose were pulled from the sack, and {grownup_name} wore all of them.|Figgins fastened a harness around {grownup_name} and tightened the antlers with a tiny wrench.|The elves stitched a harness around {grownup_name} in under a minute, and nobody asked where the wrench came from.}
{~"Hold still, it only itches a bit." # voice:elf|"Antlers on straight? Good. Now try not to sneeze." # voice:elf|"Perfect fit! Well, close enough!" # voice:elf}
{~{grownup_name} took one practice gallop around the roof, snorted like a champion, and shouted, "{ad_sound}!" which is not a real reindeer noise but was accepted anyway.|{grownup_name} pawed the snow, whinnied "{ad_exclamation}!" and lifted off the shingles by exactly one inch.|The team gave {grownup_name} a lap of honor around the chimney, while the {ad_animal} on the weather vane watched in awe.}
{~Honorary Reindeer, Part-Time, was printed on the harness. It was the proudest title in the whole sky.|Blitzen leaned over and nudged {grownup_name} with his nose. That was the official welcome.|Comet bumped {grownup_name} gently with an antler, and {grownup_name} bumped back, which is how reindeer say hello.}
-> verdict

=== pet_sleigh_team
{~The reindeer looked at {sidekick_name}. {sidekick_name} looked back. A very serious silence followed.|Comet leaned down and sniffed {sidekick_name} all over, then gave one slow nod.|Santa checked his clipboard, then checked {sidekick_name}, then checked the clipboard again.} # page # img:ending-pet-sleigh-team # ending:pet-sleigh-team
{~"Reindeer, meet your newest teammate. Mind the antlers, and mind the snacks." # voice:santa|"I have never had a {sidekick_pet} on the sleigh team. I can't think why not." # voice:santa|"Ten on the team! Somebody tell the sleigh to make room." # voice:santa}
{~A tiny harness, a tiny bell, and a tiny blue ribbon went around {sidekick_name}, and the sleigh took off with a very small, very proud passenger.|{sidekick_name} jumped onto the front seat, sat up straight, and refused to move for anyone.|The team scooted over, and {sidekick_name} hopped into the very front spot with a happy "{ad_sound}".}
{~Blitzen leaned in close to Comet.|Comet snorted at the newcomer.|The reindeer huddled one more time.}
{~"Not bad. Not bad at all." # voice:reindeer|"Where did they put the treats?" # voice:reindeer|"Okay, you can sit by me." # voice:reindeer}
{~The reindeer pulled left. {sidekick_name} pulled right. Together they went straight, which was somehow perfect.|Everyone cheered a loud "{ad_exclamation}!" and the sleigh did a tiny loop-the-loop, with {sidekick_name} in charge of the bell.|Santa shook the reins, the bells jingled, and the whole team took off in perfect step, with {sidekick_name} leading the way.}
{~Since that day, whenever you hear a bell on Christmas Eve, it is very likely {sidekick_name}, who takes the job very seriously and works for snacks.|And that is why a sleigh with nine reindeer sometimes arrives with ten, and why one of them goes "{ad_sound}".|Every Christmas Eve, {sidekick_name} gets a little treat and a big pat, and some years there is even a ribbon with "{ad_exclamation}" on it.}
-> verdict

=== smells_like_adlib
{~The sleigh had a little smell. Not a bad smell, exactly. A very specific smell of {ad_smell}.|Santa lifted his nose and sniffed the air for a long, long time.|Something strange was floating on the morning wind, and it smelled very strongly of {ad_smell}.} # page # img:ending-smells-like-adlib # ending:smells-like-adlib
{~"Is that... {ad_smell}? In my sleigh? Who did that?" # voice:santa|"I have smelled many things in my line of work, but never exactly... that." # voice:santa}
{~Everyone pointed at someone else, and the reindeer pointed at the {ad_animal}-shaped cloud overhead.|{hero_name} pointed at {sidekick_name}. {sidekick_name} pointed at {grownup_name}. {grownup_name} pointed at the sky.|Not one of the crew would admit it, and Figgins wrote it all down in his notebook.}
{~Santa chuckled until his belly shook the whole sleigh. Then he declared it the official scent of Christmas morning.|Then he laughed so hard the sleigh bells rang along, and the whole sky smelled like {ad_smell} and cocoa.|Finally Santa shrugged and said it was the best mystery of the whole night.}
{~And so, for ever after, every Christmas morning, a very small whiff of {ad_smell} drifts down the chimney. Now you know where it came from.|Santa bottled the smell, labeled it "{ad_smell}, Limited Edition," and put it on a high shelf. It's still there.}
-> verdict

=== yeti_party
{~Far below the sleigh, the whole mountain started to glow, and a drum began to pound.|On the snowy peak, a hundred furry yetis were stomping a beat that made the clouds wobble.|A great big furry paw waved from the mountaintop, and the yetis began to chant.} # page # img:ending-yeti-party # ending:yeti-party
{~"Party! Party! Party at the mountain! The little ones must come!" # voice:yeti|"Dance! Dance! We have {ad_food} and it is very cold!" # voice:yeti}
{~Santa looked at his watch, then at {hero_name}, then back at the mountain.|Santa held up ten fingers, then looked at the mountain again.|The sleigh circled once and swooped down onto a glittering ice floor, where a hundred yetis had set up a snow dance floor.}
{~"Ten minutes, and not a second more!" # voice:santa|"Just one dance. Maybe two." # voice:santa|"Ho ho, all right, but the sleigh stays warm!" # voice:santa}
The sleigh landed softly in the snow.
{~The yetis taught everyone the Glacier Shuffle, and {grownup_name} learned it in two steps, which was one more than needed.|{sidekick_name} led the conga line. {hero_name} led the conga line backwards. The yetis led the conga line off a small cliff, and everybody loved it.|There was a yeti band with an ice-drum, a snowshoe bass, and {ad_number} icicles for a xylophone. They played the {ad_dance} song for an hour.}
{satchel ? Items.cocoa_thermos:
    Nobody froze, because {item_name(Items.cocoa_thermos)} poured warm cocoa all night long.
}
{~At dawn, the yetis waved with both feet and promised to visit every year, as long as there were cookies.|The biggest yeti hugged Santa so tightly his hat popped off, and everyone cheered "{ad_exclamation}!"|It was the biggest party the mountain had ever seen, and it ended with a snowball fight that nobody lost.}
-> verdict

=== audit_passed
{~A thin gray envelope fluttered down from the sky and landed in Santa's lap with a little stamp.|The accountant's stamp lit up in the dawn light and printed itself across the sky, big and clear.|Out of the clouds came a small, neat stamp, hovering politely over the sleigh.} # page # img:ending-audit-passed # ending:audit-passed
{~"Presents delivered: all of them. Chimneys used: most of them. Cookies eaten: a respectful amount. AUDIT PASSED." # voice:accountant|"After a thorough review, I have found only {ad_number} small errors, and they are the nice kind. AUDIT PASSED." # voice:accountant}
{~The whole sleigh gasped, and then burst into cheers. Santa waved the little stamp like a flag.|Santa wiped his glasses and read it twice, because nobody had ever passed that audit before.|Figgins fainted with joy, then got up and fainted again, to be thorough.}
{~"The books are balanced, the elves are well fed, and there is not a single missing sock. Merry Christmas." # voice:accountant|"Do stay for some {ad_food}. It is all deductible." # voice:accountant}
{~{hero_name} got a tiny gold star for neat work, and {sidekick_name} got a tiny gold star for loud work.|The Official Seal, shaped like a snowflake with a tie, was stamped on {grownup_name}'s hand. It tickled.|Everyone agreed it was the most exciting piece of paperwork in the history of the North Pole.}
-> verdict

=== grandmas_feast
{~The sleigh landed on a roof that smelled of cinnamon, butter, and love, and every window glowed warm.|A little house at the edge of the route had its lights on, and a wooden door was already swinging open.|Down the chimney drifted the smell of pie, and the reindeer turned toward it without being asked.} # page # img:ending-grandmas-feast # ending:grandmas-feast
{~"You're late! Sit! I made too much, as usual!" # voice:narrator|"Come in, come in, all of you! There's a plate for everyone, and two for Santa!" # voice:narrator}
{~The table groaned under pies, roast potatoes, gravy, and a mountain of {ad_food} stacked like a snowy little hill.|There were steaming dishes and sticky buns, and a bowl of {ad_food} that nobody could quite explain.|Platters came out in a long line, and every one of them was bigger than the one before.}
{~Santa had three helpings. Figgins had four. The reindeer had a bucket each, and {sidekick_name} ate whatever fell on the floor.|{hero_name} ate until buttons popped. {grownup_name} said "just a small piece" six times.|Everyone sang the {ad_dance} song with their mouths full, which is a thing you can do at Grandma's.}
{~Then Grandma wrapped up a bag of leftovers for each, and tucked a kiss on every forehead.|The last slice of pie was split exactly seven ways, and it was the most delicious thing of the whole night.|Santa said it was the best stop on the whole route, and that he'd say that again next year.}
-> verdict

=== santa_retires
{~Santa leaned back in the seat, took off his hat, and let out a very long, very contented sigh.|The sleigh slowed, and the stars seemed to slow down with it, as Santa gazed at the sunrise.|Santa pulled the reins to a halt on a snowy rooftop, and the whole sleigh went quiet.} # page # img:ending-santa-retires # ending:santa-retires
{~"I have been doing this for a very long time. Tonight I met a crew that did it better than me. Maybe it is time to retire." # voice:santa|"My knees are old, my beard is itchy, and my sleigh just got fixed by a {grownup_label}. I think it is time to hang up my hat." # voice:santa|"Every Santa must stop one day. Tonight I thought: perhaps this crew should take over." # voice:santa}
{~Santa looked at {hero_name}, then at {sidekick_name}, then at {grownup_name}. He saw a great elf-hearted team.|Everyone froze at the word retire. Figgins dropped his clipboard. A reindeer coughed.|The word retire hung in the air. Figgins dropped his clipboard, and a reindeer choked on a candy cane.}
{~"Retire? Just kidding! Kidding. Mostly. But I could take a long nap, and you could run the sleigh for a bit." # voice:santa|"I'll stay another thousand years. But next year, I'm taking a vacation, and you're running things." # voice:santa}
{~Everybody laughed, and the reindeer sighed in relief. The sleigh's bells rang like a promise.|The crew promised to practice with the {ad_food} cannon, and Santa promised to have a long, quiet bath.|Santa tucked the reins into {hero_name}'s hands, only for a moment, and the whole sky seemed to cheer "{ad_exclamation}!"}
-> verdict

=== golden_sock
{~From the satchel, something began to glow, softly, like a night-light made of sunshine.|The sock glowed brighter, and brighter, until the whole sleigh was covered in warm golden light.|Out of nowhere, a golden thread unspooled from {item_name(Items.sock)} and wove itself into the air.} # page # img:ending-golden-sock # ending:golden-sock
{~Santa put on his reading glasses, which were still crooked from the crash, and gasped.|Figgins fell to his knees and wept glitter.|The reindeer lowered their antlers in a deep, respectful bow.}
{~"The Golden Sock. Legend says it appears only once in a thousand years, to the nicest person on the sleigh." # voice:santa|"I have been told about this sock for centuries. I never believed it. And here it is, in {hero_name}'s satchel." # voice:santa}
{~A hush fell over the sky, and a chorus of tiny voices sang "{ad_exclamation}" from far away.|The sock chimed once, like a tiny bell, and a shower of gold stars drifted gently down.|From that moment, every stocking on the whole route glowed softly for a minute, just to say thank you.}
{~Santa placed the Golden Sock back in the satchel and said it was the most magical item in the whole world, and also the most comfy.|The sock still glows, if you look at it from the right angle, usually during a quiet moment with {ad_food}.|Santa promised to keep it forever, and he did, in a velvet box next to his best slippers.}
-> verdict

=== verdict
{~Last of all, Santa climbed down from the sleigh with his great big book, and everything went quiet.|Before Santa left, he flipped to a special page in his Big Book and looked at the crew over his glasses.|Then came the part everyone had been dreading, or hoping for: Santa opened the Big Book and ran his finger down the list.} # page # img:santa-verdict
{nice <= -2:
    {~"I see here that you have been... gloriously naughty." # voice:santa|"Well, well. Gloriously naughty. I have not seen a page like this since 1873." # voice:santa|"Gloriously, spectacularly, loudly naughty. I'm almost impressed." # voice:santa}
    {~"But you saved Christmas, so there is no coal for you. Just a very stern look and a very large cookie." # voice:santa|"No coal this year. Coal would only get your sooty fingerprints all over it." # voice:santa|"You are a menace and a hero, and that is the best kind of person." # voice:santa}
}
{nice > -2 && nice <= 1:
    {~"Let's see... nice-ish, with a cookie-shaped exception." # voice:santa|"Nice-ish! With one small cookie-shaped footnote I'll never tell." # voice:santa|"Mostly nice, a little bit naughty, and exactly the right amount of interesting." # voice:santa}
    {~"The cookie matter is closed. You may keep the stockings." # voice:santa|"I'd say you are on the Nice List, in pencil." # voice:santa|"The cookie thing is forgiven. Probably." # voice:santa}
}
{nice > 1 && nice <= 3:
    {~"Properly nice. All the way down to the socks." # voice:santa|"Nice! Properly, reliably, wonderfully nice!" # voice:santa|"I looked twice. Properly nice, no mistake." # voice:santa}
    {~"Your page is full of gold stars, and I'm putting it on the fridge." # voice:santa|"Wear your name tag with pride. You earned it." # voice:santa|"The elves are already making a plaque." # voice:santa}
}
{nice > 3:
    {~"Nicest on record. Not one of my elves has ever scored higher." # voice:santa|"The nicest I have ever seen, and I have seen a LOT of Christmases." # voice:santa|"Nicest on record! I'll have to get a bigger book!" # voice:santa}
    {~"Somebody call the newspapers. No, don't. They won't believe us." # voice:santa|"I'm adding a whole new page just for you." # voice:santa|"Your name goes in letters of gold at the top of the Nice List." # voice:santa}
}
{~Santa closed the book with a soft, satisfied thump and tipped his hat to everyone.|The elves cheered, the reindeer stamped, and somebody blew a kazoo that wasn't anybody's.|Then Santa gave one last, long, warm look at the crew, and winked.}
{~Everybody, give Santa the biggest HO HO HO you can, and wave goodbye! # act|Everyone, shout HO HO HO together, so Santa can hear you all the way to the North Pole! # act|Wave both arms and shout "HO HO HO, Merry Christmas!" as loud as you can! # act}
-> santa_letter

