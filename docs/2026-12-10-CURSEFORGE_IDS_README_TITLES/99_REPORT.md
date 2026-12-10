# Report: CurseForge ids and README titles (2026-12-10)

The plan is `00_PLAN.md`. This file records what happened.

## Landed

Every item is on branch `feat/2026-12-10-curseforge-readme-titles`.

- **CRT-01, WowAddonStandards v2.130.0:** the H1 is `# <Name> (<Clients>)`. The clients sentence closes the
  description. The CurseForge id and badge #2 go in when the project exists. AUDIT.md, NEW_ADDON.md and the
  context pack follow, and the context pack's stale `→ logo →` is gone. `scripts/check-standard.sh` passes.
- **CRT-02, dev-copilot 2.14.1:** `wow-new-addon` step 6, the audit agent's H1 and sentence check, and the
  sync-docs overlay. This was done in a worktree, because the main checkout belongs to another session on
  `feat/2026-12-10-screenshot-showcase`. Every `scripts/test_*.py` passes. That session may also bump the
  version, so renumber at merge if it does.
- **CRT-03:** TOC `## X-Curse-Project-ID` and README badge #2 for Character Ledger 1864857, Combat Trail
  1864863, Item Search 1864875, Range Master 1864883 and TradeCraft 1864888. Item Search's and TradeCraft's
  loadorder tests now pin the id, and their DEPENDENCIES lines name the project.
- **CRT-04, Combat Trail logo:**
  - `combattrail.logo.tga` (300x300, new; the settings landing page) and `combattrail.logo.128.tga` are
    regenerated from the owner's 2000x2000 `.png` with layout-§4's recipe.
  - `C.LOGO` is defined. It never was, so the landing page drew no logo.
  - `tools/make_logo.py` is now a resizer. It used to draw a placeholder over the `.png`.
  - `.pkgmeta` ignores the `.jpg`.
- **CRT-05:** all 21 roster READMEs have the new H1 and the moved clients sentence. Tests that pinned the old
  shape are updated: BankLedger `test_clients_shape`, KickCD and LootHistory `test_client_shape`,
  DropWatcher `test_harness`, CombatTrail and RangeMaster `test_docs`.
- **CRT-06:** an adversarial pass plus /humanize on all 21 READMEs, run by nine agents from one brief. The
  fixes per repo are in each commit message.

## Owner calls the pass left open

- **Screenshots before first release:**
  - Character Ledger has no `## Screenshots` section at all.
  - Combat Trail, Item Search and TradeCraft keep the "will be added before the first CurseForge release"
    placeholder.
  - Range Master says "Screenshots arrive with the first release."
  - Outfitter Reborn has no section either.
- **Item Search:** the Version History 0.1.0 row and two FAQ rows still describe the move out of Drop
  Watcher. The owner cut that origin from the description. Cut these too?
- **Character Ledger:** the README still asks players to send `/cl probe` output to the author. Keep it for
  release?
- **Range Master:** the pass dropped "saved band sets are converted on first login" from 0.1.0, because no
  player has old sets. Say if it should come back.
- **TradeCraft and Outfitter Reborn:** the top Version History row is "Unreleased" while the TOC says 0.2.0
  and 1.1.0 respectively. bump-version settles this at release.
- **Quick Comms:** `## Auto-thank` is a section that documentation-§1 does not list. Fold it into Usage, or
  keep it?
- **PrettyChat (1.4.0, 1.3.0) and ConsumableMaster (older rows):** several highlights share one `- ` item.
  The standard forbids splitting them without a ruling.
- **Long Usage sections:** Character Ledger, Combat Trail, Loot History and Bank Ledger run well past the
  "aim for five paragraphs". The standard allows it, and the agents kept every fact.

## Found and left alone

- **AbsorbTracker:** someone else's in-game perf capture is uncommitted in the working tree
  (`docs/perf-analysis/README.md` modified, `docs/perf-analysis/20261210-115114/` untracked). The modified
  README is LF, so AbsorbTracker's eol test fails until that capture is finished. It is not this run's work,
  so it is neither committed nor touched. The branch was created on top of it, and it stays in the working
  tree.

## Gate (2026-12-10, after the pass)

Each addon's suite under its clients' kit profiles, and `ka0s-bounded luacheck .`:

