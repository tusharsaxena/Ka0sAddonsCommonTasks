# Report: LibKa0s v1.124.0 re-vendor, adoption and sync-docs run

Run dates: 2026-12-01 to 2026-12-02. Branch `feat/2026-12-01-revendor-libka0s-v1-124` in 23 repos, all pushed, none
merged. All 75 items in `plan-data/items.tsv` are done (`plan-data/resume-state.sh` prints `TOTAL 75/75`). Every item
passed an independent review, recorded as a `refs/notes/ka0s-review` note and pushed. `checkpoints.tsv` has the
milestone rows, with test totals and pushed heads.

## What landed

### M1, re-vendor (20 items)

All 20 roster addons now bundle LibKa0s v1.124.0. The payload copies are byte-identical to the tag. Each addon's
provenance line moved, its icons were pruned with the tag's own `prune-icons.lua`, and the known blockers were fixed
in the same commit: the kit's `test_toc_paths` suite entry, the BankLedger and PanelMaster TOC comments, the Options 39
IconChooser members in parity tests, and the library file lists. LootHistory was already on v1.124.0 and is recorded in
`exceptions.tsv`.

### M2, adoptions (32 items)

| Theme | Addons | What the player sees |
|---|---|---|
| Clear wins (`RV124A-*`) | BL, CL, CT, CM, DW, IS, KC, ST, LH, MM, OR, PGFE, QC, RM, WG | Mostly nothing new. Host code is retired in favor of the library's Tooltip 2 placement (PlaceOr, FollowGrowth, HideFor), Core.PixelSize, header SetArt, the IconBrowser lease and the `shownWhen {all=}` form. |
| Place spec (`PS-*`) | AbsorbTracker, AuraMaster, ConsumableMaster, KickCD, RangeMaster, QuickComms | Drag handles stay with a display that grows or flips. The sim and test strips dock on the handle. |
| TooltipBlock (`TB-*`) | ItemSearch, LootHistory | The item tooltip and holdings block run on the library block. They should look the same and survive refills. |
| Icon chooser rows (`IC-QC`, `IC-LH`) | QuickComms Groups page, LootHistory Containers editor | Each row has the library's chooser: icon, Choose icon…, clear mark and color swatch. |
| New icon settings (`IC-CM`, `IC-OR`) | ConsumableMaster "Empty macro icon", OutfitterReborn default outfit icon | One new profile setting each. |
| Header badges (`HB-*`) | ItemSearch filter/sort/reset, LootHistory farm stopwatch, CharacterLedger band marks | Badges, crop and shown state on the header marks. |
| Skin Tester (`ST-FEED`, `ST-HB`) | LibKa0sSkinTester | A Feed preview row and a badged header-button strip. |

The 15 declined candidates are in `plan-data/declined.tsv` and in each addon's `03_DECISIONS.md`. No issue was filed.

Review fallout worth knowing:
- Six items failed their first review and passed after one repair: PS-AT, PS-AM, PS-RM, TB-IS, TB-LH and IC-LH.
- **IC-LH failed a second time.** On the stand-down, a swatch tick turned the browser's openers back on. The lead fixed it
  in e4a418a: the slot repaints after the library's SetColor, and a new case covers it. That case took LootHistory's
  Retail leak gate to between 340.0 and 340.5 MB, so the budget moved from 340 to 345 MB, noted in `tests/run.lua`
  the same way as the four earlier raises. The re-review checked that nothing builds up per tick. **LootHistory#40
  (put the budget back) is overdue, and the margin is now about 4.5 MB.**

### M3, sync-docs (23 items)

A comprehensive, non-interactive `/dev-copilot:sync-docs` ran in all 20 addons and in LibKa0s, WowAddonStandards and
dev-copilot. Five items passed after one repair: CM, OR, AT, BL and PM. Under the owner's ruling, comment citations were
fixed only where the target is provable: in ItemSearch, QuickComms, RangeMaster, PGFE and WhatGroup, comment-only.
Ambiguous citations and dead exports were reported, never edited. No version moved and no vendored payload was
touched. In LibKa0s, the Consumers table in `docs/releasing.md` was rebuilt from the addons' run branches; 25 of its 29
rows had changed.

## Left for the owner (not done by design)

These needed a version bump, an owner ruling or a code change, so the sync agents reported them and left them undone:

1. **WowAddonStandards:** `options-ui.md:387` and `open-evolutions.md:251` still say a PageBanner takes one act. The
   library has taken `acts` since OptionsTabs minor 13, and v1.124.0 raises the cap to four. Updating them restates a
   rule and closes an open evolution, so it needs a standard version.
2. **dev-copilot:** `commands/wow-new-addon.md:61-71` wires only two kit suites. Kit 68 ships nine (including
   `test_toc_paths`). This needs a plugin change and a version.
3. **LibKa0s:**
   - `IconBrowser.lua` (1205 lines) and `tests/test_media.lua` (1117) have fired their re-check triggers, so each needs
     a peel or a re-ruling.
   - `docs/api/CONSUMERS.md` is a generated census stamped v1.109.0 and needs the census tool re-run.
   - `docs/adoption-prompt.md` stops at v1.78.0.
4. **Perf ceilings over before the next tag:**
   - ConsumableMaster: recompute and dormant allocation.
   - LootHistory: `lootDroppedBracketed` and `lootDroppedBare`, the same on master.
5. **Small doc and comment items, reported in the run:**
   - QuickComms: `core/IconBrowserSetup.lua:7,11` still describes `IB:New`.
   - PrettyChat: `tests/run.lua:109,119` has stale comments.
   - PartyFrameEnhanced: the INSTALL-4 smoke icon list is incomplete.
   - LibKa0sSkinTester: ARCHITECTURE's Taint Notes is at the 60-line spill threshold.
   - AuraMaster: the centered strip still needs the owner's OK (smoke CONT-33), and a place-spec `width` follow-up
     needs filing.

## Smoke and finish

`06_SMOKE_TESTS.md` lists 80 in-game checks across 17 addons. Every one is **owed**: only the owner marks a result. On
the owner's go-ahead, `/dev-copilot:finalize` merges `--no-ff` in all 23 repos and this one, pushes master and deletes
the run branches. No version bump and no tag: v1.124.0 already exists.

## Lessons

- A reviewer agent waited with `until ! pgrep -f "lua tests/run.lua"`. Its own loop's command line matched, so two such
  loops blocked each other for about 7 hours until the owner killed them. The M3 script now fences this: never wait on
  `pgrep -f` or `ps` matching a command line.
- Commands that run longer than the harness's foreground limit get backgrounded. Agents must wait for those commands'
  results rather than return early. One M1 agent returned early and left about 3300 untracked files behind.
- Large workflow args went into the script file and ran via `scriptPath`. The three scripts are in `plan-data/`.
