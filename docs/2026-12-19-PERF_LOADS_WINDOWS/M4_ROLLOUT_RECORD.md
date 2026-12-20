# M4 rollout record: LibKa0s v1.137.0 and standard v2.136.0 in the 21 addons

Execution record for milestone M4 of this bundle (workflow `wf_c99ce65e-046`, script
`plan-data/m4-rollout.workflow.js`). It covers the manifest items `PL-RV-<Addon>`, `PL-R-<Addon>`,
`PL-IS-14` and `PL-TC-146`, and each addon's independent review and fix step. Written 2026-12-20.
The plan files are not edited; later developments go in `RESUME.md`, `plan-data/checkpoints.tsv` or
this record.

## State at the time of writing

- All 21 roster addons are on `feat/2026-12-19-perf-loads-windows` with a clean tree. Each has its
  `PL-RV-<Addon>` pair (re-vendor LibKa0s v1.137.0, standards reference v2.136.0), its `PL-R-<Addon>`
  commits ending in `docs and smoke rows` and `review fixes (n confirmed of m)`, and a
  `refs/notes/ka0s-review` note on the review-fix commit.
- Nothing in M4 was pushed, merged, tagged or version-bumped. No addon branch has an upstream yet.
  No GitHub issue was written or closed.
- LibKa0s `v1.137.0` is a **local** tag at `3a37d229` (PL-LK-R2's release record), not on origin.
- Review totals: 95 findings over the 21 addons (duplicates counted, as the commit subjects count
  them). 89 confirmed, each fixed with a test that failed first or recorded where the fix is a
  doc or ceiling change. Not confirmed: BankLedger F6 and DropWatcher F8 (perf flakes that needed
  load above the core count), CharacterLedger F2 (not a defect), TradeCraft's Classify.lua:196 (the
  handlers are unregistered while stood down), MultiMeters F5 (plausible, not provable offline,
  recorded as a risk) and LibKa0sSkinTester F3 (partly: the stale comment and doc fixed, the client
  overrun not constructible offline).
- Gate figures below are the agents' own runs at the review-fix commit, serial unless noted. The
  lead re-runs every gate at the checkpoint before pushing.

## Owed by the lead

1. **Checkpoint M4.** Re-run each addon's green gate (`ka0s-bounded lua tests/run.lua` on the
   clients the addon ships for, `ka0s-bounded luacheck .`, `ka0s-bounded lua tests/perf.lua`, the
   1500-line cap). Then push all 21 `feat/2026-12-19-perf-loads-windows` branches with their
   `refs/notes/ka0s-review` notes, plus this repo's branch, and append the `PL-M4` row to
   `plan-data/checkpoints.tsv` with the test totals and the pushed heads. Push needs the owner's
   authorization.
2. **Owner smoke.** `06_SMOKE_TESTS.md`: LibKa0s LK-SK-WATCH and LK-SB-FLUSH (each on both clients),
   185 addon smoke rows and 109 per-window [TIMING] checks, on Retail and Forever as each addon's clients allow. Results
   are blank. Nothing may be marked passed except by the owner.
3. **Finalize** after the smoke passes and the owner gives the go-ahead (`/dev-copilot:finalize`):
   merge `--no-ff` in dependency order (LibKa0s, WowAddonStandards, the 21 addons, this repo), push,
   delete the branches. No version bump and no addon tag unless the owner asks.
4. **Push the LibKa0s `v1.137.0` tag** (local at `3a37d229`). The owner's go-ahead is needed first.
   The standard's v2.136.0 tag is also the owner's call.
5. **Close the issues** once merged and smoked: LibKa0s#146, #147, #148, #149, #150 and #152, and
   ItemSearch#14. ItemSearch#14 is closed as done or as "not ours" depending on smoke IS-57's A/B;
   it stays open until then.
6. **File the follow-ups** listed below as GitHub issues (this run made no GitHub writes). Space the
   writes out.

## Library follow-ups the addons named

These came up in more than one addon or block a deviation. None is filed yet.

