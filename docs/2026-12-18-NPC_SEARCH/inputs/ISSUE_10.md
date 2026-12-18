# ItemSearch#10: NPC Search: quests, top drops and more for any creature

Captured 2026-12-18 (after the rename was split to #11).

### What

Add **NPC Search** beside item search. Hover or search for any creature and see what it is to you: the quests it belongs to, what it drops and why that matters. Then use the same search, table and waypoints Item Search already has for items.

### Asked for (owner, 2026-12-15)

1. **Quests in the NPC tooltip.** The quests this NPC starts, ends, or is an objective of (kill or loot). Quests **in your quest log are highlighted**.
2. **Top drops.** The NPC's best drops, sorted by **quality and/or drop rate** (a setting or a sort toggle).
   - Quest drops are highlighted.
   - Drops for a quest **currently in your quest log** get a special, stronger highlight, with the quest named.
3. **Brainstorm what else it can show** (below).
4. ~~A better name for the addon~~: moved to #11 (owner, 2026-12-18).

### More it could show (brainstorm)

**Tooltip block (NPC hover, unit tooltip):**
- Level range, rank (elite, rare, rare elite, boss) and faction (`ForeverDB.NPC`: `minLevel`, `maxLevel`, `rank`, `faction`).
- Rare and rare-elite flag with the spawn spots count ("3 known spawns").
- **Vendor:** "Sells N items", the best 3 by what you'd use (a recipe you lack, a reagent for your recipes, ammo or food for your level), with prices (`vendx`/`vp`, limited stock flagged).
- **Trainer:** "Trains N spells", with the count you can learn now and the next one at your level (`ForeverDB.TrainerSpells`; Character Ledger already uses this).
- **Skinnable / minable / herbable** (`skin` reversed): what it skins into, and the skill needed.
- **Pickpocket** loot for rogues, if ForeverDB carries it.
- The Item Search **Keep/Hold/Auction/Vendor/Toss badge** on each listed drop, so "is this mob worth farming" is one glance.
- Drops you **still need** for a recipe or collection (cosmetic, pet, mount, toy where Forever has them) flagged.

**The window (NPC mode):**
- One row per drop: icon, name, quality, rate, quest link, badge, vendor price, AH price (Auctionator if loaded).
- Sorts: rate, quality, value (rate × price, the "expected copper per kill" figure), quest first.
- **Expected value per kill:** the sum of rate × price over the drop table. Farmers would compare mobs by it.
- **Where:** the spawn spots on a map list, a waypoint to the nearest (TomTom or the built-in arrow, the same setting as item waypoints), "not on this continent" handled as for items.
- **Related NPCs:** same name at other levels, same family in the zone, other NPCs that drop the same quest item.
- A search box that accepts **item or NPC names**, with results grouped "Items" and "Creatures" (`npc` names need a search index like `SearchItems`).

**Cross-links:**
- From an item's sources row, a click opens that NPC in NPC mode, and from an NPC's drop row a click opens that item. The two searches become one browser with back and forward.
- Quest rows open a quest view (givers, enders, objectives, rewards), which could become **Quest search** later.

### Data notes (ForeverDB, LibKa0s-ForeverDB-1.0 v6)

ForeverDB is keyed **item → sources**: `drop[item] = { npcId, chance, ... }`, `skin[item]`, `vend[item]`. Quests are `qg`/`qe` (quest → givers/enders) and `qx` (quest → objective items). NPC Search needs the **reverse** of each:
- NPC → drops
- NPC → quests it gives or ends
- NPC → quests that need its drops or its kills

These are new library functions, for example `DropsOf(npcID)`, `QuestsOf(npcID)`, `SearchNPCs(query)`. Each needs a reverse index built once on first use, outside combat, with its cost measured, the way the base load is gated today. A library change means a LibKa0s minor, an API doc, and an issue there. Whether kill objectives (creature ids in quest objectives) are in ForeverDB at all needs checking.

The quest-log highlight reads the player's log (`GetNumQuestLogEntries`, `GetQuestLogTitle` on Forever) and matches quest ids. It is cached and refreshed on `QUEST_LOG_UPDATE`.

### A better name

Moved to #11 on the owner's instruction (2026-12-18). NPC Search is built first; the rename is decided and run separately.

### Open questions
- Sort default for top drops: rate, quality, or value?
- Should the NPC block show on every creature hover, or only with a modifier key, given the tooltip length?

Filed from owner feedback, 2026-12-15.


