# 2026-12-10 Perf findings remediation (plus first-run defaults)

Act on the findings of the 2026-12-10 in-game perf captures (the 16 bundles under each addon's
`docs/perf-analysis/20261210-*`), and add the owner's mid-run request about first-run defaults. The item
manifest is `plan-data/items.tsv`, and progress comes from git via `plan-data/resume-state.sh`.

## Owner decisions (2026-12-10, before the run)

| Question | Decision |
|---|---|
| Combat Trail HUD cost | Redraw only the rows that changed. The 10 Hz default stays. |
| Consumable Master in-combat recompute | Defer it to PLAYER_REGEN_ENABLED. Anything shown live in combat stays live. Log the reason at debug. |
| Retail interface 120105 vs client 120107 | **Skip.** No interface bump in this run. |
| Extra scope | Include all four: nesting declarations in 6 addons, the LibKa0s Perf improvements, the Multi Meters debug line, and doc fixes from the bundles. |
| First-run defaults (added mid-run) | On a new profile, closing the skin picker without a choice applies the client default: WoW Forever on Forever, Ka0s Default on Retail (`LibKa0s DefaultSkin()`). Closing a preset picker without a choice applies that addon's **simplest** preset. The trigger was Range Master on Retail, which showed nothing after its first load. |

## Decisions taken by the lead

- **Release:** LibKa0s v1.131.0 (minor: new behavior, no contract break). The tag is cut locally on the run branch and pushed only at finalize, with the owner's go-ahead.
- **Re-vendor scope:** all 15 addons with the perf harness (`core/PerfSetup.lua`). That covers every addon whose report or tooltip bucket changes. Addons without the harness are left alone this run.
- **"Simplest preset":** each addon's implementer picks the preset with the fewest containers or elements that still shows something. The pick and the reason go in that addon's commit message and in `99_REPORT.md`.
- **No version bumps, no addon tags.** Smoke tests are the owner's.

## Milestones

| M | Work | Checkpoint |
|---|---|---|
| M1 | LibKa0s PF-LK-01, -02, -04, then -03 (release prep and the local tag). Runs in parallel with M2a. | Gate green, independent review noted, branch pushed |
| M2a | Per-addon fixes (CT, CL, CM, TC, RM, OR, QC, PFE, IS, DW, MM, AM, LH, plus doc items), on the currently vendored library | Each repo's gate green, independent review noted |
| M2b | Per-addon re-vendor of v1.131.0 (PF-RV-*), once M1 has its tag, then the gate again | 15 gates green, branches pushed |
| M3 | `06_SMOKE_TESTS.md`, `99_REPORT.md`, `checkpoints.tsv` row, every branch pushed (PF-FIN-01) | Owner smoke |
| M4 | On the owner's go-ahead only: merge `--no-ff`, push the masters and the v1.131.0 tag, delete branches, stashes and worktrees (PF-FIN-02) | - |

The branch in every repo is `feat/2026-12-10-perf-findings`.

## Rules for every implementer

- Every commit subject starts `<ID>: `.
- Add a characterization test first where behavior changes.
- The gate is the repo's own `CLAUDE.md` gate: `ka0s-bounded lua tests/run.lua`, `ka0s-bounded luacheck .` with 0/0, and the 1500-line cap.
- After committing new or rewritten files, refresh them from git (`rm <f> && git checkout -- <f>`) before the gate runs, or the eol test fails.
- Build for Retail and Forever from one codebase.
- Never edit a frozen bundle (`docs/perf-analysis/<stamp>/`, `docs/audits/`, `docs/reviews/`, `docs/automated-tests/`).
