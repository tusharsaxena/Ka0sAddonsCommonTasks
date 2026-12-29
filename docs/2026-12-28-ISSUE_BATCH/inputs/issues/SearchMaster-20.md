# 20 Check Ctrl-Alt-S and Ctrl-Alt-W over quests: map quest log, objective tracker, EllesmereUI tracker (OPEN)

Check that the two Search Master keys work over a quest wherever the game lists one:

- **Ctrl-Alt-S** (open in Search Master) should open the quest in the window.
- **Ctrl-Alt-W** (Wowhead link) should show the quest's Wowhead link.

Surfaces to check, on WoW Forever:

1. The quest log docked to the world map (hover a quest row with the map open).
2. The game's objective tracker (hover a tracked quest).
3. EllesmereUI's objective tracker, when EllesmereUI is installed.

For each surface, record whether the key finds the quest under the pointer. If it doesn't, find out what frame and data the row exposes, then make the key resolve the quest id from it, or note why it can't.

Owner's request, 2026-12-25.



