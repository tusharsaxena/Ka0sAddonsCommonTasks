# Collection sweep 2026-12-08: final report

The run's inputs were `00_PLAN.md`, `01_SPEC.md`, `checkpoints.tsv`, `DECLINES.md`, `06_SMOKE_TESTS.md`,
`plan-data/exceptions/*.tsv`, `plan-data/m3-handoff.md`, `plan-data/m7-tasks.md` and
`bash plan-data/resume-state.sh`. Every repo's state below was read on 2026-12-09 after the M7 fixes, the census repairs and the final gates.

## 1. Outcome

The sweep audited and reviewed all 21 roster addons and LibKa0s. Discovery produced 444 verified findings
(6 high, 75 medium, 363 low), and the spec turned them into 483 items. `resume-state.sh` reports
**481/483 done**. The two items still open are ISS-LK126, which closes on GitHub after the merge, and
ISS-CT13, which the owner ruled untouched. The run released **LibKa0s v1.129.0**: it is merged, tagged
and pushed, and its release gate passed. It also wrote **standard v2.128.0** on the WowAddonStandards run
branch. M5 committed or excepted every addon finding in its scope. M6 re-vendored v1.129.0 into all 21
addons. Every addon branch passed an independent review. Nothing is merged except LibKa0s's
pre-authorized release, and no addon was version-bumped or tagged.
M7 closed out. The ISS-LK129 consumer census is restamped at v1.129.0. It failed its first two reviews: first
on a missed ItemSearch reader, evidence that was never copied out and a missing decline row, then on stale
evidence lines. It passed the third, after every library-internal citation was re-pinned and checked by
script (`plan-data/census-v1.129.0/check-evidence.py`: 448 citations, 0 failures). Final gates are green in
all 21 addons (`plan-data/final-gates-addons.tsv`). The GitHub comments and label housekeeping are done.
Only the closes wait for the merge (`plan-data/gh-plan.json`). **Nothing blocks finalize but the owner's
go-ahead.**

## 2. Per milestone