| Follow-up | Named by |
|---|---|
| `DebugLog:RunDiagnostics` honours `stepReports` (today only `D:Report` steps; every `/x diagnostics` writes in the verb's frame) | TradeCraft, AbsorbTracker, MultiMeters, PanelMaster, ConsumableMaster |
| ForeverDB: let a host withdraw a pending `RequestLoad` at stand-down; `FullStatus()` should stop answering "available" after a failed Full load | TradeCraft |
| A stepped item-name index (audit X-4) and a bounded top-K name scan for the match groups (X-5 in the addon's use) | ItemSearch |
| Partial `ItemSources` or a per-tab build for items with many sources (itemShowColdMany 13-22 ms) | ItemSearch |
| A stepped Recipes index build | TradeCraft |
| `ExportWindow`: a stepped or prepared dataset provider, and `Serialize` in row slices | LootHistory |
| Options: keep a drawn tab's widgets across tab switches beyond X-1, and draw a first visit above the fold first, then stepped | AuraMaster, PartyFrameEnhanced |
| A pooled or virtual `ReorderList` (a 25-row list change is about 18 ms offline) | KickCD |
| `VirtualList` for rows of different heights | DropWatcher |

## Per addon

### AbsorbTracker

Commits (9, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
04f51dd PL-R-AbsorbTracker: review fixes (1 confirmed of 1)
a28838d PL-R-AbsorbTracker: docs and smoke rows
780e4f6 PL-R-AbsorbTracker: §14: DEPENDENCIES.md says Large data: none; the ForeverDB load gate pinned
9de3568 PL-R-AbsorbTracker: X-7 + X-8: the font preload and the skin picker's warm on the idle queue
c13b4ee PL-R-AbsorbTracker: MEASURE (fix 1): the open timer on settings draws, tab clicks, unit picks and the skin picker
a7a4984 PL-R-AbsorbTracker: X-1 (rows 1-3): kept tabs on General and Appearance, the unit picker a view switch
583da03 PL-R-AbsorbTracker: frame-budget scenarios
a2f11e8 PL-RV-AbsorbTracker: standards reference v2.136.0
12c504f PL-RV-AbsorbTracker: re-vendor LibKa0s v1.137.0
```

- **Gate (04f51dd):** `run.lua` 1293/0/1 on both profiles; luacheck 0/0; perf 42 checks, 0 over, both profiles.
- **Perf:** X-1 kept tabs. On a revisit, the Appearance Bar tab drew 55 widgets and 546 KB before; now 3 widgets, 58 KB and 0.33 ms. The General Skin tab went from 48 widgets and 511 KB to 0 widgets and 24 KB. A Target unit pick went from 39 widgets and 386 KB to 5 and 77 KB. With X-8, the skin picker's first open went from 443,773 to 281,893 bytes. The open timers add about 1 KB and 3 API calls per timed draw.
- **Review (1 confirmed of 1):** F1 (low): three first-visit byte ceilings were looser than the measured-plus-2% rule. Confirmed and re-pinned: appearanceTabBar 574,300, appearanceTabSizeandposition 417,400, unitPickTarget 395,400.
- **Deviations, recorded in docs/performance.md for an owner ruling:**
  - The first-run skin picker shows in OnEnable's frame, and is replayed in the regen frame after a combat login.
  - The 132-line diagnostics report is written in the verb's frame, because `stepReports` steps only `D:Report`.
  - The library windows' opens are untimed.
- **Follow-ups:** the owner's ruling on those three; the library `RunDiagnostics` stepping.

### AuraMaster

Commits (12, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
ff8921d PL-R-AuraMaster: review fixes (7 confirmed of 7)
dab729c PL-R-AuraMaster: docs and smoke rows
4c86e9d PL-R-AuraMaster: MEASURE Filters -> Categories and the rail to Bars, pinned at today's figures
3b63320 PL-R-AuraMaster: dead client data: only the running client's seed tables stay reachable
aa20bd6 PL-R-AuraMaster: CACHE + VIRT Spell categories: one claim index a draw, the list a page at a time
8df5b6d PL-R-AuraMaster: STEP + GC apply pass: an all-container apply four containers a frame
8853b0d PL-R-AuraMaster: STEP + PARTIAL + DEBOUNCE preset write: one registry change, picker loading state
8b50a7a PL-R-AuraMaster: IDLE placeholder warm: pools built in steps after the world entry
1d613d4 PL-R-AuraMaster: STEP test-mode fill: placeholders dressed in slices through LibKa0s-Stepper
283cd27 PL-R-AuraMaster: frame-budget scenarios
d3779b4 PL-RV-AuraMaster: standards reference v2.136.0
4dd10aa PL-RV-AuraMaster: re-vendor LibKa0s v1.137.0
```

- **Gate (ff8921d):** Retail 2723/0/1, Forever 2722/0/2; luacheck 0/0 in 252 files; perf 76 checks, 0 over, both profiles. ms figures were noisy (load about 21).
- **Perf** (20 containers, Advanced):
  - Test mode on was 19 containers dressed in one frame (33.7 ms, 6.4 MB). It is now 4 in the switch frame and the rest stepped; testModeOn20 measures 15-18 ms headless.
  - The preview write for Advanced bars went from 46.8 ms and 20,763 API calls to 20.6 ms and 4,725 calls.
  - `/am redraw full` was 26-33 ms in one frame; now the first frame is 11-15 ms and 4 more frames follow.
  - Spell categories on Hard crowd control went from 272 widgets and 19.9 ms to 187 widgets and 6.6 ms.
  - Resident Lua memory went from 3,035 to 2,908 KB on Retail.
- **Review (7 confirmed of 7):**
  1. Strips were measured against the wrong width while the fill was stepped.
  2. A container error left the pass open (now pcall, close, re-raise).
  3. Stale perf ceilings; new pickIntermediateLand and pickHealerLand checks.
  4. Test mode at 20 was near 16 ms; a pass now dresses at most 4 containers in its frame.
  5. The pick debounce is now measured from the last pick, at 0.35 s.
  6. [TIMING] lines were missing; added for the picker, pick, Apply and test mode, with the long-frame watch and the diagnostics timing section.
  7. An idle warm step built 16 placeholders; it is now capped at 12.
- **Deviations:**
  - Apply stays enabled while a preview lands.
  - The apply pass's gross allocation is spread over frames, not cut; caching it needs a config revision stamp.
  - The claim index is rebuilt on every draw instead of cached.
  - The spell list is paged, not virtualised.
  - Filters → Categories has no code change; it is measured and pinned.
  - Both clients' seed files are still parsed; only the references are dropped.
  - The preset write (15-23 ms headless) is not split across frames, because a split could leave a half-written preset.
  - The rail to Bars waits on X-1.
- **Follow-ups (owner decisions):**
  - A per-client TOC or TOC file conditions, so each client parses only its own seed data.
  - A revision stamp on container configs.
  - Whether to stage the preset write if PLR-11 shows it over budget in game.

### BankLedger

Commits (17, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
c15c124 PL-R-BankLedger: review fixes (5 confirmed of 6)
632691d PL-R-BankLedger: docs and smoke rows
7144f50 PL-R-BankLedger: MEASURE: test mode start and end held to the transition budget
c38b2bf PL-R-BankLedger: timing: [TIMING] lines on opens and tab switches, the timing section, the long-frame watch
0ecf632 PL-R-BankLedger: COMBAT (item 9): the login retention pass waits for combat to end
12ed9b4 PL-R-BankLedger: GC (item 8): storage estimate with no table per row, kept as a running total
f94b774 PL-R-BankLedger: DEBOUNCE (item 7): suggestions rank the names kept for the slice
786b9c8 PL-R-BankLedger: STEP + PARTIAL (item 6): Export builds its CSV a step a frame
2a3389a PL-R-BankLedger: GC + CACHE (item 5): sort and group with no table per row
24b796b PL-R-BankLedger: STEP + PARTIAL (item 4): Insights steps a large Stats pass
7c11173 PL-R-BankLedger: CACHE (item 3): views kept under a ledger revision
e6a6c1f PL-R-BankLedger: CACHE (item 2): one Stats pass per transition
1f23c1b PL-R-BankLedger: CACHE + GC (item 1): day clock for Stats and group by Day
97a4a7e PL-R-BankLedger: frame-budget scenarios
a833831 PL-R-BankLedger: search boxes on the library's clear mark
1fff7e9 PL-RV-BankLedger: standards reference v2.136.0
f850954 PL-RV-BankLedger: re-vendor LibKa0s v1.137.0
```

- **Gate (c15c124):** Retail 2017/0/4, Forever 1995/0/26; luacheck 0/0; perf 38 checks, 0 over, both profiles; largest file 1376 lines.
- **Perf:**
  - The ledger's first open went from 23.6 to 19.5 ms and from 5.0 to 3.8 MB.
  - A reopen went from 13.5 to 2.4 ms.
  - Group by Type or Day went from about 17-18 ms to about 4 ms.
  - An Insights filter click went from 20.2 to 3.9 ms.
  - A large Stats pass now steps, with the largest step 5.8 ms (it was 9.5).
  - Export builds its CSV a step a frame, behind "Preparing…".
- **Review (5 confirmed of 6):**
  - F1 and F3 (one defect): the Export Insights job stored stale Stats after a write mid-build.
  - F2: the library search box's debounce timer outlived a stand-down.
  - F4: E:Open kept a stale build.
  - F5: a build landed while the modal was fading out.
  - F6, the bankingRepaint wall-clock spike, was not a defect: six runs measured 13.5-17.6 ms against a 32 ms limit.
- **Deviations:** the History table's refresh is not stepped (14-21 ms offline at 5,000 rows). The copy window is neither capped nor paged. The Clear button stays as the whole-view reset (owner ruling).
- **Follow-ups:** a stepped History refresh at large ledgers; the copy window's size.

### CombatTrail

Commits (15, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
906562e PL-R-CombatTrail: review fixes (3 confirmed of 3)
c9b9341 PL-R-CombatTrail: docs and smoke rows
00e43a9 PL-R-CombatTrail: F10 MEASURE: open timers on every window and heavy transition; the rows at 1000 fights
e53812f PL-R-CombatTrail: F9 CACHE: the compare target and the Delta read boards kept per change sequence
b9cd393 PL-R-CombatTrail: F8 CACHE: the Timeline's build kept per pair; a same-pair redraw lays nothing out
c3aef23 PL-R-CombatTrail: F7 CACHE: Insights stats and layout kept per key; hidden tabs never redraw
394b038 PL-R-CombatTrail: F6 CACHE+NOSTACK: the Results shell's dirty flag; a saved fight redraws a frame later
bd348cf PL-R-CombatTrail: F5 CACHE: the sorted list and the per-group measure kept between redraws
841e248 PL-R-CombatTrail: F4 CACHE: each fight's group key kept per grouping until the change sequence moves
c7e1927 PL-R-CombatTrail: F3 CACHE: one-pass faceted options, kept with the filtered list per cache key
1e1a084 PL-R-CombatTrail: F2 CACHE: the sample history built once a session, each ask a copy
35c0a3a PL-R-CombatTrail: F1 CACHE+STEP: the store's size counted once per record, a cold store in steps
84bf3a3 PL-R-CombatTrail: frame-budget scenarios
e84aa0d PL-RV-CombatTrail: standards reference v2.136.0
35cb74b PL-RV-CombatTrail: re-vendor LibKa0s v1.137.0
```

- **Gate (906562e):** default 2051/0/1, Forever 2041/0/1; luacheck 0/0; perf 55 and 49 checks, 0 over.
- **Perf:**
  - The Results Insights tab went from 35.9 ms and 2.29 MB to 0.3-1.4 ms and 3.7 KB.
  - A Timeline reopen went from 24.2 ms and 2.2 MB to 4.8-7.6 ms and 139 KB.
  - A Results select went from 7.3-11.6 to 4.1-6.8 ms; a show-fight went from 10.1-20.8 to 6.8-11.2 ms.
  - The test mode start went from 34.4 ms to 13.8-19.6 ms.
  - A cold store is now sized in steps.
- **Review (3 confirmed of 3):**
  - F1 and F2 (one defect): the kept sorted list went stale under a Delta sort across a Group by change.
  - F3: MarkPainted took a moved change sequence as painted, so a save's deferred redraw skipped the new fight.
- **Deviations:** the Insights filter change at 1000 fights is still 26.6-56.7 ms offline (not a check). The Timeline lays out its whole span, not only the visible zoomed span. Single wall-clock spikes were seen once each.
- **Follow-ups:** an Insights filter at 1000 fights; the Timeline's visible-span layout.

### ConsumableMaster

Commits (14, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
4d2967e PL-R-ConsumableMaster: review fixes (5 confirmed of 5)
a25224f PL-R-ConsumableMaster: docs and smoke rows
faa86e8 PL-R-ConsumableMaster: perf-13 in-game timer: [TIMING] lines for the Macros page, diagnostics section
087ccc8 PL-R-ConsumableMaster: perf-13 idle slot: the font preload and the skin picker's warm wait for idle
ae1e167 PL-R-ConsumableMaster: perf-13 report verbs: a long report writes its head now and the rest in steps
f993890 PL-R-ConsumableMaster: perf-13 world-entry and regen frames: the addon's work runs a frame later
3d593b4 PL-R-ConsumableMaster: item 7 STEP: a Macros tab draws its first screenful at once, the rest in steps
9413fbd PL-R-ConsumableMaster: item 6 GC: one Remove handler, bound to its row at click time
b21d430 PL-R-ConsumableMaster: item 4 CACHE: one rebuild a mutation, the pipeline's paint after it in place
82c5cde PL-R-ConsumableMaster: item 3 CACHE: the pipeline's refresh re-dresses an unchanged Macros list in place
438d557 PL-R-ConsumableMaster: frame-budget scenarios
ff62fa2 PL-R-ConsumableMaster: re-pin the Forever recompute byte ceiling (CM-51)
33a55c3 PL-RV-ConsumableMaster: standards reference v2.136.0
0d1b007 PL-RV-ConsumableMaster: re-vendor LibKa0s v1.137.0
```

- **Gate (4d2967e):** Retail 1753/0/1, Forever 1753/0/1; luacheck 0/0 in 175 files; perf 53 checks on Retail and 57 on Forever, 0 over; settings/Category.lua is 1468 lines.
- **Perf:**
  - A long Macros tab now draws its first screen (8 rows) and steps the rest. Forever Elixir went from 48 rows, 317 widgets and 25.3 ms to 8 rows and 78 widgets in the first frame; Stat Food went from 16.9 ms to the same 8-row first frame.
  - A pipeline refresh of an unchanged list re-dresses in place: 261,879 bytes and 82 widgets became 21,012 bytes and 0 widgets on Retail.
  - A long report writes its head at once and 50 lines a step after (about 1 ms each).
- **Review (5 confirmed of 5):**
  - F1 and F3 (one defect): a stand-down mid-build left a half-drawn record, and the next in-place repaint indexed nil.
  - F2 and F5 (one defect): the drag ghost kept "[Loading]" after the name resolved.
  - F4: the in-place path skipped the macro drag icon.
- **Deviations:** VirtualList is not used. The Explain memo, the idle AceGUI pre-warm and LoadingState are not taken. The library's diagnostics are not stepped.
- **Follow-ups:** the library `RunDiagnostics` stepping.

### DropWatcher

Commits (12, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
8c8c67a PL-R-DropWatcher: review fixes (8 confirmed of 9)
076d3bc PL-R-DropWatcher: docs and smoke rows
c9e0a5c PL-R-DropWatcher: MEASURE: open timers, the diagnostics' timing section and Large data: none
e95c3de PL-R-DropWatcher: COMBAT: the login prune waits out combat and never runs in the frame it ends
981931a PL-R-DropWatcher: STEP+PARTIAL: the gear re-judge and the reload's restore run a step a frame
3487387 PL-R-DropWatcher: CACHE+GC+IDLE: Insights keeps its rows and their reads; a pick reads them
670c342 PL-R-DropWatcher: CACHE: the History tab keeps its entries per group, warmed when the window opens
d0d411c PL-R-DropWatcher: VIRT: the drop tables and compact cards draw the viewport's rows alone
92cba54 PL-R-DropWatcher: frame-budget scenarios
d740445 PL-R-DropWatcher: search boxes on the library's clear mark
9c48a13 PL-RV-DropWatcher: standards reference v2.136.0
74add50 PL-RV-DropWatcher: re-vendor LibKa0s v1.137.0
```

- **Gate (8c8c67a):** default 2797/0/6, Forever 2685/0/113 (serial and `--jobs auto`); luacheck 0/0 in 281 files; perf 61 + 21 checks, 0 over, both profiles; pytest tools/seeds 14 passed; largest code file 1358 lines.
- **Perf** (offline, a heavily loaded machine):
  - At 200 live drops, the Drops repaint went from 66-70 ms to 6-8 ms.
  - The first switch to compact went from 365-436 ms (2,673 frames, 117 MB) to 18-19 ms.
  - Expand all at 5,000 entries went from 6,252 ms to 38 ms.
  - At 5,000 entries, the History tab's first switch went from 100-111 ms to 14-20 ms after the review.
  - The reload restore went from 628 ms in the PLAYER_ENTERING_WORLD frame to 52-58 steps, the largest 7.9 ms.
  - The gear re-judge went from 730 ms in one frame to steps of at most 7.5 ms.
- **Review (8 confirmed of 9):**
  - A drop looted before the stepped restore's first step was restored twice.
  - A clear during the restore was ignored.
  - The gear re-judge carried on after a clear.
  - Insights patched stale kept rows.
  - The weak-keyed History cache never collected under Lua 5.1.
  - The first tab and layout switches were scored as opens, not transitions.
  - The test mode start was unmeasured.
  - The docs were stale.
  - Not confirmed: the Insights-at-5,000 perf flake (12-16 ms against a 32 ms limit at normal load).
- **Deviations:**
  - The rows have different heights, so WindowSpan is used instead of VirtualList.
  - DropUpdated has no single-row repaint.
  - The pre-builds start on the window's show, not in the idle slot.
  - A HistoryChanged with no entry still rebuilds everything.
  - A new History search text is still a full pass (15-19 ms at 5,000).
  - The test mode start is 21-26 ms on first start offline, within factor 2.
- **Follow-ups:** a variable-height virtual list in the library.

### ItemSearch

Commits (15, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
e06648d PL-R-ItemSearch: review fixes (7 confirmed of 7)
5ec82d7 PL-IS-14: the section icon browser is titled with the bare name
ddf6544 PL-IS-14: the first creature tooltip's long frame named, pre-warmed, and its garbage cut (ItemSearch#14)
3262f7d PL-R-ItemSearch: docs and smoke rows
134a812 PL-R-ItemSearch: GC: a view-only repaint leaves the matches list, and the sorted groups are kept
42733ae PL-R-ItemSearch: DEBOUNCE: the unfold runs the search it kept on the next frame, never its own
3e631b0 PL-R-ItemSearch: PARTIAL: a creature show reads its related groups on the next frame ("Related ...")
0d4a5f6 PL-R-ItemSearch: STEP: the badge passes' budgets drop to 5 ms a step, and an index step past 5 ms is logged
0d4c306 PL-R-ItemSearch: STEP: the item-name warm runs alone, after the creature steps, never in a load's frame
41b884c PL-R-ItemSearch: SCHED+NOSTACK: ForeverDB loads through the shared scheduler, never in an open's frame
5575f8f PL-R-ItemSearch: the window's search moves to its own file
01589e2 PL-R-ItemSearch: frame-budget scenarios
3c8d418 PL-R-ItemSearch: search boxes on the library's clear mark
8bc5572 PL-RV-ItemSearch: standards reference v2.136.0
18f36b4 PL-RV-ItemSearch: re-vendor LibKa0s v1.137.0
```

- **Gate (e06648d):** `KA0S_KIT_CLIENT=forever` 816/0/1; luacheck 0/0 in 144 files; perf 62 checks, 0 over; the largest files are 1383 and 1323 lines.
- **Perf:**
  - The window's first open no longer carries the base ForeverDB load (500-530 ms and 110-130 MB in the owner's capture). It now opens in 10.8 ms with no load; the base, the after-load work and Full each get a frame of their own.
  - An unfold with a kept search went from about 727 KB and 57 rows to 0.08 ms; the search moves to the next frame (8.8 ms).
  - A cold creature hover is 5.8 ms; a warm hover is 0.3 ms.
  - With the 5 ms badge budget, the Badge sort fill over 577 drops takes about 9.6 s at 60 fps (it was about 5 s).
- **PL-IS-14 (ItemSearch#14):**
  - The first creature tooltip's long frame is now named in the log.
  - The first creature lookup is pre-warmed at an idle moment.
  - A cold hover is followed by a 256 KB GC step.
  - The lines cache keeps the last 8 creatures.
  - The section icon browser reads "Item Search".
- **Review (7 confirmed of 7):**
  - F1: Item Search built its indexes while switched off.
  - F2: after a stand-down, the after-load work never ran.
  - F3: its own Full load was logged as another addon's.
  - F4: two ceilings were never tightened.
  - F5: audit row 12 was closed on a five-source item. A new itemShowColdMany check measures 13-22 ms and 6.1 MB for 300 sources, and the deviation stays open.
  - F6: the Frame budgets doc was stale.
  - F7: the smoke index range was wrong.
- **Deviations:**
  - The item-name index is about 45 ms offline, in a frame of its own; it needs X-4.
  - The Related rows are built in one go (10-17 ms).
  - The three match groups are still one frame; this needs X-5.
  - The cold item show is not lazy per tab.
  - The client's own first tooltip layout cannot be pre-warmed.
  - The cold show of an item with many sources is 13-22 ms.
- **Follow-ups:**
  - The owner runs IS-57's A/B, which decides whether #14 is closed as done or as not ours.
  - The library's X-4 and X-5 and a partial ItemSources.
  - A stepped Related build and a per-creature World-drops cache, once in-game captures show they matter.

### KickCD

Commits (12, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
024d6ee PL-R-KickCD: review fixes (6 confirmed of 6)
354cc2d PL-R-KickCD: docs and smoke rows
4f7c5df PL-R-KickCD: §14: DEPENDENCIES.md says Large data: none; the ForeverDB load gate pinned
dff6f4a PL-R-KickCD: IDLE (X-7 + X-8, S-2): the first-run skin picker, the font preload and the picker's warm leave the login and regen frames
1c975f5 PL-R-KickCD: MEASURE (fix 5): the open timer on the Spells page's renders; timing in diagnostics
eb4eb01 PL-R-KickCD: CACHE (fix 4): a hide keeps the Spells page's tree; a show draws only what moved
6847aab PL-R-KickCD: DEBOUNCE (fix 3): spellbook events repaint the known glyphs in place, once a burst
8391dcd PL-R-KickCD: CACHE (fix 2): a list change rebuilds the rows, not the band and the strip
8274556 PL-R-KickCD: CACHE (fix 1): the enable check and the category patch their row in place
bf32bc1 PL-R-KickCD: frame-budget scenarios
3cd5db4 PL-RV-KickCD: standards reference v2.136.0
00c4300 PL-RV-KickCD: re-vendor LibKa0s v1.137.0
```

- **Gate (024d6ee):** Retail 2104/0/1, Forever 2094/0/11; luacheck 0/0; perf 56 checks, 0 over, both profiles.
- **Perf:**
  - The Spells page re-show at 25 rows went from 234 widgets, 3.6 MB and 16.4 ms to 0 widgets and 0.04 ms.
  - A spellbook event at 25 rows went from 25.6 to 10.3 ms on Retail.
  - A kind switch at 25 rows went from 23.7 to 2.3 ms.
  - An enable toggle redraws in place.
- **Review (6 confirmed of 6):**
  - The idle first-run job closed a picker opened with `/kcd skin`.
  - The kept tree's item glyphs went stale (there was no bag or equipment listener).
  - The kept band kept a stale suggestion index.
  - Three findings on the OnShow hook: a double build on a dirty show, a rebuild on every tab-back for a never-named item, and a structural rebuild under the combat cover.
- **Deviations:** a 25-row list change is still about 18 ms offline, and a show after one about 16 ms. The kept tree reads ReorderList's undocumented `dragging` field.
- **Follow-ups:** a pooled or virtual ReorderList in the library.

### LibKa0sSkinTester

Commits (10, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
ff65f8c PL-R-LibKa0sSkinTester: review fixes (2 confirmed of 3, 1 partly)
f2dfd46 PL-R-LibKa0sSkinTester: docs and smoke rows
62200d0 PL-R-LibKa0sSkinTester: TIMING: the diagnostics timing section and the long-frame watch
25fb5b9 PL-R-LibKa0sSkinTester: CULL: a skin change repaints and redraws only the sections in view
67cc29e PL-R-LibKa0sSkinTester: NOSTACK: the first-run picker waits for the idle moment, out of OnEnable
5d6e455 PL-R-LibKa0sSkinTester: STEP+PARTIAL: the showroom builds its first view at once and steps the rest
6c6dacf PL-R-LibKa0sSkinTester: frame-budget scenarios
d82adde PL-R-LibKa0sSkinTester: search boxes on the library's clear mark
08a768f PL-RV-LibKa0sSkinTester: standards reference v2.136.0
3173972 PL-RV-LibKa0sSkinTester: re-vendor LibKa0s v1.137.0
```

- **Gate (ff65f8c):** 1052/0/1 on both profiles; luacheck 0/0 in 90 files; perf 28 checks, 0 over, both profiles.
- **Perf:**
  - The showroom's first open builds the first view at once and steps the rest. It was 345 frames, 11.0 MB and 15.9 ms on Retail (22.4 ms on Forever); now the open's frame is 64 frames, 1.9 MB and 2.3-3.3 ms.
  - A selector pick went from 881 calls to 307.
  - A reopen with a pending redraw went from 488 calls to 6.
  - The first-run picker waits for the idle moment: OnEnable on a fresh profile went from 92 frames and 3.3 MB to 9 frames and 173 KB.
- **Review (2 confirmed of 3, 1 partly):**
  - F1: R.Hide did not cancel the stepped build.
  - F2: the shared menu closed on a later scroll instead of at the skin change.
  - F3, partly: the stale comment was fixed and the doc reworded. The client step overrun could not be built offline (the largest step is 3.4 ms); it is an open owner item.
- **Deviations:** F3's debounce of rapid source or skin flips is not built.
- **Follow-ups:** an in-game capture of the step size; split the sections if a step is over 5 ms.

### LootHistory

Commits (20, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
601b4106 PL-R-LootHistory: review fixes (7 confirmed of 7)
21ed9112 PL-R-LootHistory: docs and smoke rows
8a0a0aa8 PL-R-LootHistory: MEASURE 13: [TIMING] lines for the window's open and every tab switch
0d0f5347 PL-R-LootHistory: MEASURE 13: every browser scenario in the budget file
4d1c88c0 PL-R-LootHistory: MEASURE 13: test mode's end and /lh diagnostics stop re-reading the history
5c6776e4 PL-R-LootHistory: login timers: the login work waits out a fight
1d2d22bc PL-R-LootHistory: VIRT 11: Holdings binds the lines in view
ac55a0d8 PL-R-LootHistory: IDLE + STEP 9: an idle warm-up readies the window's first open
1fbf64b4 PL-R-LootHistory: DEBOUNCE 8: a keystroke narrows what the last one found
c06924b5 PL-R-LootHistory: CACHE 7: a loot burst goes into the list; a fight defers the rest
360c9496 PL-R-LootHistory: CACHE + STEP + PARTIAL 6: Insights totals kept and stepped
be92b3f9 PL-R-LootHistory: GC 5: the sort and the list allocate no table per row
fcb99612 PL-R-LootHistory: CACHE 4: storage estimate and option sets read appends only
0f2daa6b PL-R-LootHistory: CACHE 3: the display list is cached; a resize binds
1f2b8780 PL-R-LootHistory: CACHE 2: one pipeline run per transition
530b2ce1 PL-R-LootHistory: CACHE 1: the History pipeline runs only for History
3e0a11b1 PL-R-LootHistory: frame-budget scenarios
ed758eaa PL-R-LootHistory: search boxes on the library's clear mark
f8bb996c PL-RV-LootHistory: standards reference v2.136.0
d0403be8 PL-RV-LootHistory: re-vendor LibKa0s v1.137.0
```

- **Gate (601b4106):** default 3549/0/4, Forever 3530/0/23; luacheck 0/0 in 279 files; perf 73 checks, 0 over, both profiles in two runs each. Largest file 1495 lines.
- **Perf** (20,000 rows):
  - The first open went from 138 ms to 19 ms after the idle warm-up.
  - Tab switches went from 42-90 ms to 1.5-18 ms.
  - A live repaint went from 82 to 2.5 ms.
  - A narrowing keystroke went from 22 to 3.5 ms.
  - `/lh diagnostics` went from 41 to 13-16 ms.
  - Holdings at 2,000 things went from 162 to 57 ms (still over).
- **Review (7 confirmed of 7):**
  - A memory leak in the row-entry cache.
  - Stale values after a price-source change (two findings).
  - Insights kept working while hidden.
  - Deletes waited for combat to end.
  - Smoke HIST-73 was mis-worded.
  - The HIST-78 row was missing.
- **Deviations:**
  - Export "All data" is not stepped (1.6-2.2 s and about 150 MB at 20k rows; library work).
  - Holdings keeps its own scroll frame instead of VirtualList.
  - Insights draws no partial totals.
  - The test mode's second start is out of the budget file (19-31 ms).
  - The window resize has no scenario.
  - tooltipBlockReplay was flaky once on Forever before the review (pre-existing).
- **Follow-ups:**
  - A stepped ExportWindow provider in the library.
  - An incremental HT.BuildModel.
  - TestData.Publish cached per day.

### MultiMeters

Commits (12, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
2eb9d87 PL-R-MultiMeters: review fixes (4 confirmed of 5)
26d9401 PL-R-MultiMeters: docs and smoke rows
70e46eb PL-R-MultiMeters: NOSTACK: regen-frame resume a frame later, idle font and picker warm, stepped reports
f9aa5fc PL-R-MultiMeters: MEASURE: [TIMING] lines for every window open and heavy transition
451dffd PL-R-MultiMeters: DEBOUNCE: Export open re-applies no meter window
6009d88 PL-R-MultiMeters: STEP + NOSTACK: login builds the first meter window, the rest stepped
449f658 PL-R-MultiMeters: PARTIAL: Insights first open draws the cards, the sections a frame later
67d1971 PL-R-MultiMeters: VIRT + CACHE: deaths panel page and redraw only on a new model
9fb1502 PL-R-MultiMeters: CACHE + GC: Insights model, segment and recap caches
7957f26 PL-R-MultiMeters: frame-budget scenarios
f1f85ae PL-RV-MultiMeters: standards reference v2.136.0
7ac2f0b PL-RV-MultiMeters: re-vendor LibKa0s v1.137.0
```

- **Gate (2eb9d87):** 2860/0/1 (Retail only); luacheck 0/0 in 211 files; perf 55 checks, 0 over; line cap held.
- **Perf:**
  - The Insights first open went from 170 frames, 4.2 MB and 19.4 ms to 38 frames, 1.7 MB and 5-7 ms on the mock; the cards come first and the sections a frame later.
  - The deaths panel is paged and redrawn only on a new model.
  - The login builds the first meter window, then steps the rest.
  - The Export open no longer re-applies a meter window.
- **Review (4 confirmed of 5):**
  - F1 and F2 (one defect): the Insights cache key lacked Merge pets.
  - F3: testing.md's kit revision.
  - F4: a comment claimed diagnostics were stepped.
  - F5 (plausible, not provable offline): the deferred sections frame may pass 16 ms in the client. It is recorded as a risk, measured by INSIGHTS-14.
- **Deviations:** `/mm diagnostics` is not stepped by the library. A login step is one window.
- **Follow-ups:** a section a frame if INSIGHTS-14 shows the deferred frame over budget; the library `RunDiagnostics` stepping.

### OutfitterReborn

Commits (14, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
9939475 PL-R-OutfitterReborn: review fixes (2 confirmed of 2)
0043076 PL-R-OutfitterReborn: docs and smoke rows
246ae9c PL-R-OutfitterReborn: LOGIN: the LoadPass and the world entry's EM sync wait out combat; Large data: none
b6f3941 PL-R-OutfitterReborn: TIMING: timing marks on the opens and transitions, a timing diagnostics section
2c4a045 PL-R-OutfitterReborn: F7: the Outfits broker's hover reads the window's kept order and statuses
1a8ed9d PL-R-OutfitterReborn: F6: the Title submenu reads a kept title list, dropped on a title event
f6c0916 PL-R-OutfitterReborn: F5: the stat build scores each item once (Trial and Generate share one cache)
fa98c91 PL-R-OutfitterReborn: F4: genetic optimizer resumes within 4 ms, high speed at most 12 ms a frame
2acc146 PL-R-OutfitterReborn: F3: list model caches, one bag walk, kept slot infos
a370789 PL-R-OutfitterReborn: F2: a select or a look change rebinds rows, no rebuild
35f5f3a PL-R-OutfitterReborn: F1: a scroll step binds rows from the cached entries
2201bad PL-R-OutfitterReborn: frame-budget scenarios
bfa4be9 PL-RV-OutfitterReborn: standards reference v2.136.0
215a2e0 PL-RV-OutfitterReborn: re-vendor LibKa0s v1.137.0
```

- **Gate:**
  - At the docs commit (0043076): Retail 1789/0/81, Forever 1814/0/56; luacheck 0/0 in 217 files; perf 27 checks, 0 over, both profiles; pytest tools/seeds 17 passed; largest file 999 lines.
  - The review-fix commit (9939475) records the perf re-pin but no suite totals; the lead re-runs the gate at the checkpoint.
- **Perf:**
  - A scroll step binds from cached entries.
  - A select or look change went from about 1 MB and 13.5-19.5 ms to 66 KB and 0.7-2.3 ms.
  - The heaviest repaint went from 37.9-53.7 ms (over) to 1.9-3.3 ms.
  - The broker hover went from 9-17 ms to 6.7-6.9 ms.
  - A genetic optimizer resume yields within 4 ms; high speed runs at most 12 ms a frame.
- **Review (2 confirmed of 2, one defect):** a kept bag-slot info cached a BoE or warbound binding after the item bound in place. bagInfo now re-asks Compat.IsBound for those slots, and windowDirtyInventory's ceilings are re-pinned.
- **Deviations:** the simple search is not time-sliced (its delivery is synchronous). Item 8, the stepped repaint, is not triggered (windowDirtyInventory is 7-11 ms offline).
- **Follow-ups:** none beyond smoke PL-OR-1 to 11.

### PanelMaster

Commits (12, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
152684f PL-R-PanelMaster: review fixes (4 confirmed of 4)
958c833 PL-R-PanelMaster: docs and smoke rows
7112d7a PL-R-PanelMaster: TIMING: [TIMING] lines for the Panels page, the long-frame watch, a timing section
0e42a48 PL-R-PanelMaster: IDLE: opt into the library's idle font preload, picker warm and stepped reports
d2da6a9 PL-R-PanelMaster: PARTIAL: the Panels page's first fill is not held by the stand-down latch
afad152 PL-R-PanelMaster: STEP: a repaint of more than 15 panels the player causes runs a step a frame
6d95b22 PL-R-PanelMaster: PARTIAL: the Panels page's first show draws the band, the editor a frame later
f766d84 PL-R-PanelMaster: CACHE: Artwork.List is sorted once and kept until the catalog changes
d843548 PL-R-PanelMaster: CACHE: a tab click keeps the body it leaves and re-shows it on the click back
38ef614 PL-R-PanelMaster: frame-budget scenarios
7ca7b78 PL-RV-PanelMaster: standards reference v2.136.0
de123b8 PL-RV-PanelMaster: re-vendor LibKa0s v1.137.0
```

- **Gate (152684f):** 1349/0/1 on both profiles (also `--jobs auto`); luacheck 0/0; perf 38 checks, 0 over, both profiles; largest file 1263 lines.
- **Perf:**
  - The Panels page's first open went from 30 widgets and 455,629 bytes in one frame to 7 widgets and 238,660 bytes; the editor comes a frame later.
  - A tab click back went from about 290-850 KB to 67-75 KB, with 0 widgets acquired.
  - The Artwork list re-read went from 27 KB and a full sort to 0.
  - A repaint of more than 15 panels runs in steps of at most about 1.7 ms on the mock.
- **Review (4 confirmed of 4):**
  - F1: the first fill built the editor in combat lockdown.
  - F2 (medium): a per-id render between the stepped repaint's queue and its first step made a duplicate frame.
  - F3: a comment claimed diagnostics were stepped.
  - F4: there was no stepped report-fill scenario.
- **Deviations:** diagnostics are not stepped by the library; the performance-§1 deviation now covers only the in-game harness.
- **Follow-ups:** the library `RunDiagnostics` stepping.

### PartyFrameEnhanced

Commits (9, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
dbb3d86 PL-R-PartyFrameEnhanced: review fixes (3 confirmed of 3)
1d437b0 PL-R-PartyFrameEnhanced: docs and smoke rows
c467c51 PL-R-PartyFrameEnhanced: X-8: the skin picker's warm and the font preload run in idle time
b574d4d PL-R-PartyFrameEnhanced: X-1: kept tabs on General and the three feature pages
9f8707b PL-R-PartyFrameEnhanced: GC: the lock refreshes an open panel's values in place
ef8cd6f PL-R-PartyFrameEnhanced: MEASURE: open timer on the settings pages and the preview
5c79f33 PL-R-PartyFrameEnhanced: frame-budget scenarios
e055a08 PL-RV-PartyFrameEnhanced: standards reference v2.136.0
99d44b4 PL-RV-PartyFrameEnhanced: re-vendor LibKa0s v1.137.0
```

- **Gate (dbb3d86):** 802/0/1 on both profiles; luacheck 0/0; perf 55 checks, 0 over, both profiles.
- **Perf:**
  - Kept tabs: a Cast bars tab revisit went from 58 widgets, 564 KB and 1.69 ms to 0 widgets, 30 KB and 0.36 ms. The General Skin tab went from 48 widgets to 0.
  - The skin picker's first open went from about 744 KB to 579 KB.
  - The lock refreshes the open panel's values in place.
- **Review (3 confirmed of 3):**
  - F1: setLocked did a structural refresh, making 19 widgets on unlock.
  - F2: there was no preview-off scenario; three were added.
  - F3: four tab-1 ceilings were stale.
- **Deviations:** a tab's first visit is still drawn whole. The library follow-up (above the fold first, then stepped) is owed should DIAG-20 read a first Bar tab over budget.
- **Follow-ups:** that library change, depending on DIAG-20.

### PremadeGroupsFilterExtension

Commits (9, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
e3c6bb7 PL-R-PremadeGroupsFilterExtension: review fixes (3 confirmed of 3)
669f0eb PL-R-PremadeGroupsFilterExtension: docs and smoke rows
dd0df31 PL-R-PremadeGroupsFilterExtension: STEP: long reports fill the console in steps
c6b4cfe PL-R-PremadeGroupsFilterExtension: MEASURE: open timers on the panel and Blocked Leaders page
398f5fc PL-R-PremadeGroupsFilterExtension: VIRT: Blocked Leaders entries through the virtual list
0e85d15 PL-R-PremadeGroupsFilterExtension: CACHE: Blocked Leaders list kept sorted until it changes
6612e9d PL-R-PremadeGroupsFilterExtension: frame-budget scenarios
50152e4 PL-RV-PremadeGroupsFilterExtension: standards reference v2.136.0
e99a900 PL-RV-PremadeGroupsFilterExtension: re-vendor LibKa0s v1.137.0
```

- **Gate (e3c6bb7):** 707/0/1 (Retail only); luacheck 0/0 in 84 files; `tests/perf.lua` exit 0; files under 1500 lines.
- **Perf:**
  - Blocked Leaders draws through the virtual list: 10 widgets and 10 binds, 103-153 KB and 0.45-1.6 ms at any list size.
  - The sorted list is kept until the list changes: 0.374 ms and 47.9 KB a call became 0.
  - A long `/pgfe blocklist` fills the console in steps.
- **Review (3 confirmed of 3):**
  - F1 and F2 (one defect): a note was stale on rebind after SetNote.
  - F3: the CLAUDE.md provenance line omitted the standard refresh.
- **Deviations:**
  - The refilter debounce is not done: there is no burst path, and it would break BLOCK-1's at-once hide.
  - The Regions.Lookup idle pre-warm is not done (1.2 ms once).
  - The filter panel waits on the in-game TIMING figure.
- **Follow-ups:** BLOCK-4 and BLOCK-9 owe a re-check (in the addon's Pending sign-off).

### PrettyChat

Commits (7, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
f84956d PL-R-PrettyChat: review fixes (6 confirmed of 6)
70b764f PL-R-PrettyChat: docs and smoke rows
3a14dd5 PL-R-PrettyChat: CACHE + GC: a string select redraws the editor pane alone
352b8c6 PL-R-PrettyChat: STEP: the Test report and the picker eye's sample fill a step a frame
9fd6f86 PL-R-PrettyChat: frame-budget scenarios
f284e13 PL-RV-PrettyChat: standards reference v2.136.0
2a5585c PL-RV-PrettyChat: re-vendor LibKa0s v1.137.0
```

- **Gate (f84956d):** 779/0/1 on both profiles; luacheck 0/0; perf 0 over on both profiles.
- **Perf:**
  - A string select redraws the editor pane alone: 323 KB and 6.79 ms became 185 KB and 1.36 ms.
  - The full Test report and the picker eye's sample fill a step a frame.
- **Review (6 confirmed of 6):**
  - F1: the sample ran outside the library's report queue, so Copy was partial and reports interleaved.
  - F2 to F5: docs drift in ARCHITECTURE.md, debug.md and testing.md.
  - F6: there was no OpenTimer on Categories; timers added, with smoke PANEL-32 and TEST-16.
- **Deviations:** the tab-click re-feed of the existing TreeGroup is not done.
- **Follow-ups:** none beyond smoke.

### QuickComms

Commits (10, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
0b6ab93 PL-R-QuickComms: review fixes (7 confirmed of 7)
ef2a3ae PL-R-QuickComms: docs and smoke rows
65a10a0 PL-R-QuickComms: §14: diagnostics names the stepped rebuild; Large data: none
6cb894b PL-R-QuickComms: S-2: the held skin picker opens a frame after combat ends
edd3db1 PL-R-QuickComms: QC-PL-3: the Groups page's long lists draw a screen first
ba04f06 PL-R-QuickComms: QC-PL-2: the Groups page starts its edit preview a frame later
912006c PL-R-QuickComms: QC-PL-1: stepped, selective surfaces rebuild
82aae53 PL-R-QuickComms: frame-budget scenarios
ab4c037 PL-RV-QuickComms: standards reference v2.136.0
8277920 PL-RV-QuickComms: re-vendor LibKa0s v1.137.0
```

- **Gate (0b6ab93):** 2334/0/1 on Retail and Forever (`--jobs auto`); luacheck 0/0 in 207 files; perf 74 checks, 0 over, both profiles; largest file 1494 lines.
- **Perf:**
  - The first build after a reload was one frame of 35.8 ms and 12.5 MB. It is now 12 steps, the largest 8.0 ms.
  - Entering a battleground went from one 8.5-11.5 ms ApplyAll to 8 steps (the largest is 12.3 ms, the 13-ring dial).
  - The Groups page's long lists draw a screen first: 20.1 ms became 5.8 ms in the tab's frame, then steps of 3.4 ms.
- **Review (7 confirmed of 7):**
  - F1 and F4 (one defect): S.Schedule never reset `r.pruned`.
  - F2 and F6 (one defect): the Reuse labels kept the old skin's gold.
  - F3, confirmed in part: the fill was not cut on hide (fixed) or at stand-down (not changed, because a shown page is the player's page).
  - F5: there was no OpenTimer anywhere; NS.TimeOpen was added on the popup, preview, skin picker, pages, test mode and pad fold.
  - F7: the test mode frame was unbudgeted.
- **Deviations:**
  - A surface rebuild step is judged at 16 ms.
  - There is no preview-line cache and no lazy Reuse dropdown.
  - QC-PL-5 is deferred until a `/qc perf` capture.
  - VirtualList is not used.
  - The fill is not cut at stand-down.
- **Follow-ups:** a `/qc perf` capture for QC-PL-5.

### RangeMaster

Commits (7, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
91d1142 PL-R-RangeMaster: review fixes (1 confirmed of 1)
1b4d44c PL-R-RangeMaster: docs and smoke rows
e5766ad PL-R-RangeMaster: IDLE: first-run pickers off the login and regen frames
0b5a523 PL-R-RangeMaster: MEASURE: open timers on the preset picker, band set dialog and settings pages
ca5ade5 PL-R-RangeMaster: frame-budget scenarios
0d90d0b PL-RV-RangeMaster: standards reference v2.136.0
edba879 PL-RV-RangeMaster: re-vendor LibKa0s v1.137.0
```

- **Gate (91d1142):** 1000/0/1 on default and Forever; luacheck 0/0; `tests/perf.lua` exit 0, both profiles.
- **Perf:** OnEnable no longer shows the first-run preset picker in PLAYER_LOGIN's frame. That frame went from 35 frames created and 1,275 KB of heap to 17 frames and 1,063 KB; the picker is queued on the idle slot. Open timers were added on the preset picker, band set dialog, and Containers and Band sets pages; they cost about 1.4 KB more per open.
- **Review (1 confirmed of 1):** the idle first-run job re-showed the picker after an on-demand `/rm preset` was closed before the idle moment. It is now guarded by a show count.
- **Deviations:** no `stepReports`, because the reports are short, and `/rm list` goes to chat by the routing ruling.
- **Follow-ups:** none beyond smoke.

### CharacterLedger

Commits (14, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
2a91367 PL-R-CharacterLedger: review fixes (1 confirmed of 2)
c6a65a5 PL-R-CharacterLedger: docs and smoke rows
f8fd27d PL-R-CharacterLedger: F9: the LDB panel binds only the rows its view reaches
c334cad PL-R-CharacterLedger: F8: a Journal Log wheel tick re-filters nothing and redraws no side card
bba247a PL-R-CharacterLedger: F7: every window's open and the Journal's switches run under an open timer
1a68bdf PL-R-CharacterLedger: F6: test mode's surfaces come up over two frames
9039e3f PL-R-CharacterLedger: F5: the Journal's Alts rows build a cell per column shown
0a2c98d PL-R-CharacterLedger: F4: values-only repaints touch only their window and their bound rows
09bce74 PL-R-CharacterLedger: F3: a fold or a collapse re-lays only the window holding it
7428e6a PL-R-CharacterLedger: F2: a big Statistics unfold reads one step now and steps the rest
6a754bd PL-R-CharacterLedger: F1: the family window binds only the rows in view
ca798b3 PL-R-CharacterLedger: frame-budget scenarios
09ed783 PL-RV-CharacterLedger: standards reference v2.136.0
d27a589 PL-RV-CharacterLedger: re-vendor LibKa0s v1.137.0
```

- **Gate (2a91367):** 1419/0/1 (Forever); luacheck 0/0 in 237 files; perf 62 checks, 0 over; largest file 1493 lines.
- **Perf:**
  - A Statistics hover at 1,000 rows went from 517.7 ms and 118 MB to 17.8-26.8 ms and 3.4 MB; a repeat hover went from 168.3 ms to 13.8-17.0 ms.
  - The Journal's first Alts draw went from 27.1 ms and 4.55 MB to 8.3-17.9 ms and 2.48 MB.
  - A Journal wheel tick at 2,000 entries went from 6.9 to 1.2-2.0 ms.
- **Review (1 confirmed of 2):**
  - F1 (medium): look and size writes made while stood down were never laid after the stand-up. NS.StandUp now refreshes the main window.
  - F2 is not a defect: the stepped Statistics read is bounded, paused in combat and cancelled at stand-down.
- **Deviations, not done from the audit:**
  - The dirty flag for a re-hover.
  - F3 one pass a frame.
  - F4 a model generation per provider.
  - F5 the Alts idle pre-warm.
- **Follow-ups:** none beyond smoke SM-PL-1 to 11.

### TradeCraft

Commits (10, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
09d3b95 PL-R-TradeCraft: review fixes (6 confirmed of 7)
7f7977c PL-TC-146: unlimitedVendor on ForeverDB minor 8's corrected vendorInfo
9fd7f62 PL-R-TradeCraft: docs and smoke rows
f9f19dd PL-R-TradeCraft: MEASURE: open timers, the timing section and the no-direct-load check
97a2acd PL-R-TradeCraft: CACHE: the tracker repaints in place and builds once per state
8a9caa0 PL-R-TradeCraft: STEP + IDLE: the recipe index warms in the idle slot
e6de4cd PL-R-TradeCraft: SCHED: ForeverDB through the library's load scheduler
be2f11e PL-R-TradeCraft: frame-budget scenarios
8ee4c19 PL-RV-TradeCraft: standards reference v2.136.0
0744f12 PL-RV-TradeCraft: re-vendor LibKa0s v1.137.0
```

- **Gate (09d3b95):** `KA0S_KIT_CLIENT=forever` 934/0/1; luacheck 0/0 in 136 files; perf 36 checks, 0 over; seeds OK; largest file 1315 lines.
- **Perf:**
  - The Recipe tree's first open made 2 ForeverDB loads in its frame; now 0. The first shopping add made 1; now 0.
  - The recipe index warm moved off the frame after login into the idle slot.
  - The tracker repaint went from 104 calls and about 110 KB to 0 calls and 3.9 KB.
  - The MEASURE timers raised five ceilings slightly. The trackerBandFold bytes rose by about 3 KB, and the cause is unexplained.
- **PL-TC-146 (LibKa0s#146):** ForeverDB minor 8's corrected vendorInfo already classifies through `unlimitedVendor`. The Classify:Sources vendor entries gained `stack` and `restock`, with tests for stack, `vlim` and `vp`-only vendors.
- **Review (6 confirmed of 7):**
  - A failed Full load made the open tree ask again every second frame.
  - loadPending missed a queued Full load.
  - Smoke rows TREE-9 and BADGES-2 described a state that cannot be reached.
  - The recipe index warm was never re-queued after a stand-down.
  - The data addon sizes were wrong.
  - performance.md: partly confirmed. `stepReports` is now set, but `RunDiagnostics` ignores it.
  - Not confirmed: Classify.lua:196. The handlers are unregistered while stood down.
- **Deviations:**
  - The recipe index build is still one call (in the idle slot).
  - `/tc diagnostics` writes 110-112 lines in the verb's frame.
  - A queued ForeverDB load still runs after a stand-down.
  - A shopping add in combat lands at once once ForeverDB is loaded (an intended behaviour change).
- **Follow-ups (library):**
  - ForeverDB request withdrawal.
  - `RunDiagnostics` honouring `stepReports`.
  - `FullStatus()` after a failed Full load.
  - A stepped Recipes index.

### WhatGroup

Commits (8, newest first, `git log master..feat/2026-12-19-perf-loads-windows --oneline`):

```text
5698f50 PL-R-WhatGroup: review fixes (1 confirmed of 1)
2799dc7 PL-R-WhatGroup: docs and smoke rows
3882216 PL-R-WhatGroup: long-frame watch: not armed, under the performance-§12 row
d7ead09 PL-R-WhatGroup: large data: DEPENDENCIES.md declares "Large data: none"
8a0c551 PL-R-WhatGroup: open timer: the popup's opens print [TIMING] lines
7d6dd5d PL-R-WhatGroup: frame-budget scenarios
3a6e799 PL-RV-WhatGroup: standards reference v2.136.0
3b46ffe PL-RV-WhatGroup: re-vendor LibKa0s v1.137.0
```

- **Gate (5698f50):** 1219/0/1 (Retail only); luacheck 0/0; perf 15 checks, 0 over; largest file 1392 lines.
- **Perf:** the popup's open timer costs about 2 KB and 7 API calls per open; popupFirstOpen is 1.0-1.8 ms against 50 ms. The long-frame watch was withdrawn, so reportDiagnostics is back to 16 frames.
- **Review (1 confirmed of 1):** the count ceilings carried +1 slack, so a per-start frame leak would have passed. Count ceilings are now exact; bytes keep +2%.
- **Deviations:** the long-frame watch is not armed. It is a per-frame OnUpdate with the popup closed, which is the re-check trigger of this addon's performance-§12 deviation row.
- **Follow-ups:** the owner's ruling on arming the long-frame watch.
