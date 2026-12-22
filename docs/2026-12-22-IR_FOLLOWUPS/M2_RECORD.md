# M1-M2 record: IR follow-ups (2026-12-22)

Written by FU-REC on 2026-12-22, from git (`git log master..feat/2026-12-22-ir-followups`), the commit bodies, the `refs/notes/ka0s-review` notes and the workers' reports. Nothing in this run was pushed or merged, no tag was pushed and no addon version was bumped. The smoke checks are in `06_SMOKE_TESTS.md` and the CSV `Documents/Ka0sPendingSmoke-2026-12-22-IR-FOLLOWUPS.csv`.

## State

`plan-data/resume-state.sh`: **44 of 46 items done** before this record. The two open items are **FU-IS-TYPE**, blocked with no commit (see below), and FU-REC (this commit). All 23 repos are on `feat/2026-12-22-ir-followups` with clean trees, and the LibKa0s tag v1.139.0 exists locally. `exceptions.tsv` and `checkpoints.tsv` have no rows yet.

## LibKa0s: v1.139.0, local tag

```
d4f23162 FU-LK-REL: v1.139.0's release record (bundle 20261222-193035, ANALYSIS, RESULTS row and band rulings, release-notes lines)
1444b261 FU-LK-REL: v1.139.0
53608c6f FU-LK-REL: two functions over CCN 15 split before the release run (OptionsTabbed part, VirtualBand paintBand)
be2377ce FU-LK-REV: review fixes (9 confirmed of 9)
11175901 FU-LK-TIPFONT: a tooltip's role fonts survive another addon's show (TooltipBlock 5, TooltipBlockRoles 2)
e9f7ac99 FU-LK-163: the export window prints to chat, takes host rows and remembers choices (ExportWindow 4, ExportChat 1)
a7e2eecd FU-LK-KEEP: a kept tab body carries the host's own objects and a host's later fill (OptionsTabbed 6)
3d1bb955 FU-LK-POOL: pooled reorder list takes kinds, heights, headings, host widgets and a stepped build (WidgetsReorder 9, WidgetsReorderPool 2)
4f1a29c7 FU-LK-VB: VirtualBand never redraws inside its own pass (WidgetsVirtualBand 2)
```

The local annotated tag `v1.139.0` (tag object d0373e9b) is on d4f23162 and has not been pushed.

**What shipped:**

| Major | Version key |
|---|---|
| Widgets | 35.4.9.19.3.8.9.9.8.2.3.1.1.1.1.1.2.2 (WidgetsReorder 9, WidgetsReorderPool 2, WidgetsVirtualBand 2) |
| Options | 43.5.48.5.7.3.10.19.6.2.4.22.4.15.8.5.8.9.15.4.1.2.6.3 (OptionsTabbed 6) |
| Export | 2.4.1 (ExportWindow 4, new ExportChat.lua at 1) |
| TooltipBlock | 5.2 |

The kit stays at revision 81.

**Gate at the tagged tree:**
- Tests: 7093 passed, 0 failed, 4 skipped (7097), on both the default and the Forever profile.
- luacheck: 0 warnings / 0 errors in 570 files.
- `tests/perf.lua`: 55 budget checks, 0 over. Seeds pytest: 65 passed. Largest file: ForeverDB.lua at 1452 lines.
- Release run, bundle `docs/automated-tests/20261222-193035/` at 1444b261: lint, tests, perf (55/55) and complexity all pass, with 0 functions over CCN 15 (max 15) and 20 files in the 1000-1500 band.

