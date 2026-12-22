# 04 Execution plan: IR follow-ups

## Milestones
| M | What | Runs |
|---|---|---|
| M0 | FU-PLAN: this bundle | lead |
| M1 | LibKa0s, in order: FU-LK-VB, FU-LK-POOL, FU-LK-KEEP, FU-LK-163, then FU-LK-REV (three lenses) and FU-LK-REL (v1.139.0, local tag) | workflow `plan-data/fu-run.workflow.js`, library phase |
| M2 | All 21 addons, in parallel: FU-RV-&lt;Addon&gt;, then the addon's items in order, then a review where the addon has items | the same workflow, pipeline |
| M3 | FU-REC: the smoke sheet, the CSV and the record | the same workflow |
| CP | Checkpoints after M1 and after M3. The lead re-runs the gates, pushes the feature branches and `refs/notes/ka0s-review` (never the tag), and adds a `checkpoints.tsv` row | lead |
| M4 | Finalize: only on the owner's go-ahead | lead |

## Builder rules
They are the same as the parent run's (`../2026-12-21-IS_REDESIGN_LK140/04_EXECUTION_PLAN.md`):
- Write the test first.
- Each repo's full gate must be green before each commit. Use the bounded runner. Forever-only addons run `KA0S_KIT_CLIENT=forever`; dual-client addons run both profiles.
- For LibKa0s: a minor bump and a docs/api page with each surface change, and a CHANGELOG entry under Unreleased.
- Respect the 1500-line cap.
- Never hand-edit `libs/` or `tests/_kit/`.
- New files use CRLF where the repo does.
- Smoke rows have blank Results.
- Commit subjects start `<ID>: `, and bodies end with the session trailers.
- Workers never push, merge, tag or write to GitHub.
