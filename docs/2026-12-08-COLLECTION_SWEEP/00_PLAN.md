# Collection sweep: audit, review, LibKa0s issues, re-vendor (2026-12-08)

The owner asked for this, run under ultracode as a checkpointed, resumable run:

1. Run `/dev-copilot:wow-standards-audit` and `/dev-copilot:review` on every Ka0s addon.
2. Work the open LibKa0s issues #122 to #133, plus six addon issues added mid-run.
3. Collate every finding into one spec and plan, and execute it, including a re-vendor of the newest
   LibKa0s into every addon.

Branch in every touched repo: `feat/2026-12-08-collection-sweep`.

**Status:** M0, M1 and M2 are done. The spec is [`01_SPEC.md`](01_SPEC.md); the items are
`plan-data/items.tsv` (483). Progress: `bash plan-data/resume-state.sh`.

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

| ID | What | Runs | Checkpoint |
|---|---|---|---|
| M0 | Branches, `CS-00` | done | `checkpoints.tsv` |
| M1 | Discovery: an audit and a review per repo (22), collated and verified; 12 issue analyses | done | `CS-D-<repo>` commits; `inputs/` |
| M2 | Spec and plan: `01_SPEC.md`, `plan-data/items.tsv` | done | Committed here |
| M3 | LibKa0s v1.129.0: the issues, the `LIB-*` items, its own findings, then the release (merge and tag pre-authorized) | serial, alongside M4 and M5 | Tag pushed |
| M4 | WowAddonStandards v2.128.0 (STD-128) | alongside M3 and M5 | Branch pushed |
| M5 | Addon findings and addon issues that do not need the library (398) | one executor per repo, alongside M3 | Branches pushed |
| M6 | Re-vendor v1.129.0 into all 21 addons, the mandated and lead-decided adoptions, the library-dependent items | after the tag | Branches pushed |
| M7 | Census (#129), #126, final gates, smoke list, report; then the owner's go-ahead, finalize and clean-up | last | Owner |

The second batch of owner rulings (CL-2, DW-5/DW-17, CombatTrail#13) is in `01_SPEC.md` §2.
