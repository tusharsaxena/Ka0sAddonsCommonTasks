# Execution plan

> **For agentic workers:** driven by dynamic workflows (section 3). **Git records progress**, never a ticked box.

**Goal:** close ten issues with one LibKa0s release, one re-vendor of 22 addons and a few addon changes.
**Spec:** `03_SPEC.md`. **Manifest:** `plan-data/items.tsv`.

## 1. Global constraints

- Branch `feat/2026-12-29-issue-batch-2` in every repo, cut from an up-to-date `master` in the main checkout. The game loads these folders, so
  nothing is built in a side worktree the owner would have to test from, and a branch is never switched back to `master` during the run.
- Before the first commit in a repo: `git fetch`, clean tree, no other session's branch.
- One commit per item, subject `<ID>: <what changed>`, with the session's trailers. Two items in one commit: `<ID> + <ID>: ...`. Early
  commits of an item read `<ID> (1 of 2): ...`; only `<ID>: ` counts as done.
- Test first. Every item ends on its repo's green gate as its `CLAUDE.md` gives it, on both clients where the addon ships for both.
- New addon files are CRLF. Existing files keep their line endings.
- Everything works on Retail and WoW Forever from one codebase.
- Smoke Results are never filled in by the run. A row whose expectation changed has its Result cleared.
- No version bump, release, pushed tag, closed issue or merge before the owner's go-ahead. Explained byte, API and frame ceilings may be
  re-pinned (measured plus 2%, with a comment, and reported); time budgets may not.
- Agents never push, never write to GitHub, never message the owner. The lead pushes at checkpoints.

## 2. Order

| Milestone | Items | May start | Checkpoint |
|---|---|---|---|
| M1 | LK-*, LH-DEF, LH-TIP, LH-62, DW-28, RM-24, SM-22 | now; LK items in order, one tree; other repos beside them | gates green, reviews clean, tag local, pushed |
| M2 | R2-* | after LK-REL and the repo's own M1 items; R2-DW first as the pilot | gates green, payload equal to the tag, pushed |
| M3 | REC-01, smoke, merge | after M2 | the owner's word |

## 3. How items are run

A builder agent per item group, one at a time per repo; then a fresh reviewer who reads the diff against the spec and tries to break it; then a
fixer for what the reviewer confirmed. At most five repos run suites at once. A question only the owner can answer stops that item, not the run.

## 4. Checkpoint

`resume-state.sh <M>` shows nothing open and no dirty tree; the lead reruns the gates; feature branches pushed; a row in `checkpoints.tsv`.

## 5. Finish

1. REC-01: every new or cleared smoke row in `06_SMOKE_TESTS.md`, Results blank.
2. **Stop.** The owner runs the smoke tests and says whether to merge.
3. Merge `--no-ff` in dependency order: WowAddonStandards if touched, LibKa0s and its tag, addons, this repo. Build each merge without checking out the old
   `master`, because a reload in that moment loads the old files (it happened on 2026-12-29).
4. Close the ten issues with a short note each. Delete every branch, stash and worktree this run made, local and remote.

## 6. Review focus

1. A real tier token no longer seen as one after LK-27 (Qiraji and Zul'Gurub set pieces on WoW Forever).
2. A debug line lost for good because `DebugOnce` ran while logging was off (LK-175).
3. A pooled chance over 100%, or one that disagrees with "N of M" beside it (LK-177).
4. ForeverDB missing, older than `GetGatherNode`, or answering a kind and no skill (LK-176).
5. A tooltip that names a window the addon does not open, or misses one it does (R2-*).
