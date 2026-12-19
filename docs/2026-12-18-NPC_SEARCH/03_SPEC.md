# NPC Search (ItemSearch#10): design

Owner request 2026-12-18 (`inputs/OWNER_DECISIONS.md`): build ItemSearch#10 with **everything in
v1**, to the approved mockup (canvas https://claude.ai/artifact/SdeXqCBDRn7kUgSyhELR5v, page
"v3 · NPC Search (#10)", boards NPCTooltip, NPCWindow, NPCVariants, NPCTabs, NPCSettings). The
rename is out of scope (ItemSearch#11). Data facts: `inputs/RECON.md`.

## 1. Intent

Item Search answers "what is this item to me". NPC Search answers the same for a creature: hover or
search any creature and see the quests it belongs to (yours highlighted), its best drops (the quest
drops marked, the ones for quests in your log marked more strongly), what it sells or trains, what it
skins into, where it stands and what a kill is worth. The window becomes one browser over items,
creatures and quests, with back and forward.

**Goals.** Every item in ItemSearch#10's ask and brainstorm list, except the rename and pickpocket
loot (ForeverDB has none). **Non-goals.** The rename (#11); Retail (#1); deduplicating TradeCraft's
ForeverDB code (LibKa0s#144's other half). **Anti-goals.** A hover that loads ForeverDB or builds an
index inside a tooltip post call; a hitch in combat; a tooltip so long it pushes the game's lines off
screen (rows are capped, sections switch off); anything that reads a secret unit value as plain.

## 2. Approaches considered

1. **Reverse indexes in LibKa0s, creature mode in Item Search (chosen).** The library owns every
   ForeverDB row position (its rule), so the reverse lookups live there, in a new secondary file on
   the ForeverDB major (the shell's size trigger forbids adding members to `ForeverDB.lua`). Item
   Search adds creature and quest subjects beside the item subject. Matches the collection's
   one-reader rule and LibKa0s#144's direction.
2. **Reverse indexes inside Item Search.** Faster to land, but a second reader of ForeverDB's row
   positions, against the library's charter and #144. Rejected.
3. **A separate NPC Search addon.** The owner asked for it inside Item Search (the rename issue
   exists because of that). Rejected.

## 3. LibKa0s: creature lookups (ForeverDB major, new secondary)

A new file `LibKa0s/ForeverDBCreatures.lua`, paired on the ForeverDB shell the way the library's
other secondaries are (its own minor in `lib.MODULES`, its own version key; the builder follows the
library's secondary-file convention and `docs/releasing.md`). It obeys the shell's six rules (first
lookup loads, Forever only, bare call-time globals, no pcall, fresh tables, plain-number ids). Every
reverse index is built **once, on first use, never in a combat lockdown** (a call in combat answers as
if unavailable and builds nothing), keyed to the source table identity so a ForeverDB_Full load
rebuilds it, and its build cost is measured by a perf scenario.

Members (names are the builder's to settle if the library's naming says otherwise; the docs page is
the contract):

| Member | Answers |
|---|---|
| `DropsOf(npcID)` | the creature's drop table: new rows `{ id (item), chance (0..1 or nil), name, quality }`, most likely first; Full's `drop` rows where loaded (the shell's `origin` idea) |
| `QuestsOf(npcID)` | new rows `{ id, title, level, minLevel, races, classes, flags, relation, items }`, `relation` one of `gives`, `ends`, `kill` (`qx` 8), `drop` (a `qx` 10 objective on its drop table, `items` = those item ids with their chance) — one row per quest and relation |
| `SearchNPCs(query, limit)` | the `SearchItems` twin over `npc` names (id query too); rows `{ id, name, subname, minLevel, maxLevel, rank }` |
| `SearchQuests(query, limit)` | the same over `quest` titles |
| `VendorItems(npcID)` | the vendor's stock from reversed `vend`: rows `{ id, name, quality, price, stack, limited, restock }` (`vp`, else `iprice` buy; `vlim`/`vendx`) |
| `Services(npcID)` | a new set from `nsvc` letters: `{ vendor, repair, innkeeper, trainer, banker, auctioneer, stable, flight, questgiver }` |
| `Rare(npcID)` | `rarenpc`'s row: `{ rank, minLevel, maxLevel, zones = {[uiMap] = spawns}, sightings, gap, items }` or nil |
| `Money(npcID)` | `gold`'s row: `{ average, smallest, largest, kills }` copper, or nil |
| `ItemPrice(itemID)` | `iprice`'s `{ buy, sell }` copper, or nil |
| `Trains(npcID)` | `trainer`'s row: `{ kind (class, mounts, professions, pets), class, spells = { {id, cost, skillLine, skill, level, makes, name} } }`, falling back to `trn` (what `TrainerSpells` reads) when `trainer` has none; recipe names and made items from `recipe` |
| `SkinsInto(npcID)` | reversed `skin`: rows `{ id, chance, name }` |
| `QuestInfo(questID)` | `Quest` plus `qx` objectives (creatures, objects, items with names), `qrw` rewards, `qflag` letters, masks and prequests |

Docs: a version docs page and generated members manifest (`tools/gen-api-members.lua`), the kit's
`mock_foreverdb.lua` gains invented rows in ForeverDB's shape for every table read (never a real
row: GPL), tests for every member (absent table, wrong types, combat refusal, Full swap, ordering,
fresh tables), CHANGELOG version block. Release **v1.136.0**, a local annotated tag only (pushed on
the owner's go-ahead with the merge).

## 4. Item Search: the creature block on unit tooltips (mockup boards 1 and 3)

- **Hook.** A second LibKa0s-TooltipBlock-1.0 `HookType`, for the Unit data type, beside the Item
  hook; the same stand-up/stand-down and `Guard`/`Mark` discipline. The creature id comes from the
  unit's GUID (`Creature-…-<id>-…` and `Vehicle-…`; players and pets get no block), read through
  `NS.Compat` and checked with `IsSecret` before any string work (a secret GUID: no block). Same
  gates as the item block: addon up, the creature switch on, ForeverDB already loaded (the first
  creature hover asks for the load the next frame, like the item hover), the tooltip writable, the
  modifier (setting: always / Shift / Ctrl / Alt).
- **Content, in order, each section switchable, each capped at `tooltip.rows` (3) with "and N more":**
  1. Label line "Item Search" with the facts on its right: `Level a–b · Normal|Elite|Rare|Rare Elite|Boss · N spawns`.
  2. **Quests**: in-log first (orange `!`, "kill · in your log", "its drop · in your log"), then the
     rest (`?`, relation, level). Quests whose race/class mask excludes the player, flagged
     unobtainable (`qflag` u) or gone are left out; repeatables (`qflag` p, e.g. cloth turn-ins)
     grouped to one row and sorted last.
  3. **Top drops**, by the chosen order (default chance): badge (the item verdict), a quest-drop mark,
     and for a drop needed by a quest in your log an orange row plus a "for <quest> (in your log)"
     line under it; in-log quest drops always sort first.
  4. **Still need**: drops you would collect (a recipe for one of your professions you do not know,
     a pet, mount or toy you lack, per the verdict's collection part), any chance, after the cap.
  5. **Worth per kill**: Σ chance × vendor sell price over the whole table (client `GetItemInfo`
     sell price, else `iprice` sell; quest items and unpriced rows count 0) plus `gold`'s average.
  6. **Vendor** (`Services.vendor`): "Sells N", the best 3 for you: a recipe you lack for your
     professions, then reagents your known recipes use, then ammo/food/drink for your level (item
     class and required level), then the rest; price; limited stock marked.
  7. **Trainer**: "Trains N", how many you can learn now (skill and level met, not known, per
     Item Search's learned-recipes store / the spellbook for class trainers) and the next one.
  8. **Skinned into**, with the skill needed (the classic rule from the creature's level: level ≤ 20 →
     (level − 10) × 10 floored at 1, else level × 5) and yours.
  9. **Rare**: rank and spawn count (folded into the label line's facts).
  10. The key hint line, as the item block.
- Nothing is built inside the post call that is not cached: creature facts are static per id for
  the session (one cache entry per creature, emptied when Full loads), the live parts (quest log,
  level, professions) re-read from cheap caches. The quest log is read once per `QUEST_LOG_UPDATE`
  into a set of quest ids (`GetNumQuestLogEntries`/`GetQuestLogTitle` on Forever, through Compat).

## 5. Item Search: the window as one browser (mockup boards 2 and 4)

The mockup's look maps onto the window's existing idioms: the Sort and Filter marks of the section
header and the column-click sorts (the mockup's chips), `TABS`' view state, the skin, the grid's
tables and match rows, the footer and the fold. Nothing here changes the item mode's behaviour.

- **Subject.** The right pane shows one subject: an item (today's), a creature or a quest. A
  **history** of subjects (back / forward buttons in the header, 50 entries, the session only) lets
  the player walk links: a Drops-from / Skinned-from / Sold-by source row click opens that creature,
  a creature's drop / stock / skins row click opens that item, a quest row click opens the quest
  view, an objective or giver click opens its item or creature. Shift-click still links in chat.
- **Search.** One box finds items, creatures and quests (each switchable in settings); the left pane
  groups matches under "Items · n", "Creatures · n", "Quests · n" headers, each foldable, each with
  the existing Sort mark. The item search is unchanged; creature rows show their level range on the
  right, quest rows their level.
- **Creature header.** Name in the con color for the player's level, the line `Level a–b · rank ·
  Hostile/Friendly · zone · N spawns · id`, "Worth per kill" (drops + money), and a **Nearest spawn**
  button (the existing waypoint path: TomTom or the arrow, the same setting; another continent named
  with no distance).
- **Creature tabs**, each present only with rows, in this order: **Drops** (columns pin, Item, Chance,
  Quest, Badge, Vendor, Auction (Auctionator loaded), Per kill; sorts Chance (default), Quality,
  Value, Quests first; filters Quest drops only, Hide gray), **Quests** (Quest, Level, Why this
  creature, Given by, For you: In your log / Available / Done / grouped repeatables; a filter shows
  the other faction's), **Where** (zones with spawn counts, nearest distance, Waypoint), **Related**
  (others that drop the quest items it drops; same family in its zone — creatures sharing its name's
  first word with a spawn in the same zone; same name at other levels; each group hidden when empty),
  **Sells**, **Trains**, **Skinned into**.
- **Quest view.** Title (orange in log), level, minimum level, faction, status, id; Given by / Turned
  in to (with waypoint); Objectives (items with their droppers and chances, creatures to kill, objects);
  Rewards (`qrw`: money, XP, choice and fixed items).
- **Keybind.** The Item Search key over a creature tooltip opens the window on that creature, as it
  does over an item.

## 6. Settings (mockup board 5)

A **Creatures** page (schema-driven, the standard's row makers): block on/off (default on), show it
always / with Shift / Ctrl / Alt (default always), rows per section (the shared `tooltip.rows`), top
drops order (Chance / Quality / Value, default Chance), section switches (Quests, Top drops, Still
need, Worth per kill, Vendor stock, Trainer, Skinned into, Rare and spawn count; Hide gray drops off),
leave out other faction/race/class quests (on), group repeatable turn-ins (on). Window: search finds
Items / Creatures / Quests (all on), drops table starting sort (Chance), Auction column with
Auctionator (on). The in-log highlight color is an owner token beside the existing quest marks.
A schema bump with defaults for existing profiles; no migration of existing values is needed.

## 7. The rest of the standard's surface

Locale strings for every word; test mode / preview carries a canned creature (the standard's
preview-mode: the block and the window's creature mode drawable without ForeverDB), and the
test-sim data covers the new states (in log, not in log, vendor, trainer, rare, skinnable, empty);
diagnostics name the index builds and their costs; `/is` gains a creature search verb if the slash
table's shape allows (`/is npc <name>`); perf: the unit block's per-hover cost and each index build
measured in the offline perf scenarios; docs: ARCHITECTURE (events, taint notes, limitations),
module-map, schema, settings-panel, data-flow, smoke-tests rows with **blank** results for the owner,
README features, CHANGELOG Unreleased. Never a version bump or tag in Item Search.

## 8. Calls made by the lead (the builder may refine, never reverse without saying so)

- Money is `gold`'s **average** per kill (the mockup drew the smallest–largest range; the range shows in the
  window's tooltip on the figure).
- Skinning skill is the classic rule (ForeverDB has no column).
- "Same family" means: shares the name's first word and a spawn zone.
- Pickpocket: left out (no data).
- Library member names in §3 are proposals; the docs page is the contract.
