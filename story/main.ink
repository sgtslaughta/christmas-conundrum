INCLUDE vars.ink
INCLUDE cast.ink
INCLUDE items.ink
INCLUDE checks.ink
INCLUDE gags.ink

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

Once upon a Christmas, {hero_name} set out on an adventure. # page
-> END