**Review (FU-LK-REV, be2377ce, note attached): 9 findings, 9 CONFIRMED, 9 fixed test-first.**
1. The ExportChat listener was bound to a stale file-local list (medium). Confirmed in a narrower form: it fails only when a send happens before a later copy loads (an addon loaded on demand). The list is now `lib.__chatArmed`.
2. `KeepDefer` `part()` dropped a fill while a tab was still drawing in steps (low). Fixed.
3. A dataset refusal crashed the window when ExportChat.lua was absent (low). Fixed.
4. The `memory` contract in the docs did not match the code (low). Fixed in the docs and the code comment.
5. A refusal's status line stayed up after a later successful export (low). Fixed.
6. The intermediate Widgets key was listed as shipping (low). Now marked unreleased.
7. The CHANGELOG line count was stale (low). Fixed.
8. The stepped build's budget ignored the host's `onStep` cost (medium). Fixed; a unit test pins it on the kit's clock.
9. `Release` did not turn stepping back on (low). Fixed.

**Deviations and follow-ups:**
- FU-LK-VB found its own interrupted work on arrival (tests and docs written, no source fix) and finished it in place.
- WidgetsVirtualBand's `lib.__bandTops` stayed inside the unreleased minor 2 and did not get a minor 3.
- FU-LK-163:
  - ExportChat.lua loads after ExportWindow.lua, so the Export key reads 2.4.1. The spec's order gave 2.1.4, which sorts below 2.3.
  - The window's minor-4 rows live in ExportChat.lua. Without that file the window draws minor 3's modal.
  - It adds fields the spec does not name: `statusRole`, `chat.headerLines` and `win:Print` overrides.
- FU-LK-KEEP added things the spec does not name: KeepDefer's third return `recorded`, and onReshow's `skinChanged` argument.
- FU-LK-TIPFONT split its work across TooltipBlock and TooltipBlockRoles (key 5.2) to keep TooltipBlock.lua under 1000 lines.
- FU-LK-REL:
  - It split two CCN-over functions (`part` and `paintBand`). That pushed OptionsTabbed.lua from 998 to 1012 lines, now ruled accepted in the 1000-1500 band (trigger: 1100 lines or the next minor that adds a function).
  - The record commit was amended once before the tag, to fix a pre-amend sha in ANALYSIS.md. The first local tag was deleted and re-cut; it was never pushed.
- Perf: the timing-only overs during the run (`recipes.rows`, `skin.repaintAll`, `iconBrowser.gameTab`, `export.csvStep` and the ForeverDB step) did not come back on re-run and look like load noise. The byte figures are deterministic.
- `docs/test-cases.md` lists 7094 cases against 7093 passing, a gap of 1 that was there before this run.
- LibKa0s has no `docs/smoke-tests.md`; its in-client checks are section 1 of `06_SMOKE_TESTS.md`.

## Item Search

```
4ed2516 FU-IS-REV: review fixes (6 confirmed of 6)
599a184 FU-IS-WORTH: worth per kill matches the Keep or Sell verdict
2903187 FU-IS-GAP: a 4 px gap after each creature tooltip icon, the quest line under the name
dd6d77b FU-IS-PANE: left pane 60/40 split, the verdict for an item on the Items tab alone
41148a0 FU-RV-ItemSearch: re-vendor LibKa0s v1.139.0
```

**Gate:** 870 passed, 0 failed, 1 skipped (Forever, serial and `--jobs auto`), luacheck 0/0 in 147 files, and `tests/perf.lua` exit 0 (71 checks, 0 over). The largest shipped file is ItemSearchWindow.lua at 1421 lines.

**What was built:**
- **F2/F3 (FU-IS-PANE):** a 60/40 split, with the verdict shown only for an item on the Items tab. R7's drop selection is removed, so a Drops row opens its item on the first click.
- **F1 (FU-IS-GAP):** the spacer before the name is one unit tall, so the client keeps its full width and the 4 px gap. The cause was read from the screenshot and has not been probed in the client.
- **C4/W1 (FU-IS-WORTH):** each drop counts at its auction net only when `ItemSearchAuction.Via` says Auction; otherwise it counts at the vendor price. A Prices change re-stamps the cache.

