# Execution plan

The manifest is `plan-data/items.tsv`. An item is done when its repo has a commit whose subject starts `<ID>: `. `plan-data/resume-state.sh` computes progress from git.

## Rules for every builder

- **Where to work.** Build in the live checkout `../<Repo>`; the game loads these folders, so use no worktrees. Use branch `feat/2026-12-21-is-redesign-lk140`, created from `master` if it is missing.
- **Gate.** Each repo's own `CLAUDE.md` gate runs before each commit:
  - `~/.claude/dev-copilot/bin/ka0s-bounded lua tests/run.lua` (`KA0S_KIT_CLIENT=forever` for a Forever-only addon; both profiles where the repo says dual-client);
  - `~/.claude/dev-copilot/bin/ka0s-bounded luacheck .` at 0/0;
  - the 1500-line cap;
  - `tests/perf.lua` exits 0 where it exists.
- **Tests first.** Write a characterization or failing test before every behaviour change.
- **Vendored code.**
  - Never edit an addon's `libs/` or `tests/_kit/` by hand. Fix library defects in LibKa0s and re-vendor.
  - Never copy ForeverDB or QuestieDB data into a repo; it is GPL. Fixtures are invented.
- **Line endings.** Files are CRLF where the repo is. After committing a new file, `rm` it and `git checkout --` it before the eol test.
- **Smoke rows** go in the addon's `docs/smoke-tests.md` with the Result left blank.
- **Commits.**
  - Subjects start `<ID>: `.
  - Bodies end with the session trailers.
  - No pushes, merges, pushed tags, version bumps or GitHub writes. The lead pushes at checkpoints.
- **Budgets** (owner, 2026-12-19, still in force):
  - a frame of at most 16 ms after first open;
  - a first open of at most 50 ms;
  - transitions of at most 16 ms;
  - at most 5 ms per stepped step.

## M1 — LibKa0s v1.138.0 (sequential, one repo), with the standard and dev-copilot in parallel

LibKa0s items, in this order:

| ID | Work |
|---|---|
| IR-LK-ICON | The icon-crop API and 0.08 everywhere in the library (`03_SPEC.md` §1.1). |
| IR-LK-140 | Header title bounding (#140). |
| IR-LK-143 | #143 items 2 and 3. Item 1 is an exception. |
| IR-LK-142 | TooltipBlock: several rules, the role table, the heading band (#142). |
| IR-LK-141 | Shared waypoint adapter, Resolve, settings row, chat line, migration helper (#141). |
| IR-LK-153 | `LibKa0sForever.xml` split, `vendor_sync` declaration, prune support (#153). |
| IR-LK-154 | Stepped RunDiagnostics (#154). |
| IR-LK-155 | `WithdrawLoad`, FullStatus "failed" (#155). |
| IR-LK-156 | Stepped item-name index, index-ready status (#156). |
| IR-LK-157 | `ItemSources` kinds, `ItemSourceCounts` (#157). |
| IR-LK-158 | Stepped Recipes index (#158). |
| IR-LK-159 | Stepped export job and ExportWindow (#159). |
| IR-LK-160 | Options: kept bodies on every switch, above-the-fold first (#160). |
| IR-LK-161 | Pooled reorder list, `IsDragging()` (#161). |
| IR-LK-162 | `W.VirtualBand` (#162). |
| IR-LK-REV | Independent review (three lenses) and adversarial fixes, with notes. |
| IR-LK-REL | v1.138.0: CHANGELOG, docs/api, manifests, README counts, a release record with a RESULTS row, and a **local** annotated tag. |

Each item carries its tests, a perf scenario where it touches a budget, its docs/api page and a minor bump.

Parallel to M1:

| ID | Work |
|---|---|
| IR-STD | WowAddonStandards: skinning-§11 and anti-pattern #140; library-stack (the `LibKa0sForever.xml` opt-in and the `LibKa0s forever:` declaration); the TooltipBlock roles SHOULD; playbooks, the context pack, CHANGELOG; v2.137.0 with no tag. |
| IR-STD-REV | Review and fixes for the standard. |
| IR-DC-153 | dev-copilot `wow-revendor-libka0s`: read `LibKa0s forever:` and prune or keep the Forever files and the TOC line; plugin version 2.32.0, with no tag. The owner updates the plugin before M3 runs re-vendors that need it. The M3 agents copy by the skill's documented steps, so they apply the rule by hand if the installed plugin is older. |

**Checkpoint M1.**
- Run the LibKa0s gate on both profiles: luacheck 0/0, the seeds tests and perf exit 0.
- Run the standard's own checks.
- Push the three branches and their review notes.
- Add a row to `checkpoints.tsv`.

## M2 — Item Search redesign (ItemSearch, sequential)

| ID | Work |
|---|---|
| IR-RV-ItemSearch | Re-vendor v1.138.0 with `LibKa0s forever: yes`, and the standards reference v2.137.0. |
| IR-IS-T1 | Quest marks (§2.1). |
| IR-IS-T2 | Verbs and progress, `Compat.QuestObjectives` (§2.2). |
| IR-IS-T3 | Item icons with verdict edges on drops and Still need (§2.3). |
| IR-IS-T4 | Worth at the best of vendor and auction (§2.4). |
| IR-IS-T5 | TooltipBlock roles and rules adopted (§2.5). |
| IR-IS-W1 | Window size (§3.1). |
| IR-IS-W2 | Search tabs, per-tab search, "Indexing…" (§3.2). |
| IR-IS-W3 | The verdict box for every item and the NPC drop row (§3.3). |
| IR-IS-W4 | NPC Drops: Value column, flex weights, pin last (§3.4). |
| IR-IS-W5 | Column grammar for every tab, the header line, pins (§3.5). |
| IR-IS-W6 | Lazy tabs with counts first (§3.6). |
| IR-IS-ADOPT | #141 shared waypoints (with the settings migration), #155 withdraw, #161 reorder list, icon crop sites (§1.4), #160 check. |
| IR-IS-REV | Review with three lenses (behaviour, standards/tests, UX against the canvas), then fixes. |

## M3 — Rollout to the other 20 roster addons (one pipeline per addon)

`IR-RV-<Addon>`:
- re-vendor v1.138.0, with `LibKa0s forever: yes` for TradeCraft and `no` elsewhere;
- the standards reference v2.137.0;
- fix only what the new library breaks.

`IR-R-<Addon>`, one commit per sub-step:
1. Move the icon crop sites to the library and add the zoom floor (§1.4).
2. The addon's adoptions from the matrix below.
3. Docs and smoke rows.

Then review and fixes (`IR-R-<Addon>: review fixes`).

Adoption matrix (every addon also gets #140 and #160 through the library; check its suites):

| Addon | Adopts |
|---|---|
| CharacterLedger | #140: drop the R8-CL1 workaround. #141: shared list and migration; keeps the native pin. #142: roles. #161: BoxList. #162: the band for its Window. |
| TradeCraft | #141. #142. #153 (yes). #155: withdraw. #158: consumer check. #161. |
| LootHistory | #142. #159: stepped export. #161. |
| BankLedger | #159: move onto ExportWindow and drop its own CSVJob. |
| MultiMeters | #159: move onto ExportWindow. #161. #154: drop its deviation. |
| DropWatcher | #162: VirtualBand replaces WindowSpan. |
| KickCD | #161: `IsDragging()` replaces `.dragging`. |
| ConsumableMaster | #161 (five sites). #154: drop its deviation. |
| QuickComms, RangeMaster | #161. |
| PanelMaster, PremadeGroupsFilterExtension, PrettyChat | #154: check. |
| AbsorbTracker | #154: opt in, or keep the recorded deviation. |
| CombatTrail | Its `.dragging` test moves to `IsDragging()`. |
| AuraMaster, PartyFrameEnhanced | #160: drop the deviations it now satisfies. |
| LibKa0sSkinTester, OutfitterReborn, WhatGroup | Re-vendor and icons only. |

**Checkpoint M3.** Every repo's gate is green and its review is done. Push the branches and notes, and add a `checkpoints.tsv` row.

## M4 — Record

IR-REC: write `06_SMOKE_TESTS.md`, gathered from every repo's new smoke rows plus the library rows, and `M3_ROLLOUT_RECORD.md`. Also a CSV copy of the smoke sheet at `Documents/Ka0sPendingSmoke-2026-12-21-IS-REDESIGN.csv`.

## M5 — Finalize (owner's go-ahead only)

- Run `/dev-copilot:finalize`: LibKa0s first, then the standard, dev-copilot, the addons and this repo.
- Push the v1.138.0 tag.
- Close LibKa0s #140, #141, #142, #143, #153, #154, #155, #156, #157, #158, #159, #160, #161 and #162, with the smoke evidence.
- Delete the branches.
