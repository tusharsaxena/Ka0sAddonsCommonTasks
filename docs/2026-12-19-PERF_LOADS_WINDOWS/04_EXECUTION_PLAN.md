# Execution plan

The manifest is `plan-data/items.tsv`. An item is done when a commit whose subject starts `<ID>: ` exists in its repo. Progress comes from `plan-data/resume-state.sh`.

## Rules for every builder

- Build in the live checkout (`../<Repo>`). The game loads these folders, so there are no worktrees. Work on branch `feat/2026-12-19-perf-loads-windows`, creating it from `master` if needed.
- Each repo's own `CLAUDE.md` gate before each commit:
  - `~/.claude/dev-copilot/bin/ka0s-bounded lua tests/run.lua`, with `KA0S_KIT_CLIENT=forever` for a Forever-only addon;
  - `~/.claude/dev-copilot/bin/ka0s-bounded luacheck .` at 0/0;
  - the 1500-line cap;
  - `tests/perf.lua` exits 0 where present.
- Files are CRLF where the repo is CRLF. A new file needs `git rm --cached` plus a re-checkout after the commit for the eol test.
- Test first: a characterization test or a red test before each behaviour change.
- Never copy ForeverDB or QuestieDB data into a repo (GPL). Fixtures are invented.
- Never edit `libs/` or `tests/_kit/` in an addon. A library defect is fixed in LibKa0s and re-vendored.
- Smoke rows go in the addon's `docs/smoke-tests.md` with the Result left blank. Never mark one passed.
- Commit subjects start `<ID>: `, and messages end with the session trailers. **No pushes, no merges, no tags pushed, no version bumps:** the lead pushes at checkpoints.

## Budgets (owner, 2026-12-19)

| What | Budget |
|---|---|
| Any single frame an addon causes, after the first open | ≤ 16 ms |
| A window's first open (after /reload) | ≤ 50 ms |
| A tab switch, side tab, sub-view, fold, filter/sort repaint, history step | ≤ 16 ms |
| One step of stepped work | ≤ 5 ms |

