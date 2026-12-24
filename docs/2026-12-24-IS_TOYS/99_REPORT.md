# Toys in Item Search's Still need: execution record

Run under `00_PLAN.md`, branch `feat/2026-12-24-is-toys` in Ka0sAddonsCommonTasks, LibKa0s and ItemSearch.
Workflow run `wf_552eb346-a2e`: two builders in sequence, two independent reviews, one adversarial verify
pass, and one fix pass.

## Commits

| Item | Repo | Commit | What |
|---|---|---|---|
| TOY-PLAN | Ka0sAddonsCommonTasks | 541750f | The plan |
| LK-TOY-1 | LibKa0s | efb3c099 | `ForeverDB.IsToy` (ForeverDB minor 11), plus the world-to-map peel to `ForeverDBSpots.lua` (version key 11.4.3.1) |
| LK-TOY-REL | LibKa0s | e26471e9 + 93ce128f | v1.141.0 prep; then the release record (bundle `docs/automated-tests/20261224-124253/`, ANALYSIS, RESULTS row, release-notes lines) |
| IS-TOY-1 | ItemSearch | 2bf64d4 | Re-vendor LibKa0s v1.141.0, an `IsToy` stand-in in core/ForeverDBSetup.lua, re-vendor bundle `docs/revendor/2026-12-24-v1.141.0/` |
| IS-TOY-2 | ItemSearch | 6ed1f17 | Still need judges toys too: `IsToy` is asked at the static build, the verdict engine decides lack; smoke NS-SN-7..9 |
| TOY-REV | — | none | One finding, TOY-R1, confirmed. Recorded here and not committed (see below) |

**TOY-R1, an id mapping.** 93ce128f's subject starts `LK-TOY-REC:`, which is not an id in the plan.
It is the record half of LK-TOY-REL, as `docs/releasing.md` splits a release: LK-TOY-REL = e26471e9 (prep) +
93ce128f (record). Proof: `git -C ../LibKa0s log --format='%h %s' master..feat/2026-12-24-is-toys | grep -E
'^(e26471e9|93ce128f) '`. Renaming the commit would need an amend or rebase. Adding a commit would push the
release record off HEAD, where the tag is cut. So it is recorded here.

## Builder calls the owner should know about

- **The ForeverDB.lua peel.** That file's size ruling (RESULTS.md, re-ruled 2026-12-21 at 1452 lines) said the
  next added line must first move the world-to-map section out. `WorldToMap` and `Spots` now live, unchanged,
  in the new `LibKa0s/ForeverDBSpots.lua`, listed in `LibKa0sForever.xml`. ForeverDB.lua went from 1452 to 1201
  lines. Item Search loads the library through that XML, so it needed no loader change. A host that loads
  library files by name would have to add the new file at its own re-vendor.
- **Test mode shows no toy.** Its canned reader has no `IsToy`. Toys get no world-drop rule: they are
  listed at any chance, like pets and mounts.
- **Lack is the verdict engine's call** (the owner's ruling). If `C_ToyBox.GetToyInfo` does not answer on WoW
  Forever, no toy ever shows. NS-SN-9 is the in-game check for that.

## TOY-CHK, the lead's checkpoint (2026-12-24 13:45)

- **LibKa0s at 93ce128f:**
  - 7140 passed / 0 failed / 4 skipped, both by default and with `KA0S_KIT_CLIENT=forever` (16 shards).
  - luacheck 0/0 in 574 files.
  - The release battery bundle reported perf 55/55.
  - The lead's own `tests/perf.lua` runs came out "2 over" on time only (memory well within budget). The
    overs rotated between recipes, export and icon-browser scenarios that this change does not touch. An
    export of `master`, run the same way, gave the same "2 over" twice. That is machine noise, not this
    change.
- **ItemSearch at 6ed1f17:**
  - 970 passed / 0 failed / 3 skipped, serial and with `--jobs auto`. Two of the skips are the vendor-sync
    cases that wait for the v1.141.0 tag.
  - luacheck 0/0 in 156 files; perf exit 0.
  - test-cases.md equal to `--list`.
  - Drift against `../LibKa0s` is clean for libs/ and tests/_kit; CRLF throughout.
- Branches pushed in all three repos.
- **Owed:**
  - the owner's in-game checks NS-SN-7..9;
  - the go-ahead to merge and to tag v1.141.0 on 93ce128f and push the tag.

## Finalize

- The owner gave the go-ahead on 2026-12-24 ("yes go ahead"): merge, tag v1.141.0, push, delete branches.
- **LibKa0s:**
  - merged `--no-ff` at 6713e5fb;
  - gate re-run on the merge: 7140 / 0 / 4, luacheck 0/0;
  - tag v1.141.0 cut on 93ce128f;
  - master and tag pushed.
- **ItemSearch:**
  - merged `--no-ff` at e87a69e;
  - gate re-run with the tag present: 972 / 0 / 1, serial and with `--jobs auto`; the vendor-sync cases pass
    and match the 972 badge;
  - luacheck 0/0, perf exit 0;
  - master pushed.
- **Ka0sAddonsCommonTasks:** merged with this record.
- `feat/2026-12-24-is-toys` deleted locally and on origin in all three repos. The run made no stashes or
  worktrees.
- No addon version bump and no addon tag.
- **Still owed:**
  - the owner's in-game checks NS-SN-7..9, with Result lines blank in ItemSearch `docs/smoke-tests.md`;
  - re-vendoring v1.141.0 into the other 20 addons at the next collection-wide re-vendor (owner ruling).
