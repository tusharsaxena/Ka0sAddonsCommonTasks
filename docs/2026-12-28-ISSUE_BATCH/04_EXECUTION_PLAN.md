# 2026-12-28 issue batch: execution plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:subagent-driven-development, driven here by dynamic workflows
> (§3). Steps in `tasks/*.md` use checkboxes for reading order only; **git records progress**, never a ticked box.

**Goal:** close twelve issues with one LibKa0s release, one re-vendor of 22 addons, and the addon work on top, and close a thirteenth unbuilt.

**Architecture:** shared code first (M1), one sweep that brings every addon onto it while the addon features land (M2), then the two
large Loot History features in one repo, in sequence (M3, M4), then the owner's smoke run and the merge (M5).

**Tech stack:** Lua 5.1 addons for Retail and WoW Forever, LibKa0s with its headless test kit, the Ka0s WoW Addon Standard.

**Spec:** `03_SPEC.md`. **Manifest:** `plan-data/items.tsv`. **Tasks:** `tasks/`.

## 1. Global constraints

- Branch `feat/2026-12-28-issue-batch` in every repo, cut from an up-to-date `master` **when work there starts**, in the main checkout (the game loads it). Never in a side worktree the owner would have to test from.
- Before the first commit in a repo: `git fetch`, then check for a dirty tree or unmerged branches from other sessions. If another session is on it, wait and work elsewhere.
- One commit per item, subject `<ID>: <what changed>`, with the session's attribution trailers. Two items in one commit: `<ID> + <ID>: ...`.
- Each item ends on its repo's green gate. Suites may run side by side in different repos, at most four at a time.
- Written files land LF: new addon files are committed, then removed and checked out again so the line-ending test passes.
- Smoke Results are never filled in by the run.
- No addon version bump or release. No tag is pushed before the merge. No GitHub issue is closed before the merge.
- Bulk GitHub writes are spaced out.

## 2. Milestones and order

| Milestone | Items | May start | Checkpoint |
|---|---|---|---|
| M1 | WS-01, LK-* | on the go-ahead | LibKa0s green, release record written, tag local, both repos pushed |
| M2 | RV-* (all but LH), SM, TC, DW, CT, BL, BW, MM | RV-* after LK-REL | every repo green, `libs/LibKa0s` and `tests/_kit` equal to the tag, pushed |
| M3 | LH-01 to LH-17, RV-LH | LH-01 and LH-03 on the go-ahead | Loot History green, perf budgets met or the overrun explained, pushed |
| M4 | LH-20 to LH-27 | after LH-17 | the same |
| M5 | REC-01, WS-02, owner's smoke, merge | after M2 and M4 | see §5 |

Lanes: LibKa0s works through its items in the order of `tasks/L1` and `tasks/L2` (one working tree, so one item at a time; #168 before #167).
Loot History starts beside it with the items that need nothing from the library. After LK-REL, all other repos run in parallel.

## 3. How each item is run

1. **Build:** one agent, given the item's section, the spec sections it names, and the repo's `CLAUDE.md`. Test first, then code, docs, smoke rows, gate, commit.
2. **Review:** a second agent reads the diff against the spec and tries to break it. Findings go back to a fixer; the verdict is a `refs/notes/ka0s-review` note on the item's last commit.
3. Small items of one repo may share one review. One agent at a time per repo, in the order of its task file.
   An item with several commits marks the early ones `<ID> (1 of 2): ...`; only `<ID>: ...` counts as done.
4. Agents never push `master`, never write to GitHub, and never message the owner. The lead pushes at checkpoints.
5. A question only the owner can answer stops that item, not the run; it goes in the next status report.

## 4. Checkpoint, at the end of each milestone

- [ ] `resume-state.sh <M>` shows no open item and no dirty tree.
- [ ] The full gate is green in every repo touched, run fresh by the lead.
- [ ] Every item has a review note.
- [ ] Feature branches and `refs/notes/ka0s-review` pushed; heads verified on the remote.
- [ ] A row in `checkpoints.tsv`: date, milestone, test totals, heads. Committed and pushed here.

**Pairs that ship together.** RV-BL with BL-171, and RV-LH with LH-16: between the two, Tool window scale does nothing to the export window. SM-21A with SM-21B. Do not push or hand over one without the other.

## 5. Finish (M5)

- [ ] REC-01 collects every new or changed smoke row in `06_SMOKE_TESTS.md`, Results blank.
- [ ] Merge the latest `master` into each branch, rerun the gates.
- [ ] **Stop. The owner runs the smoke tests and says whether to merge.**
- [ ] On the go-ahead: `/dev-copilot:finalize` in dependency order (WowAddonStandards, LibKa0s and its tag, addons, this repo). `--no-ff`.
- [ ] Close the twelve built issues with a short note each; close SearchMaster#12 with the counts (text at the end of `tasks/L3`). File the follow-ups in §7.
- [ ] Delete every branch, stash and worktree this run created, local and remote. List any that were not ours and leave them.

## 6. Review focus

What the tests cannot settle and is most likely to bite a player. Each line is a check the reviewer and the smoke run must look at.

1. **Own mail that is returned or expires** (LH-05): shows as profit when it comes back. Recorded as a known limitation.
2. **A warband balance that reads 0 past both reads** (LH-03): a false close would show as a large loss, then a gain.
3. **Zone names that are empty or change several times on a loading screen or a border** (LH-23, LH-24): a session could split or pause wrongly.
4. **EllesmereUI's tracker changes its private fields, or covers its rows in combat** (SM-20A): the key then finds no quest. The tests use invented frames.
5. **A stale or half-written saved index after a crash, a ForeverDB update, or another addon loading ForeverDB_Full first** (LK-19D, SM-19B): it must rebuild, never answer wrongly.

## 7. Follow-ups to file at the end, not built here

- Drop Watcher: 35 class-locked quest items are judged as tier tokens.
- TradeCraft: trainer lines from the shared ForeverDB data.
- LibKa0s: node kinds from ForeverDB's `gnode`, once it lacks no known node.
