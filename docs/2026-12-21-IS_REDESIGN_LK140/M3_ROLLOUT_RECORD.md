# M2 + M3 rollout record

Written 2026-12-22 by IR-REC (M4). It records what the M2 (Item Search) and M3 (the other 20 roster addons) items left on `feat/2026-12-21-is-redesign-lk140` in each repo. M1 (LibKa0s v1.138.0, standard v2.137.0, dev-copilot 2.32.0) is recorded in `plan-data/checkpoints.tsv`.

Sources:

- the commit lists come from `git log master..feat/2026-12-21-is-redesign-lk140 --oneline` in each repo;
- the gate figures and review verdicts come from the `refs/notes/ka0s-review` note on each branch head and the item's commit bodies;
- the deviations come from the items' reports and commit bodies.

IR-REC did not run the gates again.

State at the time of writing:

- `resume-state.sh` shows 75 of 76 items done; IR-REC is the last.
- Every repo is on the feature branch with a clean tree.
- The LibKa0s tag v1.138.0 exists locally only.
- Nothing from M2 or M3 has been pushed, and nothing is merged.
- No addon version was bumped and no addon was tagged.

## Summary

| Repo | Clients | Commits | Gate at head (tests passed/failed/skipped) | Review: confirmed of raised | New + reworded smoke rows |
|---|---|---:|---|---|---:|
| ItemSearch | Forever | 20 | 867/0/1 | 10 of 10 | 48 |
| AbsorbTracker | both | 5 | 1295/0/1 on both profiles | 0 of 0 | 6 |
| AuraMaster | both | 6 | 2733/0 Retail, 2732/0/2 Forever | 6 of 6 | 10 |
| BankLedger | both | 5 | 2020/0/4 Retail, 1998/0/26 Forever | 2 of 3 | 3 |
| CombatTrail | both | 6 | 2059/0 Retail, 2049/0 Forever | 1 of 1 | 7 |
| ConsumableMaster | both | 7 | 1759/0/1 on both | 1 of 1 | 11 |
| DropWatcher | both | 6 | 2802/0/6 Retail, 2690/0/113 Forever | 4 of 5 (3 fixed, 1 confirmed and kept as intended) | 9 |
| KickCD | both | 8 | 2116/0/1 Retail, 2106/0/11 Forever | 3 of 3 | 7 |
| LibKa0sSkinTester | both | 5 | 1057/0/1 on both | 0 of 0 | 4 |
| LootHistory | both | 9 | 3562/0 Retail, 3543/0 Forever | 2 of 2 | 9 |
| MultiMeters | Retail | 8 | 2866/0/1 | 3 of 4 | 10 |
| OutfitterReborn | both | 5 | 1792/0 Retail, 1817/0 Forever | 1 of 2 (one defect reported twice) | 7 |
| PanelMaster | both | 5 | 1351/0 on both | 1 of 1 | 4 |
| PartyFrameEnhanced | both | 6 | 807/0 on both | 3 of 3 | 6 |
| PremadeGroupsFilterExtension | Retail | 5 | 708/0/1 | 0 of 0 | 2 |
| PrettyChat | both | 5 | 780/0/1 on both | 0 of 0 | 2 |
| QuickComms | both | 6 | 2341/0/1 on both | 3 of 3 | 9 |
| RangeMaster | both | 6 | 1005/0/1 on both | 0 of 0 | 4 |
| CharacterLedger | Forever | 10 | 1429/0/1 | 6 of 7 | 8 |
| TradeCraft | Forever | 11 | 951/0/1 | 3 of 4 | 10 |
| WhatGroup | Retail | 5 | 1221/0 | 1 of 1 | 3 |

Every repo also reports these at its head:

- `ka0s-bounded luacheck .`: 0 warnings / 0 errors.
- `tests/perf.lua`: exit 0.
- No authored `.lua` file over 1500 lines.
- `--jobs auto` green wherever the report names it.

A Forever-only addon runs its suite as `KA0S_KIT_CLIENT=forever`, and a Retail-only addon runs the default profile only. The smoke rows are gathered in `06_SMOKE_TESTS.md`, which holds 199 checks: 10 library, 10 Item Search ruling and 179 addon rows.

Three things hold for every addon:

- **Re-vendor.** Each IR-RV item copied both payloads from the local tag v1.138.0 (kit revision 78 to 81) and rolled the provenance line. It wrote `LibKa0s forever: no.`, except in ItemSearch and TradeCraft, which have `yes` and list `LibKa0sForever.xml` in the TOC. The frozen bundle is `docs/revendor/2026-12-22-v1.138.0/`.
- **Contract fix.** The usual fix was a no-op `KeepProbe` in the degraded Options stub (OptionsTabbed 5).
- **Standards reference.** The refresh only restamped the vendored quirks blocks v2.136.0 to v2.137.0. Their bodies were already byte-identical.

