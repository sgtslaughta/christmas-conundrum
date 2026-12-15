VAR obstacle = ""
VAR solved_by = ""
VAR conundrum_passed = false
VAR obstacle_stat = 1

=== conundrum ===
// The route picked the trouble: Northern Lights -> yeti, Granny Frost's -> accountant, city -> geese.
~ temp k = 3
{route == "aurora":
    ~ k = 1
}
{route == "grandmas":
    ~ k = 2
}
~ obstacle_stat = RANDOM(1, 3)
{k == 1:
    ~ obstacle = "yeti"
    -> yeti
}
{k == 2:
    ~ obstacle = "accountant"
    -> accountant
}
~ obstacle = "geese"
-> geese

=== function stat_name()
{obstacle_stat == 1:
    ~ return "bravery"
}
{obstacle_stat == 2:
    ~ return "cheer"
}
~ return "cleverness"

// No-choice tunnel: the setup line for this reading's stat, before the who-does-it choice.
=== who_setup
{obstacle_stat == 1:
    {~This job needed somebody brave, with knees that only wobbled a little.|Bravery was the whole plan now. Who would step up?}
}
{obstacle_stat == 2:
    {~This job needed somebody with a huge smile and a bigger voice.|Cheer was the plan. Who had the most sparkle?}
}
{obstacle_stat == 3:
    {~This job needed a brain, and a good one, preferably with a plan inside.|Cleverness was the plan. Who had the best thinking cap?}
}
Who will take this on? # ask # power:{stat_name()}
->->

=== attempt(role, stat)
{age_of(role) == "pet":
    {stat == "bravery":
        {~{who(role)} puffed up and bounded to the front of the sleigh.|{who(role)} went very still, then pushed to the front, past Santa.}
    }
    {stat == "cheer":
        {~{who(role)} perked up and bounced onto the sleigh rail.|{who(role)} wriggled with joy and took center stage.}
    }
    {stat == "cleverness":
        {~{who(role)} went very still and stared at the problem.|{who(role)} tilted {their(role)} head and watched, very carefully.}
    }
- else:
{stat == "bravery":
    {~{who(role)} squared {their(role)} shoulders and marched to the front of the sleigh.|{who(role)} gulped, nodded, and stepped up beside Santa.|{who(role)} took one very deep breath and went first.}
}
{stat == "cheer":
    {~{who(role)} put on the biggest smile {they(role)} owned and stood up in the sleigh.|{who(role)} waved both arms, bounced twice, and took center stage.|{who(role)} tossed back {their(role)} hat and grinned from ear to ear.}
}
{stat == "cleverness":
    {~{who(role)} narrowed {their(role)} eyes, tapped {their(role)} chin, and thought hard.|{who(role)} looked at the problem from the left, then the right, then upside down.|{who(role)} went very quiet, which is how you can tell a plan is coming.}
}
}
~ temp cid = obstacle + "-" + stat
-> check(cid, role, stat, 8) ->
~ solved_by = stat
~ conundrum_passed = passed
{obstacle == "yeti":
    -> yeti_outcome(role, stat)
}
{obstacle == "accountant":
    -> accountant_outcome(role, stat)
}
-> geese_outcome(role, stat)
