VAR leave = ""
VAR leave_food = ""
=== santa_letter ===
# chapter:letter
{~Later, when the house was quiet and the sleigh was a tiny dot, a letter appeared on the kitchen table. It was a very {ad3("adjective")} letter in curly gold handwriting.|Later, on the kitchen table, there was a very {ad3("adjective")} envelope that smelled of pine and peppermint, addressed to {hero_name}.} # page # img:santa-letter
The letter said:
{~Dear {hero_name}, # voice:santa|My dear {hero_name}, # voice:santa}
{route == "city":
    {~Thank you for the ride over the city and its thousand chimneys. # voice:santa|Every window in the city blinked at us, and I think they were saying thanks. # voice:santa}
}
{route == "aurora":
    {~Flying through the northern lights with you was my prettiest route ever. # voice:santa|The aurora was glowing the whole way, and so were you. # voice:santa}
}
{route == "grandmas":
    {~The detour to Granny Frost's for cookies was exactly right. # voice:santa|That stop at Granny Frost's was the best decision of the night. # voice:santa}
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
    {passed:
        Sneaking those presents down the chimney was fine work, {who(delivered_by)}. # voice:santa
    - else:
        Your trip down my chimney was the funniest thing I saw all night, {who(delivered_by)}. # voice:santa
    }
}
{secret_kept:
    Thank you for keeping our secret. I knew I could count on you. # voice:santa
- else:
    Tell everyone at breakfast if you like. I will be giggling. # voice:santa
}
{nice <= -1:
    You are a bundle of giggles, you are on my Nice List, and I would not change you for the world. # voice:santa
}
{nice > -1 && nice <= 1:
    You are on my Nice List, and I like it just that way. # voice:santa
}
{nice > 1 && nice <= 3:
    You were kind all night long, even to the soot, and you are on my Nice List. # voice:santa
}
{nice > 3:
    You are the best I have ever had on my Nice List, and I mean that. # voice:santa
}
{~With love, and a little bit of soot, # voice:santa|Merry Christmas, # voice:santa}
Santa Claus # voice:santa
{leave == "food":P.S. I will be dreaming about that plate all year. Save one for the reindeer! # voice:santa}
{leave == "carrots":P.S. The reindeer say thank you for the carrots, in advance, very loudly. # voice:santa}
{leave == "joke":P.S. I am already practicing my laugh. Ho... ho... make it a really bad one. # voice:santa}
-> END
