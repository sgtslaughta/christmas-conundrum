=== garage ===
# chapter:garage
~ job = "garage"
{~The garage was cold, dusty, and full of things nobody had touched since last summer.|The garage door rattled up, and there sat one bent sleigh among the bikes and a lonely lawn flamingo.} # img:garage-bench
One runner was bent like a pretzel, and the magic dial said "Maybe." The sleigh went "{ad("sound")}" every time anybody leaned on it.
Figgins scrambled out from under the sleigh.
"Oh dear! I need {ad("number")} screws and one {ad("adjective")} gizmo!" # voice:elf
-> gag("grownup") ->
{~Everyone, make your best sleigh-engine noise!|Everybody, go "{ad("sound")}" like a sleigh that wants to fly!} # act
Who will fix the bent runner? # ask # power:cleverness
* [Hammer it flat and hope for the best]
    ~ nice -= 1
    {~{grownup_name} gave the runner a good whack. BONG! The sleigh straightened up, and so did everyone's hair.|{hero_name} hit the runner with a mallet, and a very good "{ad("sound")}!" came out. The runner was straight. It was also a little bit flat.} # sfx:clang
    -> wrap
* [{hero_name}]
    -> fix_go("hero")
* [{sidekick_name}]
    -> fix_go("sidekick")
* [{grownup_name}]
    -> fix_go("grownup")
* {satchel ? Items.duct_tape} [🎒 Wrap it up with {item_name(Items.duct_tape)}]
    ~ nice += 1
    Rrrrrip! The sleigh ended up wrapped like a mummy, but it held. {hero_name} taped the runner, then the seat, then Figgins, by accident. # sfx:tape-rip
    -> wrap
* {satchel ? Items.light_tangle} [🎒 Wire it up with {item_name(Items.light_tangle)}]
    ~ nice += 1
    Every bulb went on at once. ZZZZZT! The magic dial stopped saying "Maybe" and said "Yes!" # sfx:zap
    -> wrap
* {satchel ? Items.reading_glasses} [🎒 Read the manual with {item_name(Items.reading_glasses)}]
    ~ nice += 1
    {grownup_name} perched the glasses on {grownup_their} nose, and the tiny writing went big. "Oh," said {grownup_name}. "The dial is just upside down." # sfx:ratchet
    -> wrap

= fix_go(role)
{ age_of(role) == "pet":
    {who(role)} sniffed the heap and dragged out a whisk, a toaster, and a garden hose.
- else:
    {~{who(role)} stared at the heap, squinted, and grabbed a whisk, a toaster, and a garden hose.|{who(role)} held up a coat hanger, a bicycle bell, and a very large spoon, and grinned.}
}
-> check("fix", role, "cleverness", 7) ->
{ passed:
    ~ nice += 1
    {age_of(role) == "grandparent": "Back in my day, we used worse," {who(role)} said. In a minute, the toaster was a thruster and the sleigh was humming. # sfx:clang -> wrap}
    {age_of(role) == "teen": {who(role)} put it all together in forty seconds without looking up from a phone. "It's just physics," {they(role)} said, pretty smug. # sfx:zap -> wrap}
    {age_of(role) == "pet": {who(role)} nudged the right lever, pressed the right button, and the whole sleigh hummed. Nobody asked how. # sfx:sparkle -> wrap}
    Click, clack, twist! In no time at all, the gadget was done, and the sleigh purred like a cat. Even Figgins clapped. # sfx:ratchet
    -> wrap
}
~ nice -= 1
{age_of(role) == "grandparent": {who(role)} pressed the button, and the sleigh played "Jingle Bells" backwards and shot confetti out of the exhaust. It worked, sort of. # sfx:sleigh-bells -> wrap}
{age_of(role) == "teen": {who(role)} filmed the gizmo, then flipped the wrong switch. The sleigh started playing music, very loud. It was fixed, but it was also a disco. # sfx:raspberry -> wrap}
{age_of(role) == "pet": {who(role)} chewed through exactly the wrong wire. The sleigh squeaked. Then it giggled. Then it worked fine. # sfx:zap -> wrap}
{who(role)} twisted a wrong knob, and the sleigh went "{ad("sound")}!" and sneezed a cloud of sparks over the whole garage. It took three tries, a lot of soot, and precious minutes, but in the end it worked. # sfx:crash
-> wrap

= wrap
{~The sleigh gave a long, happy shudder, and every bolt in it rattled into place.|The sleigh coughed, wheezed, and then hummed like a happy kettle.} # img:garage-fixed
The magic dial swung from "Maybe" to "Definitely," and golden sparkles settled all over the lawn flamingo. # sfx:sparkle
{~"{ad("exclamation")} Perfectly, absolutely, probably safe!"|"{ad("exclamation")} Nobody say anything about the squirrel."} # voice:elf
Santa climbed up into the seat, and the seat, for once, stayed where it was.
-> take(Items.magic_key) ->
-> takeoff
