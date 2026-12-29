# 144 ForeverDB: shared host interfaces for every addon that reads it (Item Search, TradeCraft, NPC Search) (OPEN)

### What

Move the ForeverDB code that more than one Ka0s addon writes into LibKa0s-ForeverDB-1.0 (or a sibling module), so each addon calls one shared interface instead of keeping its own copy. Today two addons read ForeverDB, **Item Search** and **TradeCraft**, and Item Search's NPC Search (ItemSearch#10) is about to add more. Owner request, 2026-12-18.

### What is duplicated today

| Concern | Item Search | TradeCraft |
|---|---|---|
| Host seam over the library (`NS.ForeverDB`, the minor floor, the stub) | `core/ForeverDBSetup.lua` (50 lines) | `core/ForeverDBSetup.lua` (49 lines): the same file except its comments |
| "Load where the player asked, never in combat" / "readable without loading" | `modules/ItemSearch.lua` load gate | `modules/Classify.lua:42-58` (`sourcesReady`, `LoadSources`) |
| Gathering kind from a source (herb / vein / fishing, by object name), with its skill | `modules/ItemSearchModel.lua:119-175` (`GatherKind`, `GatherSkill`) | `modules/Classify.lua:103-120` (subtype from rows) |
| Named objects: merge same-named chests, drop nameless ones | `ItemSearchModel.lua:224-285` (`MergeNamedObjects`) | `Classify.lua:235` (nameless object left out) |
| A drop chance as text | `ItemSearchModel.lua:186` (`Percent`) | `core/Format.lua:55` (`Format.Percent`) |
| Waypoint to a source's nearest spot (TomTom / arrow / chat) | `modules/ItemSearchWaypoint.lua` (254 lines) | `core/WaypointSetup.lua` (257 lines, "Item Search's shape") |

The waypoint row is **already #141**; it is listed so this issue's scope is complete, and is not to be built twice.

### What NPC Search (ItemSearch#10) will need, and should go in the library from the start

ForeverDB is keyed item → sources. NPC Search needs the reverse of each lookup. Built once on first use, out of combat, cost measured (the way `QuestsForItem`'s index is built today):

- `DropsOf(npcID)`: the creature's drop table, from reversing `drop` (and Full's when loaded).
- `QuestsOf(npcID)`: quests it gives (`qg`), ends (`qe`), and that need it killed. **Kill objectives are in ForeverDB**: `qx` position 8 holds the creature ids. Checked against the installed 2026.12.14.248 build: quest 203 "The Second Rebellion" lists creature 937 Kurzen Jungle Fighter, and quest 7 lists creature 6 Kobold Vermin.
- `QuestsNeedingDropsOf(npcID)`: quests whose item objectives (`qx` position 10) are on its drop table.
- `SearchNPCs(query, limit)`: by name, the `SearchItems` twin.
- `VendorItems(npcID)`: reversing `vend`, with `vendx` stock.
- `Services(npcID)` from `nsvc` (vendor, repair, trainer, …) and `Rare(npcID)` from `rarenpc` (rank, sightings, levels, zones).
- `ItemPrice(itemID)` from `iprice` (buy and sell price for about 17,600 items). Today the library prices only from `vp`/`vendx`, about 380 vendors.

### Also worth sharing (judge during design)

- Quest-log state (`QuestInLog`, `QuestDone`, `QuestReady`), today in Item Search's `core/CompatSearch.lua:135-205`. NPC Search's quest highlights need it, and TradeCraft's quest sources would too. Its home could be LibKa0s-Compat rather than ForeverDB.

### Done when

- Each shared piece has a library member with an API doc page (`docs/api/ForeverDB/version-N-docs.md`), mock data in the kit's fake, and tests.
- Item Search and TradeCraft re-vendor and drop their copies; no behaviour changes.
- The library minor and its CHANGELOG entry are recorded.

Related: #106 (seed data framework and a common runtime interface to data addons), #141 (waypoint adapter), ItemSearch#10 (NPC Search).


Found while building the NPC Search mockup: `TrainerSpells` reads ForeverDB's `trn` table, which has **3 rows** in build 2026.12.14.248 (two Shaman trainers and one Hunter trainer). The profession-trainer data is in `trainer` (**506 rows**): `trainer[npc] = { s = { [spellID] = { cost, skillLine, reqSkill, reqLevel } }, t = kind }`. For example, Drakk Stonehand (11097) teaches 64 Leatherworking recipes. The class-trainer rows look like `ptrn`/`ttab`/`tspell`. The shared trainer interface should read `trainer` (and the class tables), not just `trn`.

---

The creature members (ForeverDBCreatures minor 1, the six reverse indexes with stepped builds) and ForeverDB.ItemVendors shipped in v1.136.0 (master d64e8efb, tag pushed 2026-12-19). Item Search is the first consumer; TradeCraft adoption is still open here.