**FU-IS-TYPE, search as you type (F4): blocked, no commit, no cause found.** The builder typed through the real path in a headless probe and the drawn match rows were right every time. The path is the library search box (debounce 0), the window's 0.25 s debounce, then runSearch, RefreshMatches and the left pane's paint. The probe covered:
- typing fast and slowly, and backspacing;
- an item, a creature or a quest shown first;
- the Items, NPCs or Quests tab open;
- ForeverDB loaded already, loaded on the first open, or loaded by another addon;
- indexes built step by step, with up to 400k filler items.

The pre-run commit 3442497 behaves the same, so there was nothing to bisect.

In plain words, the cause is **still unknown**: the bug does not happen in the test harness, only in the game. The one real change in that code since the last good build is in the repaint order. Typing now repaints the right pane and the verdict panel before the left list, where it used to repaint the left list first. Pressing Enter does a full repaint, and typing never does. So if the owner sees results only after Enter, the likely suspects are:
- (a) the right pane's paint failing silently, before the left list is painted;
- (b) a tab stuck on "Indexing…" because nothing armed the index stepper (only a show, an open or a creature hover arms it);
- (c) a kept NPCs or Quests tab held while its index builds.

None of these was proven, and no guessed fix was committed. Smoke row FU-IS-TYPE-OBS asks the owner what the list shows after a pause, which tab is open, whether Enter helps, and for the `/is debug` SEARCH and TIMING lines. With those, FU-IS-TYPE is re-run as its own item.

**Review (FU-IS-REV, 4ed2516, note attached): 6 findings, 6 CONFIRMED, 4 fixed, 2 not fixed.**
- 1 and 3 (the same gap, reported twice): FU-IS-TYPE is not on the branch. Confirmed, not fixed (see above).
- 2 and 6: a profile switch kept the old auction-rule worths. Fixed: `reloadProfile` calls `ItemSearchAuction.Restamp`, and a new test was red before the fix.
- 4: the README stated the old "better of" rule. Fixed.
- 5: NS-WIN-21's click step was stale. Fixed, with a pending sign-off row.

**Deviations:**
- FU-RV raised the reportDiagnostics bytes ceiling from 317,300 to 325,000. The extra bytes were put down to the library payload; the old payload was not measured.
- FU-IS-PANE also removed R7's drop selection, `NB.Ask` and the grid's onSelect path, which the new rule left dead. The 12 canned test-mode matches now overflow only at the 520 px minimum.
- FU-IS-GAP changed the spacer height rather than adding a constant, because GAP = 4 already existed.
- FU-IS-WORTH:
  - It adds no per-row `via` field, which pushed `npcHoverColdAuction` over its bytes ceiling. `NPC.AtAuction(d)` derives it instead.
  - An uncached item is still compared at auction.
  - The wording "with auction" is the builder's choice.
- The FU-IS-REV commit subject says 6 confirmed, but only 4 are fixed; the body and the note explain why.

## ConsumableMaster

```
ea60f3f FU-CM-REV: review fixes (5 confirmed of 5)
9673d74 FU-CM-LISTS: every Macros list and the Buttons list on the pooled ReorderPool
a185a8c FU-RV-ConsumableMaster: re-vendor LibKa0s v1.139.0
```

**Gate:** 1762 passed, 0 failed, 1 skipped on both profiles, plain and sharded. luacheck 0/0, tools/seeds 34 passed, and perf exit 0 on both profiles. At the re-vendor the suite was 1759/0/1, the largest file was Category.lua at 1471 lines, and that commit made no host change.

**What was built (C6, option A):** every Macros list (a single tab, the composite sections, Retail Poison) and the Macro Bar's Buttons list is now a pooled list that holds the page's own AceGUI rows. The Buttons rule is a fixed kind. The new `settings/CategoryPools.lua` holds the pool code, and Category.lua is down to 1323 lines.

