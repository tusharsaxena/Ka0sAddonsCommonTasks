# 06 Smoke tests: perf, loads and windows (M4 rollout)

The owner's in-game checks for the M4 rollout of LibKa0s v1.137.0 and standard v2.136.0 into the 21 roster addons, all on branch `feat/2026-12-19-perf-loads-windows`. Every Result is blank. The builder never marks a smoke check passed; the owner fills each Result in (pass, fail with a note, or n/a).

How to read it:

- **Smoke rows** are the rows this run added (or reworded, with the Result cleared) in each addon's `docs/smoke-tests.md`, taken from `git diff master...feat/2026-12-19-perf-loads-windows -- docs/smoke-tests.md`. The steps and the pass mark are in the addon's file under the same ID; this sheet carries the ID and its title. The owner's result goes in the addon's file too.
- **[TIMING] checks** are per window. Turn logging on with `<slash> debug on`; each timed open or transition writes one `[TIMING]` line in the debug console with its ms and heap change, and a line past its budget says so. Budgets (performance-§13): a window's **first open <= 50 ms**, a **transition <= 16 ms** (a tab, filter, sort, select, test-mode switch). Run each on the clients the addon ships for (roster `Clients`); `n/a` marks a client the addon does not load on. Write the ms in the Result. `<slash> diagnostics` then ends with a `timing` section listing every timed label.
- A Forever arm is about 30 to 40 s at most; judge Forever figures against a wider floor than Retail's.

## Contents

