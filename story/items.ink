LIST Items = fruitcake, kazoo, sock, hoof_polish, duct_tape, jingle_bell, reading_glasses, magic_key, candy_cane_hook, snow_globe, rubber_chicken, cocoa_thermos, upside_down_map, light_tangle, pinecone_of_wisdom, carrot, ugly_sweater, whoopee_cushion, tiny_umbrella, half_cookie, elf_hat, mystery_box
VAR satchel = ()

=== function item_name(item)
{item == Items.fruitcake:
    ~ return "Grandpa's Emergency Fruitcake"
}
{item == Items.kazoo:
    ~ return "The Mighty Kazoo"
}
{item == Items.sock:
    ~ return "One Extremely Fancy Sock"
}
{item == Items.hoof_polish:
    ~ return "Glittering Hoof Polish"
}
{item == Items.duct_tape:
    ~ return "Roll of Questionable Duct Tape"
}
{item == Items.jingle_bell:
    ~ return "One Suspiciously Loud Jingle Bell"
}
{item == Items.reading_glasses:
    ~ return "Grandma's Reading Glasses"
}
{item == Items.magic_key:
    ~ return "The Skeleton-ish Magic Key"
}
{item == Items.candy_cane_hook:
    ~ return "Candy-Cane Grappling Hook"
}
{item == Items.snow_globe:
    ~ return "Snow Globe of Tiny Weather"
}
{item == Items.rubber_chicken:
    ~ return "Rubber Chicken of Destiny"
}
{item == Items.cocoa_thermos:
    ~ return "Bottomless Cocoa Thermos"
}
{item == Items.upside_down_map:
    ~ return "Upside-Down Map of the North Pole"
}
{item == Items.light_tangle:
    ~ return "Tangle of Twinkly Lights"
}
{item == Items.pinecone_of_wisdom:
    ~ return "Pinecone of Wisdom"
}
{item == Items.carrot:
    ~ return "The Last Emergency Carrot"
}
{item == Items.ugly_sweater:
    ~ return "Gloriously Ugly Sweater"
}
{item == Items.whoopee_cushion:
    ~ return "Whoopee Cushion Deluxe"
}
{item == Items.tiny_umbrella:
    ~ return "Tiny Paper Umbrella"
}
{item == Items.half_cookie:
    ~ return "Half a Cookie (Evidence)"
}
{item == Items.elf_hat:
    ~ return "Borrowed Elf Hat"
}
{item == Items.mystery_box:
    ~ return "Suspiciously Rattling Mystery Box"
}
~ return "a mystery"

// Tunnel: -> take(Items.carrot) ->
=== take(item)
{ satchel ? item:
    ->->
}
{ LIST_COUNT(satchel) < 4:
    ~ satchel += item
    -> got(item)
}
The satchel is full! Something has to go to make room for {item_name(item)}.
What should go to make room for {item_name(item)}? # ask
* [Leave it]
    Ah well. {~Some treasures are meant to stay behind.|Maybe next time, little treasure.|The satchel is a very strict bouncer.}
    ->->
* {satchel ? Items.fruitcake} [Drop {item_name(Items.fruitcake)}]
    Out goes {item_name(Items.fruitcake)}, and in comes the new treasure.
    ~ satchel -= Items.fruitcake
    ~ satchel += item
    -> got(item)
* {satchel ? Items.kazoo} [Drop {item_name(Items.kazoo)}]
    Out goes {item_name(Items.kazoo)}, and in comes the new treasure.
    ~ satchel -= Items.kazoo
    ~ satchel += item
    -> got(item)
* {satchel ? Items.sock} [Drop {item_name(Items.sock)}]
    Out goes {item_name(Items.sock)}, and in comes the new treasure.
    ~ satchel -= Items.sock
    ~ satchel += item
    -> got(item)
* {satchel ? Items.hoof_polish} [Drop {item_name(Items.hoof_polish)}]
    Out goes {item_name(Items.hoof_polish)}, and in comes the new treasure.
    ~ satchel -= Items.hoof_polish
    ~ satchel += item
    -> got(item)
* {satchel ? Items.duct_tape} [Drop {item_name(Items.duct_tape)}]
    Out goes {item_name(Items.duct_tape)}, and in comes the new treasure.
    ~ satchel -= Items.duct_tape
    ~ satchel += item
    -> got(item)
* {satchel ? Items.jingle_bell} [Drop {item_name(Items.jingle_bell)}]
    Out goes {item_name(Items.jingle_bell)}, and in comes the new treasure.
    ~ satchel -= Items.jingle_bell
    ~ satchel += item
    -> got(item)
