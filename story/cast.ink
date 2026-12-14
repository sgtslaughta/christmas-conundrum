// Cast helpers. role = "hero" | "sidekick" | "grownup"
=== function who(role)
{role == "hero":
    ~ return hero_name
}
{role == "sidekick":
    ~ return sidekick_name
}
~ return grownup_name

=== function age_of(role)
{role == "hero":
    ~ return hero_age
}
{role == "sidekick":
    ~ return sidekick_age
}
~ return grownup_age

=== function they(role)
{role == "hero":
    ~ return hero_they
}
{role == "sidekick":
    ~ return sidekick_they
}
~ return grownup_they

=== function They(role)
{role == "hero":
    ~ return hero_They
}
{role == "sidekick":
    ~ return sidekick_They
}
~ return grownup_They

=== function them(role)
{role == "hero":
    ~ return hero_them
}
{role == "sidekick":
    ~ return sidekick_them
}
~ return grownup_them

=== function their(role)
{role == "hero":
    ~ return hero_their
}
{role == "sidekick":
    ~ return sidekick_their
}
~ return grownup_their

=== function are(role)
{role == "hero":
    ~ return hero_are
}
{role == "sidekick":
    ~ return sidekick_are
}
~ return grownup_are

// Age-flavored epithet (shuffle: varies per call, seeded)
=== function desc(role)
~ temp age = age_of(role)
{age == "pet":
    ~ return "{~the fluffy and fearless|the suspiciously clever|the extremely good|the majestic, slightly drooly}"
}
{age == "little-kid":
    ~ return "{~the pint-sized|the brave and bouncy|the wide-eyed|the sticky-fingered}"
}
{age == "big-kid":
    ~ return "{~the fearless|the gap-toothed|the endlessly curious|the sneaker-squeaking}"
}
{age == "teen":
    ~ return "{~the deeply unimpressed|the eye-rolling|the effortlessly cool|the hoodie-clad}"
}
{age == "grandparent":
    ~ return "{~the legendary|the wise and wonderfully wrinkly|the cookie-wielding|the unshakeable}"
}
~ return "{~the dependable|the coffee-fueled|the quietly heroic|the very tired but trying}"

// Stat access by role/stat strings
=== function stat_of(role, stat)
{role == "hero" && stat == "bravery":
    ~ return hero_bravery
}
{role == "hero" && stat == "cheer":
    ~ return hero_cheer
}
{role == "hero" && stat == "cleverness":
    ~ return hero_cleverness
}
{role == "sidekick" && stat == "bravery":
    ~ return sidekick_bravery
}
{role == "sidekick" && stat == "cheer":
    ~ return sidekick_cheer
}
{role == "sidekick" && stat == "cleverness":
    ~ return sidekick_cleverness
}
{role == "grownup" && stat == "bravery":
    ~ return grownup_bravery
}
{role == "grownup" && stat == "cheer":
    ~ return grownup_cheer
}
{role == "grownup" && stat == "cleverness":
    ~ return grownup_cleverness
}
~ return 0

=== function nudge(role, stat, delta)
{role == "hero" && stat == "bravery":
    ~ hero_bravery += delta
}
{role == "hero" && stat == "cheer":
    ~ hero_cheer += delta
}
{role == "hero" && stat == "cleverness":
    ~ hero_cleverness += delta
}
{role == "sidekick" && stat == "bravery":
    ~ sidekick_bravery += delta
}
{role == "sidekick" && stat == "cheer":
    ~ sidekick_cheer += delta
}
{role == "sidekick" && stat == "cleverness":
    ~ sidekick_cleverness += delta
}
{role == "grownup" && stat == "bravery":
    ~ grownup_bravery += delta
}
{role == "grownup" && stat == "cheer":
    ~ grownup_cheer += delta
}
{role == "grownup" && stat == "cleverness":
    ~ grownup_cleverness += delta
}
