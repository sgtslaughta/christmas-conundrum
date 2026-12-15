VAR passed = false

// Tunnel: -> check("chimney", "hero", "bravery", 6) ->   (sets `passed`)
=== check(id, role, stat, dc)
~ temp r = RANDOM(1, 6)
~ passed = (r + stat_of(role, stat)) >= dc
~ temp result = "fail"
{ passed:
    ~ result = "pass"
}
{who(role)} rolled a {r}, and {passed:it was enough!|it was not quite enough.} # roll:{id}:{role}:{stat}:{r}:{result}:{stat_of(role, stat)}:{dc} # sfx:dice-roll
->->
