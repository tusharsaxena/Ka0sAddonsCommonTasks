# 12 Integrate QuestieDB as an optional data source beside ForeverDB (OPEN)

## What

Item Search should read QuestieDB as an optional second source when it is loaded, beside ForeverDB.

## Why

WoW Forever ships its own build of QuestieDB. The owner's install has `QuestieDB_Forever.toc`, v1.1.15, Interface 16001, next to Questie. Many players already run it.

ForeverDB is a merge of QuestieDB, VMaNGOS, cMaNGOS and pfQuest built offline. QuestieDB loaded live in the client may be newer, may cover NPCs, quests or drops that ForeverDB lacks, and is there for players who don't install ForeverDB at all.

## Scope to work out

- **Which facts to take from QuestieDB.** The candidates are item drops and their rates, NPC spawns and coordinates, quest givers, enders and objectives, and vendor lists.
- **Precedence.** When both sources answer, ForeverDB_Full, ForeverDB and QuestieDB each need a place in the order, and every row should show which source it came from.
- **Integration only.** QuestieDB is an optional dependency read at runtime, through its public API where it has one. Its data is GPL-3.0 and never goes into this repo or LibKa0s.
- **The library question.** Should the reader live in LibKa0s, next to LibKa0s-ForeverDB-1.0, so other Ka0s addons get it too?
- **Load cost.** QuestieDB compiles its database at login. Item Search must not force or repeat that work. It reads only once QuestieDB reports ready, and never in combat, under the large-DB-load rules being drafted in LibKa0s#150.
- **Clients.** Forever first. Retail has no QuestieDB, so the integration is absent there.

## Done when

- Item Search answers item, NPC and quest lookups from QuestieDB when ForeverDB is missing, and fills gaps when both are loaded.
- `/is diagnostics` shows each source's state.
- There are headless tests on a mock QuestieDB, and smoke rows for a player with QuestieDB alone and one with both.