## Per repo

### ItemSearch (M2)

Commits:

```
d8d895c IR-IS-REV: review fixes (10 confirmed of 10)
71d2e65 IR-IS-ADOPT: docs and smoke rows for the library adoptions and the redesign
128471e IR-IS-ADOPT: kept settings bodies across tab, skin and profile switches (#160, R17)
d2ac7f3 IR-IS-ADOPT: game icon art cropped by the library's ICON_CROP everywhere (spec §1.4, R10)
01d6e3a IR-IS-ADOPT: the section order list on the library's pooled ReorderPool (#161)
3c1946b IR-IS-ADOPT: withdraw the pending loads at the stand-down; Full failed settles the ask (#155)
dd8febd IR-IS-ADOPT: waypoints on the library's shared list, TomTom by folder name, Chat only (#141, R14)
e6239ed IR-IS-W6: lazy item tabs, counts first and the open tab's rows alone (spec §3.6, LibKa0s#157)
f2dec22 IR-IS-W5: one column grammar on every item, creature and quest tab (R9, spec §3.5)
77e17ea IR-IS-W4: NPC Drops as Item, Chance, Quest, Verdict, Value, pin; flex weights (R8, spec §3.4)
970fb23 IR-IS-W3: verdict box for every item shown and the selected NPC drop row (R7, spec §3.3)
3c62b21 IR-IS-W2: search tabs Items | NPCs | Quests under the box, one tab's search a keystroke, Indexing (R6, #156)
269dd63 IR-IS-W1: window default 1180 x 680, minimum 900 x 520, left pane 260 (R9)
f32d580 IR-IS-T5: tooltip on the library TooltipBlock line roles, a rule between sections (#142)
ee5f9ff IR-IS-T4: worth per kill at the best of vendor and auction (R5)
6e03d2d IR-IS-T3: item icons with the verdict edge on Top drops and Still need (R4)
9b9ff30 IR-IS-T2: creature tooltip verbs and quest-log progress (R2, R3)
fef9ad5 IR-IS-T1: creature tooltip quest marks in the game's convention (R1)
46bb130 IR-RV-ItemSearch: standards reference v2.137.0
47df452 IR-RV-ItemSearch: re-vendor LibKa0s v1.138.0
```

**Gate.** The suite grew from 816 to 867 passed, with 0 failed and 1 skipped (868 total), on the Forever profile, serial and `--jobs auto`. Lint: luacheck 0/0 in 146 files. Perf: `tests/perf.lua` exits 0 with 71 checks and none over. The largest file is `modules/ItemSearchWindow.lua` at 1414 lines.

**Review (IR-IS-REV).** All 10 findings were confirmed; 1 and 8 are the same bug. All were fixed in d8d895c:

| # | Finding | Fix |
|---|---|---|
| 1/8 | `SetQuery` left `deferTimer` armed, so a new query ran into the old matches and locked the tab pick | `SetQuery` cancels the timer (red test first) |
| 2 | `IndexStep` searched again on a hidden window | It returns early while hidden; the new `WS.Shown` searches one frame after reopen |
| 3 | Stale smoke index | Fixed |
| 4 | `compat-layer.md` drift | Fixed |
| 5 | TomTom-refused fallback untested | Test added |
| 6 | The verdict panel built full facts for a creature drop | It reads `IS.BadgeFacts` |
| 7 | No perf scenario for an Auctionator-priced cold hover | `npcHoverColdAuction` added |
| 9 | Worth per kill was cut off at 900 px | Worth now comes before the zone |
| 10 | Drops Item header tip and stale Auction comments | Reworded |

Deviations recorded by the items:

- **Tooltip edge (T3).** The verdict edge is the icon frame's own tinted fill with the art inset one pixel, because `S.IconBorder` has no tone option. The icon replaces the bullet. With the badge off, Still need edges are neutral too.
- **Worth (T4).** Worth uses Auctionator's raw price (the lead's call). The scan stamp moves only on `AUCTION_HOUSE_CLOSED`, because Forever's Auctionator has no update callback.
- **Roles (T5).** The `group` role and the heading band are unused. Headings change from muted gold to `gtip.title` under Ka0s Default (NS-TIP-22). Section rules follow the existing Separator line setting.
- **Drops columns (W4).** The column keys stay `badge` and `perKill`. Schema step 4 removes `window.auctionColumn`; the #141 migration took step 5.
- **Column grammar (W5).**
  - Crafting has no pin column, because nothing maps a recipe to its trainers.
  - A verdict still pending on Skinned into and Rewards shows "..." until the tab is built again.
  - NPC Quests' For you still says "Too high" where item Quests says "from level N".
