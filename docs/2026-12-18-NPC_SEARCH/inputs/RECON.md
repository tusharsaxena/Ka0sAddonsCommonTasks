# Recon (2026-12-18)

## ForeverDB, build 2026.12.14.248 (installed in the owner's Forever client)

Schema source: the forever-db README (github.com/foreverfraddons/forever-db, README.md, the table
list) and `ForeverDB_API.lua` in the addon. Checked against the installed data with a local Lua load
(the data is GPL-3.0; none of it is copied into a Ka0s repo, tests use the kit's invented fake).

| Table | Shape (README) | Count | NPC Search use |
|---|---|---|---|
| `npc` | `[id] = { name, subname, minLevel, maxLevel, rank, ... }` | 15041 | header, search index |
| `nfac` | `[id] = "A" / "H" / "AH"` friendly to | 7437 | header (hostile/friendly) |
| `nsvc` | `[id] = letters`: v vendor, r repairs, i innkeeper, t trainer, b banker, a auctioneer, s stable, f flight, q quest giver | 3387 | which tooltip sections / tabs |
| `drop`, `odrop`, `idrop` | item -> flat `{ sourceId, chancePer10000, ... }` | 11256 / 3766 / 2760 | reversed: creature -> drops |
| `skin` | item -> flat `{ npcId, chancePer10000, ... }` | 52 | reversed: creature -> skinned into |
| `vend` | item -> `{ npcId, ... }` | 3812 | reversed: vendor -> stock |
| `vp` | `[npc][item] = { price, stack }` prices seen | 377 | vendor price |
| `vlim` / `vendx` | limited stock `{npc: {item: [count, restock s]}}` | 296 / 10 | "limited" flag |
| `iprice` | `[item] = { buy copper, sell copper }` (MaNGOS item_template) | 17610 | per-kill value fallback; vendor price fallback |
| `gold` | `[npc] = { average copper per kill, smallest pile, largest pile, kills }` (Drop Tables) | 2642 | worth per kill (money) |
| `qg`, `qe` | quest -> `{ "c<npc>", "o<obj>" }` | 5705 / 6071 | reversed: creature -> gives / ends |
| `qx` | per quest: 1 races, 2 classes, 3/4 prequests, 8 **creature objectives**, 9 object objectives, 10 item objectives, ... 23 extra objective targets | 6114 | reversed: creature -> kill quests; drops -> item-objective quests |
| `qflag` | letters: b breadcrumb, u unobtainable, p repeatable, A/H one faction, c class-only, e event | 5003 | hide unobtainable; group repeatables |
| `qrw` | `[quest] = { money, xp, {choice}, {fixed} }` | 4207 | quest view rewards |
| `trainer` | `{npc: {t = 0 class / 1 mounts / 2 professions / 3 pets, cl, need, s = {spell: [cost, skill line, skill value, level]}}}` | 506 | trainer section (the library's TrainerSpells reads `trn`, 3 rows: LibKa0s#144 comment) |
| `recipe` | `{spell: {s, l, y, g, r, m = item made, re, t = trainers, i = recipe items}}` | 2255 | recipe names / items for trainer rows, "still need" |
| `rarenpc` | `{npc: {r = 2 rare elite / 4 rare, lv = {min,max}, z = {uiMap: spawns}, n, gap, i}}` | 412 | rare line |
| `spw` / `spm` / `spz` (Full) | spots keyed `"c<npc>"` | 15878 / 7290 / 16549 | spawn count, Where tab (library Spots) |

Checked rows:
- Quest 203 *The Second Rebellion* (33): `qx[203][8] = {937}` (Kurzen Jungle Fighter), given and ended by Sergeant Yohwa (733).
- Quest 204 *Bad Medicine* (34): `qx[204][10] = {2633, 2634}`; Jungle Remedy (2633) drops from Kurzen Jungle Fighter 35%, Headshrinker 29%, Witch Doctor 28.6%, Medicine Man 24.66%.
- Quest 7 lists creature 6 (Kobold Vermin) at `qx[7][8]`.
- Kurzen Jungle Fighter: 70 drop rows, 30 `spw` spots, `gold = {99, 28, 195, 174}`.
- Cloth turn-ins: *A Donation of Silk* exists as ~13 quests (one per capital, race-masked), so grouping is needed.
- No pickpocket table exists in the schema.

## Code

- `LibKa0s/LibKa0s/ForeverDB.lua` is 1133 lines, minor 6. Its RESULTS.md row (accepted 2026-12-08)
  says: re-check at 1200 lines **or the next ForeverDB minor that adds a public member**. New
  creature members therefore go to a new secondary file on the ForeverDB major, not into the shell.
- `ItemSearch/modules/ItemSearchWindow.lua` 1357 lines and `modules/ItemSearchTip.lua` 1305 lines:
  creature mode is new modules, not growth of these two.
- Item Search's tooltip block is LibKa0s-TooltipBlock-1.0 `HookType` for the Item data type; the
  creature block is a second hook for the Unit data type.
- Item Search and TradeCraft duplicate ForeverDB host code (LibKa0s#144); this run does not dedupe
  TradeCraft. Its NPC members are built so #144 can later move the dedupe onto them.