**Review (FU-CM-REV, note attached): 5 findings, 5 CONFIRMED, 5 fixed.**
- Four were stale docs: settings-panel, ARCHITECTURE/module-map/scope, performance row 7, and the PRIO trigger row.
- One was a perf-gate weakness: a Forever ceiling of 231,300 B on a 62,871 B page, caused by the mock's doubled create log. It was fixed at the root, and the rows were re-pinned to their page figures plus 2%.

**Deviations:** none beyond the perf re-pins. IRRCM-5 (from the parent run) is marked superseded by FUCML-1 to FUCML-9.

## QuickComms

```
c960f8c FU-QC-REV: review fixes (6 confirmed of 6)
3c82a47 FU-QC-LISTS: pool the editor lists and keep the Groups, Pad and Dial tabs (owner call C6)
5bf17a7 FU-RV-QuickComms: re-vendor LibKa0s v1.139.0
```

**Gate:** 2355 passed (1 skipped) on the default and Forever profiles, also with `--jobs auto`. luacheck 0/0, perf exit 0, pytest 17. The largest addon file is modules/Library.lua at 1494 lines.

**What was built (C6, R17):**
- The Callouts list and the Pad and Dial Groups lists are pooled.
- What it sends boxes its rows with `W.RowBox`.
- The Groups, Pad and Dial pages keep one body per tab per member, carrying the pool (`KeepOwn`), the stepped rows (`KeepDefer`), the live lines and a skin-stamp probe.

C1 (the Zoom default stays 0) is recorded in the review addendum with no code change.

**Review (FU-QC-REV, note attached): 6 findings, 6 CONFIRMED, 6 fixed.**
1. A stand-down cut the on-screen list's build and nothing resumed it. This was a real defect, red at 14 of 40 rows. Fixed, with smoke row FU-QC-7.
2. The smoke index row was missing and the IR row was stale. Fixed.
3. v1.138.0 was still named in the docs. Fixed.
4. The known-limitations text on the skin switch was wrong. Fixed.
5. `plainRows` had no test. A test was added.
6. The layout census was stale. Recounted.

**Deviations:** perf ceilings moved for the first pool build (with notes), and a `groupsCalloutsReshow` pin was added. The re-vendor needed the Options stub to gain `KeepOwn` and `KeepDefer`.

## CharacterLedger

```
5632d2d FU-CL-REV: review fixes (3 confirmed of 4)
006d4d8 FU-CL-BOX: the boxed lists move onto LibKa0s's pooled reorder list (C6, option A)
a95b234 FU-RV-CharacterLedger: re-vendor LibKa0s v1.139.0
```

**Gate (Forever):** 1438 passed, 0 failed, 1 skipped. luacheck 0/0, perf 62 checks with 0 over.

**What was built:** the Rows page, Block order and Broker > Pins are pooled lists. Caption and heading lines are fixed kinds, and the pool holds the addon's own widgets. Pins becomes one list whose feed headings keep a drag inside its feed; this retires the six flat lists of GAPS G-40.

**Review (FU-CL-REV, note attached): 4 findings, 3 CONFIRMED, 1 NOT A DEFECT.**
- F1 and F2 (the same defect, reported twice): a click on the tab strip skipped `beforeRender`, so a pooled list stayed on the holder AceGUI had taken back. Fixed: the holder's OnRelease now parks the list. Three tests click the strip and were red before the fix; smoke row FU-CL-REV-1 was added.
- F3: the Layout.lua header was stale. Fixed.
- F4: pooled marks' repaint on a skin switch. Not a defect, because they share `paintMark`.

**Deviations:** the re-vendor re-pinned four bytes ceilings (+1392/+1392/+144/+144), bisected to WidgetsVirtualBand minor 2's pass guard. FU-CL-BOX re-pinned five page ceilings to the pooled figures: more frames on a first open, far fewer widgets, and none on a switch.

## MultiMeters