- **Tab counts (W6).** The counts come from the cached item facts, not `ItemSourceCounts`, so that every label equals the rows its tab will show. The lead can overrule this.
- **Settings and loads (ADOPT).** The Keep or Sell page is not kept, because LibKa0s-Verdict-1.0's host tabs make no promise of a faithful re-show. A TomTom refusal now falls back to the arrow or to chat. Commit 3c1946b went in without the full gate re-run after a test-text change; every later commit passed the full gate.

Follow-ups:

- The README test badge reads 863 and the suite runs 867; this is for sync-docs.
- `docs/smoke-tests.md` is at 1506 lines. The cap covers `.lua` only, so this is no breach, but the file is getting long.
- A plural kill objective such as "Kobolds slain" does not match a creature and falls back to "kill · in your log".
- The `WS.IndexStep` call from the creature stepper has no end-to-end test.
- IS-66 and IS-67 may be hard to stage in game.

### AbsorbTracker

```
0ecc0ba IR-R-AbsorbTracker: review fixes (0 confirmed of 0)
cf715a3 IR-R-AbsorbTracker: docs and smoke rows
ad117d6 IR-R-AbsorbTracker: #154: the diagnostics report fills the console a step a frame
36c5073 IR-RV-AbsorbTracker: standards reference v2.137.0
0fa9202 IR-RV-AbsorbTracker: re-vendor LibKa0s v1.138.0
```

- **Gate:** 1295/0/1 on both profiles, also with `--jobs auto`. Lint 0/0 in 103 files. Perf exit 0 (42 checks). The largest file is 1184 lines.
- **Review:** no findings. Commit 0ecc0ba is empty.
- **Changes and deviations:**
  - The addon draws no game icon art, so there was no icon crop commit.
  - #154 was adopted: `stepReports`, `DIAG_QUEUED`, and `CancelReport` at the stand-down. The `reportDiagnostics` ceilings were tightened.
  - The "run changes nothing" test now counts live timers.
- **Follow-ups:**
  - `/at list` (286 lines) is not stepped; this is a library follow-up.
  - The recorded text of DIAG-19 is out of date. IR-AT-1 replaces it.
  - The re-vendor's RV138-1 and RV138-2 are owed.

### AuraMaster

```
5d5a025 IR-R-AuraMaster: review fixes (6 confirmed of 6)
eb02b34 IR-R-AuraMaster: docs and smoke rows
0294086 IR-R-AuraMaster: #160: the Filters section keeps its tabs
44c0c7d IR-R-AuraMaster: icon art cropped 0.08 through the library
1e06467 IR-RV-AuraMaster: standards reference v2.137.0
4b74ceb IR-RV-AuraMaster: re-vendor LibKa0s v1.138.0
```

- **Gate:** 2733/2733 on Retail; 2732 passed and 2 skipped on Forever. Lint 0/0. Perf exit 0 (76 checks). One perf run exited 1; three reruns exited 0. pytest 458 passed.
- **Review:** all 6 findings confirmed and fixed:
  1. A kept Overrides tab showed a stale verdict. It now has its own `KeepProbe`.
  2. and 3. `keep = onLeave and false or nil` was always nil. The reviewer's suggested fix was wrong too, so it became an explicit `if`.
  4. `module-map.md` listed ForeverDB.
  5. Dead ForeverDB test branch.
  6. The degraded crop fallbacks diverged from the library on NaN and inf input. A parity test was added.
- **Deviations:**
  - The perf exit-1 run is a possible flake to watch.
  - Four byte ceilings were re-pinned for the kept Filters bodies.
- **Follow-ups:** none.

### BankLedger

```
e120ea7 IR-R-BankLedger: review fixes (2 confirmed of 3)
ad0f902 IR-R-BankLedger: docs and smoke rows
1552630 IR-R-BankLedger: #159: export onto the library ExportWindow and stepped job
4da345d IR-RV-BankLedger: standards reference v2.137.0
054fd29 IR-RV-BankLedger: re-vendor LibKa0s v1.138.0
```

- **Gate:** 2020/0/4 Retail, 1998/0/26 Forever, serial and `--jobs auto`. Lint 0/0. Perf exit 0. The largest file is 1345 lines.
- **Review:**
  - F1, rejected: the export build steps in combat. The library contract sets `combat = "run"` on purpose.
  - F2, confirmed and fixed: "three callers" of `B:MakeCloseButton` in the docs.
  - F3, partly confirmed and fixed: stale comments and the dead `opts.companion` in `B:HeaderMarks`.
- **Changes and deviations:**
  - The export modal is now the library's ExportWindow with its stepped Job. Insights is a `prepare` provider.
  - The History export offers csv and tsv only (19 columns).
  - Three export ceilings rose.
  - The 2026-12-08 Export decline is superseded.
  - There is no icon site: the class circles are exempt.
- **Follow-up:** if the owner wants exports to pause in combat again, that is a LibKa0s change.

### CombatTrail