* {satchel ? Items.reading_glasses} [Drop {item_name(Items.reading_glasses)}]
    Out goes {item_name(Items.reading_glasses)}, and in comes the new treasure.
    ~ satchel -= Items.reading_glasses
    ~ satchel += item
    -> got(item)
* {satchel ? Items.magic_key} [Drop {item_name(Items.magic_key)}]
    Out goes {item_name(Items.magic_key)}, and in comes the new treasure.
    ~ satchel -= Items.magic_key
    ~ satchel += item
    -> got(item)
* {satchel ? Items.candy_cane_hook} [Drop {item_name(Items.candy_cane_hook)}]
    Out goes {item_name(Items.candy_cane_hook)}, and in comes the new treasure.
    ~ satchel -= Items.candy_cane_hook
    ~ satchel += item
    -> got(item)
* {satchel ? Items.snow_globe} [Drop {item_name(Items.snow_globe)}]
    Out goes {item_name(Items.snow_globe)}, and in comes the new treasure.
    ~ satchel -= Items.snow_globe
    ~ satchel += item
    -> got(item)
* {satchel ? Items.rubber_chicken} [Drop {item_name(Items.rubber_chicken)}]
    Out goes {item_name(Items.rubber_chicken)}, and in comes the new treasure.
    ~ satchel -= Items.rubber_chicken
    ~ satchel += item
    -> got(item)
* {satchel ? Items.cocoa_thermos} [Drop {item_name(Items.cocoa_thermos)}]
    Out goes {item_name(Items.cocoa_thermos)}, and in comes the new treasure.
    ~ satchel -= Items.cocoa_thermos
    ~ satchel += item
    -> got(item)
* {satchel ? Items.upside_down_map} [Drop {item_name(Items.upside_down_map)}]
    Out goes {item_name(Items.upside_down_map)}, and in comes the new treasure.
    ~ satchel -= Items.upside_down_map
    ~ satchel += item
    -> got(item)
* {satchel ? Items.light_tangle} [Drop {item_name(Items.light_tangle)}]
    Out goes {item_name(Items.light_tangle)}, and in comes the new treasure.
    ~ satchel -= Items.light_tangle
    ~ satchel += item
    -> got(item)
* {satchel ? Items.pinecone_of_wisdom} [Drop {item_name(Items.pinecone_of_wisdom)}]
    Out goes {item_name(Items.pinecone_of_wisdom)}, and in comes the new treasure.
    ~ satchel -= Items.pinecone_of_wisdom
    ~ satchel += item
    -> got(item)
* {satchel ? Items.carrot} [Drop {item_name(Items.carrot)}]
    Out goes {item_name(Items.carrot)}, and in comes the new treasure.
    ~ satchel -= Items.carrot
    ~ satchel += item
    -> got(item)
* {satchel ? Items.ugly_sweater} [Drop {item_name(Items.ugly_sweater)}]
    Out goes {item_name(Items.ugly_sweater)}, and in comes the new treasure.
    ~ satchel -= Items.ugly_sweater
    ~ satchel += item
    -> got(item)
* {satchel ? Items.whoopee_cushion} [Drop {item_name(Items.whoopee_cushion)}]
    Out goes {item_name(Items.whoopee_cushion)}, and in comes the new treasure.
    ~ satchel -= Items.whoopee_cushion
    ~ satchel += item
    -> got(item)
* {satchel ? Items.tiny_umbrella} [Drop {item_name(Items.tiny_umbrella)}]
    Out goes {item_name(Items.tiny_umbrella)}, and in comes the new treasure.
    ~ satchel -= Items.tiny_umbrella
    ~ satchel += item
    -> got(item)
* {satchel ? Items.half_cookie} [Drop {item_name(Items.half_cookie)}]
    Out goes {item_name(Items.half_cookie)}, and in comes the new treasure.
    ~ satchel -= Items.half_cookie
    ~ satchel += item
    -> got(item)
* {satchel ? Items.elf_hat} [Drop {item_name(Items.elf_hat)}]
    Out goes {item_name(Items.elf_hat)}, and in comes the new treasure.
    ~ satchel -= Items.elf_hat
    ~ satchel += item
    -> got(item)
* {satchel ? Items.mystery_box} [Drop {item_name(Items.mystery_box)}]
    Out goes {item_name(Items.mystery_box)}, and in comes the new treasure.
    ~ satchel -= Items.mystery_box
    ~ satchel += item
    -> got(item)

=== got(item)
{~Something lumpy and wrapped turned up. What could it be?|A little present was waiting right there in the snow!|Ooh, something wrapped and wiggly turned up! Into the satchel it goes.} # found:{item}
Twinkle, twinkle! # sfx:sparkle
->->