```
42daaf4 FU-MM-REV: review fixes (2 confirmed of 2)
0a6cd49 FU-MM-EXPORT: move the export modal onto LibKa0s-Export-1.0's window (LibKa0s#163, owner call C7)
1419ffc FU-RV-MultiMeters: re-vendor LibKa0s v1.139.0
```

**Gate:** 2846 passed, 0 failed, 1 skipped (serial and `--jobs auto`), luacheck 0/0, perf exit 0, largest file 1487 lines. The re-vendor stood at 2866; the send cases then moved to the library's `tests/test_export_chat.lua`.

**What was built (C7, O1):** the modal is the library's window, with rows in this order: Metric, Lines, Channel, Whisper to directly under Channel, then the two buttons.
- Memory goes through the existing `export.*` settings, so no SavedVariables key moved.
- `hideSingleFormat`, `chevron` and the addon's own flat buttons are used.
- `modules/Export_Modal.lua` and the addon's own send code are retired.
- One visible difference: test mode now prints at the real send pace (EXPORT-65).

**Review (FU-MM-REV, note attached): 2 findings, 2 CONFIRMED, 2 fixed.**
- EXPORT-61 had stale timing marks.
- The `.luacheckrc` reader count was stale.

Both are doc and comment changes only.

**Deviations:** the `exportFirstOpen`, `exportReopen` and `windowsTab_frame3` perf ceilings were re-recorded, bisected to the library-built copy window.

## OutfitterReborn

```
a58d7d7 FU-OR-REV: review fixes (1 confirmed of 1)
0cf4897 FU-OR-TAB: draw the Forever side tab's outfit icon whole (owner call C2)
9433b49 FU-RV-OutfitterReborn: re-vendor LibKa0s v1.139.0
```

**Gate:**
- Default profile: 1792 passed, 0 failed, 83 skipped.
- Forever profile: 1819 passed, 0 failed, 56 skipped, of 1875.
- luacheck 0/0 in 217 files, perf exit 0, and Dock.lua at 901 lines.

**What was built (C2):** the Forever side tab draws its icon whole. This is the deviation DEV-SIDE-TAB-ICON-WHOLE, an exemption to the 0.08 crop rule. The Retail tab stays cropped.

**Review (FU-OR-REV, note attached): 1 finding, CONFIRMED, fixed.** The deviation id was not cited in code or tests. It is now cited at four sites in Dock.lua and in three tests, as comments only.

## DropWatcher

```
9c324d7 FU-DW-BAND: host regression test for the band redrawn inside its own pass
d3e0ef3 FU-RV-DropWatcher: re-vendor LibKa0s v1.139.0
```

**Gate at the re-vendor:**
- Retail: 2802 passed, 0 failed, 6 skipped.
- Forever: 2690 passed, 0 failed, 113 skipped.
- luacheck 0/0 in 280 files. Perf exit 0 on both profiles; Retail needed a re-run for timing. Seeds: 14 passed.

FU-DW-BAND adds one test, and the README badge is at 2803. The test fires OnSizeChanged inside the band's height read; it was red under WidgetsVirtualBand minor 1. The fix itself is the library's (FU-LK-VB). The plan has no review item for DropWatcher, and no note.

## Re-vendor only (14 addons)

Each re-vendor copied both payloads whole from the local tag, rolled the provenance line, kept the declarations, re-ran the prune and wrote a frozen `docs/revendor/2026-12-22-v1.139.0/` bundle. Nothing was adopted; every candidate is "deferred, out of scope". Almost every addon needed the same contract fix to stay green: the degraded Options stub gains `KeepOwn` and `KeepDefer` (OptionsTabbed 6, surface parity). The exceptions are noted in the table. None of these addons has a review item.

