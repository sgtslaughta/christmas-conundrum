INCLUDE vars.ink
INCLUDE cast.ink
INCLUDE items.ink
INCLUDE checks.ink
INCLUDE gags.ink
INCLUDE ch01_crash.ink
INCLUDE ch02_santa.ink

~ SEED_RANDOM(seed)
{hero_start > 0:
    ~ satchel += Items(hero_start)
}
{sidekick_start > 0:
    ~ satchel += Items(sidekick_start)
}
{grownup_start > 0:
    ~ satchel += Items(grownup_start)
}

-> crash