Offline, `tests/perf.lua` timings vary by machine. The kit's budget helper therefore:
- asserts deterministic ceilings (bytes allocated, client API calls, rows built);
- checks wall-clock ms against the budget with the factor the kit documents (as Item Search's "2× the step budget");
- and prints the ms for orientation.

In game, the library's open timer reports real ms in `/x debug` [TIMING] lines.

## M1 — Audit (read-only; runs alongside M2)

PL-AUD-<Addon>: one per roster addon (`../WowAddonStandards/standards/ADDONS.md`). Written to `inputs/audit/<Addon>.md` in this bundle. Each audit lists:
1. Every window, top tab, side tab, sub-view, fold, filter/sort repaint and history step. For each, what it builds, loads or scans on open, with `file:line`.
2. Every large load:
   - LoadOnDemand dependencies;
   - big embedded data;
   - big SavedVariables walks.

   For each: when, its trigger, whether it can run in combat, and its size.
3. Measured offline cost where `tests/perf.lua` or a scratch harness can drive it (scratch files only under the session scratchpad, never in the repo).
4. Search boxes: `lib.SearchBox`, hand-rolled or `SearchBoxTemplate`, and any own clear control.
5. A ranked list of the rows likely over budget, each with a fix proposal drawn from the #149 menu.

PL-AUD-SUM: `01_AUDIT.md` consolidates the audits, with one table across the collection and the fix list per addon. It feeds M4.

## M2 — LibKa0s (sequential in the one repo)

| ID | Work |
|---|---|
| PL-LK-146 | ForeverDB minor 8: `vendorInfo` takes `limited`/`stock`/`restock` from `vlim`, and exposes `stack` from `vendx.s`, else `vp[2]`. Kit mock comments fixed. Tests. docs/api. |
| PL-LK-147 | LibKa0s `tests/perf.lua` (new): `PrepareIndexes` and each index build, over a large invented fixture, with ceilings and a largest-step check. Wired into `run-automated-tests.sh` where the kit runs perf. |
| PL-LK-148 | `lib.SearchBox` "x" clear icon, per the issue: shown while there is text; click clears, fires onChange once and keeps focus; tooltip "Clear"; skinned through `opts.owner`; icon from the library set, declared for the prune; text inset grows; pixel-exact; off with `opts.panel` and `opts.clear = false`. Tests and docs/api. |
| PL-LK-149 | Reusable pieces: `lib.Stepper` (budgeted, cancelable, combat-paused, stand-down hooked); a loading state for panes and lists; `OpenTimer` (open, transition and largest-frame timing to the host's debug [TIMING] lines and diagnostics). Tests and docs/api. |
| PL-LK-150 | ForeverDB load scheduler: `moment = "idle"` (the default per the owner's ruling) loads the base a few seconds after `PLAYER_ENTERING_WORLD`, out of combat, never in a hover's, key's or tooltip's frame, once a session across every consumer. `"use"` and `"never"` remain. Full stays on the host's own policy, through the same gate. A diagnostics line gives load ms and MB. Tests. |
| PL-LK-152 | Verdict: measure first (split the `evaluate` perf note). Then cache worn and owned scores per (gear snapshot, scale), reuse the scorer until the snapshot or config moves, and cache the candidate. Verdicts unchanged. Offline perf scenario with a ceiling. |
| PL-LK-KIT | Kit: frame-budget helpers for addons' `perf.lua` (first open, repaint, transition, stepped largest step; the budgets above), and a static test that no `LoadAddOn`/`C_AddOns.LoadAddOn` of a large dependency sits outside the scheduler. `run-automated-tests.sh` gets a RESULTS column for the budget checks. Kit revision bump. |
| PL-LK-REL | v1.137.0: CHANGELOG, docs/api pages and manifests, README counts, release record bundle (`docs/automated-tests/`) and RESULTS row; local annotated tag only. |

**Checkpoint M2:**
- the LibKa0s gate (`lua tests/run.lua`, luacheck 0/0, seeds pytest, new perf exit 0);
- an independent review of the M2 diff, from a snapshot, with notes in `refs/notes/ka0s-review`;
- push the branch and the notes; a `checkpoints.tsv` row.

## M3 — Standard

PL-STD (WowAddonStandards):
- new `performance` sections:
  - **§13 Frame budgets and window open time:** the budgets, transitions in scope, the measuring tools, the perf scenario per window, the release check;
  - **§14 Large data loads:** when a large dependency may load (the idle default, never on hover/key/tooltip, never in combat), the shared load, stepped builds over loaded data, memory reporting in diagnostics, a `Large data` row in DEPENDENCIES.md, the static check;
- anti-pattern rows; playbooks AUDIT, NEW_ADDON and AUTOMATED_TESTS; the context pack; CHANGELOG; v2.136.0 (no tag).

Its checkpoint is the repo's own checks plus a review.

## M4 — Rollout (one agent per addon; addons are independent repos)

PL-R-<Addon>, each on its own branch, with one commit per sub-step (`PL-R-<Addon>: ...`):
1. Re-vendor LibKa0s v1.137.0 (both payloads, the provenance line, the icon prune) and the standards reference v2.136.0.
2. Search boxes get the clear icon. Own clear controls are removed (Item Search's Clear button). Hand-rolled boxes move to `lib.SearchBox` where they can.
3. The addon's `tests/perf.lua` gets a scenario per window: first open, repaint, and each transition, with ceilings, through the kit helpers. An addon with no `perf.lua` gets one (BankLedger, PanelMaster, PrettyChat), or a recorded exemption where there is no window.
4. Fix every audit row over budget, with a test per fix.
5. ForeverDB consumers (Item Search, TradeCraft, any other the audit finds) adopt the scheduler and drop their own load triggers.
6. Diagnostics and DEPENDENCIES rows per the new §14; smoke rows.

Extras:
- **PL-IS-14** (Item Search): name and cut the first-hover long frame:
  - pre-warm the first creature lookup in idle time after the index build;
  - a GC step after the cold facts;
  - an A/B note in the smoke rows;
  - plus the IconSpec title follow-up.
- **PL-TC-146** (TradeCraft): `unlimitedVendor` on the corrected `vendorInfo`, with tests.

**Checkpoint M4:** every rolled-out repo's gate is green and its independent review is done with findings fixed. Then push the branches and notes, and add a `checkpoints.tsv` row.

## M6 — Owner smoke and finalize

- `06_SMOKE_TESTS.md` collects the rows.
- After the owner's go-ahead:
  - `/dev-copilot:finalize`, LibKa0s first, then the standard and the addons;
  - push the v1.137.0 tag;
  - close LibKa0s#146–#150 and #152, and ItemSearch#14;
  - delete the run's branches, stashes and worktrees.