```
bcebf45 IR-R-CombatTrail: review fixes (1 confirmed of 1)
cb1ab78 IR-R-CombatTrail: docs and smoke rows
a7033b6 IR-R-CombatTrail: #161: the column drag read through Table:IsDragging()
10b3f82 IR-R-CombatTrail: icon art cropped 0.08 through the library
785d100 IR-RV-CombatTrail: standards reference v2.137.0
fb3086b IR-RV-CombatTrail: re-vendor LibKa0s v1.138.0
```

- **Gate:** 2059/0 default, 2049/0 Forever, both also with `--jobs auto`. Lint 0/0. Perf exit 0.
- **Review:** 1 finding, confirmed and fixed. The anti-pattern #140 scan missed 100-grid markup and exempted the whole of `CoreSetup.lua`; it now checks exact lines.
- **Deviations:**
  - The addon has no ReorderList, so for #161 the Results Table gained its own documented `Table:IsDragging()`.
  - Four Retail API ceilings rose because of the secret guard in `CropIcon`.
- **Follow-ups:** none.

### ConsumableMaster

```
772d1a7 IR-R-ConsumableMaster: review fixes (1 confirmed of 1)
e47371e IR-R-ConsumableMaster: docs and smoke rows
e47e1b2 IR-R-ConsumableMaster: #154: /cm diagnostics stepped, its deviation retired
81b5f01 IR-R-ConsumableMaster: #161: Stat Priority list on the pooled ReorderPool
42054fd IR-R-ConsumableMaster: icon art cropped 0.08 through the library
43ff78e IR-RV-ConsumableMaster: standards reference v2.137.0
6d3d0d9 IR-RV-ConsumableMaster: re-vendor LibKa0s v1.138.0
```

- **Gate:** 1759/0/1 on both profiles. Lint 0/0. Perf exit 0 (54 checks).
- **Review:** 1 finding, confirmed and fixed. The pooled list's holder was 4 px short; it is now sized to one stride per stat (IRRCM-6).
- **Deviations:** four reorder sites stay on ReorderList, with the reason recorded in `ARCHITECTURE.md`:
  - Category, CategoryComposite and CategoryPoison, whose rows are AceGUI widgets;
  - MacroBarSlots, whose rows are not one contiguous stack.
- **Follow-ups:** none.

### DropWatcher

```
decbca6 IR-R-DropWatcher: review fixes (4 confirmed of 5)
0a50bcc IR-R-DropWatcher: docs and smoke rows
fabbcd1 IR-R-DropWatcher: #162: the tables and compact views draw through W.VirtualBand
c68d669 IR-R-DropWatcher: icon art cropped 0.08 through the library
ba71f18 IR-RV-DropWatcher: standards reference v2.137.0
828d066 IR-RV-DropWatcher: re-vendor LibKa0s v1.138.0
```

- **Gate:** 2802/0/6 Retail, 2690/0/113 Forever. Lint 0/0. Perf exit 0. The largest file is 1358 lines.
- **Review:**
  1. Paper-doll slot art drawn whole: not a defect (framed UI art). The comment was widened.
  2. The compact title lost its place mid-resize: confirmed and fixed with an `OnSizeChanged` hook (IR138-7).
  3. The library-absent fallback crop: not a defect.
  4. `WG.Drawn` doc: confirmed and fixed.
  5. Slot pictures untested: confirmed, test added.
- **Changes and deviations:**
  - `modules/WindowSpan.lua` was removed in favour of `W.VirtualBand`.
  - Six byte ceilings rose by about 2%.
  - The Rolls panel header icon is now cropped.
- **Follow-ups:** none.

### KickCD

```
f2537d3 IR-R-KickCD: review fixes (3 confirmed of 3)
88883b6 IR-R-KickCD: docs and smoke rows
de4c39b IR-R-KickCD: #161: pin the kept pool across a full render
e25effc IR-R-KickCD: #161: the Spells list on the pooled reorder list
6d0772b IR-R-KickCD: #161: the Spells page reads IsDragging() instead of .dragging
d980a5a IR-R-KickCD: icon art cropped 0.08 through the library
e3dcbe5 IR-RV-KickCD: standards reference v2.137.0
9e15e92 IR-RV-KickCD: re-vendor LibKa0s v1.138.0
```

- **Gate:** 2116/0/1 Retail, 2106/0/11 Forever, serial and `--jobs auto`. Lint 0/0. Perf exit 0.
- **Review:** all 3 findings confirmed and fixed:
  1. `rebindRow` re-dress was untested. A mutation-checked test was added.
  2. Stale ReorderList comments.
  3. Smoke IR-2 gave two outcomes; it now says the value clamps to 0.08.
- **Changes and deviations:**
  - A 25-row list change now builds 0 widgets, down from 225 (about 18 ms to 8 ms offline).
  - The "25-row list change not met" deviation is retired.
- **Follow-ups:** none.

### LibKa0sSkinTester

