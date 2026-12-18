# Window titles: execution record

The run behind `00_PLAN.md`: every window title bar reads the addon's name without "Ka0s". Branch
`feat/2026-12-18-window-titles` in every repo below, pushed and **unmerged**. There is no version bump,
and no tag (the standard's v2.135.0 tag waits for the owner's go-ahead).

## What landed

| Repo | Commits | Changed title bars |
|---|---|---|
| WowAddonStandards | c9fdde7, 2ef43ff | v2.135.0: standalone-windows *Title text*, anti-pattern #136, AUDIT.md step, context pack 24i |
| LootHistory | 1a535eb4, 03d239e3 | History window, sim panel, icon browser (review fix); console and perf read `BRAND_SHORT` |
| BankLedger | 6dd32ff | Ledger window, Current Banking Session, sim panel |
| LibKa0sSkinTester | 6dd463c | Showroom, debug console, perf panel |
| QuickComms | 309c34d | Preview window, callout popup, icon browser, debug console, perf panel |
| KickCD | eb5680e | Debug console, perf panel |
| WhatGroup | cf72e9f | Debug console |
| CombatTrail | ef702b7 | Debug console, perf panel |
| DropWatcher | 46bc1f7 | Main window (full layout), sim step panel, debug console, perf panel |
| OutfitterReborn | 63afd3b | Debug console, perf panel, icon browser (and its Wowhead link window) |
| MultiMeters | 29a78a2 | Debug console, perf panel |
| CharacterLedger | f6a433f | Debug console, perf panel |
| PremadeGroupsFilterExtension | 65212de | Attached filter panel, its collapsed test-mode title, debug console |
| ConsumableMaster | e14bc08 | Empty-macro icon browser (review finding; it was not in the plan's audit) |

Each fix has a headless test that was confirmed failing on the old string before the change, plus a
new smoke row with a blank Result. Every repo's gate is green: the serial and Forever runs, `--jobs auto`
and `ka0s-bounded luacheck .` at 0/0. In the standard, `check-standard.sh` fails only on
`libka0s-counts`: it reads the unpushed local LibKa0s v1.136.0 tag from the NPC Search run (116 files
against the 115 the standard states). Master fails the same way, and the failure clears when that run
lands its standard update.

## Review (WT-REV)

The independent review made six findings. Each is recorded as a `refs/notes/ka0s-review` note on the
repo's head.

1. Loot History's settings icon browser was still titled `NS.BRAND`. Fixed in 03d239e3.
2. Consumable Master's empty-macro icon chooser passed no `title`, so the library fell back to the
   branded settings `parentTitle`. Fixed in e14bc08; the repo joined the run.
3. Item Search's section icon browser still reads "Ka0s Item Search" (`ISP.IconSpec`, `title =
   NS.Constants.BRAND`). **Owed:** the NPC Search run is live in that repo. The standard now names it as
   owed, and it is a one-line change to `BRAND_SHORT`, plus a test, once that run merges.
4. The standard overclaimed that "the rest of the roster already read the bare name". Corrected, and
   the icon browser is now named as a titled library window (2ef43ff).
5. The context pack's console sample typed a literal while 24i says `BRAND_SHORT`. Fixed (2ef43ff).
6. `check-standard` libka0s-counts: see above. The fix is ordering, not a change on this branch.

## Owed

- Owner smoke: the new rows in each repo, all with blank Results (LH HIST-70, BL LEDG-83, ST DIAG-10,
  QC PREVIEW-17, KC/DW WT-1, WG DIAG-1, CM MACRO-26, and the rows the other agents added in CT, OR, MM,
  CL and PGFE).
- Owner calls:
  - QC's callout popup and icon browser are settings-launched modals and now read the bare name.
    Keep that, or keep the brand?
  - Owner labels in body text stay branded (the "Ka0s Loot History" line in the skin picker, the
    toast preset picker and DW's skin picker).
  - KickCD's drag-strip labels ("Ka0s KickCD — Target") count as mover labels, not title bars, so
    they were left alone.
  - PGFE's panel now reads "Premade Groups Filter Extension". An earlier owner request asked for the
    full name there.
  - Is a missing `BRAND_SHORT` on its own a SHOULD note or #136?
- Merge order: land the NPC Search run (LibKa0s v1.136.0 and the standard's counts) before this
  branch's standard merge and tag, or rebase this branch onto it.

## Owner calls, 2026-12-19

| Call | Ruling | Result |
|---|---|---|
| a. QC's settings-launched modals read the bare name | Keep | No change |
| b. Owner labels in body text stay branded | Yes | No change |
| c. KickCD's drag strips | Drop the brand | KickCD 504380a: "KickCD — Target" / "— Focus", tests failed first, WT-1 smoke step added; the audit of every other addon's drag strips found no other branded label |
| d. PGFE's panel without "Ka0s" | Fine | No change |
| e. Missing `BRAND_SHORT` alone | A SHOULD note | No change |

The standard records all five in f258f49. *Title text* gains a drag-strip MUST, and states that body owner
labels keep the brand and that a settings-launched modal with its own title bar reads the bare name.

## Smoke and merge, 2026-12-19

The owner reported the window-titles smoke passed. Each addon's new rows are marked `pass
(owner-marked 2026-12-19)` in a SMOKE-WT commit. All 15 repos were merged `--no-ff` into master and
pushed, and the feature branches were deleted. The standard stays at v2.135.0, untagged. Still owed:
Item Search's section icon browser (after the NPC Search run).
