INCLUDE vars.ink
INCLUDE adlibs.ink
INCLUDE cast.ink
INCLUDE items.ink
INCLUDE checks.ink
INCLUDE gags.ink

~ SEED_RANDOM(seed)
Start {desc("hero")} {who("hero")}. # page
-> check("t", "hero", "bravery", 6) ->
Check done. # page
-> take(Items.carrot) ->
-> take(Items.kazoo) ->
-> take(Items.sock) ->
-> take(Items.snow_globe) ->
-> take(Items.half_cookie) ->
Taken. # page
-> gag("hero") ->
-> END
