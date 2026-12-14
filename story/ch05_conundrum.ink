VAR obstacle = ""
VAR solved_by = ""
VAR conundrum_passed = false

=== conundrum ===
# chapter:conundrum
~ temp k = RANDOM(1, 3)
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

// After a cheeky flop: same page as the oops text, only the three real tries remain.
=== retry
* [Try again, bravely]
    -> who_step("bravery")
* [Try again, with a big smile]
    ~ nice += 1
    -> who_step("cheer")
* [Try again, with actual thinking]
    -> who_step("cleverness")

=== who_step(stat)
{stat == "bravery":
    {~This job needed somebody brave, with knees that only wobbled a little.|Somebody had to step up and be brave. Bravery was the whole plan now.|It was time for courage, the big shiny kind. Who would step forward?}
}
{stat == "cheer":
    {~This job needed somebody with a huge smile and a bigger voice.|Cheer was the plan, and cheer needs a cheerful person. Who had the most sparkle?|Somebody had to be bright, bouncy, and loud. Who would be it?}
}
{stat == "cleverness":
    {~This job needed a brain, and a good one, preferably with a plan inside.|Cleverness was the plan. Somebody had to think, and think fast.|Somebody had to out-think the problem. Who had the best thinking cap?}
} # img:{obstacle}-who
* [{hero_name}]
    -> attempt("hero", stat)
* [{sidekick_name}]
    -> attempt("sidekick", stat)
* [{grownup_name}]
    -> attempt("grownup", stat)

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

=== delivery ===
// stub — replaced in 8f
-> END
