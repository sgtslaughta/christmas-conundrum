=== santa_letter ===
# chapter:letter
{~By the time the family woke up, the sleigh was a tiny dot, and on the kitchen table sat a very {ad_adjective} letter in curly gold handwriting.|At breakfast, there was a very {ad_adjective} envelope on the table that smelled of pine and peppermint, addressed to {hero_name}.} # page # img:santa-letter
The letter said:
{~Dear {hero_name}, # voice:santa|My dear {hero_name}, # voice:santa}
{route == "city":
    {~Thank you for the ride over the city and its thousand chimneys. # voice:santa|Every window in the city blinked at us, and I think they were saying thanks. # voice:santa}
}
{route == "aurora":
    {~Flying through the northern lights with you was my prettiest route ever. # voice:santa|The aurora was glowing the whole way, and so were you. # voice:santa}
}
{route == "grandmas":
    {~The detour to Granny Frost's for pie was exactly right. # voice:santa|That stop at Granny Frost's was the best decision of the night. # voice:santa}
}
{delivered_by == "key":
    I'll be using {item_name(Items.magic_key)} on the front door from now on. # voice:santa
}
{delivered_by == "sock":
    I'm still thinking about {item_name(Items.sock)}, hung on the mantel. It was just right. # voice:santa
}
{delivered_by == "chuck":
    That sack down the chimney was not in the manual. Best flying toss of my career. # voice:santa
}
{delivered_by == "hero" || delivered_by == "sidekick" || delivered_by == "grownup":
    Sneaking those presents down the chimney was fine work, {who(delivered_by)}. # voice:santa
}
{secret_kept:
    Thank you for keeping our secret. I knew I could count on you. # voice:santa
- else:
    I hear you may tell everyone at breakfast. Good luck with that. # voice:santa
}
{nice <= -1:
    You are gloriously naughty, and I would not change you for the world. # voice:santa
}
{nice > -1 && nice <= 1:
    You are nice-ish, with a cookie-shaped exception, and I like it that way. # voice:santa
}
{nice > 1 && nice <= 3:
    You are properly nice, all the way down. # voice:santa
}
{nice > 3:
    You are the nicest on record, and I mean that. # voice:santa
}
{~With love, and a little bit of soot, # voice:santa|Merry Christmas, # voice:santa}
Santa Claus # voice:santa
P.S. Please leave {ad_food} next year, a plate for the reindeer too, and no more {ad_smell}. # voice:santa
-> END
