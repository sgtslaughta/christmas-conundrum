VAR stow_who = ""
VAR stow_pick = ""

// Twist after the obstacle: a stowaway from a route NOT taken pops out of the sack.
// One page, one choice, no dice. Its outcome is told on the delivery page (stow_outcome).
=== stowaway ===
~ stow_who = "gosling"
{obstacle == "geese":
    ~ stow_who = "cub"
}
{obstacle == "yeti":
    ~ stow_who = "snowman"
}
Over the first rooftops, the present sack began to wriggle. # page # img:twist-stowaway
{stow_who == "cub":It sneezed, and out popped a fluffy white yeti cub, no bigger than a teapot, holding a stolen candy cane.}
{stow_who == "snowman":Out climbed a tiny snowman in a bow tie, holding a tiny pencil. "Intern," he squeaked. "I am counting the presents."}
{stow_who == "gosling":Out tumbled a baby goose in a scarf three sizes too big. "Honk?" it said, very small.}
"A stowaway! We have no time for this!" # voice:santa
What should the crew do with the stowaway? # ask
* [Fly it home first]
    ~ stow_pick = "home"
    ~ nice += 1
    ~ late += 1
    -> delivery
* [Let it help deliver presents]
    ~ stow_pick = "help"
    -> delivery
* [Make it an honorary elf]
    ~ stow_pick = "elf"
    -> delivery

// Called from the delivery page, in place of a separate outcome page.
=== stow_outcome
{stow_pick == "home":
    {stow_who == "cub":They zipped the cub home to its mum, who gave everybody a hug like a warm snowdrift. It cost a few minutes.}
    {stow_who == "snowman":They dropped the intern back at his cloud. He stamped everyone's hand APPROVED. It cost a few minutes.}
    {stow_who == "gosling":They flew the gosling back to its flock, which honked a thank-you all the way. It cost a few minutes.}
}
{stow_pick == "help":
    {stow_who == "cub":The cub turned out to be brilliant at chimneys, since yetis do not mind soot.}
    {stow_who == "snowman":The intern counted every present twice and found Santa had forgotten three. Phew!}
    {stow_who == "gosling":The gosling carried tiny presents in its beak and honked at every rooftop.}
}
{stow_pick == "elf":
    {stow_who == "cub":The cub got a pointy hat and a name tag that said ELF (FURRY). It would not stop grinning.}
    {stow_who == "snowman":The intern got a pointy hat on top of his bow tie and called it a promotion.}
    {stow_who == "gosling":The gosling got a pointy hat. It honked so proudly that it fell off the sack.}
}
->->
