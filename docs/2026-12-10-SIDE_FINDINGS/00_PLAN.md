# Side findings 2026-12-10: plan

Source: `docs/2026-12-09-ADDON_POLISH/SIDE_FINDINGS.md`. Branch `feat/2026-12-10-side-findings` in LibKa0s,
Ka0sAddonsCommonTasks and the 20 roster addons (bases in `plan-data/base.tsv`). Nothing merges without the owner's
go-ahead; the LibKa0s patch release is authorized (owner ruling: "Upstream + re-vendor all").

## Owner rulings (2026-12-10)

- Smoke: mark only the 266 rows in the 2026-12-09 SMOKE.md as passed, owner-marked 2026-12-10, and tick SMOKE.md.
- Fix now: AbsorbTracker S-8, ItemSearch IS-SD-6, KickCD KC-AT-1, LootHistory AT-2 and SD-2, and CharacterLedger's
  13 functions at CCN 15 (bring them below 15).
- KC-AT-1 is fixed upstream in the LibKa0s perf runner, released as a patch, and re-vendored into all 20 addons.
- LootHistory: the Ctrl-Alt-L shortcut the Holdings tooltip advertises does nothing. Fix it (owner report, mid-run).
- Every other open side finding gets an adversarial review. The ones that survive go in a single LibKa0s GitHub
  issue as a checklist; the dropped ones go in a "Reviewed, not needed" section with the reason for each.

## Milestones

| ID | Step | Done when |
|---|---|---|
| S0 | Branches, plan | this file committed |
| S1 | Smoke marks in 20 addons (SM:) and SMOKE.md ticked | 266 rows marked, reviewed |
| S2 | LibKa0s perf-runner fix, patch release (tag), pushed | tag on origin, review pass |
| S3 | Adversarial review of leftover findings, issue body drafted | per-addon verdicts in plan-data/verdicts/ |
| S4 | Issue filed in LibKa0s by the lead | issue URL in checkpoints.tsv |
| S5 | Per addon: re-vendor the patch; the fixes above; automated tests where code changed; review | note "SF review: pass" |
| S6 | Report; owner go-ahead; merge; cleanup | branches, stashes, worktrees gone |

## Resume

`checkpoints.tsv` holds what is done. Per addon: commits since `plan-data/base.tsv` and the `ka0s-review` notes
("SM review: pass", "SF review: pass"). The lead pushes every repo (agent pushes are blocked by the permission classifier).