| Milestone | What landed | Evidence |
|---|---|---|
| M0 | The run branch `feat/2026-12-08-collection-sweep` was cut from `origin/master` in the 21 addons, LibKa0s, WowAddonStandards and Ka0sAddonsCommonTasks. `CS-00` committed the quirks catalogs that the 2026-12-07 harvest had left restamped to v2.127.0 but uncommitted, in all 21 addons. | `checkpoints.tsv` row M0; Ka0sAddonsCommonTasks `447dccf` |
| M1 | 22 audits and 22 reviews, one each per repo, against standard v2.127.0. 444 findings survived an independent collator (6 high, 75 medium, 363 low) and 31 were refuted. 12 issue designs. | Row M1; `CS-D-<repo>` commits; `docs/audits/2026-12-08/` and `docs/reviews/2026-12-08/` in each repo; `inputs/` |
| M2 | `01_SPEC.md`, `plan-data/items.tsv` (483 items: M3 44, M4 1, M5 398, M6 37, M7 3), the per-repo work lists and `resume-state.sh`. Owner rulings: CL-2 ratify, DW-5 require a click, CT#13 left untouched. | Row M2; `b481fb7`, `c07d338`, `a22fd5c` |
| M3 | LibKa0s v1.129.0. All 44 of 44 M3 items: the seven issues (#122, #127, #128, #130, #131, #132, #133), the 13 `LIB-*` changes, LKA-1 to LKA-25 and the release, LK-REL-129. The independent review passed with 2 nits, which were carried to M7. Release gate **PASS** in bundle `20261208-174215`: lint 0/0 in 483 files, 6187 tests passed with 0 failed and 4 skipped, max CCN 15. Perf is skipped because the repo has no `tests/perf.lua`, a standing hole and not a pass. A first release run, `20261208-173207`, failed with 5 functions over CCN 15; they were split in `06292add` and the gate was re-run. | Row M3; tag `v1.129.0` (annotated tag object `a47890cf`, pointing at `1e8cca11`); `--no-ff` merge `d0e4d093`; master, the tag and the run branch pushed; `plan-data/m3-handoff.md` |
| M4 | STD-128, standard v2.128.0: 12 findings routed to the standard, including DW-17 per the owner (an opt-in automatic send is not a player's act). `check-standard.sh` exits 0 over 2727 citations. | Row M4; WowAddonStandards `8c1f236`, review fixes `df3839f` and `14ac08b`, pushed |
| M5 | 398/398 M5 items were committed or excepted, with 38 exception rows. All 21 addons passed independent review (CT, CM and MM after a second repair), with `ka0s-review` notes. luacheck 0/0, and the suites are green on every client each repo's CLAUDE.md names. | Row M5; 21 pushed heads listed in the row |
| M6 | v1.129.0 re-vendored into all 21 addons, each with a `docs/revendor/2026-12-08-v1.129.0/` bundle. The mandated adoptions and the addon sides of the `LIB-*` items landed. The nine M5 exceptions deferred to the re-vendor were settled in `RV-*` commits. All 21 addons passed independent review (7 after a repair, RangeMaster after two). 271 adoption declines were collated into `DECLINES.md`, and one more exception row was added (IS-43). | Row M6; run `wf_ecdebac0-810`; Ka0sAddonsCommonTasks `6d0ef88`; 21 pushed heads listed in the row |
| M7 | ISS-LK129 census (passed review on its third repair), the two M3 nits, CL-18, the MM-6 nit, two LootHistory doc fixes, final gates in all 21 addons, `06_SMOKE_TESTS.md` (155 checks), 24 GitHub actions marked "now" executed (the in-scope issue comments plus the housekeeping), this report, the M7 checkpoint row. Every repo pushed. | Row M7; see below |

The M7 commits, each with its gate result:

- **LibKa0s** ISS-LK129, the census: `19ac4651`, then the repairs `4e3d8c6b` (every thin and zero row
  re-read; 59 verdict rows corrected, including ItemSearch's Recipes reader), `bb0e0b6c` (zero-row evidence
  re-read) and `a2dd4ea5` (every library-internal evidence line re-pinned, checked by script). The table:
  1312 exports, 438 consumed, 390 thin and 484 zero, with no row left unread. The two M3 review nits are
  `87d71a3b` (the RESULTS.md IconBrowser cell) and `cb7f1848` (CLAUDE.md sizes: Slash.lua 970, DebugLog.lua
  732). Gate: lint 0/0 in 483 files, and 6187 tests passed, 0 failed, 4 skipped. The final review passed
  (`ka0s-review` note on `a2dd4ea5`).
- **CharacterLedger** `4bdcdaf` CL-18. The lead ruled to accept the reset. `docs/schema.md` and the README
  FAQ now document the manual WTF rename. The review passed.
- **MultiMeters** `49ccb56`, the MM-6 nit: tests name the removed locale keys as plain literals. 2719 tests
  passed. The review passed.
- **LootHistory** `5f9d949d`, the M6 review NIT-1: README Credits names the export window's spreadsheet
  mark. The review passed. The lead then fixed the reviewer's out-of-brief observation in `9361b814`: the FAQ
  rows, `docs/browser.md` and `docs/module-map.md` now name the button "Export to <format>". The gate is green.

Final gates were run in all 21 addons after the M7 commits. Each has luacheck 0/0 and green suites on every
client its CLAUDE.md names, nothing over the cap (PrettyChat's generated `GlobalStrings.lua` is exempt by
rule) and a clean tree. Per-repo totals are in `plan-data/final-gates-addons.tsv`.

## 3. Per repo

These are the run-branch head and the number of commits since that repo's `plan-data/base.tsv` SHA. Every
working tree is clean, and every branch is level with origin.

| Repo | Run-branch head | Commits since base | Pushed? |
|---|---|---|---|
| AbsorbTracker | `4d0ac330` | 28 | yes |
| AuraMaster | `37fe8015` | 24 | yes |
| BankLedger | `e3800cdb` | 21 | yes |
| CombatTrail | `01493161` | 33 | yes |
| ConsumableMaster | `bab96cd7` | 32 | yes |
| DropWatcher | `34e715ac` | 20 | yes |
| ItemSearch | `b7cd4440` | 28 | yes |
| KickCD | `9423726e` | 24 | yes |
| LibKa0sSkinTester | `f5cfec29` | 26 | yes |
| LootHistory | `9361b814` | 33 | yes |
| MultiMeters | `49ccb564` | 27 | yes |
| OutfitterReborn | `3684bb55` | 21 | yes |
| PanelMaster | `97428523` | 22 | yes |
| PartyFrameEnhanced | `2f358d0d` | 22 | yes |
| PremadeGroupsFilterExtension | `9e6de566` | 28 | yes |
| PrettyChat | `35cb96e2` | 29 | yes |
| QuickComms | `2d76a8d6` | 23 | yes |
| RangeMaster | `d5e6035e` | 30 | yes |
| CharacterLedger | `4bdcdaf3` | 21 | yes |
| TradeCraft | `b79282a5` | 22 | yes |
| WhatGroup | `d99c04ff` | 24 | yes |
| **21 addons** | | **538** | |
| LibKa0s | `a2dd4ea5` | 48 (47 commits plus the merge `d0e4d093`). Master and the tag are at `d0e4d093`, so the branch is 6 ahead of master (the census and the nits). | yes |
| WowAddonStandards | `14ac08b9` | 3. Master is still `969d90b8`, at v2.127.0. | yes |
| Ka0sAddonsCommonTasks | the M7 checkpoint commit | 12 | yes |

## 4. Issues

| Issue | Status | Close |
|---|---|---|
| LibKa0s#122 Export | Built in v1.129.0 (ISS-LK122). Loot History adopted it on all five tabs (RV-LootHistory, unmerged). | Comment and close after the addon merge |
| LibKa0s#123, #124, #125 | Already closed when the run started | None |
| LibKa0s#126 | All 21 consumers re-vendored v1.129.0 (`RV-<addon>` commits, unmerged). This is the item `resume-state.sh` still shows as OPEN. | Close after the addon merge |
| LibKa0s#127 gapBelow | Shipped in v1.129.0. The addon sites are on unmerged branches. | After the merge |
| LibKa0s#128 peel | Library only. Merged and tagged. | May close now; the plan says after the merge |
| LibKa0s#129 census | Done on the post-release branch (`19ac4651`..`a2dd4ea5`); review passed. Commented. | After the LibKa0s branch merges |
| LibKa0s#130 adoption prompt | Library only. Merged and tagged. | May close now; the plan says after the merge |
| LibKa0s#131 place width | Shipped. AuraMaster adopted it (unmerged). | After the merge |
| LibKa0s#132 stopAt | Shipped. TradeCraft adopted it (unmerged). PremadeGroupsFilterExtension's adoption follows its RV commit. | After the merge |
| LibKa0s#133 function tooltip | Shipped. TradeCraft and ItemSearch adopted it (unmerged). | After the merge |
| CombatTrail#13 | Untouched, by owner ruling. What is owed is in §6. | No action this run |
| ItemSearch#8 Recipes | Done in M6: `IS-46 + ISS-IS8` commits `8a45acb`, `eee066f`, `36cb853`, `578572f`, `fd9be5b` | After the merge |
| ConsumableMaster#50 | Done: `bda0831`, `86087c5`, and `2f5c3c5` (ISS-CM50 + CM-1) | Close with attribution after the merge (CM-1) |
| ConsumableMaster#15 `/cm gc` | Done: `718553c`, `09f2e0b` | After the merge |
| ConsumableMaster#13 | Done: `cb9df9c` | After the merge |
| ConsumableMaster#12 | Done: `c8ac79a` | After the merge |

Every in-scope issue except CombatTrail#13 now carries a comment naming the work and its commits. The closes
(13, plus #129) run after the merge, from `plan-data/gh-plan.json`. RangeMaster#19 is already closed, because
`f22cf87` is on master.

## 5. Exceptions

The exception files hold 39 rows: 38 from M5 and 1 from M6. Every row is listed below. Sixteen of them
need nothing more, and they are listed last.

**GitHub housekeeping (11).** The executors were fenced from these GitHub writes. The lead carried them out in M7 on 2026-12-08 (labels, comments, the #4 retitle, and the #19 close). Left are CM-1's close of #50, which waits for the merge, and PFE-16, which waits on the owner's Forever check:

- ABT-22: relabel AbsorbTracker#26 from `state:will-not-do` to `state:done`.
- CT-24: relabel CombatTrail#2 from `state:triaged` to `state:done` (or `will-not-do`), and retitle #4 to
  name Combat Trail's Race mode.
- CM-1: close ConsumableMaster#50 with attribution. The code is done.
- KCD-19: relabel KickCD#38 to `state:done`.
- MM-15: relabel MultiMeters#60 to `state:done`.
- PCS-23: PrettyChat#8 already has a comment naming the Profiles page, so only the relabel is left:
  `state:will-not-do` to `state:done`.
- QCS-18: relabel QuickComms#16 to #20 from `state:untriaged` to `state:done`.
- QCS-5: comment on QuickComms#11 (row dropped in `d654976`, which is on the unmerged branch).
- RNG-19: close RangeMaster#19, citing `f22cf87`, and relabel #17 to `state:done`.
- PFE-16: close PartyFrameEnhanced#15 after the Forever check in §6.
- CL-18: the lead ruled to accept the reset in M7, documented in `4bdcdaf`, and the review passed. Nothing is
  left unless the owner wants the other choice.

**Release-time (8).** Each belongs to the next release run of that addon, and this run makes no release:

- CM-18
- IS-23 (the 0.1.0 release run and the band dispositions)
- LH-87 (the full battery bundle; the code is done)
- LKST-25 (the first release bundle)
- PM-033
- PFE-19 (the release run with its first "Preview and simulation data" section)
- RNG-2 (the `--release 0.1.0` record)
- WHG-15

**In-game (4).** Each needs the client:

- CL-12: CharacterLedger README screenshots, issue #13.
- CT-22: CombatTrail README screenshots.
- IS-43: the in-client `tooltipBlock` capture through `/dev-copilot:wow-perf-analysis`. The offline
  re-measure is committed.
- RNG-6: re-confirm RANGE-3, RANGE-7 and RANGE-10, which are recorded as "PASS (both clients)".

**Settled during the run, no action (16):**

- The re-vendor settled these, each in its `RV-*` commit:
  - AMS-8 (`8161703`)
  - BLS-15 (`46cd74c`)
  - CT-21 (`10c6dcf`)
  - CM-13 (`aa28073`)
  - DW-16 (`9d4526d`)
  - IS-37 (`71210c6`)
  - LKST-21 (`c7d3404`)
  - PFE-15 (`6770da2`)
  - RNG-17 (`91a1a84`)
- BLS-17: the fix was wrong as written, because it would change printed lines.
- CT-23 and IS-33: forward-only, so nothing is renamed.
- IS-34: no edit, by design (frozen stores).
- IS-26: not an exception. It was fixed in `fdf1dab`; the row exists only because of how the resume script
  parses the subject.
- LH-95: superseded by v2.128.0 clients-§3.
- MM-16: ARCHITECTURE.md accepted at 535 lines, because the three mandated registers cannot move.

## 6. The owner list (`01_SPEC.md` §7.3)

The item numbers are from `06_SMOKE_TESTS.md`.

- **CT#13: CombatTrail#13, buffs in the Used column.** Left untouched by owner ruling. What shipped on
  2026-11-25 is recorded in `inputs/issue-CT-13.md`. What is owed:
  - The CT-13-D seed questions: name the current-expansion Retail fight buffs for a new Retail seed run,
    and review the "needs owner review" rejections in the two `-buffs` bundles' `ANALYSIS.md`.
  - Smoke rows SM-CT-R34 to R39, items 146 to 151. R35 is event-gated on Retail.
  - Then CT-13-E: on a pass, move the issue to `state:done` and close it.
- **PFE-16.** On Forever, run FOREVER-4 (item 152; its row carries an earlier "passed, 2026-11-08" mark),
  then close PartyFrameEnhanced#15 as `state:done` citing `c3cf185` and `1e5c92a`.
- **ABT-17.** Re-run BAR-18 (item 2) and record `moved` or `stayed` for each Master scale change. If it
  stayed, delete the limitation. If it moved, design the fix.
- **IS-28.** Run IS-38 (item 51) on Forever. If it is blocked, apply the work list's fallback: insert only
  into a chat box that is already open. If it is clean, record the result in `docs/forever-quirks.md`.
- **LH-101.** Run the FOREVER-T5 probe in `LootHistory/docs/forever-probes.md` (item 153). No code changes
  until it is measured.
- **WHG-1 / S-01.** The `InCombatLockdown` guard shipped. Run COMBAT-15 (item 132), and record it if the
  client allows the drag in combat. S-01 as first written can only be seen on a build without the guard.
- **The smoke list.** `06_SMOKE_TESTS.md` has **155 checks**, and every Result line is empty:
  - 134 addon rows across the 21 addons;
  - 11 LibKa0s v1.129.0 checks, each played inside a named consumer;
  - 10 owner checks.

  Record each result in the addon's own `docs/smoke-tests.md`. S-EXP-3 and S-EXP-4 (items 154 and 155)
  decide whether release notes may promise Markdown or TSV export.
- **The `DECLINES.md` review.**
  - **What is in it:** 273 rows. There are 271 M6 re-vendor declines across the 21 addons, plus 2 census rows
    (LootHistory's Charts `paletteMap` and `paletteColor` host duplicates, ISS-LK129), plus 1 M5 row
    (MultiMeters header-mark state, MM-7).
  - **How it is organized:** the file opens with a count per library surface: Options 66, Widgets 34,
    test kit 25, DebugLog 20, Export 20, Core 19, Recipes 19, Sim 18, IconBrowser 17, Skin 16, Slash 13,
    Feed 2, ForeverDB 2 and Charts 2. Then comes one table per addon.
  - **What can be skimmed:** most rows are "no site here", where the addon has nothing the surface could
    serve. They are recorded only because the command records every candidate.
  - **What to read closely:** rows that cite a different contract, a scope ruling or a cost. Examples are
    the Export declines in BankLedger, where a byte-tested CSV modal would be swapped for a whole module,
    and MultiMeters, where the send-to-chat path has no library counterpart.
  - **Where the detail is:** each addon's `docs/revendor/2026-12-08-v1.129.0/` bundle has the full
    candidate analysis.
  - **Reopening a decline:** adopt that surface in that addon. Do not file a GitHub issue.

## 7. Merge order for finalize

Do this only after the owner's go-ahead.

1. **WowAddonStandards first.** The tagged LibKa0s v1.129.0 README names standard v2.128.0, which exists
   only on this branch (`14ac08b9`). Master is still at v2.127.0.
2. **LibKa0s's post-release branch:** `feat/2026-12-08-collection-sweep`, 6 commits on top of master
   `d0e4d093` (the census and the two nits). These are docs only, so no tag is needed.
3. **The 21 addons and Ka0sAddonsCommonTasks.** All are pushed and reviewed.

Then run the GitHub plan's after-merge closes, and delete every run branch, stash and worktree.

## 8. Owed upstream

The dev-copilot plugin's `wow-revendor-libka0s` skill still says declines are filed as GitHub issues. It
should gain the option that LibKa0s took for LKA-1: when the owner directs it, collate declines in a run
register, and keep issues as the default. This report flags it and does not change the plugin.
