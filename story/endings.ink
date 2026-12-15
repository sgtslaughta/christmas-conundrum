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
{delivered_by == "sock" && nice >= 3:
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
{nice <= 0:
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
{~Figgins marched up with a tiny scroll and a tinier hat, and cleared his throat.|Figgins Twinkletoes climbed onto a snowbank, waved his clipboard, and called for silence.} # page # img:ending-honorary-elf # ending:honorary-elf
{~"By the power of the North Pole, I name {hero_name}, {sidekick_name}, and {grownup_name} Honorary Elves, First Class!" # voice:elf|"Let it be written in glitter: {hero_name}, {sidekick_name}, and {grownup_name} are elves, with full snack rights!" # voice:elf}
Three little pointy hats appeared, and every one fit, the first sign of real magic. The elves taught everybody {ad3("dance")}, and {ad3("food")} flew through the air.
-> verdict

=== new_reindeer
{~The reindeer huddled in a circle and whispered, which is hard to do with antlers.|Blitzen and Comet stamped in the snow and looked at {grownup_name} for a very long moment.} # page # img:ending-new-reindeer # ending:new-reindeer
{~"After that chimney, the team needs a new reindeer, with a big heart and no fear of roofs. {grownup_name}, you have shown great hoof-work tonight." # voice:santa|"The team is short one set of antlers. {grownup_name}, would you do the honors?" # voice:santa}
Figgins fastened felt antlers and a harness on {grownup_name}, who took one gallop around the roof and lifted off the shingles by exactly one inch. Honorary Reindeer, Part-Time, was printed on the harness.
"{ad3("exclamation")} Best antler job I have ever done!" # voice:elf
-> verdict

=== pet_sleigh_team
{~The reindeer looked at {sidekick_name}. {sidekick_name} looked back. A very serious silence followed.|Comet leaned down and sniffed {sidekick_name} all over, then gave one slow nod.} # page # img:ending-pet-sleigh-team # ending:pet-sleigh-team
{~"Reindeer, meet your newest teammate. Mind the antlers, and mind the snacks." # voice:santa|"Nine reindeer, and now a {sidekick_pet}! Ten on the team. Somebody tell the sleigh to make room." # voice:santa}
A tiny harness and a blue ribbon went around {sidekick_name}, who sat up front, in charge of the bell. That is why a sleigh with nine reindeer sometimes arrives with ten, and why one of them goes "{ad3("sound")}!" and works for {ad3("food")}.
-> verdict

=== smells_like_adlib
{~The sleigh had a little smell. Not a bad smell, exactly. A very specific smell of {ad3("smell")}.|Santa lifted his nose and sniffed the air for a long, long time. It smelled very strongly of {ad3("smell")}.} # page # img:ending-smells-like-adlib # ending:smells-like-adlib
{~"Is that... {ad3("smell")}? In my sleigh? Who did that?" # voice:santa|"I have smelled many things in my line of work, but never exactly... that." # voice:santa}
{hero_name} pointed at {sidekick_name}. {sidekick_name} pointed at {grownup_name}. {grownup_name} pointed at the {ad3("animal")}-shaped cloud. Santa laughed until the bells rang along, then bottled the smell, labeled it "Christmas Eve Mystery, Limited Edition," and shelved it next to the {ad3("food")}.
-> verdict

=== yeti_party
{~Far below the sleigh, the whole mountain started to glow, and a drum began to pound.|On the snowy peak, a hundred furry yetis were stomping a beat that made the clouds wobble.} # page # img:ending-yeti-party # ending:yeti-party
{~"Party! Party! Party at the mountain! The little ones must come!" # voice:yeti|"Dance! Dance! We have {ad3("food")} and it is very cold!" # voice:yeti}
{~"Ten minutes, and not a second more!" # voice:santa|"Just one dance. Maybe two." # voice:santa}
The yetis taught everyone the Glacier Shuffle, with {ad3("food")} for all. {satchel ? Items.cocoa_thermos:Nobody froze, because {item_name(Items.cocoa_thermos)} poured cocoa all night.|The band had an ice-drum and {ad3("number")} icicles for a xylophone.} At dawn, the biggest yeti hugged Santa so tightly his hat popped off.
"{ad3("exclamation")} Come back next year!" # voice:yeti
-> verdict

=== audit_passed
{~A thin gray envelope fluttered down from the sky and landed in Santa's lap with a little stamp.|The accountant's stamp lit up in the dawn light and printed itself across the sky, big and clear.} # page # img:ending-audit-passed # ending:audit-passed
{~"Presents delivered: all of them. Chimneys used: most of them. Cookies eaten: a respectful amount. AUDIT PASSED." # voice:accountant|"After a thorough review, I have found only {ad3("number")} small errors, and they are the nice kind. AUDIT PASSED." # voice:accountant}
Santa read it twice, because nobody had ever passed that audit. Figgins fainted with joy, then fainted again, to be thorough. {hero_name} got {ad3("number")} tiny gold stars for neat work, and {sidekick_name} got one for loud work, with {ad3("food")} for everybody. It was all deductible.
-> verdict

=== grandmas_feast
{~The sleigh landed on a roof that smelled of cinnamon and butter, and every window glowed warm.|Down the chimney of a little house drifted the smell of pie, and the reindeer turned toward it without being asked.} # page # img:ending-grandmas-feast # ending:grandmas-feast
{~"You're late! Sit! I made too much, as usual!" # voice:narrator|"Come in, come in, all of you! There's a plate for everyone, and two for Santa!" # voice:narrator}
Granny Frost's table groaned under pies, gravy, and a mountain of {ad3("food")}. Santa had three helpings, and {grownup_name} asked for "just a small piece" six times. Everyone did {ad3("dance")} with their mouths full.
-> verdict

=== santa_retires
{~Santa leaned back in the seat, took off his hat, and let out a very long, very contented sigh.|The sleigh slowed, and the stars seemed to slow down with it, as Santa gazed at the sunrise.} # page # img:ending-santa-retires # ending:santa-retires
{~"I have been doing this for a very long time. Tonight I met a crew that did it better than me. Maybe it is time to retire." # voice:santa|"My knees are old, my beard is itchy, and my sleigh just got fixed by {grownup_name}. I think it is time to hang up my hat." # voice:santa}
Everyone froze. Figgins dropped his clipboard, and a reindeer snorted candy cane crumbs.
"Retire? Just kidding! Mostly. But hold the reins for a minute, {hero_name}." # voice:santa
{hero_name} held them, and every reindeer perked up.
"{ad3("exclamation")} Hold on to your hat!" # voice:reindeer
-> verdict

=== golden_sock
{~Something began to glow, like a night-light made of sunshine.|The sock glowed brighter, and brighter, until the whole roof was covered in warm golden light.} # page # img:ending-golden-sock # ending:golden-sock
{~"The Golden Sock. Legend says it appears only once in a thousand years, to the nicest person on the sleigh." # voice:santa|"I have been told about this sock for centuries. I never believed it. And here it is, right in front of {hero_name}." # voice:santa}
Figgins sparkled with happy tears, and the reindeer bowed.
"{ad3("exclamation")} It is real!" # voice:elf
Santa keeps it forever in a velvet box, next to his best slippers and a plate of {ad3("food")}.
-> verdict

=== verdict
{~Last of all, Santa opened his great big book, and everything went quiet.|Santa flipped to a special page in his Big Book and looked at the crew over his glasses.} # page # img:santa-verdict
{nice <= -1:
    {~"A little cheeky, a little silly, and still on the Nice List. That is a fine page!" # voice:santa|"Cheeky as a jingle bell, and every bit as welcome on the Nice List!" # voice:santa}
    {~"You saved Christmas, so here is a very large cookie, and I am saving you a second one." # voice:santa|"A little mischief is the best seasoning. Nice List it is!" # voice:santa}
}
{nice > -1 && nice <= 1:
    {~"Let's see... cheerful, helpful, with a pinch of mischief. Nice List, and the cookie-shaped footnote is my favorite part." # voice:santa|"Mostly nice and a little bit silly, which is exactly the right amount. On the Nice List!" # voice:santa}
    {~"You are on the Nice List, and I would not swap a single page." # voice:santa|"Nice List, double-checked, triple-checked, and sparkly." # voice:santa}
}
{nice > 1 && nice <= 3:
    {~"Nice! Properly, reliably, wonderfully nice!" # voice:santa|"I looked twice. Properly nice, no mistake." # voice:santa}
    {~"Your page is full of gold stars, and I'm putting it on the fridge." # voice:santa|"The elves are already making a plaque." # voice:santa}
}
{nice > 3:
    {~"Nicest on record! I'll have to get a bigger book!" # voice:santa|"The nicest I have ever seen, and I have seen a LOT of Christmases." # voice:santa}
    {~"Somebody call the newspapers. No, don't. They won't believe us." # voice:santa|"Your name goes in letters of gold at the top of the Nice List." # voice:santa}
}
{~Everybody, give Santa the biggest HO HO HO you can, and wave goodbye! # act|Everyone, shout HO HO HO so Santa can hear you at the North Pole! # act}
~ leave_food = ad3("food")
"Before I go, one last thing!" # voice:santa
What will you leave out for Santa next year? # ask
* [A plate of {leave_food}]
    ~ leave = "food"
* [Carrots for the reindeer]
    ~ leave = "carrots"
* [A really terrible joke]
    ~ leave = "joke"
- -> santa_letter