| Repo | Commit | Gate | Other fixes |
|---|---|---|---|
| AbsorbTracker | 1569de5 | 1295/0/1 both profiles; luacheck 0/0 (103); perf 0 | generalTabBehavior bytes 140,900 -> 143,800 |
| AuraMaster | 262bfa3 | 2733/0/1 default, 2732/0/2 Forever; luacheck 0/0 (252); perf 0 (76 checks); spell-research 458 | two doc citations moved (ARCHITECTURE.md:157, midnight-quirks.md:1124) |
| BankLedger | d42a813 | Retail 2020/0/4, Forever 1998/0/26; luacheck 0/0 (143); perf 0 | README badge to 2020 |
| CombatTrail | 0d15dae | 2059/0/1 default, 2049/0/1 Forever; luacheck 0/0 (235); perf 0; seeds 37 | none (no stub change needed) |
| KickCD | 1ccefcd | Retail 2116/0/1, Forever 2106/0/11; luacheck 0/0 (191); perf 0 (56) | none |
| LibKa0sSkinTester | 34e659d | 1057/0/1 both; luacheck 0/0 (90); perf 0 | tests/loader.lua loads ExportChat.lua |
| LootHistory | 93a0ec84 | 3563/0/4 default, 3544/0/23 Forever; luacheck 0/0 (280); perf 0 (75); seeds 17 | lib load list + ExportChat; release-pin tests; exportFirstOpen bytes 188,500 -> 192,800; `--jobs auto` not repeated (load 16) |
| PanelMaster | d293373 | 1351/0/1 both; luacheck 0/0 (98); perf 0 | dated smoke note: no new check owed |
| PartyFrameEnhanced | 91e59e3 | 807/0/1 both; luacheck 0/0 (101); perf 55, 0 over | none |
| PremadeGroupsFilterExtension | a23681e | 708/0/1; luacheck 0/0 (84); perf 0 (28) | tests/loader.lua loads ExportChat.lua |
| PrettyChat | a281842 | 780/0/1 both; luacheck 0/0 (77); perf 0 (19); seeds 21 | none |
| RangeMaster | 593baa1 | 1005/0/1 both; luacheck 0/0 (127); perf 0; seeds 23 | none |
| TradeCraft | 7460ac3 | 951/0/1 Forever; luacheck 0/0 (137); perf 0 (37) | none |
| WhatGroup | 53ddba9 | 1221/0/1 (Retail only); luacheck 0/0 (82); perf 0 | tests/loader.lua loads ExportChat.lua |

## Follow-ups

- **FU-IS-TYPE (F4):** re-run it as its own item once the owner has recorded FU-IS-TYPE-OBS. Until then resume-state reports it as TODO. An `exceptions.tsv` row is not right here, because the work is not done.
- **FU-IS-GAP:** if NS-TIP-25 fails, the gap's cause needs a probe in the client.
- **LibKa0s:** OptionsTabbed.lua is at 1012 lines, in the band. Its trigger is 1100 lines or the next minor that adds a function.
- **Consumers:** a consumer that does not adopt the new surfaces still owes nothing. Each re-vendor pinned the new minors.

## What the lead still owes

1. **M2 checkpoint:** run every addon's gate and the LibKa0s gate. Then push the 23 feature branches (LibKa0s, the 21 addons, CommonTasks) and their `refs/notes/ka0s-review` notes, and append a row to `checkpoints.tsv`. Only with the owner's authorization for this run.
2. **Owner smoke:** the 70 rows in `06_SMOKE_TESTS.md` and the CSV, including the FU-IS-TYPE-OBS observation. Record the results in the addon files and the sheet. Never mark them passed for the owner.
3. **FU-IS-TYPE:** re-run with the owner's observation.
4. **Finalize** on the owner's go-ahead: `/dev-copilot:finalize` in order (LibKa0s, then the 21 addons, then CommonTasks), merging `--no-ff` and deleting the branches.
5. **Push the v1.139.0 tag** (d0373e9b on d4f23162), only on the owner's go-ahead.
6. **Close LibKa0s #160, #161, #162 and #163** after the smoke passes. #162 is the band fix, #161 the pooled lists, #160 the kept bodies, and #163 the export window's chat.
