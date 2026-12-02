# Report: LibKa0s v1.124.1 hotfix and re-vendor

Run date: 2026-12-02. All 21 items in `plan-data/items.tsv` are done, and `plan-data/resume-state.sh` prints `TOTAL 21/21`.

## What landed

- **LK-1241, LibKa0s v1.124.1** (merge `2189d2e0`, tag `v1.124.1` pushed).
  - Every payload `finite` number reader asks `issecretvalue` before it compares a value: WidgetsDragPlace 2, Feed 4,
    FeedModel 6, FeedRow 5, FeedRowFit 2, FeedInput 3, FeedPreview 2 and Callout 7.
  - FeedInput's `measure` no longer truth-tests a getter's answer. This was an independent-review finding, fixed before
    the tag.
  - Four new cases are red under v1.124.0. The new suite `tests/test_secret_first.lua` checks the order over the source
    of every payload `finite`.
  - Gate: 5935 passed / 0 failed / 4 skipped, luacheck 0/0. No member changes, and the kit stays at revision 68.
- **RV1241-<X>, 20 addons** re-vendored v1.124.1: both payloads byte-identical to the tag apart from the declared
  icon and sound prunes, and the provenance rolled. LootHistory moved its exact-minor release pins; no other addon pinned
  a moved minor. Each item passed an independent review, recorded as a `refs/notes/ka0s-review` note.
  - ConsumableMaster's agent stopped mid-copy and returned early. It had copied the payload, but had not pruned and made
    no commit. The lead re-copied from the tag, pruned, gated (1627/0/1 on Retail and Forever, seeds 34, luacheck 0/0)
    and committed. A separate reviewer then checked it.

| Addon | Commit | Addon | Commit |
|---|---|---|---|
| AbsorbTracker | 87a7026 | MultiMeters | 75182f3 |
| AuraMaster | 4713bde | OutfitterReborn | 40a24da |
| BankLedger | e9d5594 | PanelMaster | 726f66d |
| CombatTrail | aa3ae26 | PartyFrameEnhanced | 3e4dca5 |
| ConsumableMaster | a2a4668 | PremadeGroupsFilterExtension | 11b72f5 |
| DropWatcher | fb73faf | PrettyChat | e135610 |
| ItemSearch | 7df790a | QuickComms | aa1ec69 |
| KickCD | 5f026c5 | RangeMaster | 9be6bae |
| LibKa0sSkinTester | d0773a2 | CharacterLedger | 0d63947 |
| LootHistory | 6c4451a | WhatGroup | c52687c |

## Left for the owner

- **Smoke:** `06_SMOKE_TESTS.md` (HF-01 to HF-10) is owed. HF-01 is the original repro.
- **Follow-up, not filed:** the reviewer found the same compare-first pattern in readers not named `finite`, which the new
  source suite does not cover: `ForeverDB.lua:84`, `IconBrowser.lua:1040`, `OptionsIconChooser.lua:102`, `Perf.lua:70` and
  `:515`. None has raised.
- **No new automated-tests record:** none was made for v1.124.1. v1.124.0's tag message named
  `docs/automated-tests/20261201-093231/`.

## Lessons

- The kit's secret simulator answers `"table"` for `type()` of a secret, so a reader that type-checks first hides a
  compare-before-secret bug from every headless suite. The new suite asserts the order explicitly. A kit-level way to
  model `type()` would cover every reader.
- A workflow agent returned early mid-copy again (the same lesson as the v1.124.0 run's M1). The lead checked the
  tree before continuing.
