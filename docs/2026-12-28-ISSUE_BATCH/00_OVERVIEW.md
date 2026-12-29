# 2026-12-28 issue batch: overview

Thirteen issues across the collection, planned here because twelve of them share one LibKa0s release and one re-vendor of all 22 addons.

**State: planned. The build starts only when the owner says go.**

| File | What it is |
|---|---|
| `03_SPEC.md` | What gets built, with the owner's rulings |
| `04_EXECUTION_PLAN.md` | Order, checkpoints, constraints, and how the run is driven |
| `tasks/*.md` | The detailed tasks, one file per lane |
| `plan-data/items.tsv` | The manifest: 83 items with milestone, repo and dependencies |
| `plan-data/resume-state.sh` | Progress, computed from git |
| `05_TRACEABILITY.md` | Issue and ruling to item |
| `06_SMOKE_TESTS.md` | The owner's in-game checks (filled at M5, Results blank) |
| `RESUME.md` | How to pick the run up from any point |
| `checkpoints.tsv` | Milestones that passed, with evidence |
| `inputs/` | Issue texts, research, mockups |

| Milestone | Delivers | Items |
|---|---|---|
| M1 | The standard's rows and one LibKa0s release, tagged locally | 17 |
| M2 | 21 addons on it, plus the Search Master, TradeCraft, Drop Watcher, heatmap and marker work | 38 |
| M3 | Loot History: one Insights tab, the Gold tab, gold insights, broker | 18 |
| M4 | Loot History: automatic farm sessions | 8 |
| M5 | The smoke sheet and the roster row, then the owner's smoke run and merge | 2 |

M1 and the part of M3 that does not need the library (LH-01 to LH-11, LH-14, LH-15) run at the same time.
SearchMaster#12 is closed unbuilt. LibKa0s#174 is another session's.
