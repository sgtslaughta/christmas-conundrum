VAR passed = false
// Failed checks cost time: the sunrise clock (santa, takeoff, delivery) reads it.
VAR late = 0

// Tunnel: -> check("chimney", "hero", "bravery", 6) ->   (sets `passed`)
=== check(id, role, stat, dc)
~ temp r = RANDOM(1, 6)
~ passed = (r + stat_of(role, stat)) >= dc
~ temp result = "fail"
{ passed:
    ~ result = "pass"
- else:
    ~ late += 1
}
{who(role)} rolled a {r}, and {passed:it was enough!|it was not quite enough.} # roll:{id}:{role}:{stat}:{r}:{result}:{stat_of(role, stat)}:{dc} # sfx:dice-roll
->->