```
4cbd951 IR-R-LibKa0sSkinTester: review fixes (0 confirmed of 0)
39b48d7 IR-R-LibKa0sSkinTester: docs and smoke rows
ee42e0b IR-R-LibKa0sSkinTester: icon art cropped 0.08 through the library
556ad55 IR-RV-LibKa0sSkinTester: standards reference v2.137.0
07b19c3 IR-RV-LibKa0sSkinTester: re-vendor LibKa0s v1.138.0
```

- **Gate:** 1057/0/1 on both profiles. Lint 0/0. Perf exit 0.
- **Review:** no findings.
- **Changes:**
  - Both game-icon samples go through `Core.SetIcon`.
  - Overlays gained an IconText line.
  - There is no zoom setting, so there is no IconFloor site.
- **Follow-ups:** none.

### LootHistory

```
9bf07fa7 IR-R-LootHistory: review fixes (2 confirmed of 2)
9c55685e IR-R-LootHistory: docs and smoke rows
03064cc1 IR-R-LootHistory: #140: the farm windows lay their title again after its text changes
453e729e IR-R-LootHistory: #161: the three settings reorder lists are pooled lists
8944e03f IR-R-LootHistory: #159: the History and Insights exports gather and write in steps
003ffdcc IR-R-LootHistory: #142: the holdings tooltip draws by the library's line roles
f9a223be IR-R-LootHistory: icon art cropped 0.08 through the library
bed3b2d0 IR-RV-LootHistory: standards reference v2.137.0
2961fc8a IR-RV-LootHistory: re-vendor LibKa0s v1.138.0
```

- **Gate:** 3562/0 default, 3543/0 Forever, serial and `--jobs auto`. Lint 0/0. Perf exit 0. Seeds pytest 17 passed.
- **Review:** both findings confirmed and fixed:
  1. Docs still named ReorderList after #161.
  2. The `|T 8:92` fallback was written by hand; it is now derived from `ICON_CROP`.

  Not a defect: the `ICON_CROP or 0.08` feature-detect fallbacks, which the library sanctions.
- **Changes and deviations:**
  - The toast Zoom default rose from 0.07 to 0.08.
  - The holdings subrow and note colours moved to the role tones, which is a visible change (TIP-30).
  - The "Export All data" over-budget entry is retired.
- **Follow-ups:** none.

### MultiMeters

```
69c09d7 IR-R-MultiMeters: review fixes (3 confirmed of 4)
323b001 IR-R-MultiMeters: docs and smoke rows
d62d06f IR-R-MultiMeters: #154: /mm diagnostics steps; its one-frame limitation retired
1eb1bee IR-R-MultiMeters: #161: the Columns block editor on the pooled reorder list
b3109e4 IR-R-MultiMeters: #159: CSV written by the library's export serializer; the modal stays
bf24efd IR-R-MultiMeters: icon art cropped 0.08 through the library
cf19e86 IR-RV-MultiMeters: standards reference v2.137.0
e977a68 IR-RV-MultiMeters: re-vendor LibKa0s v1.138.0
```

- **Gate:** 2866/0/1 on the default profile (Retail-only). Lint 0/0. Perf exit 0. The largest file is 1487 lines.
- **Review:**
  1. Degraded Columns list: not a defect, since master raised there.
  2. Docs still named ReorderList: confirmed and fixed.
  3. SKIN-45 still said 0.07: confirmed, reworded.
  4. The debug flag was read once: confirmed and fixed test-first.
- **Deviations:**
  - The export modal stays the addon's own, not ExportWindow. Moving it would drop Print to Chat, the whisper row and the remembered choices. This is recorded in Known limitations with a re-check trigger.
  - There is no stepped build, because an export is at most 40 rows.
  - The boundary rule is now a 1 px divider on the last enabled row, where it was a 12 px heading. This is a visible change (PANEL-67).
  - The `windowsEntry_visibility` bytes ceiling rose from 516,000 to 751,300, an AceGUI-pool artifact.
- **Follow-ups:** none beyond the recorded re-check trigger.

### OutfitterReborn

```
2465dfe IR-R-OutfitterReborn: review fixes (1 confirmed of 2)
3a9d9af IR-R-OutfitterReborn: docs and smoke rows
75dc254 IR-R-OutfitterReborn: icon art cropped 0.08 through the library
3ed5703 IR-RV-OutfitterReborn: standards reference v2.137.0
6cf56fb IR-RV-OutfitterReborn: re-vendor LibKa0s v1.138.0
```

- **Gate:** 1792/0 default, 1817/0 Forever, serial and `--jobs auto`. Lint 0/0. Perf exit 0 (27 checks). Seeds 17 passed.
- **Review:** F1 and F2 are one defect: the outfit bar cropped glyph icons, and `S.IconBorder` re-cropped them on every skin paint. Confirmed and fixed:
  - `Bar.SetButton` now draws through `NS.SetIcon`, only when the icon changes.
  - The skin edge's `IconBorder` takes `zoom = false`.
  - Smoke row IR-OR-7 was added.
