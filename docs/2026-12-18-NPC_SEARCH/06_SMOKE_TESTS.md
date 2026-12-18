# NPC Search smoke checks (owed by the owner)

Every check lives in Item Search's `docs/smoke-tests.md` on branch `feat/2026-12-18-npc-search` (pushed). The game loads `GIT/ItemSearch`, so that checkout is what you test. Results are blank until you mark them.

| Area | Client | Checks | What they cover |
|---|---|---|---|
| Creature tooltip | Forever | NS-TIP-1 .. 11 (11) | The creature block on unit tooltips: label facts and sections, in-log quests and drops in orange, badge glyphs, first-hover ForeverDB load and the index build the frame after, the modifier, the row cap. NS-TIP-10: no index rebuild on a hover after ForeverDB_Full loads. NS-TIP-11: a quest under a collapsed log header still reads as in your log |
| Window as a browser | Forever | NS-WIN-1 .. 15 (15) | Grouped search (Items, Creatures, Quests) with folds and sorts; back and forward; Drops from / Sold by / Skinned from rows open the creature; the creature header, worth per kill, Nearest spawn; the tabs (Drops, Quests, Where, Related, Sells, Trains, Skinned into), their sorts and filters; the quest view |
| Settings and slash | Forever | NS-SET-1 .. 7 (7) | The Creatures page and its tabs, the switches, the top drops order, the sections, the quest switches, the window's creature rows, `/is npc <name>` |
| Test mode | Forever | NS-TM-1 .. 5 (5) | The canned creatures and quests, in the tooltip and the window, with no ForeverDB |
| Diagnostics and perf | Forever | NS-DIAG-1 .. 2 (2) | The report's creatures section and index build costs; a creature hover's cost in a perf capture |

40 checks in all. The three lead fixes made after the review are covered by headless tests, not new smoke rows: a stand-down cancels a pending index build; a trainer's counts move once you learn its spells; the TOC notes. If you want to see the trainer fix in game, hover a trainer, learn a spell from it, then hover it again: the "you can learn now" count should drop.
