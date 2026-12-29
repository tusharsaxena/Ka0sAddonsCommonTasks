# Class-locked quest items are judged as tier tokens

On WoW Forever, 35 of the 126 unbound quest-class items of uncommon quality or better have a class restriction (Ahn'Qiraj idols, Dire Maul class books and similar). `VerdictFacts.lua` treats any item with no slot and a class line in its tooltip as a tier token, so one of these may read as an upgrade.

Found by reading the code while building #26, not seen in game. The new tradeable quest items kind does not cover these 35.
