# Addon polish run, 2026-12-09

The owner asked for five things across the Ka0s addons:

1. `/dev-copilot:wow-automated-tests`;
2. `/dev-copilot:wow-settings-rework`;
3. a re-look at test mode and sim mode data and scenario coverage, built as a new plugin command,
   `/dev-copilot:wow-test-sim-mode-data`;
4. `/dev-copilot:sync-docs`;
5. a README refresh for user-facing changes since the last release. Unreleased addons follow AuraMaster's README.

## Scope

20 roster addons. LibKa0sSkinTester is excluded by owner ruling. The addons are AbsorbTracker, AuraMaster,
BankLedger, CombatTrail, ConsumableMaster, DropWatcher, ItemSearch, KickCD, LootHistory, MultiMeters,
OutfitterReborn, PanelMaster, PartyFrameEnhanced, PremadeGroupsFilterExtension, PrettyChat, QuickComms,
RangeMaster, CharacterLedger, TradeCraft and WhatGroup.

Other repos:

- dev-copilot carries the new command, as plugin v2.14.0.
- Ka0sAddonsCommonTasks holds this run record.
- WowAddonStandards and LibKa0s are touched only if a gap is found.

Branch `feat/2026-12-09-addon-polish`, in every repo, cut from master at `plan-data/base.tsv`.

## Owner rulings (2026-12-09)

| Question | Ruling |
|---|---|
| Settings-rework Phase 2 approval | The lead approves each proposal on the owner's behalf, records why in the bundle, and executes. The owner reviews through the bundles and the smoke list before merge. |
| Automated tests | Once, at the end, after every change, so each bundle records what merges. |
| New command | Audit, then fix, in two phases like settings-rework. This run runs both phases in every addon. |
| README Version History | Feature sections are rewritten. Released addons also get an **Unreleased** row summarizing the user-facing changes since their last tag. Unreleased addons follow AuraMaster's README shape. |
| Plugin | dev-copilot is bumped to 2.14.0 with a CHANGELOG entry, then tagged `v2.14.0` and pushed after the merge go-ahead. |
| LibKa0s gaps | A v1.130.0 release (merge, tag, push) is pre-authorized, followed by a re-vendor of the addons that need it. |
| Standard gaps | Fixed in WowAddonStandards as v2.129.0 on the run branch. It merges with the rest. |
| Scope | 20 addons. LibKa0sSkinTester is skipped. |
| No addon version bump, no addon tag | Carried from the standing practice. |

## Milestones

| ID | What | Depends on | Commit prefix / evidence |
|---|---|---|---|
| P0 | Branches, plan, resume script | none | `AP-P0` in the run record |
| P1 | Write `/dev-copilot:wow-test-sim-mode-data` (command, WoW overlay if needed, docs, 2.14.0 bump) and review it independently | P0 | `TSM:` in dev-copilot; review note `TSM review: pass` |
| P2 | Per addon: settings rework. Phase 1 proposal, then the lead's approval note, then Phase 2 execute, then an independent review | P0 | `SR:` commits; note `SR review: pass` |
| P3 | Per addon: test and sim mode. The new command's Phase 1 audit, then Phase 2 fixes, then an independent review. Runs after that addon's P2, in the same pipeline | P1, P2 | `TS:` commits; note `TS review: pass` |
| P4 | Gaps. A LibKa0s v1.130.0 release and re-vendor if any library gap was recorded, and a standard v2.129.0 if any standard gap was recorded | P2, P3 (all) | `LG-*` / `STD-129` |
| P5 | Per addon: `/dev-copilot:sync-docs`, then the README refresh, then an independent review | P4 | `SD:` / `RM:` commits; note `DOC review: pass` |
| P6 | Per addon: `/dev-copilot:wow-automated-tests`, the frozen bundle and RESULTS.md | P5 | `AT:` commit |
| P7 | Report, smoke list, checkpoint, push. Then the owner's go-ahead, finalize, the plugin tag and the clean-up | P6 | `99_REPORT.md` |

Push after every milestone. Never merge without the owner's go-ahead. Declines and gaps go to the run record,
never to GitHub issues: `GAPS.md` for library and standard gaps, and each bundle's own decision log for
settings and test-sim choices.

## Fences, for every agent

- Work only in the named repo, on `feat/2026-12-09-addon-polish`. Start every Bash call with `cd <abs path> &&`.
- Never push, merge, tag, `reset --hard`, `checkout .`, stash or switch branches.
- Never hand-edit `libs/` or `tests/_kit/`. Never edit a frozen bundle. Never fill a smoke `Result:`.
- No addon version bump or tag.
- Gate before every commit:
  - `~/.claude/dev-copilot/bin/ka0s-bounded luacheck .` reports 0/0;
  - `~/.claude/dev-copilot/bin/ka0s-bounded lua tests/run.lua` is green, plus `KA0S_KIT_CLIENT=forever` where the repo's CLAUDE.md names it;
  - every file stays within the 1500-line cap;
  - `docs/test-cases.md` and the badge are regenerated when the case count moves;
  - eol follows `git check-attr`.
- Every commit ends with the two trailer lines given in the prompt.
