# Load-time indexing notices and the first-hover stutter — record

A run on 2026-12-23, after `docs/2026-12-22-IR_FOLLOWUPS`. It was driven straight from the owner's requests in
the conversation and had no written plan, so this record is the whole bundle. The addon repos' own
`docs/revendor/2026-12-23-v1.140.0/` and `-v1.140.1/` bundles and their `docs/smoke-tests.md` rows cite it.

## What the owner asked for

1. **Chat notices for load-time indexing** in every addon that indexes at load ("whatever indexing is going
   on at load, give a start and end notification in the chat frame ... also time taken").
   - The owner's rulings: one summary per addon; a per-addon setting, "Announce load-time indexing in
     chat", on by default; Item Search's part folded into its open branch.
   - A later ruling: "change the indexing message to just the done message to reduce clutter and spam".
2. **The micro stutter on the first Item Search tooltip after a `/reload`.**
3. Item Search tooltip feedback:
   - item icons with no quality border and no border at all;
   - no bullet on a creature section's "and N more";
   - the Contents pages as one drag list with an enable checkbox per row;
   - quests that Questie lists on Rusty Harvest Golem missing from Item Search's Quests.

## What was built

- **LibKa0s v1.140.0** (Stepper minor 2): `Announce`, which gives one line per host addon. A shared job
  (ForeverDB, the creatures index, recipes) is credited to the first enabled host and announced once. There
  are seams in ForeverDBLoad, ForeverDBCreatures and Recipes.
- **LibKa0s v1.140.1** (Stepper minor 3): only the done line, `Indexing done: ForeverDB 0.52 s, creatures
  1.94 s (374 steps), recipes 0.03 s`.
- **21 addons re-vendored to v1.140.1.** Four of them also host the announcer, each with the setting:
  - Item Search hosts every shared job;
  - TradeCraft hosts ForeverDB and recipes;
  - LootHistory announces `historyWarm`;
  - DropWatcher announces `feedRestore`.
- **The stutter's root cause** was proven in game with a throwaway probe addon, which lives outside every
  repo:
  - The first creature hover read `GetItemInfo` for some 750 drops. The client then fired 750
    `GET_ITEM_INFO_RECEIVED` events in one frame.
  - Other addons' handlers took the hitch: EllesmereUIBlizzardSkin 558 ms and ItemTree 138 ms. Item
    Search's own CPU in that frame was 17 ms.
  - The fix is FU-IS-FLOOD: a creature's facts read only items already loaded (`Compat.LoadedItemInfo`)
    and otherwise fall back to ForeverDB's price.
- **Item Search fixes:**
  - FU-IS-EDGE and NOEDGE: the borderless icons;
  - STUT1: the recipe index built at idle;
  - STEPLOG: quieter step logs;
  - SECTLIST: the Sections drag lists;
  - MOREBULLET: no bullet on "and N more";
  - RACEBIT, a Forever quirk: High Order Skyborne, race ids 95 and 96, uses quest race-mask bits 32 and
    33, not id-1. ForeverDB shows it: all 1,928 Alliance-only race-limited quests set bit 32, and all
    1,675 Horde-only ones set bit 33.

## Gate

Each branch's gate was run before the merge, on every client the addon ships for:

- the suite, with 0 failed;
- `luacheck` 0/0;
- perf, exit 0;
- vendor drift 0/0.

Test counts:

- LibKa0s: 7132 passed, 0 failed and 4 skipped on both profiles; perf 55/55; CCN 0 over.
- Item Search: 927 passed.

**A known flake:** DropWatcher's `testModeOnFirst` came in at 33.3 ms against a 32 ms budget under
parallel load. It passes when run alone, and master has the same flake.

Master had not moved since any branch was cut. Each merge commit's tree was checked to equal its branch
head's tree before the push, so the gate results carry over unchanged.

## Smoke

On 2026-12-23 the owner ruled every smoke check of this run passed ("smoke tests all pass go ahead and
merge"). That covers NS-TIP-27, NS-TIP-31, NS-TIP-32, NS-TIP-33, IS-71, IS-72, IS-73, NS-SET-8, NS-SET-9,
NS-PERF-21, NS-PERF-22, DIAG-7, and the notice rows in TradeCraft, LootHistory and DropWatcher.

## Finalize (2026-12-23, on the owner's go-ahead)

- Every branch was merged `--no-ff` into master and pushed, then deleted locally and on origin. The
  branches were `feat/2026-12-23-load-notices` and Item Search's `fix/2026-12-23-is-icon-edge`.
- The LibKa0s tags **v1.140.0** (`2aebed8f`) and **v1.140.1** (`7f201247`) were pushed.
- No addon version was bumped and no addon was tagged.

| Repo | Merged master |
|---|---|
| LibKa0s | `df4c0da9` |
| ItemSearch | `a84b04d` |
| AbsorbTracker | `acc55a9` |
| AuraMaster | `0da0c54` |
| BankLedger | `8e7771d` |
| CharacterLedger | `39f221d` |
| CombatTrail | `832ca5e` |
| ConsumableMaster | `c8dcabb` |
| DropWatcher | `a6459b7` |
| KickCD | `87615b0` |
| LibKa0sSkinTester | `7853d13` |
| LootHistory | `811ab077` |
| MultiMeters | `e89539f` |
| OutfitterReborn | `b0c5ca6` |
| PanelMaster | `276e1cc` |
| PartyFrameEnhanced | `d5f4a87` |
| PremadeGroupsFilterExtension | `6d563c3` |
| PrettyChat | `1515ce5` |
| QuickComms | `0e47cd6` |
| RangeMaster | `3a40911` |
| TradeCraft | `8fadfaa` |
| WhatGroup | `c4f42ee` |

## Left open

- Item Search #15, #16 and #17 are for the next run.
- The owner deletes the `Ka0sProbe` folder from the Forever AddOns folder when done with it.
- The item tooltip still has a bullet on "and N more". The owner was offered its removal and has not
  answered.
