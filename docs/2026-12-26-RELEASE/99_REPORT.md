# Release run 2026-12-26: report

Every roster addon is released as **2.2.0** on master and pushed. Each CurseForge description is synced and each
public page shows 2.2.0 dated 2026-12-26. The final pre-release check is committed in every addon, every verdict is
**ready**, and an annotated `2.2.0-release` tag sits on each master head. **No tag is pushed** (owner: "create the GH
tags - but do NOT push the tags").

## What happened, in order

- Upstream: standard v2.142.0 (B14 after the bump) and dev-copilot 2.37.0 were merged, and the v2.142.0 tag was
  pushed.
- Blockers cleared: the quirks restamp, README fixes (B16) and doc drift (B13), with owner rulings on B8 and B11.
- Test/sim re-look: 14 addons got fixes (TS3-*). Rows deferred to LibKa0s#171: BankLedger, MultiMeters, LootHistory.
- Bumps: release branches were merged to master, then the bumps were made on master: 2.1.1, 2.2.0 or 3.0.0 as the
  check proposed. Everything was pushed and CurseForge synced.
- Owner ruling: every addon is 2.2.0. The 14 not already at 2.2.0 were re-versioned, each with a fresh
  `--release 2.2.0` battery. They were pushed and their CurseForge descriptions synced again (CF_SYNC.md, second pass).
- Final check (commit mode) in all 21. PartyFrameEnhanced first blocked on B13 (a stale `--release 2.1.1` example in
  docs/automated-tests/README.md). That was fixed in 8ca50a3, and its re-check came out ready.

## Tags (local only, on master's head)

| Addon | Tag commit |
|---|---|
| AbsorbTracker | 29b3db2 |
| AuraMaster | dee3e52 |
| BankLedger | 9adbcff |
| CombatTrail | d0127c2 |
| ConsumableMaster | 1b39ab3 |
| DropWatcher | 005f076 |
| KickCD | 8d98dda |
| LibKa0sSkinTester | 912bff1 |
| LootHistory | 1787760b |
| MultiMeters | f6621a1 |
| OutfitterReborn | a55154f |
| PanelMaster | c9f1f21 |
| PartyFrameEnhanced | a85adc7 |
| PremadeGroupsFilterExtension | d2dd4d6 |
| PrettyChat | 7173737 |
| QuickComms | 7ee130a |
| RangeMaster | d1d22b0 |
| SearchMaster | 36bb52d |
| CharacterLedger | 98274fa |
| TradeCraft | 13885b6 |
| WhatGroup | c6bc537 |

To publish an addon, run `git -C ../<Addon> push origin 2.2.0-release`. CurseForge then packages the file, and the
README's CurseForge version badge moves to 2.2.0. LibKa0sSkinTester is never published.

## Owed

- **B11 perf captures, waived for this release:** KickCD, LootHistory, SearchMaster, MultiMeters, OutfitterReborn,
  CharacterLedger, TradeCraft, ConsumableMaster, PanelMaster and QuickComms.
- **W3, screenshots older than the look:** a showcase redo (`/dev-copilot:wow-screenshot-showcase`) is owed in
  several addons, including AuraMaster, BankLedger, CombatTrail, ConsumableMaster and PartyFrameEnhanced.
- **W1, older smoke debt:** recorded per addon in its `docs/pre-release-checklist/2026-12-26/02_OWED.md`.
- **Nits left open:**
  - Doc comments misplaced in the complexity splits in AuraMaster, ConsumableMaster and DropWatcher.
  - LootHistory's settings copy still says "Valorstones".
  - The CombatTrail Retail stats block is deferred.
  - File splits in the 1000 to 1500 line band are still owed.
  - The `RESULTS.md` watch lists count 2.2.0 as the same release run as the untagged 2.1.1.
