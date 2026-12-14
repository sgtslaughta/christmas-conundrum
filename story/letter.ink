=== santa_letter ===
# chapter:letter
{~By the time the family woke up, the sleigh was a tiny dot, and on the kitchen table sat a letter in curly gold handwriting.|At breakfast, there was an envelope on the table that smelled of pine and peppermint, and it was addressed to {hero_name}.|On the mantel, under a snow-dusted bow, was a letter with a wax seal shaped like a reindeer.} # page # img:santa-letter
The letter said:
{~Dear {hero_name}, # voice:santa|My dear {hero_name}, # voice:santa|To the one and only {hero_name}, # voice:santa}
{route == "city":
    {~Thank you for the ride through the city, with all those rooftops and a thousand chimneys. # voice:santa|The city route was a roar of lights, and you were brilliant on it. # voice:santa|Every window in the city blinked at us, and I think they were saying thanks. # voice:santa}
}
{route == "aurora":
    {~Flying through the northern lights with you was the most beautiful route I have ever done. # voice:santa|The aurora was glowing the whole way, and so were you. # voice:santa|The ribbons of green and pink across the sky were only the second-prettiest thing that night. # voice:santa}
}
{route == "grandmas":
    {~The detour for Granny Frost's pie was exactly right, and I'm still full. # voice:santa|That stop at Granny Frost's was the best decision of the night. I would do it again. # voice:santa|I am told the pie crumbs are still on the sleigh seat, and I am not cleaning them. # voice:santa}
}
{delivered_by == "key":
    I'll be using {item_name(Items.magic_key)} on the front door from now on. # voice:santa
- else:
    {delivered_by == "sock":
        I'm still thinking about {item_name(Items.sock)}, hung on the mantel. It was just right. # voice:santa
    - else:
        {delivered_by == "chuck":
            {~Thank you for throwing that whole sack down the chimney. It was not in the manual, and I have never seen elves so wide-eyed. # voice:santa|The sack went THUMP, the elves went "eep," and the presents all landed with bows on. Best flying toss of my career. # voice:santa}
        - else:
            Sneaking those presents down the chimney was a fine piece of work, and I want {who(delivered_by)} to know it. # voice:santa
        }
    }
}
{delivered_by != "sock" && (satchel ? Items.sock) && nice >= 3:
    I am still thinking about that golden sock in your satchel. Keep it warm. # voice:santa
}
{obstacle == "yeti":
    {conundrum_passed:
        The yeti and I are still laughing about the mountain. # voice:santa
    - else:
        The yeti wasn't beaten, but wasn't angry, either. We'll try again next year. # voice:santa
    }
}
{obstacle == "accountant":
    {conundrum_passed:
        My accountant sends a tiny stamp and a tinier smile. # voice:santa
    - else:
        The accountant is still muttering about paperwork. Don't worry about it. # voice:santa
    }
}
{obstacle == "geese":
    {conundrum_passed:
        The geese have promised to behave, at least until spring. # voice:santa
    - else:
        The geese are still honking, but I think it was affection. # voice:santa
    }
}
{secret_kept:
    Thank you for keeping our secret. I knew I could count on you. # voice:santa
- else:
    I hear you plan to tell everyone at breakfast. Good luck with that. # voice:santa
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
{~With love, and a little bit of soot, # voice:santa|Merry Christmas, # voice:santa|Warmly, and with jingling bells, # voice:santa}
Santa Claus # voice:santa
P.S. Please leave a plate of {ad_food} next year, and one for the reindeer. # voice:santa
-> END
