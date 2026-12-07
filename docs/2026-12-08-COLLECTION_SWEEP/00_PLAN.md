# Collection sweep: audit, review, LibKa0s issues, re-vendor (2026-12-08)

The owner asked for this, run under ultracode as a checkpointed, resumable run:

1. Run `/dev-copilot:wow-standards-audit` and `/dev-copilot:review` on every Ka0s addon.
2. Work the open LibKa0s issues #122 to #133, plus six addon issues added mid-run.
3. Collate every finding into one spec and plan, and execute it, including a re-vendor of the newest
   LibKa0s into every addon.

Branch in every touched repo: `feat/2026-12-08-collection-sweep`.

**Status: M1 (discovery) in progress.** The spec and the item list are written after M1 and replace this
section.

## Scope

- **Addons**: the 21 rows of `../WowAddonStandards/standards/ADDONS.md`. DpsRace is retired and left out.
- **LibKa0s**: audited and reviewed as well (owner ruling). It is released as **v1.129.0** with the
  issue work.
- **WowAddonStandards**: edited only where a finding shows the standard itself is wrong, stale or
  ambiguous (owner ruling).
- **LibKa0s issues**:
  - Open and in scope: #122, #126, #127, #128, #129, #130, #131, #132, #133.
  - Already closed at the start, so not worked: #123, #124, #125.
- **Addon issues** (added by the owner mid-run): CombatTrail#13, ItemSearch#8, ConsumableMaster#50,
  ConsumableMaster#15, ConsumableMaster#13, ConsumableMaster#12.

## Starting state

| LibKa0s at start | Addons |
|---|---|
| v1.124.1 | AbsorbTracker, AuraMaster, BankLedger, CharacterLedger, CombatTrail, ConsumableMaster, DropWatcher, ItemSearch, KickCD, LibKa0sSkinTester, MultiMeters, OutfitterReborn, PanelMaster, PartyFrameEnhanced, PremadeGroupsFilterExtension, PrettyChat, QuickComms, RangeMaster, WhatGroup |
| v1.127.0 | TradeCraft |
| v1.128.0 | LootHistory |

- Every repo was on `master`, level with origin, with no stash and no extra worktree.
- All 21 addons carried an uncommitted restamp of the quirks catalogs to standard v2.127.0, left by the
  2026-12-07 harvest. It is committed as `CS-00` (owner ruling).

## Owner rulings (asked upfront, 2026-12-08)

| Theme | Ruling |
|---|---|
| Dirty quirks catalogs | Commit them first, as `CS-00`. |
| Audit and review scope | The 21 roster addons plus LibKa0s. |
| LibKa0s release | **Pre-authorized**: once the full release gate passes, merge the LibKa0s branch to master, tag v1.129.0 and push. Then re-vendor every addon from that tag. Addon branches still wait for the go-ahead. |
| #122 Export | Design it, build `LibKa0s-Export-1.0` and adopt it in LootHistory: History, Insights, Timeline, Holdings and Farm, including the Details tabs and the sessions list. |
| #132 pixel watch | Option 1: `stopAt`, opt-in. TradeCraft adopts `Widgets.Footer` on its docked tree and retires its deviation row. |
| Version bumps | No addon bumps and no addon tags. Only LibKa0s is tagged. |
| Re-vendor adoptions | The lead decides. Adopt the clear-value candidates, each with a characterization test first and a green gate. |
| Declines | **No GitHub issue** (owner ruling, mid-run). Every decline is recorded in [`DECLINES.md`](DECLINES.md) for the owner to review later. |
| Findings against the standard | Fix them in WowAddonStandards as v2.128.0, with its changelog, `check-standard.sh` green, and the ripple to the playbooks and the context pack. |
| Merge | Nothing merges without the owner's go-ahead, except the pre-authorized LibKa0s release. At the end, delete every branch, stash and worktree the run created. |

## Milestones

| ID | What | Checkpoint |
|---|---|---|
| M0 | Branches, `CS-00` | done (see `checkpoints.tsv`) |
| M1 | Discovery: an audit and a review per repo (22), each collated and verified; one analysis per issue | Bundles committed per repo; `inputs/` written |
| M2 | Spec and plan: `01_SPEC.md`, `plan-data/items.tsv` | Committed here |
| M3 | LibKa0s: the issues, its own audit and review fixes, release v1.129.0 (merge and tag pre-authorized) | Tag pushed |
| M4 | WowAddonStandards v2.128.0, if any finding routes to it | Pushed (branch) |
| M5 | Re-vendor LibKa0s v1.129.0 into all 21 addons, with adoptions | Pushed (branches) |
| M6 | Addon findings and addon issues, per repo | Pushed (branches) |
| M7 | Final gate, smoke list, report | Owner go-ahead, then finalize and clean up |