- **Deviations:** the Forever side tab's icon is now cropped.
- **Follow-up:** IR-OR-3 asks the owner whether the cropped Forever side tab reads right beside the neighbouring Blizzard tabs, or whether it should be drawn whole.

### PanelMaster

```
3363657 IR-R-PanelMaster: review fixes (1 confirmed of 1)
ab9886c IR-R-PanelMaster: docs and smoke rows
4783891 IR-R-PanelMaster: #154: /pm diagnostics fills a step a frame
01f361a IR-RV-PanelMaster: standards reference v2.137.0
3ea4c0b IR-RV-PanelMaster: re-vendor LibKa0s v1.138.0
```

- **Gate:** 1351/0 on both profiles. Lint 0/0. Perf exit 0.
- **Review:** 1 finding, confirmed and fixed. No suite reached the stepped first visit (#160); a 30 px viewport test was added.
- **Changes:**
  - The addon draws no game icon art. Its two `SetTexCoord` calls are exempt UV transforms.
  - The "RunDiagnostics not stepped" deviation is retired.
- **Follow-ups:** none.

### PartyFrameEnhanced

```
59f66cd IR-R-PartyFrameEnhanced: review fixes (3 confirmed of 3)
ffe7607 IR-R-PartyFrameEnhanced: docs and smoke rows
69d9170 IR-R-PartyFrameEnhanced: LibKa0s#160: kept tab bodies survive a profile change and the banner's unit switch
947ec30 IR-R-PartyFrameEnhanced: icon art cropped 0.08 through the library
e450d47 IR-RV-PartyFrameEnhanced: standards reference v2.137.0
10b4feb IR-RV-PartyFrameEnhanced: re-vendor LibKa0s v1.138.0
```

- **Gate:** 807/0 on both profiles. Lint 0/0. Perf exit 0. The largest file is 909 lines.
- **Review:** all 3 findings confirmed and fixed, with no behaviour change:
  1. A stale `keep` comment.
  2. `settings-panel.md` drift.
  3. A test title.
- **Changes:**
  - Each banner-all row now re-shows a kept body: 1 widget and about 43 KB, where it used to build 45-61 widgets and 440-720 KB.
  - INSTALL-4 is reopened against v1.138.0.
- **Follow-ups:** none.

### PremadeGroupsFilterExtension

```
eec4821 IR-R-PremadeGroupsFilterExtension: review fixes (0 confirmed of 0)
dcba8c5 IR-R-PremadeGroupsFilterExtension: docs and smoke rows
3014092 IR-R-PremadeGroupsFilterExtension: #154: diagnostics step on the stepReports console, queued line localized
964d230 IR-RV-PremadeGroupsFilterExtension: standards reference v2.137.0
f5c912b IR-RV-PremadeGroupsFilterExtension: re-vendor LibKa0s v1.138.0
```

- **Gate:** 708/0/1 (Retail-only). Lint 0/0. Perf exit 0.
- **Review:** no findings.
- **Changes:**
  - The addon draws no game icon art.
  - `DIAG_QUEUED` is now in the addon's own words.
  - The README badge was 698 and now reads 708.
- **Follow-ups:** none.

### PrettyChat

```
441fc4a IR-R-PrettyChat: review fixes (0 confirmed of 0)
8ada025 IR-R-PrettyChat: docs and smoke rows
b139da8 IR-R-PrettyChat: #154: diagnostics queue behind a filling report on the stepped console
10e5d0b IR-RV-PrettyChat: standards reference v2.137.0
7c589bc IR-RV-PrettyChat: re-vendor LibKa0s v1.138.0
```

- **Gate:** 780/0/1 on both profiles. Lint 0/0. Perf exit 0.
- **Review:** no findings.
- **Changes:**
  - The only `|T` markup is mirrored Blizzard GlobalStrings, which is exempt.
  - No page passes `keep`, so no `ViewSwitch` is owed.
- **Follow-ups:** none.

### QuickComms

```
ed06010 IR-R-QuickComms: review fixes (3 confirmed of 3)
384a7b5 IR-R-QuickComms: docs and smoke rows
eea990c IR-R-QuickComms: #161: the reorder lists stay on ReorderList, the reasons recorded
da05791 IR-R-QuickComms: icon art cropped 0.08 through the library
d9f8731 IR-RV-QuickComms: standards reference v2.137.0
cf2a198 IR-RV-QuickComms: re-vendor LibKa0s v1.138.0
```

- **Gate:** 2341/0/1 on both profiles, also with `--jobs auto`. Lint 0/0. Perf exit 0 on both (74 checks). pytest 17 passed. The largest file is 1494 lines.
- **Review:**
  - F1, confirmed and fixed: no page opted into #160. Auto-thank and General now keep their tabs, and `Ed.RequestRefresh` runs under `ViewSwitch`.
  - F2 and F3, the same item, confirmed as a recording gap: the Zoom default stays 0.
- **Deviations:**
  - Both reorder sites stay on ReorderList: the stepped AceGUI fill, and rows of mixed height that do not drag.
  - The Groups, Pad and Dial pages are not kept.
  - The Zoom default stays 0, so glyphs and raid markers are not clipped; the draw-time floor gives game art 0.08.
- **Follow-up:** two calls need the owner's sign-off. They are recorded in `docs/revendor/2026-12-22-v1.138.0/06_REVIEW_ADDENDUM.md`:
  - the Zoom default staying 0 against `03_SPEC.md` §1.4;
  - Groups, Pad and Dial left unkept.

### RangeMaster

```
0b38dfe IR-R-RangeMaster: review fixes (0 confirmed of 0)
7637b46 IR-R-RangeMaster: docs and smoke rows
4a1c043 IR-R-RangeMaster: #161: the element order and spell list on the pooled ReorderPool
7cbf533 IR-R-RangeMaster: icon art cropped 0.08 through the library
41c6444 IR-RV-RangeMaster: standards reference v2.137.0
44b179a IR-RV-RangeMaster: re-vendor LibKa0s v1.138.0
```

- **Gate:** 1005/0/1 on both profiles, also with `--jobs auto`. Lint 0/0. Perf exit 0. Seeds pytest 23 passed. The largest file is 1430 lines.
- **Review:** no findings.
- **Changes:**
  - The HUD spell chips and the indicator's icon shape were drawn uncropped and are now cropped.
  - The `DEPENDENCIES.md` and `testing.md` version lines were caught up to v1.138.0 / kit 81.
- **Follow-up:** one malformed citation in a historical plan (`docs/superpowers/plans/2026-11-19-dynamic-bands.md:225`) was flagged and left as it is.

### CharacterLedger

```
80a815b IR-R-CharacterLedger: review fixes (6 confirmed of 7)
57c7734 IR-R-CharacterLedger: docs and smoke rows
c9a5168 IR-R-CharacterLedger: #161: the options lists stay on ReorderList, the reason recorded
0febc6a IR-R-CharacterLedger: #162: the family window's rows on LibKa0s VirtualBand
5711552 IR-R-CharacterLedger: #142: row tooltip on the library's role table, rules and bands
c1e9faa IR-R-CharacterLedger: #141: waypoints on the shared provider list, settings migrated
c21909c IR-R-CharacterLedger: #140: family window titles bounded by the library
68d8353 IR-R-CharacterLedger: icon art cropped 0.08 through the library
5fb3853 IR-RV-CharacterLedger: standards reference v2.137.0
bd6c4ee IR-RV-CharacterLedger: re-vendor LibKa0s v1.138.0
```

- **Gate:** 1429/0/1 on the Forever profile. Lint 0/0. Perf exit 0.
- **Review:** 6 findings confirmed and fixed:
  1. "arrow" fell to TomTom through `WA.Resolve`. It is now chat when there is no pin, as R8-CL3 promises.
  2. Chat only blocked text: a typo, fixed.
  3. Not a defect: BoxList stays on ReorderList.
  4. Stale README wording.
  5. Doc drift.
  6. Stale `forever-quirks.md` and `.luacheckrc` citations.
  7. A comment still said 0.07.

  Smoke row IR-CL-8 was added.
- **Deviations:**
  - The R8-CL1 title workaround is retired in favour of the library's #140.
  - The settings move to schema 23, with `waypoints.provider` on the shared list.
  - BoxList stays on ReorderList: AceGUI rows with headings between them.
  - The row icon uses `CropIcon`, not `SetIcon`, to hold the fold byte ceilings.
- **Follow-ups:** none.

### TradeCraft

```
d9d447b IR-R-TradeCraft: review fixes (3 confirmed of 4)
8f8f09a IR-R-TradeCraft: docs and smoke rows
bd4e2f2 IR-R-TradeCraft: #154: /tc diagnostics fills a step a frame; the S-1 deviation retired
337e7c9 IR-R-TradeCraft: #161: the Mats bar Order tab on the pooled ReorderPool list
62aa9a5 IR-R-TradeCraft: #158: the tooltip's idle warm builds the recipe index stepped; its deviation retired
97685a5 IR-R-TradeCraft: #155: the stand-down withdraws a pending ForeverDB load; Full's "failed" read from the library
4a0e330 IR-R-TradeCraft: #142: the item tooltip block written by the library's line roles
07bfbb2 IR-R-TradeCraft: #141: waypoints on the library's shared provider list, saved picks migrated
9235c31 IR-R-TradeCraft: icon art cropped 0.08 through the library
5501015 IR-RV-TradeCraft: standards reference v2.137.0
ffe3d86 IR-RV-TradeCraft: re-vendor LibKa0s v1.138.0
```

- **Gate:** 951/0/1 on the Forever profile. Lint 0/0. Perf exit 0. The largest file is 1315 lines.
- **Review:**
  - F1, confirmed and fixed: the side tab's icon was uncropped. It now goes through `NS.SetIcon`.
  - F2, not a defect: the library-absent stub loses TomTom, but it is unreachable in a shipped build.
  - F3, confirmed and fixed: stale README waypoint text.
  - F4, confirmed and fixed: an `ARCHITECTURE.md` crop exemption with no ruling behind it.
- **Changes and deviations:**
  - The addon is `LibKa0s forever: yes`.
  - Schema 7 puts `waypoint.provider` on the shared list.
  - The mats bar zoom default moves from 7% to 8%.
  - Tooltip notes are one size step smaller, a visible change (TOOLTIP-6).
  - The perf-loads deviation table is now empty.
- **Follow-up:** the README test badge reads 950 and the suite runs 951; this is for sync-docs.

### WhatGroup

```
3923719 IR-R-WhatGroup: review fixes (1 confirmed of 1)
8ebdec9 IR-R-WhatGroup: docs and smoke rows
58cd0c8 IR-R-WhatGroup: icon art cropped 0.08 through the library
76c412a IR-RV-WhatGroup: standards reference v2.137.0
a52bb43 IR-RV-WhatGroup: re-vendor LibKa0s v1.138.0
```

- **Gate:** 1221/0 (Retail-only). Lint 0/0. Perf exit 0.
- **Review:** 1 finding, confirmed and fixed. PANEL-24 tested kept bodies that the addon never opted into. General now sets `keep = true`, and PANEL-24 was rewritten: a kept body re-shows at the top of the scroll.
- **Changes:** the teleport icon was already cropped through `S.IconBorder`. Only a stale 0.07 note was corrected.
- **Follow-ups:** none.

## Calls for the owner from this run

1. **QuickComms Zoom default.** It stays 0 for exempt art, against `03_SPEC.md` §1.4. Groups, Pad and Dial are not kept. See `../QuickComms/docs/revendor/2026-12-22-v1.138.0/06_REVIEW_ADDENDUM.md`.
2. **OutfitterReborn Forever side tab.** Should it stay cropped or be drawn whole (IR-OR-3)?
3. **Item Search tab counts.** They come from the cached facts rather than `ItemSourceCounts` (W6).
4. **Item Search worth.** It uses Auctionator's raw price whatever the compare setting says (T4, the lead's call).
5. **Exports in combat.** BankLedger's export now steps in combat, per the library contract. Keeping it that way, or pausing it again, is a library decision.
6. **Reorder sites left on ReorderList.** These are allowed by the lead's #161 call, with the reasons recorded:
   - ConsumableMaster: Category, CategoryComposite, CategoryPoison and MacroBarSlots;
   - QuickComms: both sites;
   - CharacterLedger: BoxList.
