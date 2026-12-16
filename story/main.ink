INCLUDE vars.ink
INCLUDE adlibs.ink
INCLUDE cast.ink
INCLUDE items.ink
INCLUDE checks.ink
INCLUDE gags.ink
INCLUDE ch01_crash.ink
INCLUDE ch01_chimney.ink
INCLUDE ch01_snowman.ink
INCLUDE ch02_santa.ink
INCLUDE ch03a_roundup.ink
INCLUDE ch03b_garage.ink
INCLUDE ch03c_meltdown.ink
INCLUDE ch04_takeoff.ink
INCLUDE ch05_conundrum.ink
INCLUDE ch05_yeti.ink
INCLUDE ch05_accountant.ink
INCLUDE ch05_geese.ink
INCLUDE ch05_stowaway.ink
INCLUDE ch06_delivery.ink
INCLUDE endings.ink
INCLUDE letter.ink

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

{~-> crash|-> chimney|-> snowman}