```
AbsorbTracker: [retail] 1182 passed, 1 failed, 1 skipped, 1184 total [forever] 1182 passed, 1 failed, 1 skipped, 1184 total [luacheck] Total: 0 warnings / 0 errors in 93 files
AuraMaster: [retail] 2662 passed, 0 failed, 1 skipped, 2663 total (16 shards) [forever] 2661 passed, 0 failed, 2 skipped, 2663 total (16 shards) [luacheck] Total: 0 warnings / 0 errors in 243 files
BankLedger: [retail] 1922 passed, 0 failed, 4 skipped, 1926 total [forever] 1900 passed, 0 failed, 26 skipped, 1926 total [luacheck] Total: 0 warnings / 0 errors in 138 files
ConsumableMaster: [retail] 1693 passed, 0 failed, 1 skipped, 1694 total [forever] 1693 passed, 0 failed, 1 skipped, 1694 total [luacheck] Total: 0 warnings / 0 errors in 171 files
DropWatcher: [retail] 2668 passed, 0 failed, 6 skipped, 2674 total [forever] 2556 passed, 0 failed, 113 skipped, 2669 total [luacheck] Total: 0 warnings / 0 errors in 269 files
ItemSearch: [forever] 551 passed, 0 failed, 1 skipped, 552 total [luacheck] Total: 0 warnings / 0 errors in 105 files
KickCD: [retail] 1996 passed, 0 failed, 1 skipped, 1997 total [forever] 1986 passed, 0 failed, 11 skipped, 1997 total [luacheck] Total: 0 warnings / 0 errors in 184 files
LibKa0sSkinTester: [retail] 991 passed, 0 failed, 1 skipped, 992 total [forever] 991 passed, 0 failed, 1 skipped, 992 total [luacheck] Total: 0 warnings / 0 errors in 86 files
LootHistory: [retail] 3355 passed, 0 failed, 2 skipped, 3357 total [forever] 3334 passed, 0 failed, 23 skipped, 3357 total [luacheck] Total: 0 warnings / 0 errors in 265 files
MultiMeters: [retail] 2746 passed, 0 failed, 1 skipped, 2747 total [luacheck] Total: 0 warnings / 0 errors in 202 files
OutfitterReborn: [retail] 1673 passed, 0 failed, 52 skipped, 1725 total [forever] 1671 passed, 0 failed, 54 skipped, 1725 total [luacheck] Total: 0 warnings / 0 errors in 210 files
PanelMaster: [retail] 1241 passed, 0 failed, 1 skipped, 1242 total [forever] 1241 passed, 0 failed, 1 skipped, 1242 total [luacheck] Total: 0 warnings / 0 errors in 89 files
PartyFrameEnhanced: [retail] 720 passed, 0 failed, 1 skipped, 721 total [forever] 720 passed, 0 failed, 1 skipped, 721 total [luacheck] Total: 0 warnings / 0 errors in 94 files
PremadeGroupsFilterExtension: [retail] 639 passed, 0 failed, 1 skipped, 640 total [luacheck] Total: 0 warnings / 0 errors in 78 files
PrettyChat: [retail] 736 passed, 0 failed, 1 skipped, 737 total [forever] 736 passed, 0 failed, 1 skipped, 737 total [luacheck] Total: 0 warnings / 0 errors in 74 files
QuickComms: [retail] 2180 passed, 0 failed, 1 skipped, 2181 total (16 shards) [forever] 2180 passed, 0 failed, 1 skipped, 2181 total (16 shards) [luacheck] Total: 0 warnings / 0 errors in 190 files
RangeMaster: [retail] 936 passed, 0 failed, 1 skipped, 937 total [forever] 936 passed, 0 failed, 1 skipped, 937 total [luacheck] Total: 0 warnings / 0 errors in 122 files
CharacterLedger: [forever] 1270 passed, 0 failed, 1 skipped, 1271 total [luacheck] Total: 0 warnings / 0 errors in 219 files
TradeCraft: [forever] 812 passed, 0 failed, 1 skipped, 813 total [luacheck] Total: 0 warnings / 0 errors in 127 files
WhatGroup: [retail] 1183 passed, 0 failed, 1 skipped, 1184 total [luacheck] Total: 0 warnings / 0 errors in 79 files
CombatTrail: [retail] 1960 passed, 0 failed, 1 skipped, 1961 total [forever] 1950 passed, 0 failed, 1 skipped, 1951 total [luacheck] Total: 0 warnings / 0 errors in 229 files
```

The one AbsorbTracker failure is `eol` on the other session's uncommitted `docs/perf-analysis/README.md` (see above).