7. **MultiMeters export modal.** It stays the addon's own (#159).

## What the lead still owes

1. **M2+M3 checkpoint.** Run the checkpoint in `04_EXECUTION_PLAN.md`. Then push `feat/2026-12-21-is-redesign-lk140` and `refs/notes/ka0s-review` in the 21 addon repos and in this repo, and add the M2+M3 row to `plan-data/checkpoints.tsv` with the evidence: totals and the pushed heads. Subagents cannot push, so the lead runs the pushes.
2. **Owner smoke.** The owner runs `06_SMOKE_TESTS.md` (199 checks), or the CSV at `Documents/Ka0sPendingSmoke-2026-12-21-IS-REDESIGN.csv`, in the client. The results are recorded in the addons' `docs/smoke-tests.md` and in the sheet. No check is marked passed here.
3. **Owner calls.** Get answers on the calls listed above.
4. **Finalize (M5).** Only on the owner's go-ahead, run `/dev-copilot:finalize` in dependency order: LibKa0s, then WowAddonStandards, then dev-copilot, then the 21 addons, then this repo. Merge `--no-ff` and delete the branches. Before that, fetch WowAddonStandards and check that v2.137.0 is still free, because other sessions release the standard mid-run.
5. **Tag push.** Push the LibKa0s tag v1.138.0, which today exists only locally (tag object 7faae3b1 on 7ad5fbc1), at finalize. No standard tag exists locally. No addon version bump and no addon tag.
6. **Close LibKa0s issues.** After the smoke passes, close #140, #141, #142, #143, #153, #154, #155, #156, #157, #158, #159, #160, #161 and #162, citing the smoke evidence. #143 item 1 was already fixed in v1.135.0 (`plan-data/exceptions.tsv`, LK-143-1).
7. **Sync-docs leftovers.** The README test badges in ItemSearch (863 against 867) and TradeCraft (950 against 951) are behind their suites.
