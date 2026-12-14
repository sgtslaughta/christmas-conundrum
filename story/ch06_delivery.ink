VAR delivered_by = ""
VAR secret_kept = false

=== delivery ===
# chapter:delivery
{~The sleigh raced the sunrise, and every chimney on Earth seemed to pop up at exactly the right moment.|Faster and faster the sleigh flew, with the dark sky behind it and a thin pink line of dawn creeping up in front.|Down went the presents, house after house, from {ad_place} to the very edges of the map, with the eastern sky turning from navy to peach.|Santa did not stop for a sip, a snack, or a stretch. The chimney count stood at {ad_number}, and the sun was waking up.} # page # img:delivery-montage
{~Chimney, stocking, chimney, rooftop, chimney, tiny balcony. The elves checked the list so fast that their pencils smoked.|One house got a pile of boxes, another got a single mitten, and a very small igloo got a very small drum.|Santa waved at a sleepy night watchman, who waved back, blinked, and decided to go back to bed.} # sfx:sleigh-bells
{obstacle == "yeti":
    Far below, on a snowy peak, a tiny furry figure waved a toe at them, which is how yetis say "good luck."
}
{obstacle == "accountant":
    A stamp flashed on the wind behind them, saying DELIVERED, with a tiny snowman signature.
}
{obstacle == "geese":
    Behind them, a long line of scarf-wearing geese sent a very rude, very friendly goodbye.
    "HONK!" # voice:goose
}
{~"Nine hundred houses! Eight hundred! The pencil is on fire! Nobody panic!" # voice:elf|"Faster, my friends! The sun is coming up, and the sun does not wait!" # voice:santa}
{~Everyone, count down from five with Santa! Five... four... three... two... one... HO HO HO! # act|Everybody, shout HO HO HO as loud as you can, so the reindeer know to go faster! # act}
-> gag("grownup") ->
-> home

= home
{~Then Santa looked at the list, tilted his head, and chuckled.|Santa checked the very last name on the list, blinked twice, and checked it again.|Santa unrolled the list to the last line and grinned from ear to ear.} # page # img:delivery-home
{~The last house of all was a very familiar one, with a wobbly chimney and a crooked porch light.|The sleigh dipped down toward a house with a snowy roof, a crooked chimney, and a window with a Christmas tree in it. It was your own house!|And there it was, right under them: the house where the whole night had begun.}
{~"Last stop. Your house. Funny how that works." # voice:santa|"The very last one is yours! Everybody else's is done!" # voice:santa}
{~"My back is a little grumbly after the crash. The chimney is also a little narrow, after all those cookies. Somebody small and sneaky has to do this part." # voice:santa|"I would go myself, but my belly and that chimney have not been on speaking terms since 1873." # voice:santa}
{~"Shhh. Everybody is asleep. Everybody must stay asleep." # voice:elf|"Quiet as a mouse on a pillow, please. One squeak and it is a Christmas catastrophe!" # voice:elf}
Who would sneak the presents down the chimney?
* [{hero_name}]
    -> sneak("hero")
* [{sidekick_name}]
    -> sneak("sidekick")
* [{grownup_name}]
    -> sneak("grownup")
* [Chuck the whole sack down the chimney and run]
    ~ nice -= 1
    -> chuck
* {satchel ? Items.magic_key} [🎒 Use {item_name(Items.magic_key)}]
    ~ delivered_by = "key"
    ~ nice += 1
    {~{hero_name} held up {item_name(Items.magic_key)}, and it glowed like a tiny lighthouse.|{grownup_name} spotted the old key in the satchel and cleared {grownup_their} throat.} # img:delivery-inside
    {~"Why not use the front door?" # voice:narrator|"Santa, have you ever tried the front door?" # voice:narrator}
    Santa blinked.
    {~"The front... door. Well, bless my boots. In all these years, I never thought of that." # voice:santa|"The door! Of course! I have been going down chimneys since the dawn of time!" # voice:santa}
    {~Click! The key turned like it had been waiting for this its whole life, and the door swung open without a creak.|The magic key slid into the lock, and the door sighed open on the quietest hinges in the world.} # sfx:sparkle
    {~On tiptoe, the family and Santa's little helpers carried every present in through the hallway, around the sleeping {ad_animal}-shaped slippers, and under the tree.|One by one the presents went under the tree, and not a single floorboard so much as squeaked.}
    Figgins brushed off his boots.
    {~"No soot. No chimney. No stuck. I might retire from chimneys forever." # voice:elf|"Genius. Absolute genius. We could have done this for centuries!" # voice:elf}
    -> dawn
* {satchel ? Items.sock} [🎒 Hang {item_name(Items.sock)} on the mantel]
    ~ delivered_by = "sock"
    ~ nice += 1
    {~The family's mantel had a row of stockings, and one lonely empty nail with nothing on it. Nobody had noticed in years.|A row of stockings hung on the mantel, and at the very end sat one empty nail, with a little dent where a stocking used to be.} # img:delivery-inside
    {~Very gently, {hero_name} pulled out {item_name(Items.sock)} and hung it on that nail. It fit like it had always lived there.|{grownup_name} took {item_name(Items.sock)} from the satchel and hung it on the nail. It swung once, as if it was home.}
    A hush fell over the room. Santa took off his hat.
    Figgins wiped his eye with a tinsel cuff.
    {~"I have been looking for that stocking for years. It is yours. It was always yours." # voice:elf|"That nail has been empty since the night this house was built. The sock was the missing piece." # voice:elf}
    {~Santa dropped the last present into the sock, then added a candy cane, then a little tin star, then a tiny wrapped something that glowed. The sock bulged with love.|Santa filled the sock to the brim with the best gifts of the night and gave it a gentle pat, like a sleepy puppy.}
    {~"Now everyone's stocking is full. That is the best part of my job." # voice:santa|"There. Now this house is complete." # voice:santa}
    -> dawn

= sneak(role)
~ delivered_by = role
{age_of(role) == "pet":
    {~{who(role)} wriggled up onto the roof, sniffed the chimney, and peered down into the dark.|{who(role)} marched up to the chimney with a tiny sack of presents and looked down into it for a long moment.}
- else:
    {~{who(role)} took a bundle of presents, climbed up to the chimney, and peered down into the dark.|{who(role)} slung a sack over {their(role)} shoulder, shuffled up to the chimney, and took a very long look down.|{who(role)} hugged the biggest present, climbed up to the chimney's edge, and whispered, "Here goes."}
}
-> check("delivery-cleverness", role, "cleverness", 7) ->
{passed:
    -> win(role)
}
-> flop(role)

= win(role)
{age_of(role):
- "pet":
    {~{who(role)} wriggled down the chimney without a sound and came out the bottom in a puff of soot. Every present came after, one by one.|{who(role)} slipped down the chimney like a sneaky shadow and dragged the sack all the way to the tree.}
- "little-kid":
    {~{who(role)} slid down the chimney in a perfect, giggling whoosh, and landed on a cushion without a single peep.|{who(role)} went down headfirst, came up the right way, and tiptoed with presents as if the floor were made of eggs.}
- "teen":
    {~{who(role)} dropped into the fireplace without a sound, as if {they(role)} had been doing it forever, and gave the rest of the crew a lazy thumbs-up.|{who(role)} slid down silently, stopped at the bottom, and mouthed "easy." It was, honestly, a pretty good drop.}
- "grandparent":
    {~{who(role)} slid down like a much younger person, tiptoed across the rug, and arranged every present with the precision of a professional.|{who(role)} gripped the sack and came down without a hitch. Nobody dared ask how.}
- else:
    {~{who(role)} lowered {them(role)}self down the chimney with a careful plan, hand over hand, and landed so quietly that a mouse sat up and clapped.|{who(role)} slipped down the chimney as smooth as a spoon, and reached the tree with every present in one piece.}
}
{~Stockings were filled, the tree was stacked, and the whole room looked like a postcard.|Under the tree, the presents were arranged in a tidy pile, and the stockings were stuffed to the toes.|It took a minute, and it took some very careful tiptoeing, but every present was exactly where it belonged.} # img:delivery-inside
{~"Perfect! Not a creak!" # voice:elf|"Textbook delivery. I am putting that in the brochure." # voice:elf}
~ nice += 1
-> dawn

= chuck
~ delivered_by = "chuck"
{~{hero_name} swung the whole sack over the chimney, squeezed both eyes shut, and let go. THUMP, thump, thump, WHUMP!|{hero_name} peered down the chimney, shrugged, and dropped the whole sack in. It landed with a big, soft, tinkly crash.} # img:delivery-inside # sfx:crash
Figgins covered his eyes with his clipboard.
{~"That is not in the manual!" # voice:elf|"Nobody saw that. Nobody saw that!" # voice:elf}
{~The presents landed under the tree a little squashed, but with a bow on every one, and that was close enough.|Every present ended up somewhere near the tree, and one had a bow that was not there before.}
-> dawn

= flop(role)
{age_of(role):
- "pet":
    {~{who(role)} slipped, slid, and tumbled down the chimney in a big black whoosh, then came out of the fireplace and left a sooty line across the whole white rug.|{who(role)} went down the chimney a bit too fast and landed in the ashes with a puff. Then {they(role)} walked in a big circle, leaving tracks everywhere.}
- "little-kid":
    {~{who(role)} got stuck halfway down, giggled, and then fell asleep right there. Santa had to snore-whisper a lullaby to keep the chimney quiet.|{who(role)} slipped on a loose brick, flipped twice, and landed in the fireplace, covered in soot from head to toe. It was a very small, very sooty snowman.}
- "teen":
    {~{who(role)} started down the chimney, pulled out a phone to film the very cool moment, and dropped it with a clang. The whole chimney said "BONG." Everybody froze.|{who(role)} climbed down the chimney while filming a "behind the scenes" video, tripped on the second ledge, and landed on a pile of soot. The video was perfect, though.}
- "grandparent":
    {~{who(role)} got stuck right in the middle of the chimney, with both elbows out. A muffled voice said it was not stuck, just resting. It took Santa, Figgins, and a lot of butter to get {them(role)} out.|{who(role)} slid halfway, wedged tight, and began to tell a story. It was a good story, but not the time. The elves pulled very hard.}
- else:
    {~{who(role)} got stuck halfway down, with both feet kicking in the air. Santa grabbed one boot, Figgins grabbed the other, and out {they(role)} came, with a loud POP.|{who(role)} forgot which way was down, got turned around, and ended up in the fireplace with a lot of soot and a small wail.}
}
{~But the presents ended up under the tree anyway, with only a tiny dusting of soot on the star.|The presents landed in a heap around the tree, and a little soot made it look like a snowy night.|Nobody woke up, even though a stocking fell off the mantel and went "boing."} # sfx:crash # img:delivery-inside
{~"Tidy enough! We will call the soot a special effect!" # voice:elf|"Ho ho... that will do. Nobody ever checks the soot." # voice:santa}
-> dawn

= dawn
{~Outside, the sky turned from gold to pink, and a very early bird went "{ad_sound}!" in a very bad whisper.|The sun peeked over the rooftops, and somewhere down the street, a rooster cleared his throat.|A thin line of light crept over the hill, and the whole world smelled faintly of {ad_smell}, and of pine, and of morning.} # page # img:delivery-dawn
{~Up on the roof, Santa climbed back into the sleigh with a groan and a smile.|Back on the roof, Santa tucked in the last sack and brushed the soot from his coat.|Up on the roof, Santa stretched, yawned, and checked the sky. He did not have long.}
{~"I have to go before anybody wakes up. A good elf never gets caught, and a good Santa never gets caught twice." # voice:santa|"Time to go. The sun is up, and I turn into a pumpkin. Or a very tired man with a beard." # voice:santa}
{~Blitzen and Comet stamped the roof and snorted a soft goodbye.|Blitzen gave a little shake of his antlers. Comet gave a big, soft sniff.|The reindeer shuffled in the harness, ready for the long ride home.}
{~"Don't forget us. We will remember you. Mostly because of the soot." # voice:reindeer|"Best crew I ever crashed with." # voice:reindeer}
Santa lowered his voice.
{~"Now, will you keep this a secret? Or will it all come out at breakfast?" # voice:santa|"I leave it up to you. Do you keep the secret, or do you spill the beans?" # voice:santa}
* [Keep the secret forever]
    ~ nice += 1
    ~ secret_kept = true
    {~{hero_name} pressed a finger to {hero_their} lips, and Santa winked. The whole crew grinned and nodded.|Everyone made a pinky promise on the spot, even the reindeer, who had to use a hoof.} # img:delivery-secret
    Santa tipped his hat.
    {~"Good as gold. Merry Christmas, and good night." # voice:santa|"You are the best crew a Santa ever had. Ho ho ho!" # voice:santa}
    {~Up went the sleigh, over the roof and into the pink and gold, and the bells faded until they sounded just like the wind.|The sleigh rose into the dawn, and the last bell was swallowed by a cloud.} # sfx:sleigh-bells
    {~Down in the quiet house, a single bell tinkled once more, and then there was only snow.|Everybody tiptoed to bed, with a smile and a secret as warm as cocoa.}
    -> endings
* [Tell everyone at breakfast]
    ~ nice -= 1
    ~ secret_kept = false
    {~{hero_name} grinned, because telling everybody at breakfast, with {ad_number} sound effects, was clearly going to happen.|{sidekick_name} gave a very loud "{ad_sound}", which was a very obvious yes.} # img:delivery-secret
    Santa covered his face with his hat.
    {~"Well. Nobody will believe you anyway." # voice:santa|"Ho ho... oh boy. Please start with the cookies part." # voice:santa}
    {~Up went the sleigh, a little faster than planned, with Santa laughing all the way into the clouds.|Santa gave a big wave and a bigger wink, and the sleigh sped off before anyone could ask for a selfie.} # sfx:sleigh-bells
    {~It was going to be the loudest, longest, silliest breakfast of all time.|By breakfast, somebody would have to explain the soot.}
    -> endings