- [LibKa0s](#libka0s)
- [AbsorbTracker](#absorbtracker) (Retail · Forever)
- [AuraMaster](#auramaster) (Retail · Forever)
- [BankLedger](#bankledger) (Retail · Forever)
- [CombatTrail](#combattrail) (Retail · Forever)
- [ConsumableMaster](#consumablemaster) (Retail · Forever)
- [DropWatcher](#dropwatcher) (Retail · Forever)
- [ItemSearch](#itemsearch) (Forever)
- [KickCD](#kickcd) (Retail · Forever)
- [LibKa0sSkinTester](#libka0sskintester) (Retail · Forever)
- [LootHistory](#loothistory) (Retail · Forever)
- [MultiMeters](#multimeters) (Retail)
- [OutfitterReborn](#outfitterreborn) (Retail · Forever)
- [PanelMaster](#panelmaster) (Retail · Forever)
- [PartyFrameEnhanced](#partyframeenhanced) (Retail · Forever)
- [PremadeGroupsFilterExtension](#premadegroupsfilterextension) (Retail)
- [PrettyChat](#prettychat) (Retail · Forever)
- [QuickComms](#quickcomms) (Retail · Forever)
- [RangeMaster](#rangemaster) (Retail · Forever)
- [CharacterLedger](#characterledger) (Forever)
- [TradeCraft](#tradecraft) (Forever)
- [WhatGroup](#whatgroup) (Retail)

## LibKa0s

Library checks (v1.137.0), run once in any addon that shows the behaviour. Retail and Forever.

| ID | Check | Client | Result |
|---|---|---|---|
| LK-SK-WATCH | After a skin change made while an addon window is hidden, opening that window shows the new skin at once. The library's child-frame OnShow watcher fires when its parent becomes visible (X-3: `Skin:Repaint` paints shown frames only, and a hidden one waits; PL-LK-R2 made the watcher a library-owned child frame, so a host's own `SetScript("OnShow")` can no longer drop it). Try it with a window whose skinned parts are children of the window frame (for example the Loot History browser or the Drop Watcher window): close it, change the skin in General → Skin, open it again. **Fail:** any part of the window in the old skin until a hover, a scroll or a second open. | Retail | |
| LK-SK-WATCH | The same on WoW Forever. | Forever | |
| LK-SB-FLUSH | Typing in a search box, then pressing Escape or closing the window, keeps the typed filter on reopen (X-2 debounce; PL-LK-R2: `OnEditFocusLost` runs `lib.SearchFlush`, so the pending typed change applies as the box lets go of the keys). Type into a search box (for example Loot History's Search on either client, or Item Search's box on Forever) and press Escape or close the window at once, inside the debounce; reopen. **Fail:** the box shows the text but the list is unfiltered, or the text is gone. | Retail | |
| LK-SB-FLUSH | The same on WoW Forever. | Forever | |

## AbsorbTracker

Clients: Retail · Forever. Rows in `../AbsorbTracker/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| PERF-1 | Appearance keeps its tabs | |
| PERF-2 | A unit picked before comes back from its kept tab | |
| PERF-3 | General keeps its tabs, and a skin change redraws them | |
| PERF-4 | [TIMING] lines for the settings pages | |
| PERF-5 | The timing section and the first-run picker's figure | |
| PERF-6 | The long-frame watch | |
| PERF-7 | The idle font preload and picker warm | |

### [TIMING] checks (`/at debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| AT-TIM-1 | Settings → Appearance page, first draw (`Appearance page`) | open (first) <= 50 ms |  |  |
| AT-TIM-2 | Settings → General page, first draw (`General page`) | open (first) <= 50 ms |  |  |
| AT-TIM-3 | Skin picker, first open (`Skin picker`) | open (first) <= 50 ms |  |  |
| AT-TIM-4 | Appearance tab click (`Appearance tab`) | transition <= 16 ms |  |  |
| AT-TIM-5 | General tab click (`General tab`) | transition <= 16 ms |  |  |
| AT-TIM-6 | Appearance Unit pick (`Appearance unit`) | transition <= 16 ms |  |  |
| AT-TIM-7 | `/at diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  |  |

## AuraMaster

Clients: Retail · Forever. Rows in `../AuraMaster/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| PLR-1 | Test mode at 20, Retail then WoW Forever | |
| PLR-2 | Combat during the fill, Retail | |
| PLR-3 | The idle warm, Retail then WoW Forever | |
| PLR-4 | The picker's loading line, Retail | |
| PLR-5 | Quick picks fold, Retail | |
| PLR-6 | The apply pass in slices, Retail then WoW Forever | |
| PLR-7 | A pass held by combat, Retail | |
| PLR-8 | Spell categories, a page at a time, Retail then WoW Forever | |
| PLR-9 | Filters → Categories and the Bars rail, Retail | |
| PLR-10 | Each client keeps its own seed data, WoW Forever then Retail | |
| PLR-11 | [TIMING] lines, Retail then WoW Forever | |

### [TIMING] checks (`/am debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| AM-TIM-1 | Preset picker, first open (`Preset picker`) | open (first) <= 50 ms |  |  |
| AM-TIM-2 | A preset pick (`Preset pick`) | transition <= 16 ms |  |  |
| AM-TIM-3 | Apply (`Preset apply`) | transition <= 16 ms |  |  |
| AM-TIM-4 | Test mode on, full and off (`Test mode ...`) | transition <= 16 ms |  |  |
| AM-TIM-5 | `/am diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  |  |

## BankLedger

Clients: Retail · Forever. Rows in `../BankLedger/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| COMBAT-10 | The login retention pass waits for combat (PL-R-BankLedger item 9) | |
| LEDG-84 | The search box's clear mark (PL-R-BankLedger, LibKa0s v1.137.0) | |
| LEDG-85 | A big ledger stays smooth on History (PL-R-BankLedger step 3) | |
| LEDG-86 | Export builds a big CSV behind "Preparing…" (PL-R-BankLedger item 6) | |
| LEDG-87 | Search suggestions keep up with typing (PL-R-BankLedger item 7) | |
| INS-21 | Insights shows a loading state while a big pass runs (PL-R-BankLedger item 4) | |
| INS-22 | Leaving Insights mid-pass drops it (PL-R-BankLedger item 4) | |
| DIAG-36 | [TIMING] lines and the timing section (PL-R-BankLedger, LibKa0s v1.137.0) | |

### [TIMING] checks (`/bl debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| BL-TIM-1 | History window, first open | open (first) <= 50 ms |  |  |
| BL-TIM-2 | Session window, first open (`session window open`) | open (first) <= 50 ms |  |  |
| BL-TIM-3 | Export, first open (`export open`) | open (first) <= 50 ms |  |  |
| BL-TIM-4 | A tab switch (History ↔ Insights) | transition <= 16 ms |  |  |
| BL-TIM-5 | Export CSV build, per step (`export csv`) | transition <= 16 ms |  |  |
| BL-TIM-6 | `/bl diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  |  |

## CombatTrail

Clients: Retail · Forever. Rows in `../CombatTrail/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| SM-CT-PL1 | Settings → History → History tab with a few hundred stored fights; then `/reload` and open it again; then delete a fight in `/ct results` and come back (F1) → The *Stored now* line reads *N fights,... | |
| SM-CT-PL2 | `/ct diagnostics` right after `/reload`, then again a few seconds later (F1, F10) → The store line reads *bytes~ counting (ask again)* the first time and a byte figure the second; a `timing` section... | |
| SM-CT-PL3 | `/ct test`, off, on again; on Retail `/ct test race` and switch its state words; then `/ct sim newbest` (F2, F7) → Each start is quick, with no hitch; the sample fights, the HUD and the Results... | |
| SM-CT-PL4 | `/ct results`: close it and open it again with nothing changed; switch Fights → Insights → Fights; change the date filter, Group by and a sort header a few times (F3 to F7) → No hitch; the list, its... | |
| SM-CT-PL5 | With `/ct results` open on the Fights tab, finish a fight on a dummy (F6) → The new fight's row appears as the fight is saved (one frame later, not visible to the eye), the selection stays, and no... | |
| SM-CT-PL6 | `/ct results` grouped by character: switch the skin (`/ct skin`) with the window open; then change a filter on the Insights tab, switch to Fights and back (F4, F7) → The group headers and class... | |
| SM-CT-PL7 | Click fights in turn, `ShowFight` from the HUD's chart control, and the title bar's view arrow; then save a new best on one board and open a fight on it (F9) → Each detail draws without a hitch;... | |
| SM-CT-PL8 | Open a fight's Timeline, close it and open it again; toggle the pet's abilities; zoom in on a long fight and pan (F8) → The re-open shows the same zoom and pan at once; the pet toggle redraws the... | |
| SM-CT-PL9 | With `/ct debug` on, open each window once: Results, Timeline, Compare, Gear, the Combat Sequence window, and on Retail the Race window (F10) → One `[TIMING]` line each (*Results window*, *Timeline... | |
| SM-CT-PL10 | A profile near 1000 stored fights (History → Maximum stored fights at 1000): the Results window's filter, Group by, sort, select and the Insights tab's filter (F10) → Fights tab changes stay smooth;... | |
| SM-CT-PL11 | Log in (and `/reload`) on a character with a few hundred stored fights, then enter and leave combat → No hitch at login or as combat ends; `/ct debug` shows no long-frame line naming the addon's work... | |

### [TIMING] checks (`/ct debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| CT-TIM-1 | Results window, first open (`Results window`) | open (first) <= 50 ms |  |  |
| CT-TIM-2 | Timeline window (`Timeline window`) | open (first) <= 50 ms |  |  |
| CT-TIM-3 | Compare window (`Compare window`) | open (first) <= 50 ms |  |  |
| CT-TIM-4 | Gear window (`Gear window`) | open (first) <= 50 ms |  |  |
| CT-TIM-5 | Combat Sequence window (`Combat Sequence window`) | open (first) <= 50 ms |  |  |
| CT-TIM-6 | Race window, Retail only (`Race window`) | open (first) <= 50 ms |  |  |
| CT-TIM-7 | Results tab, filter, sort, select, show fight, view arrow | transition <= 16 ms |  |  |
| CT-TIM-8 | Insights filter (`Insights filter`) | transition <= 16 ms |  |  |
| CT-TIM-9 | Test mode start (`test mode start`) | transition <= 16 ms |  |  |
| CT-TIM-10 | `/ct diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  |  |

## ConsumableMaster

Clients: Retail · Forever. Rows in `../ConsumableMaster/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| PLR-1 | A long tab draws its first screen, then the rest | |
| PLR-2 | A tab switch mid-fill | |
| PLR-3 | The scroll stays on a refresh | |
| PLR-4 | A change repaints once | |
| PLR-5 | The `[TIMING]` lines | |
| PLR-6 | Login and loading screens | |
| PLR-7 | After combat | |
| PLR-8 | Long console reports fill in steps | |
| PLR-9 | Settings fonts warm at idle | |
| PLR-10 | Disable mid-fill, then enable | |
| PLR-11 | A resolved name reaches the drag ghost | |
| PLR-12 | The macro drag icon follows the pick | |

### [TIMING] checks (`/cm debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| CM-TIM-1 | Settings → Macros, first tab draw (`macros:<TAB> (first)`) | open (first) <= 50 ms |  |  |
| CM-TIM-2 | Macros tab switch (`macros:<TAB>`) | transition <= 16 ms |  |  |
| CM-TIM-3 | `/cm diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  |  |

## DropWatcher

Clients: Retail · Forever. Rows in `../DropWatcher/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| FEED-120 | The search box's clear mark and typing debounce (PL-R-DropWatcher, LibKa0s v1.137.0) | |
| FEED-121 | Drops and the compact cards draw the rows on screen alone (VIRT) | |
| FEED-122 | The History tab at a large log: its first switch, search, Expand all (CACHE) | |
| FEED-123 | Insights at a large log: the first switch, a filter pick, Reset (CACHE+GC+IDLE) | |
| FEED-124 | A gear change re-judges the drops a few a frame (STEP) | |
| FEED-125 | A reload brings the session's drops back a few a frame, not on the loading screen (STEP) | |
| FEED-126 | The login prune waits out combat; the diagnostics' timing section (COMBAT, MEASURE) | |
| FEED-127 | Test mode's start, and a History entry's first card (PL-R-DropWatcher review) | |

### [TIMING] checks (`/dw debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| DW-TIM-1 | Drop window, first open (`window open`) | open (first) <= 50 ms |  |  |
| DW-TIM-2 | A tab click (`tab <key>`) | transition <= 16 ms |  |  |
| DW-TIM-3 | Layout switch full ↔ compact (`layout <mode>`) | transition <= 16 ms |  |  |
| DW-TIM-4 | Expand all / Collapse all | transition <= 16 ms |  |  |
| DW-TIM-5 | `/dw diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  |  |

## ItemSearch

Clients: Forever. Rows in `../ItemSearch/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| IS-50 | The search box's "x" replaces Clear (PL-R-ItemSearch, LibKa0s#148, the owner's ruling 3 of 2026-12-19) | |
| IS-51 | ForeverDB loads idle after login, never on an open (PL-R-ItemSearch SCHED, performance-§14) | |
| IS-52 | The item-name warm and the steps keep apart (PL-R-ItemSearch STEP) | |
| IS-53 | The badge passes at 5 ms a step (PL-R-ItemSearch STEP) | |
| IS-54 | Related reads a frame after the show (PL-R-ItemSearch PARTIAL) | |
| IS-55 | The unfold runs the kept search a frame later (PL-R-ItemSearch DEBOUNCE) | |
| IS-56 | A detail sort leaves the matches list (PL-R-ItemSearch GC) | |
| IS-57 | The first creature tooltip after `/reload`, A/B (PL-IS-14, ItemSearch#14) | |
| IS-58 | The section icon browser's title (PL-IS-14, the window-titles run's owed follow-up) | |
| IS-59 | Switched off, another addon's load builds nothing (PL-R-ItemSearch review) | |
| IS-60 | Item Search's own Full load is named (PL-R-ItemSearch review) | |

### [TIMING] checks (`/is debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| IS-TIM-1 | Item Search window, first open (Ctrl-Alt-S or `/is show`) | open (first) <= 50 ms | n/a |  |
| IS-TIM-2 | A search, a tab switch, a creature show | transition <= 16 ms | n/a |  |
| IS-TIM-3 | ForeverDB base and Full loads: logged with ms and MB, never in an open's frame (idle, not budgeted) | logged only | n/a |  |
| IS-TIM-4 | `/is diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present | n/a |  |

## KickCD

Clients: Retail · Forever. Rows in `../KickCD/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| PL-1 | Spells page: untick a row's enable box, then pick another category on a row. Each change shows at once, the row stays where it is, the page does not flash or scroll back to the top, and the HUD... | |
| PL-2 | Spells page: add a spell by id, remove one, drag a row to a new place, and pick another spec. Each time the rows redraw, but the spec picker, the add box (and anything typed in it) and the *Spell... | |
| PL-3 | Spells page: change the add box's Type (Spell → Item → Spell). Only the add box changes (its hint and tooltip); the rows do not redraw or scroll. | |
| PL-4 | Spells page open, swap a talent that teaches or removes a listed spell (or learn one at a trainer on WoW Forever). Within a moment the row's known mark updates (the dimmed *not known* look comes or... | |
| PL-5 | Spells page: scroll down, click another settings page (or another addon's), then come back. The page reappears instantly, at the same scroll, with the same rows. Close Settings and reopen it on... | |
| PL-6 | Spells page: pick another class or spec in the picker, close Settings (Escape), reopen it on Spells. The picker is back on your own class and spec, with its rows. While Settings is closed, `/kcd... | |
| PL-7 | Track an item you have never looked at this session (e.g. a trinket in the bank, `/kcd spells add item:<id>`), `/reload`, open Spells: a row may show its id while the name loads; tab away and back,... | |
| PL-8 | `/kcd debug on`, open the Spells page for the first time this session: one `[TIMING] Spells page` line (kind `open`). Add a spell: a `Spells rows` line. Change the add box's Type: a `Spells band`... | |
| PL-9 | `/kcd diagnostics` (logging on or off): the report ends with a `timing` section listing the Spells timers with their count, last and worst ms, and any long frames caught, before the end marker. | |
| PL-10 | New profile (`/kcd profile` → new, or a fresh character) with the skin picker unseen: `/reload`. The Choose a skin window does not appear the moment the world loads; it appears a few seconds later.... | |
| PL-11 | Track a Healthstone or a potion you do not carry: its row reads *not carried*. Close Settings, make the Healthstone (or loot the potion), reopen Settings on Spells: the row now reads *carried*, and... | |
| PL-12 | Spells page, Type Item: type a few letters of a bag item so the list shows. Close Settings, loot a new potion, reopen and type its name: it is suggested. Type Spell: type a few letters, close... | |
| PL-13 | On a profile that has already seen the skin picker, `/reload` and type `/kcd skin` straight away (within about five seconds of the world loading). The Choose a skin window stays up until you close... | |

### [TIMING] checks (`/kcd debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| KC-TIM-1 | Settings → Spells page, first open (`Spells page`) | open (first) <= 50 ms |  |  |
| KC-TIM-2 | Spells band redraw (`Spells band`) | transition <= 16 ms |  |  |
| KC-TIM-3 | Spells rows redraw (`Spells rows`) | transition <= 16 ms |  |  |
| KC-TIM-4 | `/kcd diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  |  |

## LibKa0sSkinTester

Clients: Retail · Forever. Rows in `../LibKa0sSkinTester/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| DIAG-11 | The showroom's open and the long-frame watch in the debug console (PL-R-LibKa0sSkinTester; LibKa0s v1.137.0 DebugLogTiming) | |
| SHOW-79 | The search box sample's clear mark (PL-R-LibKa0sSkinTester; LibKa0s v1.137.0, WidgetsSearchBox minor 1, LibKa0s#148) | |
| SHOW-80 | The first open builds what you see first, the rest a moment later (PL-R-LibKa0sSkinTester F1; LibKa0s v1.137.0 Stepper, LoadingState) | |
| SHOW-81 | A skin change paints the lower sections as they scroll in (PL-R-LibKa0sSkinTester F3, THE CULL; LibKa0s v1.137.0 Skin minor 20) | |
| SHOW-82 | Closing the showroom stops its build; a skin change closes an open menu at once, never on a later scroll (PL-R-LibKa0sSkinTester review) | |
| PICKER-29 | The first-run picker comes a few seconds after the loading screen, not with it (PL-R-LibKa0sSkinTester F2; LibKa0s v1.137.0 Stepper idle queue) | |

### [TIMING] checks (`/st debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| ST-TIM-1 | Skin showroom, first open (`showroom`) | open (first) <= 50 ms |  |  |
| ST-TIM-2 | A skin change with the showroom open | transition <= 16 ms |  |  |
| ST-TIM-3 | `/st diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  |  |

## LootHistory

Clients: Retail · Forever. Rows in `../LootHistory/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| HIST-71 | The first open after login is quick (PL-R-LootHistory, the idle warm-up) | |
| HIST-72 | Tab switches, sorts, groups and searches stay smooth on a large history (PL-R-LootHistory) | |
| HIST-73 | History Insights builds behind a loading line (PL-R-LootHistory) | |
| HIST-74 | Loot while the window is open, in and out of combat (PL-R-LootHistory) | |
| HIST-75 | Holdings scrolls a long list (PL-R-LootHistory) | |
| HIST-76 | Test mode on and off on a large history (PL-R-LootHistory) | |
| HIST-77 | A login into combat holds the login work (PL-R-LootHistory) | |
| HIST-78 | The Search box's clear mark (PL-R-LootHistory) | |

### [TIMING] checks (`/lh debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| LH-TIM-1 | History window, first open after login (`History window show`) | open (first) <= 50 ms |  |  |
| LH-TIM-2 | A tab switch (`tab <name>`) | transition <= 16 ms |  |  |
| LH-TIM-3 | A sort, group or search on a large history | transition <= 16 ms |  |  |
| LH-TIM-4 | `/lh diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  |  |

## MultiMeters

Clients: Retail. Rows in `../MultiMeters/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| WIN-68 | Every window is up after a login, built one a frame (PL-R-MultiMeters, perf audit rank 3) | |
| EXPORT-61 | Opening Export moves no meter window (PL-R-MultiMeters, perf audit W12) | |
| INSIGHTS-14 | The first open draws the cards, then the sections (PL-R-MultiMeters, perf audit W9) | |
| INSIGHTS-15 | A reopen, a pick and a new pull (PL-R-MultiMeters, the model cache) | |
| DIAG-52 | The timing section and the long-frame watch (PL-R-MultiMeters, performance-§13) | |
| DIAG-53 | A long probe report fills over a few frames (PL-R-MultiMeters, stepReports) | |
| SKIN-59 | The pickers' faces load in the idle slot; the first-run picker waits a frame after combat (PL-R-MultiMeters, performance-§13) | |

### [TIMING] checks (`/mm debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| MM-TIM-1 | A meter window build (`Window build`) | open (first) <= 50 ms |  | n/a |
| MM-TIM-2 | Insights, first open (`Insights`) | open (first) <= 50 ms |  | n/a |
| MM-TIM-3 | Export, open (`Export`) | open (first) <= 50 ms |  | n/a |
| MM-TIM-4 | Insights pick (`Insights pick`) | transition <= 16 ms |  | n/a |
| MM-TIM-5 | Insights sections frame (`Insights sections`) | transition <= 16 ms |  | n/a |
| MM-TIM-6 | `/mm diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  | n/a |

## OutfitterReborn

Clients: Retail · Forever. Rows in `../OutfitterReborn/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| PL-OR-1 | With 50 or more outfits, open the character sheet and scroll the outfit window with the mouse wheel, top to bottom and back → Each wheel step moves at once with no hitch; every row shows the right... | |
| PL-OR-2 | Click several outfits in the window; fold and unfold a category; switch skins once → The selection moves at once; a fold or unfold has no hitch and the counts are right; after the skin switch the... | |
| PL-OR-3 | Close and reopen the character sheet; wear an outfit; move an item an outfit uses into the bank or another bag → The window reopens at once with the same list and folds; the worn mark and the missing... | |
| PL-OR-4 | `/or test`, then `/or test` again → Test mode starts and stops with no hitch; the real list comes back as it was (both clients) | |
| PL-OR-5 | Hover the Outfits broker twice; then create an outfit and hover again; move an item an outfit uses and hover again → The menu opens quickly; the new outfit is listed in its sorted place; the status... | |
| PL-OR-6 | New outfit, *Best for* a stat (Stamina), Done; and a stat no item has → The outfit is built from the same items as before this round; a stat no item has still shows the dialog's warning line (both... | |
| PL-OR-7 | An outfit's menu, *Title*: read the list; earn or lose a title if you can (or `/reload` after one), then open it again → The known titles are listed, sorted, as before; a newly earned title is listed... | |
| PL-OR-8 | Rebuild a complex (two-stat) smart outfit, first normally, then with *High speed* checked → Both finish with an outfit; no stutter while either runs; high speed finishes sooner. Owner's call: is high... | |
| PL-OR-9 | `/or debug on`; open the outfit window, fold a category, open an outfit's menu, hover the Outfits broker, build a *Best for* outfit; then `/or diagnostics` → The console has `[TIMING]` lines for... | |
| PL-OR-10 | Start a fight (a target dummy), `/reload` mid-fight, keep fighting 5 s, then leave combat → Nothing is seeded, worn or bound during the fight; about a second after combat ends the addon finishes... | |
| PL-OR-11 | `/or debug on` and play normally for a few minutes, swapping outfits and opening the window → No `long frame` line names Outfitter Reborn's work; if one does, copy it into the result (both clients) | |

### [TIMING] checks (`/or debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| OR-TIM-1 | Outfit window, first open (`outfit window`) | open (first) <= 50 ms |  |  |
| OR-TIM-2 | Outfit menu (`outfit menu`) | open (first) <= 50 ms |  |  |
| OR-TIM-3 | Outfits broker menu (`outfits broker menu`) | open (first) <= 50 ms |  |  |
| OR-TIM-4 | Outfit list rebuild (`outfit list rebuild`) | transition <= 16 ms |  |  |
| OR-TIM-5 | Simple search (`simple search`) | transition <= 16 ms |  |  |
| OR-TIM-6 | `/or diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  |  |

## PanelMaster

Clients: Retail · Forever. Rows in `../PanelMaster/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| FRAME-38 | Many panels repaint over a few frames (PL-R-PanelMaster fix 5) | |
| FRAME-39 | Few panels and the loading screen stay one frame (PL-R-PanelMaster fix 5) | |
| PANEL-44 | The Panels page's first open: band first, editor next frame (PL-R-PanelMaster fix 4) | |
| PANEL-45 | A tab clicked back is the same controls, values current (PL-R-PanelMaster fix 2) | |
| PANEL-46 | A picker change or a skin switch rebuilds the kept tabs (PL-R-PanelMaster fix 2) | |
| PANEL-47 | The Artwork list after an art pack change (PL-R-PanelMaster fix 3) | |
| STATE-8 | A disable during a stepped repaint (PL-R-PanelMaster fix 5) | |
| DIAG-33 | Timing in the console and in diagnostics (PL-R-PanelMaster, LibKa0s#149) | |
| DIAG-34 | A long report fills a step at a time (PL-R-PanelMaster fix 6, LibKa0s X-9) | |
| SKIN-49 | Fonts and the picker's faces load in idle time (PL-R-PanelMaster fix 6, LibKa0s X-7/X-8) | |

### [TIMING] checks (`/pm debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| PM-TIM-1 | Settings → Panels page, first open (`Panels page`) | open (first) <= 50 ms |  |  |
| PM-TIM-2 | Panels picker (`Panels picker`) | open (first) <= 50 ms |  |  |
| PM-TIM-3 | Panels page fill, the frame after (`Panels page fill`) | transition <= 16 ms |  |  |
| PM-TIM-4 | `/pm diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  |  |

## PartyFrameEnhanced

Clients: Retail · Forever. Rows in `../PartyFrameEnhanced/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| PANEL-17 | A visited tab is kept, its values re-read (PL-R-PartyFrameEnhanced, LibKa0s v1.137.0 `keep`) | |
| PANEL-18 | Unlocking with the General page open redraws nothing (PL-R-PartyFrameEnhanced, audit row 6) | |
| DIAG-20 | [TIMING] lines for the settings pages and the lock (PL-R-PartyFrameEnhanced, LibKa0s#149) | |
| SKIN-46 | The picker's faces and every font load in idle time (PL-R-PartyFrameEnhanced, LibKa0s v1.137.0) | |
| FOREVER-28 | The 2026-12-19 perf run on WoW Forever (PL-R-PartyFrameEnhanced) | |

### [TIMING] checks (`/pfe debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| PFE-TIM-1 | Each settings page, first draw (`settings <page>`) | open (first) <= 50 ms |  |  |
| PFE-TIM-2 | A tab click on General or a feature page | transition <= 16 ms |  |  |
| PFE-TIM-3 | Lock / unlock (`lock`, `unlock`) | transition <= 16 ms |  |  |
| PFE-TIM-4 | `/pfe diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  |  |

## PremadeGroupsFilterExtension

Clients: Retail. Rows in `../PremadeGroupsFilterExtension/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| DIAG-7 | TIMING lines and the timing section (PL-R-PremadeGroupsFilterExtension, MEASURE, 2026-12-20, Retail) | |
| BLOCK-10 | The list scrolls in its own ten-line window (PL-R-PremadeGroupsFilterExtension, VIRT, 2026-12-20, Retail) | |
| BLOCK-11 | A long `/pgfe blocklist` fills the console in steps (PL-R-PremadeGroupsFilterExtension, STEP, 2026-12-20, Retail) | |

### [TIMING] checks (`/pgfe debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| PGFE-TIM-1 | The attached panel, first open | open (first) <= 50 ms |  | n/a |
| PGFE-TIM-2 | Blocked Leaders page, first open (`blocklist page`) | open (first) <= 50 ms |  | n/a |
| PGFE-TIM-3 | Blocked Leaders redraw (`blocklist redraw`) | transition <= 16 ms |  | n/a |
| PGFE-TIM-4 | `/pgfe diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  | n/a |

## PrettyChat

Clients: Retail · Forever. Rows in `../PrettyChat/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| PANEL-31 | A string select redraws the editor alone (PL-R-PrettyChat CACHE + GC) | |
| PANEL-32 | The Categories page's [TIMING] lines (PL-R-PrettyChat review) | |
| TEST-13 | The full Test report fills a step a frame (PL-R-PrettyChat STEP, perf, loads and windows run) | |
| TEST-14 | The picker eye's sample arrives after the picker (PL-R-PrettyChat STEP) | |
| TEST-15 | A stand-down stops a report still filling (PL-R-PrettyChat STEP) | |
| TEST-16 | Copy and a report while the eye's sample fills (PL-R-PrettyChat review) | |
| RV-137 | A clean load on LibKa0s v1.137.0, and the settings pages and the console's reports are unchanged (perf, loads and windows run, PL-RV-PrettyChat) | |

### [TIMING] checks (`/pc debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| PC-TIM-1 | Settings → Categories page, first draw (`categories:<category>`) | open (first) <= 50 ms |  |  |
| PC-TIM-2 | A category tab click (`categories:<category>`) | transition <= 16 ms |  |  |
| PC-TIM-3 | A string select (`categories:select`) | transition <= 16 ms |  |  |
| PC-TIM-4 | `/pc diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  |  |

## QuickComms

Clients: Retail · Forever. Rows in `../QuickComms/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| PL-1 | `/reload` with two pads and a dial enabled. The load has no hitch you can feel, and the pads fade in over a few frames instead of all appearing together. With `/qc perf` open (Frames), no frame over... | |
| PL-2 | With `/qc debug` on, `/reload`. The debug console shows one `[TIMING]` line, `QuickComms surfaces: <n> steps, ...`, and `/qc diagnostics`' Pad section shows `rebuild run=idle steps=<n> ... runs=1`. | |
| PL-3 | In a battleground (or `/qc preview battleground`), open the Groups page and rename a callout that no pad or dial shows. Nothing on screen redraws, and the debug console reads `rebuilt 0 surface(s),... | |
| PL-4 | Enter combat, then change the situation (join or leave a group). The stale hint shows. When combat ends, the hints clear pad by pad over the next few frames and the pads show the new groups. | |
| PL-5 | Turn test mode on, then off (`/qc test`). Each switch draws over a few frames with no hitch, and the strip and placeholder buttons match what they showed before this run. | |
| PL-6 | Open Settings → Quick Comms → Groups with *Preview while editing* ticked. The page draws first, and the edit preview appears on the pads one frame later. Switch groups: the preview follows. | |
| PL-7 | On the Groups page, pick a group with 20 or more callouts and open its Callouts tab. A screen of rows draws at once, a *Loading...* line sits under them for a moment, and the rest fill in over the... | |
| PL-8 | On the same page, open What it sends on a large set (Battleground). It fills the same way, and switching tabs while it is still filling leaves no stray rows behind. | |
| PL-9 | Open the Pad page's Groups tab, then the Dial page's Groups tab, on a profile with every built-in set on them. Both fill in stepped, and drag to reorder still works. Open *Reuse callout* on a group... | |
| PL-10 | Start a fresh profile and enter combat before the skin picker shows (within two seconds of `/reload`). When combat ends the picker opens a moment later, once. | |
| PL-11 | With `/qc debug` on, open the callout popup (a callout's edit glyph), `/qc preview battleground`, `/qc skin`, the Groups page and one of its tabs, the General page, then `/qc test` twice and fold and... | |
| PL-12 | `/reload`, and within the first second untick a second pad's *Enabled* on the Pad page (or delete it). The pad goes away once the rebuild finishes, and no ghost of it stays on screen or answers a... | |
| PL-13 | Open the Groups page's Callouts tab and its *Reuse callout* list, then switch the skin (General → Appearance) with *Ignore settings panel* off. Open *Reuse callout* again: the group names are in the... | |

### [TIMING] checks (`/qc debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| QC-TIM-1 | General page, first draw (`General page`) | open (first) <= 50 ms |  |  |
| QC-TIM-2 | Preview window (`Preview window`) | open (first) <= 50 ms |  |  |
| QC-TIM-3 | Skin picker (`Skin picker`) | open (first) <= 50 ms |  |  |
| QC-TIM-4 | Callout popup (`Callout popup`) | open (first) <= 50 ms |  |  |
| QC-TIM-5 | Editor pages: a later draw | transition <= 16 ms |  |  |
| QC-TIM-6 | Test mode on / off | transition <= 16 ms |  |  |
| QC-TIM-7 | Pad fold / unfold | transition <= 16 ms |  |  |
| QC-TIM-8 | `/qc diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  |  |

## RangeMaster

Clients: Retail · Forever. Rows in `../RangeMaster/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| INSTALL-10 | The first-run prompts wait for idle after login (PL-R-RangeMaster; Ka0sAddonsCommonTasks `docs/2026-12-19-PERF_LOADS_WINDOWS/`; performance-§13) | |
| PERF-1 | The preset picker opens in budget | |
| PERF-2 | Each preset pick in budget | |
| PERF-3 | The band set dialog opens in budget | |
| PERF-4 | The Containers page in budget | |
| PERF-5 | The Band sets page in budget | |
| PERF-6 | The diagnostics timing section | |
| PERF-7 | The long-frame watch | |

### [TIMING] checks (`/rm debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| RM-TIM-1 | Preset picker, first open (`Preset picker`) | open (first) <= 50 ms |  |  |
| RM-TIM-2 | Band set dialog (`Band set dialog`) | open (first) <= 50 ms |  |  |
| RM-TIM-3 | Settings → Containers page (`Containers page`) | open (first) <= 50 ms |  |  |
| RM-TIM-4 | Settings → Band sets page (`Band sets page`) | open (first) <= 50 ms |  |  |
| RM-TIM-5 | A preset pick (`Preset pick`) | transition <= 16 ms |  |  |
| RM-TIM-6 | Preset picker close (`Preset picker close`) | transition <= 16 ms |  |  |
| RM-TIM-7 | `/rm diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  |  |

## CharacterLedger

Clients: Forever. Rows in `../CharacterLedger/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| SM-PL-1 | (F1, Forever) Open the Statistics window and click Expand all (every category open). Scroll from the top to the bottom with the wheel, then drag the scroll bar back to the top: every row is drawn... | |
| SM-PL-2 | (F1, Forever) With the Statistics window scrolled to the middle, a statistic changes (kill a creature or loot an item that counts in a shown category): the shown rows take their new values; scroll to... | |
| SM-PL-3 | (F2, Forever) After a `/reload`, open the Statistics window with every category folded, then click Expand all. The window draws at once; the categories further down show one "Loading..." row each,... | |
| SM-PL-4 | (F3, Forever) Open all six windows. Fold and unfold a reputation header in the Reputations window, and collapse and expand a block in the Professions window: each change shows at once in its own... | |
| SM-PL-5 | (F4, Forever) Open the Character Stats window, close it, and open it again with nothing changed: it reopens at once, rows in place. Close it, change a layout setting (for example a block's order on... | |
| SM-PL-6 | (F5, Forever) Open the Journal's Alts tab with three or more stored characters: every character column shows its cells. Widen the Journal until more columns fit: the new columns fill their cells with... | |
| SM-PL-7 | (F6, Forever) Windows and the Journal closed. `/cl test`: the main window shows with its amber strip, then the Journal, test mode's toasts and the arrow appear a moment later. `/cl test` off: all of... | |
| SM-PL-8 | (F7, Forever) `/cl debug` on. Open a family window, then the Journal, then switch Journal tabs: the debug console writes one `[TIMING]` line for each, naming it (for example "statistics window",... | |
| SM-PL-9 | (F7, Forever) With `/cl debug` on, do something that takes the client a long frame (open the Statistics window cold right after a `/reload`, or a loading screen): a long-frame line names the last... | |
| SM-PL-10 | (F8, Forever) With a long Log (a farming session, or `/cl test`), open the Journal's Log tab. Scroll it with the wheel: smooth, the summary and ETA cards unchanged. Set a Type filter, then a Name... | |
| SM-PL-11 | (F9, Forever) The LDB tooltip in the Main window style on the Statistics feed, with many categories open in it. Hover the feed: the tooltip shows at once. Scroll its body to the end with the wheel... | |

### [TIMING] checks (`/cl debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| CL-TIM-1 | Each of the six family windows, first open (`<family> window`) | open (first) <= 50 ms | n/a |  |
| CL-TIM-2 | Professions window (`professions window`) | open (first) <= 50 ms | n/a |  |
| CL-TIM-3 | Journal (`journal`) | open (first) <= 50 ms | n/a |  |
| CL-TIM-4 | Trainer popup (`trainer popup`) | open (first) <= 50 ms | n/a |  |
| CL-TIM-5 | A Journal tab switch (`journal tab`) | transition <= 16 ms | n/a |  |
| CL-TIM-6 | `/cl diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present | n/a |  |

## TradeCraft

Clients: Forever. Rows in `../TradeCraft/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| TREE-9 | First open, ForeverDB_Full and combat *(reworded by this run, Result cleared)* | |
| BADGES-2 | First-use load and combat *(reworded by this run, Result cleared)* | |
| BADGES-9 | A mat sold in stacks is an unlimited vendor | |
| SHOP-1 | Adding (the queued add before ForeverDB loads; an add in combat once loaded lands at once) *(reworded by this run, Result cleared)* | |
| TOOLTIP-3 | Before ForeverDB and in combat *(reworded by this run, Result cleared)* | |
| PERF-1 | The idle load and its diagnostics line | |
| PERF-2 | A first open before the idle load | |
| PERF-3 | Combat | |
| PERF-4 | The shopping list's queued add | |
| PERF-5 | The TIMING lines | |
| PERF-6 | The tracker's in-place repaint | |
| PERF-7 | The recipe index's idle warm | |
| PERF-8 | The long-frame watch | |

### [TIMING] checks (`/tc debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| TC-TIM-1 | Recipe tree, first open (`Recipe tree open`) | open (first) <= 50 ms | n/a |  |
| TC-TIM-2 | Shopping list, first open (`Shopping list open`) | open (first) <= 50 ms | n/a |  |
| TC-TIM-3 | Tracker, open (`Tracker open`) | open (first) <= 50 ms | n/a |  |
| TC-TIM-4 | Recipe tree re-show on a new recipe (`Recipe tree show`) | transition <= 16 ms | n/a |  |
| TC-TIM-5 | Shopping list re-show (`Shopping list show`) | transition <= 16 ms | n/a |  |
| TC-TIM-6 | `/tc diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present | n/a |  |

## WhatGroup

Clients: Retail. Rows in `../WhatGroup/docs/smoke-tests.md`.

### Smoke rows

| ID | Check | Result |
|---|---|---|
| DIAG-35 | The popup's open prints a [TIMING] line | |
| DIAG-36 | The diagnostics report lists the timed opens | |

### [TIMING] checks (`/wg debug on`)

| ID | Window or transition | Budget | Retail ms | Forever ms |
|---|---|---|---|---|
| WG-TIM-1 | Group popup, first open (`popup (first)`) | open (first) <= 50 ms |  | n/a |
| WG-TIM-2 | Popup reopen, and the test-mode popup (`popup`) | open <= 50 ms |  | n/a |
| WG-TIM-3 | `/wg diagnostics` ends with a `timing` section naming each label above with its count and largest ms | section present |  | n/a |
