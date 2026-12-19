# NPC Search (ItemSearch#10): execution record

Built 2026-12-18. Branch `feat/2026-12-18-npc-search` in LibKa0s, ItemSearch and this repo, all pushed. Nothing is merged. The v1.136.0 tag is **local only**. Item Search's version is not bumped.

## Crash and resume

The first run (workflow `wf_ee8b17db-f30`) finished NS-LK-01 and NS-LK-REL. It stopped mid NS-IS-00 when the owner's PC crashed: the re-vendor was in the tree, uncommitted, and the gate was running. A new session read `resume-state.sh` and checked the vendored payload against the v1.136.0 tag (identical, apart from `media/sounds/callout`, which Item Search has never carried). It relaunched from NS-IS-00 as `wf_13bcdd78-38d`, whose builder finished and committed the crashed work instead of redoing it.

## Items

| Id | Repo | Commit(s) | Notes |
|---|---|---|---|
| NS-PLAN | CommonTasks | 225c2f6 | bundle |
| NS-LK-01 | LibKa0s | 30d203be | ForeverDBCreatures 1, ForeverDB 7, kit 77 |
| NS-LK-REL | LibKa0s | 290b2484, 5784a3c9 | v1.136.0 release block and release record |
| NS-IS-00 | ItemSearch | 13cfcc8 | re-vendor v1.136.0, delta bundle `docs/revendor/2026-12-18-v1.136.0/` |
| NS-IS-01 | ItemSearch | 396282d | creature model (pure) and cache |
| NS-IS-02 | ItemSearch | 8f28156 | creature tooltip block (Unit hook) |
| NS-IS-03 | ItemSearch | ff64e60 | window as one browser |
| NS-IS-04 | ItemSearch | 311104a | creature tabs and quest view |
| NS-IS-05 + NS-IS-06 | ItemSearch | bb92f0a | Creatures settings page, `/is npc`, test mode, diagnostics, perf |
| NS-IS-07 | ItemSearch | 1a722d8 | docs |
| NS-REV | LibKa0s | 0f8475b6 | the 7.1 docs' vendor field mapping corrected (v1.136.0 tag moved here; no payload change, so no re-vendor) |
| NS-REV | ItemSearch | 18af11f, 6b65d02, 53fefe1 | review fixes (below) |
| NS-REC | CommonTasks | this commit | record and smoke sheet |

## Review (NS-REV)

Independent reviewers read both branches. Their findings are recorded as `refs/notes/ka0s-review` notes on each head, pushed.

- **LibKa0s, important: VendorItems reads `vendx.s` as the stack.** Refuted against the installed ForeverDB data and collector: `s` is the purchase stack. The real defect is the older ItemSources `vendorInfo` (minor 5), which reads `s` as stock. Filed as **LibKa0s#146** (high: it affects TradeCraft's vendor classification).
- **LibKa0s, minor: no offline perf scenario for the index builds.** Item Search's `npcIndexBuild` scenario measures it. The library's own scenario is filed as **LibKa0s#147**.
- **ItemSearch, important: a creature hover could rebuild every index after a ForeverDB_Full load.** Fixed in 18af11f: the hover never prepares, and the build runs the next frame.
- **ItemSearch, important: on Forever, a quest under a collapsed log header could read as not in your log.** Fixed in 18af11f: the log set only answers yes, and anything else falls back to `Compat.QuestInLog`.
- **ItemSearch, minor: trainer counts went stale after learning spells.** Fixed by the lead in 53fefe1: `SPELLS_CHANGED` now moves the verdict generation.
- **ItemSearch, minor: two TOC lines without LOAD-BEARING notes.** Fixed by the lead in 53fefe1.
- **NS-IS-07's open question: the next-frame index build used a bare `C_Timer.After(0)`, so it could run after a stand-down.** Fixed by the lead in 6b65d02: it is now a `NewTimer` handle that the stand-down cancels (IS-26). The test was red first.

## Gates at the pushed heads

- **LibKa0s 0f8475b6:** `lua tests/run.lua` 6486 passed, 0 failed, 4 skipped; luacheck 0/0 in 509 files.
- **ItemSearch 53fefe1:** `KA0S_KIT_CLIENT=forever lua tests/run.lua` 689 passed, 0 failed, 1 skipped, both serially and with `--jobs auto`; luacheck 0/0 in 130 files; no authored file over 1500 lines. README badge 689/689; `docs/test-cases.md` regenerated.

## Calls the builders made (for the owner to know)

- The creature block shows only when the item tooltip block is on as well (`tooltip.enabled` and `creatures.enabled`). This keeps "everything off" meaning that ForeverDB never loads. **Open question for the owner:** should the creature block work with the item block switched off?
- "Available" quests check only the minimum level, not prerequisites: ForeverDB's two prerequisite lists do not say whether they mean all or any.
- Repeatable quests are grouped one row per title and sorted last, apart from one in your log, which sorts with the in-log quests.
- The quest view is three tabs (Start and end, Objectives, Rewards) in the window's own table, not the mockup's stacked sections.
- An item objective's row names its most likely dropper; every dropper is listed in the row's tooltip.
- Hostile or Friendly comes from ForeverDB's `nfac`; a creature `nfac` does not name shows as Hostile.
- The Creatures settings page is a separate page with three tabs (General, Contents, Item Search window).
- The `itemSearchTipCold` perf ceiling rose from 25612 to 26068 bytes. The 264 bytes added by the v1.136.0 re-vendor had pushed it over before this run's code; the builder traced this commit by commit.
- No CHANGELOG section: the standard forbids a root CHANGELOG in an addon. The README Version History gets its row at the next release.

## Owed

- **Owner smoke:** 40 checks, listed in `06_SMOKE_TESTS.md`.
- **On the owner's go-ahead:** merge the three branches (`/dev-copilot:finalize`, LibKa0s first), push the v1.136.0 tag, close ItemSearch#10, and comment on LibKa0s#144 that the creature members shipped.
- **Follow-ups filed:** LibKa0s#146, LibKa0s#147. Also LibKa0s#145 (the hi-res showcase GIF), which the owner asked for during the run.

## Finalized (2026-12-19)

- The owner gave the go-ahead to merge ("it's fine for now") after the round-6 log (18:56, Forever 1.60.1).
- LibKa0s merged to master (d64e8efb), tag v1.136.0 pushed. ItemSearch merged to master (4129cdb). The feature branches were deleted locally and on origin.
- The merged trees are identical to the gated heads: LibKa0s 92169fc9 (6518/0/4) and ItemSearch 880e433 (803/0/1, luacheck 0/0, perf exit 0).
- **Smoke left unmarked:** the owner merged with NS-PERF-5..20, NS-WD-1..14 and WH-1..8 still blank. They are not marked passed here.
- Ctrl-Alt-W as a default key (the ARCHITECTURE deviation row): accepted with the merge.
- Follow-ups carried into the next run: LibKa0s#146-#150, #152 and ItemSearch#14.
