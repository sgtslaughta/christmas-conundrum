// Ad-lib budget. A player's word is funny twice; by the sixth time it is wallpaper.
// In the story write {ad("food")}, never {ad_food}: the first AD_MAIN uses show the player's word,
// later ones a stock word that fits every sentence the key is used in.
// Endings and the letter use {ad3("food")}: they may take one more, so the payoff always lands.
// Line repeats a key ("the {animal} blamed the {animal}")? Store it once: ~ temp a = ad("animal")
CONST AD_MAIN = 2
CONST AD_MAX = 3
VAR n_sillyWord = 0
VAR n_food = 0
VAR n_animal = 0
VAR n_sound = 0
VAR n_place = 0
VAR n_adjective = 0
VAR n_number = 0
VAR n_exclamation = 0
VAR n_smell = 0
VAR n_dance = 0
// Stock-word rotation per key, so a stock word never repeats before all five are used.
VAR f_sillyWord = 0
VAR f_food = 0
VAR f_animal = 0
VAR f_sound = 0
VAR f_place = 0
VAR f_adjective = 0
VAR f_number = 0
VAR f_exclamation = 0
VAR f_smell = 0
VAR f_dance = 0

=== function ad(key)
~ return adx(key, AD_MAIN)

=== function ad3(key)
~ return adx(key, AD_MAX)

// i-th stock word, rotating; the seed picks where each story starts.
=== function pick(i, a, b, c, d, e)
~ temp r = (i + seed) % 5
{r == 0:
    ~ return a
}
{r == 1:
    ~ return b
}
{r == 2:
    ~ return c
}
{r == 3:
    ~ return d
}
~ return e

=== function adx(key, cap)
{key:
- "sillyWord":
    {n_sillyWord < cap:
        ~ n_sillyWord++
        ~ return ad_sillyWord
    }
    ~ f_sillyWord++
    ~ return pick(f_sillyWord, "fa-la-la", "tiddly-pom", "jingle-jangle", "hum-diddly", "zippity-zing")
- "food":
    {n_food < cap:
        ~ n_food++
        ~ return ad_food
    }
    ~ f_food++
    ~ return pick(f_food, "gingerbread", "mince pies", "sugar cookies", "candy canes", "plum pudding")
- "animal":
    {n_animal < cap:
        ~ n_animal++
        ~ return ad_animal
    }
    ~ f_animal++
    ~ return pick(f_animal, "penguin", "walrus", "llama", "hedgehog", "moose")
- "sound":
    {n_sound < cap:
        ~ n_sound++
        ~ return ad_sound
    }
    ~ f_sound++
    ~ return pick(f_sound, "boing", "clonk", "kerplunk", "sproing", "ka-thunk")
- "place":
    {n_place < cap:
        ~ n_place++
        ~ return ad_place
    }
    ~ f_place++
    ~ return pick(f_place, "the sleepy town", "the frozen lake", "the snowy hills", "the ice rink", "the pine forest")
- "adjective":
    {n_adjective < cap:
        ~ n_adjective++
        ~ return ad_adjective
    }
    ~ f_adjective++
    ~ return pick(f_adjective, "wobbly", "sparkly", "peculiar", "jiggly", "glittery")
- "number":
    {n_number < cap:
        ~ n_number++
        ~ return ad_number
    }
    ~ f_number++
    ~ return pick(f_number, "ninety-nine", "forty-two", "a hundred and one", "a gazillion", "seventy-seven")
- "exclamation":
    {n_exclamation < cap:
        ~ n_exclamation++
        ~ return ad_exclamation
    }
    ~ f_exclamation++
    ~ return pick(f_exclamation, "Well, I never!", "Crikey!", "Golly gumdrops!", "Jumping snowflakes!", "Oh, crumbs!")
- "smell":
    {n_smell < cap:
        ~ n_smell++
        ~ return ad_smell
    }
    ~ f_smell++
    ~ return pick(f_smell, "pine needles", "warm cinnamon", "wet mittens", "toasted marshmallows", "peppermint")
- "dance":
    {n_dance < cap:
        ~ n_dance++
        ~ return ad_dance
    }
    ~ f_dance++
    ~ return pick(f_dance, "a wiggly jig", "the reindeer shuffle", "a twirly hop", "the penguin waddle", "a snowflake spin")
}
~ return ""
