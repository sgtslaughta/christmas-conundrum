INCLUDE vars.ink
LIST Items = kazoo
VAR satchel = ()

~ SEED_RANDOM(seed)
Hello {hero_name}. # img:a
Jingle. # sfx:bells
Ho ho. # voice:santa
A {~red|green|blue} sock.
~ satchel += Items.kazoo
You found it. # found:kazoo
* [Left] Went left. # page
  Done left. # ending:e1
  -> END
* [Right] Went right. # page
  Done right. # ending:e2
  -> END
