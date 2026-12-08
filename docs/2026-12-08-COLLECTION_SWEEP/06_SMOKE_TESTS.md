# Collection sweep 2026-12-08: owed in-game smoke checks

**Total: 155 in-game checks** = 134 addon smoke rows this run added or changed, or named for a re-run (21 addons) + 11 LibKa0s v1.129.0 checks + 10 owner checks named by the plan (CT#13: 6 rows; PFE-16: 1; LH-101: 1; S-EXP-3 and S-EXP-4: 2, listed on their own as the plan asks though Loot History folds both into HIST-57). ABT-17, IS-28 and WHG-1/S-01 point at addon rows already counted (BAR-18, IS-38, COMBAT-15).

Every **Result:** line below is empty. Only the owner fills it, in the addon's own `docs/smoke-tests.md` (or, for the LibKa0s checks, the review bundle's sign-off table). This file is the run's play list and not the record.

## How this was built

- **Source:** `git diff <base> feat/2026-12-08-collection-sweep -- docs/smoke-tests.md` in each addon repo, with the base taken from `plan-data/base.tsv`. A row is listed when any of its lines was added or changed. **Owed by** is the run item named by the commit that wrote the line (`git blame`), and the commit subject follows in parentheses. LibKa0s keeps no `docs/smoke-tests.md`, so its rows come from the run's new review bundle, `LibKa0s/docs/reviews/2026-12-08/03_SMOKE_TESTS.md`.
- **Change types:** *added* is a row ID not in the base file. *changed* is a row that existed and was rewritten; some changes are wording only (for example *General → Look and skin* becoming *General → Skin*), and the commit subject says which. *re-run, row text unchanged* is a row the run's own notes in `docs/smoke-tests.md` name as owed again (*Owed: a re-run of …*, *owed again*, *whose expected results … move*, the owed register's *amended* rows).
- **Bullet-style rows** run their steps and expected results together, so they are quoted whole: each `→` leads to an expected result. A row's *Fail:* clause is split out as **Fails if**. Where a row already carries a mark from an earlier pass, it is shown as **Mark already on the row**. That mark is not this run's result.
- **Order:** one addon at a time, in the roster order the plan uses, rows in file order within each addon, re-runs included at the row's place. The LibKa0s checks come next, each naming the consumer to play it in, and then the owner list. Each addon section also names the LibKa0s and owner checks you can play while that addon is loaded.
- **Not itemized:** the per-addon review bundles (`docs/reviews/2026-12-08/03_SMOKE_TESTS.md`), which are proposals the executors carried into `docs/smoke-tests.md`; the regenerated index rows (*ID range* tables), sign-off rows and owed-register rows, which only point at the rows listed here; and the `docs/forever-probes.md` entries this run added or changed in AuraMaster, BankLedger, CombatTrail, ConsumableMaster, ItemSearch, KickCD, LootHistory, OutfitterReborn, RangeMaster, CharacterLedger, TradeCraft. Those probe sheets carry their own owner-only `Result:` lines. Only LH-101's FOREVER-T5 is itemized below, because the plan names it.

## Counts

| Repo | Rows | Items owing them |
|---|---|---|
| AbsorbTracker | 11 | ABT-15, ABT-17, ABT-3, RV-AbsorbTracker, ABT-13, ABT-2, ABT-5, ABT-6 |
| AuraMaster | 2 | RV-AuraMaster |
| BankLedger | 5 | BLS-6, RV-BankLedger, BLS-2, BLS-5 |
| CombatTrail | 9 | CT-14, CT-9, CT-13, CT-7, RV-CombatTrail |
| ConsumableMaster | 11 | CM-6, CM-5, ISS-CM15, ISS-CM13, RV-ConsumableMaster, CM-17, CM-8 |
| DropWatcher | 9 | RV-DropWatcher, DW-14, DW-6, DW-5, DW-1, DW-4 |
| ItemSearch | 9 | IS-46, IS-38, IS-39, IS-28, RV-ItemSearch |
| KickCD | 7 | RV-KickCD, KCD-16 |
| LibKa0sSkinTester | 2 | LKST-16, LKST-20 |
| LootHistory | 13 | RV-LootHistory, LH-91 |
| MultiMeters | 2 | RV-MultiMeters, MM-8 |
| OutfitterReborn | 2 | ORB-17, ORB-9 |
| PanelMaster | 4 | PM-064, PM-063, PM-057, RV-PanelMaster |
| PartyFrameEnhanced | 4 | RV-PartyFrameEnhanced, PFE-10, PFE-3 |
| PremadeGroupsFilterExtension | 9 | RV-PremadeGroupsFilterExtension, PGE-41, PGE-44, PGE-50, PGE-39 |
| PrettyChat | 7 | PCS-4, PCS-2, PCS-11, PCS-1, RV-PrettyChat, PCS-21 |
| QuickComms | 6 | QCS-14, QCS-15, RV-QuickComms, QCS-4 |
| RangeMaster | 9 | RNG-3, RV-RangeMaster, RNG-11, RNG-5 |
| CharacterLedger | 3 | CL-2, RV-CharacterLedger |
| TradeCraft | 7 | RV-TradeCraft, TC-23, TC-34 |
| WhatGroup | 3 | WHG-1, WHG-3, RV-WhatGroup |
| LibKa0s (played in consumers) | 11 | LKA-20, LKA-21, LKA-23, LKA-24, LKA-25, LK-REL-129 |
| Owner checks not counted above | 10 | CT#13 (ISS-CT13), PFE-16, LH-101, ISS-LK122 (S-EXP-3, S-EXP-4) |
| **Total** | **155** | |

## Absorb Tracker (`AbsorbTracker`), 11 rows

#### 1. PANEL-3 — The General page layout. (changed)

- **Owed by:** ABT-15 (ABT-15: sync docs to WidgetsSetup, the Simulator row and the Sim mode box)
- **Do, and what to expect** (each `→` leads to an expected result): Open General → a strip reading **[ Master controls ][ Behavior ][ Skin ]** in that order, Master controls selected, and no section heading repeating a tab name (that means the page fell back to `RenderSchema`). Master controls holds, two per line and in this order: **[Enable Absorb Tracker | General visibility]**, **[Master scale | Master opacity]**, **[Lock frame | Sim mode]**, **[Debug console | Minimap button]**, then the **Reset position** and **Reset all settings** buttons. There is no **Test mode** box; one appearing is a duplicate preview switch. Hover **Lock frame** → the tooltip says unlocking shows placeholder content and is the addon's test mode, then *Unlocking is refused in combat, and entering combat locks the bars again.* Click **Behavior** → **[Update throttle (seconds)]** with no heading over it, then a **Simulator** heading over **[Simulation step delay (seconds)]**, and no enable box anywhere on the page. Hover the page's **Defaults** → *…including which bars are shown.* A row out of this order means a schema row moved. (Amended by AT-05, 2026-10-29: the library's **Skin** tab is the strip's third and last; SKIN-4 checks its content.) (Amended by ABT-8, 2026-12-08: Behavior draws **[Update throttle (seconds)]** with no heading over it, then a **Simulator** heading over **[Simulation step delay (seconds)]**, SG-AT-1.) (Rewritten by ABT-15, 2026-12-08: Master controls lists the Sim mode box beside Lock frame, R6-SIM, and the Behavior step names the Simulator row; the 2026-10-30 pass predates both, so it no longer stands.)
- **Result:**

#### 2. BAR-18 — Master scale keeps a dragged bar in place. (changed)

- **Owed by:** ABT-17 (ABT-17: name the owed BAR-18 check in the Master scale limitation)
- **Do, and what to expect** (each `→` leads to an expected result): Confirm or refute only. `/at unlock`, drag the Player bar well away from its default spot, `/at lock`. Note where it sits on screen, then General → Master controls → set **Master scale** from `1.0` to `1.5` → does the bar's on-screen position move (not just grow about its spot)? Set it back to `1.0` → does it return? Record `moved` or `stayed` for each change. (Re-opened by ABT-17, 2026-12-08: the 2026-10-10 mark read `pass`, which records neither answer; `docs/ARCHITECTURE.md` → Known Limitations waits on it.)
- **Result:**

#### 3. BAR-29 — The bars paint secret reads in restricted content (ABT-3, client-quirks-§2). (added)

- **Owed by:** ABT-3 (ABT-3: default absorb and max-health reads with a nil comparison)
- **Do, and what to expect** (each `→` leads to an expected result): All three bars enabled, `/at debug on`. In a raid encounter or a Mythic+ key, shield yourself (and a target and focus that gain shields) → every bar's fill and text follow the shield through the fight, with no Lua error and no red error count, and the console shows `[Absorb] reads secret: …` at least once, which confirms the reads were secret. The repaint now defaults a missing read with `== nil`, never `or 0`; whether `or 0` raised on the earlier build is the client-quirks-§6 probe, review bundle 2026-12-08 smoke S-01.
- **Result:**

#### 4. SKIN-49 — A gap under the skin note (RV-AbsorbTracker, LibKa0s v1.129.0, OptionsAppearance minor 8, LibKa0s#127). (added)

- **Owed by:** RV-AbsorbTracker (RV-AbsorbTracker: re-vendor LibKa0s v1.129.0)
- **Do, and what to expect** (each `→` leads to an expected result): General → **Skin** → the skin note under **Skin source** is followed by an 8 px gap before the radio group below it, where the note sat flush on the first radio before; nothing else on the tab moves.
- **Fails if:** the note touching the radio group, a doubled gap, or an error.
- **Result:**

#### 5. SIM-2 — The Sim mode box in Master controls (R6-SIM, LibKa0s v1.85.0 sim checkbox re-cut). (re-run, row text unchanged)

- **Owed by:** ABT-13
- **Why it is owed again:** the Sim mode box refresh moved onto the library's `panel.onShown` (Sim minor 7); nothing should look different
- **Do, and what to expect** (each `→` leads to an expected result): `/at config` -> General -> Master controls: **Sim mode** sits beside **Lock frame** (there is no Test mode row), and **Debug console** opens the next line with **Minimap button** beside it. With no sim running and the step window closed, tick Sim mode -> it does what `/at sim` does: the Absorb Tracker - Simulation step window opens and nothing plays, and the box stays ticked (R7-SIM; SIM-3). Start `fight` in the step window -> the box stays ticked. Untick it -> the sim stops, the bar returns to live data (or the unlocked placeholder), as `/at sim stop` does, and the step window closes. With the page open and the step window closed, `/at sim start fight` -> the box ticks; `/at sim stop` -> it stays ticked while the step window is open, and closing the window unticks it. Close the settings, start a sim from the launcher's Sim mode entry, reopen the page -> the box is ticked. Let a scenario run to its end -> the box stays ticked while the step window is open. In combat, tick it -> it stays unticked. With a sim running, Reset all settings (confirm) -> the sim stops. /reload -> the box is unticked and nothing was stored. **Fail**: the box out of step with the sim, a second way to start it that differs from `/at sim`, a sim started by a reset, or an error.
- **Mark already on the row (not this run's result):** Passed (owner, 2026-11-04).
- **Result:**

#### 6. SIM-3 — The Sim mode box follows the step window as well as the sim (R7-SIM, the owner's round 7 rule). (re-run, row text unchanged)

- **Owed by:** ABT-13
- **Why it is owed again:** as SIM-2
- **Do, and what to expect** (each `→` leads to an expected result): `/at config` -> General -> Master controls, with no sim running and the step window closed: the box is unticked. `/at sim` -> the step window opens idle and the box is ticked. Untick it -> the window closes and the box is unticked. Tick it -> the window opens and the box stays ticked. Start `fight` from the window, then close the window with its close button (or Escape) while it runs -> the box stays ticked until the run is stopped (`/at sim stop`), and then it unticks. With the window open and idle, close it with its close button -> the box unticks at once. With the window open and idle, right-click the minimap button -> Sim mode is ticked; click it -> the window closes, and the next right-click shows it unticked. **Fail**: the box or the launcher entry unticked while the window is open or a sim runs, ticked when neither, an untick that leaves the window open or a sim running, or an error.
- **Mark already on the row (not this run's result):** Passed (owner, 2026-11-04).
- **Result:**

#### 7. SIM-5 — Every start opens the step window (FB2-AT-01, LibKa0s v1.113.0, decision D2). (re-run, row text unchanged)

- **Owed by:** RV-AbsorbTracker
- **Why it is owed again:** Sim and SimPanel moved a minor in LibKa0s v1.129.0: a preview re-look
- **Do, and what to expect** (each `→` leads to an expected result): Out of combat with the Player bar on, close the step window before each step. `/at sim` -> it opens idle. `/at sim start fight`, `/at sim start drain` and `/at sim start refresh` -> each opens it and plays. In the window, pick a scenario and press Start -> it plays with the window shown; close the window mid-run, `/at sim panel`, press Restart, close it again, then `/at sim start fight` (a stop and a new start) -> it opens again. Tick Master controls -> **Sim mode** -> it opens; untick it, then click the minimap button's right-click **Sim mode** entry -> it opens. **Pass**: the window shows after every one of these, exactly once, docked beside the bar, with no error. **Fail**: a start that plays with the window closed, a second window, or an error. (FB2-AT-01)
- **Result:**

#### 8. SIM-7 — The SIM strip docks on the drag strip (PS-AT, LibKa0s v1.124.0, Widgets minor 31's `dock = "anchor"`, LibKa0s#120; supersedes SIM-4's mouse and edge clauses). (re-run, row text unchanged)

- **Owed by:** RV-AbsorbTracker
- **Why it is owed again:** as SIM-5
- **Do, and what to expect** (each `→` leads to an expected result): Out of combat with the bars **locked**, the Player, Target and Focus bars on and a target and a focus selected, `/at sim start fight` → each bar carries its cyan strip in the drag strip's slot: centered on the bar's top edge, 2 px clear of it (SIM-4 had it flush on the edge), as wide as the drag strip would be; it takes no mouse (a click or a right-click on it does nothing). `/at sim stop`. `/at unlock`, then start the sim from the step window → each cyan strip sits just above its bar's drag strip, 2 px apart, never over it, the same width as the drag strip. Right-click a cyan strip → the settings open on the Appearance page with that bar's unit picked, as a right-click on its drag strip does (BAR-27). Drag the Player bar to the very top of the screen while the sim runs → after the drop the drag strip and the cyan strip both move under the bar, the drag strip nearer the bar, both on screen; drag it back down → both return above. General → Master controls → **Reset position** while the sim still runs unlocked → the bars return to their stacked defaults (since the PS-AT review, Target sits 68 px and Focus 136 px above the Player bar's center, where they were 48 and 96, so each bar clears the cyan strip of the bar below), and the Player bar's cyan strip ends a little below the Target bar's bottom edge, never over it; left-drag the Target bar by its lowest few pixels → the Target bar moves; right-click there → the settings open with **Target** picked, not Player. `/at sim stop` → every cyan strip hides.
- **Fails if:** a cyan strip over a bar or over its drag strip, a drag on the Target bar's lower edge that does not move it or a right-click there that opens Player, a cyan strip and drag strip on opposite sides of a bar, a locked bar's cyan strip that takes a click, an unlocked one whose right-click does nothing or opens another unit, a strip left after the stop, or an error.
- **Result:**

#### 9. SIM-8 — The sim refuses to start in combat, in an instance, in a group, or during a capture (ABT-2, ABT-5, preview-mode). (added)

- **Owed by:** ABT-2 (ABT-2: refuse a sim start in combat, in an instance or in a group)
- **Do, and what to expect** (each `→` leads to an expected result): Attack a target dummy and, in combat, `/at sim start fight` → one line, `A simulation cannot start in combat.`, no SIM strip and the Master controls **Sim mode** box stays unticked. Out of combat inside a dungeon → `A simulation cannot start in an instance.`; in the open world in a party → `A simulation cannot start in a group.`; the launcher's **Sim mode** entry and the Sim mode box refuse the same way. Solo, out of combat, `/at perf start`, then `/at sim start fight` → `Not available during a performance capture.`; `/at perf finish`, then `/at sim start fight` → the sim runs.
- **Result:**

#### 10. DIAG-52 — The value hold refuses while a capture has the bars suspended. (changed)

- **Owed by:** ABT-5 (ABT-5: pick feature refusals by hold through one NS.RefusalLine helper)
- **Do, and what to expect** (each `→` leads to an expected result): `/at perf start`, then `/at perf measure b` → the bars disappear. `/at debug hold 50000` → one line, `Not available during a performance capture.`, naming no command, no `Holding` line, and the bars stay hidden; with `/at debug on`, the console logs `[Cmd] debug hold refused: perf capture`. (ABT-5 changed the line; re-test.) `/at perf finish` → the bars return; `/at debug hold 50000 5` → `Holding 50K on the bars for 5 s` and it clears after 5 s as before.
- **Result:**

#### 11. DIAG-56 — A feature verb refuses during a capture (ABT-6, LibKa0s v1.129.0, Slash minor 24's `isPerfHeld`). (added)

- **Owed by:** ABT-6 (ABT-6: refuse feature verbs under the perf hold through Slash's isPerfHeld)
- **Do, and what to expect** (each `→` leads to an expected result): With the bars unlocked, `/at perf start`, then `/at perf measure b` → the bars disappear. `/at lock` → exactly one line, `Not available during a performance capture.`, naming no command, and the Locked toggle on General still reads off; `/at toggle` and `/at update` → the same one line each. `/at disable` while the capture runs, then `/at lock` → the disabled line (naming `/at enable`) and not the perf line; `/at enable`. `/at perf finish` → `/at lock` locks the bars as before.
- **Fails if:** a feature verb that acts or writes during the capture, a second line, the perf line while disabled, or an error.
- **Result:**

## Aura Master (`AuraMaster`), 2 rows

#### 12. PANEL-29 — Notes sit one row gap above the control under them (RV-AuraMaster; LibKa0s v1.129.0, `TextRow{gapBelow}` and `Section{gapAbove}`, LibKa0s#127). Client: Retail, then WoW Forever. (added)

- **Owed by:** RV-AuraMaster (RV-AuraMaster: adopt TextRow gapBelow and Section gapAbove on the settings pages (ISS-LK127))
- **Do, and what to expect** (each `→` leads to an expected result): Look at the gap between each of these notes and the control right under it; every one should match the gap between two settings rows, never text touching the control and never a double gap: General → Presets (the lead-in over the Preset and Style dropdowns); General → Spell categories for a shipped category, one you made and Weapon enchants (the lead-in over the category dropdown, and under Weapon slots the second note over the slot toggles), and the gap above **Spells in this category**, **Make a new category** and **Weapon slots** unchanged; General → Dispel colors (the last bullet over the first color row, now a row gap where the bullets keep their hairline); Filters → Categories on #1, #2 and #3 (the NOTE line over Show all / Hide all, the lists line over the grid, "A sub-option of the Weapon enchants row above:" over its checkbox, and the Where spell lists don't apply note over its dropdowns) and Filters → Overrides (each list's blurb over its add box); Layout → Position and growth on a container with a follower (the count over the Growth rows) and on the follower (the gold note, one gap); Text → General on a text container with Size to fit on (the fit note over the template picker, the Justify note over the offsets); and a Filters tab showing an orange warning (the gap under the last warning, a row gap where it was 10 px).
- **Fails if:** a note touching its control, a gap visibly twice the row gap, or a Lua error.
- **Result:**

#### 13. CONT-37 — Secret geometry: the width stated to the library, and an overhanging strip (RV-AuraMaster; LibKa0s v1.129.0, `place.width`, LibKa0s#131). Client: Retail, then WoW Forever. (added)

- **Owed by:** RV-AuraMaster (RV-AuraMaster: adopt place.width for the drag strip (ISS-LK131))
- **Do, and what to expect** (each `→` leads to an expected result): Attach a bar container to another container that holds live auras, set its bar **Width** to 30 and give it a name longer than that, `/reload`, then `/am unlock` and `/am test`. The drag strip is wider than the bar (its name does not fit 30) and the test strip docked beyond it is exactly as wide as the drag strip, not the bar's 30. Set the width back to 300: both strips span the bar. Then CONT-36 again, which the change must leave as it was.
- **Fails if:** a Lua error, a test strip narrower than the drag strip beside it, or either strip drawn as a sliver.
- **Result:**

## Bank Ledger (`BankLedger`), 5 rows

#### 14. SLASH-12 — The top-level probe verb and its report (BLS-6, slash-commands-§2). (added)

- **Owed by:** BLS-6 (BLS-6: register probe as a top-level verb and write its status through D:Report)
- **Do, and what to expect** (each `→` leads to an expected result): `/bl help` → the index lists `probe`. `/bl probe start` → one chat line, `probe on: …`. Open the bank, wait five seconds, close it. `/bl probe status` → the debug console opens with a `/bl probe status` header, then the `probe on: …` line and one `[Probe]` line per entry (`1. start at …`, then the `bank` entries), and chat carries one pointer line (`probe status: N lines written to the debug console. Use Copy to share it.`). `/bl debug probe status` → the same report (the alias). `/bl probe stop`, then `/bl probe clear` → one chat line each. `/bl disable`, then `/bl probe status` → the report, not the disabled line; `/bl probe start` → `probe refused: the addon is disabled. /bl enable first.`; `/bl enable` after. `/bl probe` alone → `usage: /bl probe start | stop | status | clear`.
- **Fails if:** `/bl probe` answering unknown command, the status landing in chat, the disabled line on `status`, or a Lua error. Run it on Retail and on WoW Forever and record the two results on two lines. Added 2026-12-08.
- **Result:**

#### 15. PANEL-35 — Each note keeps the row gap under it (LibKa0s#127, RV-BankLedger). (added)

- **Owed by:** RV-BankLedger (RV-BankLedger: give the settings notes their row gap (LibKa0s#127))
- **Do, and what to expect** (each `→` leads to an expected result): Open General → History: the storage read-out (*N movements recorded over N days.* and *Database size*) has the same 8 px gap above the *Purge history…* button that a setting row has under its line, where it sat flush on it. Open General → Filters → Blacklist, then Whitelist: the note at the top sits 8 px above the *Add an item by id, link or name* box (6 before), and *Clear all…* sits one row gap under the last entry (or *(none)*), 8 px where it was 14. The note's text and color are unchanged under Ka0s Default and under a second skin.
- **Fails if:** a note touching the control below it, a doubled gap above *Clear all…*, or a note whose color stops following the skin.
- **Result:**

#### 16. COMBAT-9 — The visibility rule acts at the pull, not a beat later (BLS-2). (added)

- **Owed by:** BLS-2 (BLS-2 + BLS-3: pass the combat edge's state into the visibility rule)
- **Do, and what to expect** (each `→` leads to an expected result): Set General visibility to Only out of combat with the ledger and the session window open (open the bank so the session window is up), pull a training dummy and do nothing else → both windows hide at the pull itself, not on the next event. Leave combat → both come back. Set Only in combat, pull again → the ledger window shows at the pull. Set it back to Always.
- **Fails if:** a window up through the fight under Only out of combat, or none at the pull under Only in combat. Added 2026-12-08.
- **Result:**

#### 17. LEDG-74 — The row menu stays on screen at the bottom edge (BLS-5, frame-layering-§4). (added)

- **Owed by:** BLS-5 (BLS-5: clamp the ledger row context menu to the screen)
- **Do, and what to expect** (each `→` leads to an expected result): `/bl show`, drag the ledger window down until its bottom edge sits on the screen's bottom edge, scroll the History list to its end and right-click the last visible row → the whole menu, Delete included, is on screen (it is pushed up rather than hanging below the edge).
- **Fails if:** any entry of the menu cut off by the screen's edge. Added 2026-12-08.
- **Result:**

#### 18. SIM-16 — The Sim mode box follows the step panel as well as the run (R7-SIM, LibKa0s R7-L1). (re-run, row text unchanged)

- **Owed by:** RV-BankLedger
- **Why it is owed again:** the Sim mode box now follows the step panel through the library's `onShown` (Sim minor 7); the expected result is unchanged and the pass mark stays
- **Do, and what to expect** (each `→` leads to an expected result): Out of combat, with test mode off and no bank open, open `/bl config` → General → Master controls and leave it open. `/bl sim` → the step panel opens idle and the box ticks at once. Untick it → the panel closes and the box is unticked. Tick it → the panel opens and the box stays ticked. Press Escape (or the panel's close button) → the panel closes and the box unticks at once. `/bl sim start bank`, then close the step panel with its close button while the run plays → the box stays ticked until the run ends or `/bl sim stop`, then unticks. `/bl sim` again, so the panel is open and idle, then open the minimap button's right-click menu → *Sim mode* is checked; click it → the panel closes, and the box and the menu entry both read unchecked.
- **Fails if:** the box or the menu entry unticked while the panel is open, ticked with the panel closed and nothing running, a tick that leaves it unticked, an untick that leaves the panel open, or a Lua error.
- **Mark already on the row (not this run's result):** Passed (owner, 2026-11-04)
- **Result:**

## Combat Trail (`CombatTrail`), 9 rows

*Also here:* Owner check CT#13 (SM-CT-R34 to SM-CT-R39, see "Owner checks named by the plan") and LibKa0s C-11 (a toast in combat) are played in this addon too.

#### 19. SM-CT-P4 (changed)

- **Owed by:** CT-14 (CT-14: add docs/forever-probes.md for the open pet-source probe)
- **Client:** Both
- **Do:** The "pet is separate source" verdict, Hunter and Warlock
- **Expect:** "yes" on both classes, with the note that it cannot detect double counting. On WoW Forever the out-of-combat probe (2026-11-10) found the pet's source empty (forever-quirks.md): record the in-combat verdict on probe P1's `Result:` line in `forever-probes.md`
- **Result:**

#### 20. SM-CT-N24 (changed)

- **Owed by:** CT-9 (CT-9: the Skin tab takes the library's label Skin and key Appearance)
- **Client:** Both
- **Do:** Lanes → Icons → tick *Stack repeated casts* and *Show spell name*; cast one spell three times; then `/ct skin` to High Contrast and back; then General → Skin → *Font outline* to *All text* and back (SD-SK-CT.7)
- **Expect:** The stack count and the spell name draw in the skin's HUD face with its outline and HUD text color (Ka0s Default's white), and take the other skin's text color and outline at the switch; *Font outline* off draws them with no outline
- **Result:**

#### 21. SM-CT-N25 (changed)

- **Owed by:** CT-9 (CT-9: the Skin tab takes the library's label Skin and key Appearance)
- **Client:** Both
- **Do:** `/ct lanes unlock`; read each lane's edit overlay label; General → Skin → *Font outline* off, then back; `/ct lanes lock` (SD-SK-CT.8; amended for owner feedback item 15, its 2026-11-24 pass withdrawn)
- **Expect:** The label follows the Font outline (outlined under the default, no outline when it is off) at the same 11 point size, in its usual color
- **Result:**

#### 22. SM-CT-H20 (changed)

- **Owed by:** CT-9 (CT-9: the Skin tab takes the library's label Skin and key Appearance)
- **Client:** Both
- **Do:** A fresh profile and one saved before this build: a fight on a dummy, read the HUD's fight clock; then DPS HUD → Clock and figures → Clock font → *Font flags* (it leads with *From skin*), pick *Thick outline*, then *From skin* again; then General → Skin → *Font outline* off (the owner's U-14)
- **Expect:** The clock draws the skin's Font outline by default, as the figures and the spell rows do (it drew with no outline before this build); a profile that never picked moves too; *Thick outline* wins until *From skin* is picked again; Font outline off draws the clock with none
- **Result:**

#### 23. SM-CT-R45 (added)

- **Owed by:** CT-13 (CT-13: print a failed share, print instead of sending under test mode, add the §11 cases)
- **Client:** Both
- **Do:** `/ct test`, open the first sample fight's detail in `/ct results`, then *Share* to Say; then the row menu's *Share* → Party (CT-13, events-frames-taint-§11)
- **Expect:** Share is enabled on the sample fight; each pick prints the line to your own chat and nothing reaches Say or Party (no one nearby sees it)
- **Result:**

#### 24. SM-CT-S14 (added)

- **Owed by:** CT-9 (CT-9: the Skin tab takes the library's label Skin and key Appearance)
- **Client:** Both
- **Do:** Open General; read its tab strip; then `/ct skin` and click the picker's settings gear (CT-9, skinning-§3)
- **Expect:** The tabs read *Master controls*, *Skin*, *Keybindings*; the gear opens General on the *Skin* tab
- **Result:**

#### 25. SM-CT-S15 (added)

- **Owed by:** CT-7 (CT-7: Master controls carries General visibility, Master scale and Master opacity)
- **Client:** Both
- **Do:** General → Master controls: read the first two lines; with the lanes, the DPS HUD, the detached Combat Sequence window and the Results window up, set *Master scale* to 150% and *Master opacity* to 50%, then back; set *General visibility* to *Never*, then *Only in combat* and pull a dummy, then *Only out of combat*, then *Always*; with *Never* on, `/ct test` (CT-7, options-ui-§15)
- **Expect:** The lines read [Enable Ka0s Combat Trail][General visibility] / [Master scale][Master opacity]; every window grows and fades together and comes back; *Never* hides the lanes, the HUD and the Combat Sequence window (the Results window stays), *Only in combat* shows them at the pull and hides them as combat ends, *Only out of combat* the reverse, *Always* brings them back where they were; test mode shows everything under *Never*. No Lua error
- **Result:**

#### 26. SM-CT-S16 (added)

- **Owed by:** RV-CombatTrail (RV-CombatTrail: adopt O.TextRow gapBelow for the nine flush notes (LibKa0s#127))
- **Client:** Both
- **Do:** Read the gap under each note on the settings pages (LibKa0s#127, RV-CombatTrail): History → Recording filters (the opening line), History (the stored readout over Purge history…), Usage (both lines over their lists), Training dummies (the opening line over Add your target, and on Retail the built-ins line over the first box); Lanes with the Pet lane picked and *Link to Player lane* ticked (the linked line over Copy from); on Retail, Race mode → Race (the opening line) and Late-cast ignore list (the line over the list)
- **Expect:** Each note sits one row gap (8 px) above what follows it, as a schema row does, never flush on the control under it
- **Result:**

#### 27. SM-CT-S17 (added)

- **Owed by:** RV-CombatTrail (RV-CombatTrail: adopt O.TextRow gapBelow for the nine flush notes (LibKa0s#127))
- **Client:** Both
- **Do:** On Retail, Race mode → Callout: the preview's sample line over Test countdown and Play; on both clients, General → Skin: the skin note over the skin choices (LibKa0s v1.129.0, drawn by the library)
- **Expect:** An 8 px gap under each line, where it sat flush before
- **Result:**

## Consumable Master (`ConsumableMaster`), 11 rows

#### 28. SLASH-12 — `/cm dump events`. (changed)

- **Owed by:** CM-6 (CM-6: UNIT_AURA moves to a player-only unit-filter frame, Retail rogues only)
- **Do, and what to expect** (each `→` leads to an expected result): → in the debug console, fifteen client events on Retail and fourteen on WoW Forever (`TRAIT_CONFIG_UPDATED` is Retail's alone), each `registered`, and `0 rejected` in the header; on a Retail rogue a sixteenth row, `UNIT_AURA@player  registered  -> OnUnitAura (unit filter)` (POISON-15). Then `/cm debug on` and `/reload` → the `[Init]` line carries no `rejected events:` clause.
- **Mark already on the row (not this run's result):** Passed (owner, 2026-11-27).
- **Result:**

#### 29. SLASH-19 — A feature verb refuses during a perf capture (CM-5). (added)

- **Owed by:** CM-5 (CM-5: feature verbs answer the perf-capture line during the suspended arm)
- **Do, and what to expect** (each `→` leads to an expected result): `/cm enable` if needed, `/cm debug on`, then `/cm perf` and step the capture into its suspended arm (the step panel says the addon is suspended). `/cm resync`, `/cm bar off` and `/cm priority hp_pot add 12345` → each answers exactly one line, `Not available during a performance capture.`, and never the `is disabled — enable it with /cm enable` line; the bar does not change, no *recomputed all categories.* line prints, and after the capture `/cm priority hp_pot list` has no 12345. The console shows one `[Cmd] refused <verb>: perf` line per verb. `/cm version` and `/cm dump categories` still answer. Finish the capture → `/cm bar off` acts again. A verb that acts during the suspended arm, or answers the disabled line, is the failure.
- **Result:**

#### 30. SLASH-20 — `/cm gc` sweeps the discovered set on demand (issue #15). (added)

- **Owed by:** ISS-CM15 (ISS-CM15: add /cm gc to sweep the discovered set on demand)
- **Do, and what to expect** (each `→` leads to an expected result): `/cm debug on`, then `/cm gc` → one chat line, `swept N stale discovered item(s) across M categories.` (`category` when M is 1), and a `[GC] swept …` console line only when N is above 0. `/cm sweep` → the same line. With a Macros tab open, it repaints after the verb. In combat → the `in combat — picks computed now; macro writes will apply when combat ends.` line first, then the count. `/cm disable`, `/cm gc` → only the shared `Ka0s Consumable Master is disabled — enable it with /cm enable` line, and no count line; `/cm enable` after. `/cm help` lists `gc` after `resync`.
- **Fails if:** no count line, a count line while disabled, an entry for an item still in the bags removed, or a Lua error.
- **Result:**

#### 31. PANEL-36 — Follow my current spec (issue #13). (added)

- **Owed by:** ISS-CM13 (ISS-CM13: surface the Stat Priority follow mode as a banner checkbox)
- **Do, and what to expect** (each `→` leads to an expected result): `/reload`, open **Stat Priority** → the banner shows the spec picker and, beside it on the same row, a ticked **Follow my current spec** box; hover it → the tooltip says both states and names the Macros page's spec-aware tabs. Untick it, then change spec → the page and the Macros page's Flask, Combat Potion, Stat Food and Weapon Enchant tabs stay on the old spec. Tick it → the picker jumps to your current spec, and the next spec change moves the page with it. Pick another spec in the picker → the box unticks. Untick it while the picker shows your current spec, then respec → the page stays on that spec (the pin the box exists for). `/reload` → the box is ticked again.
- **Fails if:** the box missing or on a second row, a respec that moves a pinned page, or a Lua error.
- **Result:**

#### 32. PRIO-34 — The glyph key sits one row gap above its list (LibKa0s#127, the v1.129.0 re-vendor). (added)

- **Owed by:** RV-ConsumableMaster (RV-ConsumableMaster: adopt ROW_VSPACER at the #127 note sites (LibKa0s#127 Tier C))
- **Do, and what to expect** (each `→` leads to an expected result): Open **Macros** → **Food** → the line *in bags · not in bags · picked in macro* now has a clear gap under it before the first item row, the same gap a settings row leaves under its text (8, where it was 4). The same on **Weapon Enchant** (under its MH/OH line pair), on **HP AIO** (above *In combat*), and on **Poison**: on WoW Forever under *Each hand takes the best rank…*, on Retail under the *known / not known* key. **Macro Bar** → **Buttons** and **Stat Priority** look exactly as before.
- **Fails if:** a doubled gap (16), the key still butted against the list, or any other spacing on these pages that moved.
- **Result:**

#### 33. DIAG-34 — A dungeon of looting is not a wall of lines. (changed)

- **Owed by:** CM-17 (CM-17: fix DIAG-34 and DIAG-40 to the library's held-pass suffix wording)
- **Do, and what to expect** (each `→` leads to an expected result): `/cm debug on`, then loot and drink through a few pulls with nothing new entering your bags → the console gains one `[Scan]` and one `[Calc]` line for the first unchanged bag update, and none for the ones after it, until an item arrives or leaves; the line that logs then ends `(after N unchanged passes)`, or `(after 1 unchanged pass)` for a single held pass, spelled out as DIAG-46 states.
- **Result:**

#### 34. DIAG-40 — Clear re-arms the quiet lines. (changed)

- **Owed by:** CM-17 (CM-17: fix DIAG-34 and DIAG-40 to the library's held-pass suffix wording)
- **Do, and what to expect** (each `→` leads to an expected result): `/cm debug on`, then move one item to another bag slot twice → the first move logs one `[Scan]` and one `[Calc]` line and the second logs neither (DIAG-34). Press the console's **Clear**, then move the item once more → the `[Scan]` and `[Calc]` lines are written again, with no `(after N unchanged passes)` suffix, rather than the console staying empty. Open the Macros page on a category, Clear, and switch away and back → its `[Prio] paint …` line is written again too.
- **Mark already on the row (not this run's result):** pass (owner-marked 2026-10-10)
- **Result:**

#### 35. DIAG-46 — The held-pass count is the library's (CM-17, LibKa0s v1.129.0, DebugLogGates minor 2). (added)

- **Owed by:** CM-17 (CM-17: the console counts the passes its change gate held back; retire KCM.DebugQuiet)
- **Do, and what to expect** (each `→` leads to an expected result): `/cm debug on`, then move one item to another bag slot three times → the first move logs one `[Scan]` and one `[Calc]` line and the next two log neither. Loot or buy something new → the `[Scan]` line ends `(after 2 unchanged passes)`, spelled out in full, never `pass(es)`; a single held pass reads `(after 1 unchanged pass)`. Open a Macros tab, switch away and back twice with nothing changed, then add an item → its `[Prio] paint …` line carries the same suffix. Clear, move the item once more → the `[Scan]` line is written again with no suffix (DIAG-40).
- **Fails if:** `pass(es)` anywhere, a suffix on the first line after a Clear or a fresh `/cm debug on`, or a repeat line written with nothing changed.
- **Result:**

#### 36. POISON-15 — Client: Retail. `UNIT_AURA` is watched for the player alone, and only on a rogue. (added)

- **Owed by:** CM-6 (CM-6: UNIT_AURA moves to a player-only unit-filter frame, Retail rogues only)
- **Do, and what to expect** (each `→` leads to an expected result): On a rogue, `/cm dump events` → the last row reads `UNIT_AURA@player  registered  -> OnUnitAura (unit filter)` and no plain `UNIT_AURA` row is listed; on a non-rogue there is no `UNIT_AURA` row at all. `/cm disable`, `/cm dump events` → the row reads `off (addon disabled)`; `/cm enable` → `registered` again, and POISON-8 still rebuilds the macro when a poison goes on. Then the cost the change exists for (review F-001): on a rogue in a raid or a busy city, with buffs churning on other players, take a `/cm perf` capture (`start`, `measure a` over a minute of that, `finish`) → no `[Calc] reason=unit_aura` line unless your own poison changed, and record the capture with `/dev-copilot:wow-perf-analysis` so the figure sits beside the earlier ones.
- **Result:**

#### 37. PROBE-9 — The store is its own and per client. (changed)

- **Owed by:** CM-8 (CM-8: move the seed probe's store under db.global.probe, migrating ConsumableMasterProbeDB once)
- **Do, and what to expect** (each `→` leads to an expected result): (Superseded in its storage location by PROBE-11: since CM-8 the records sit under `ConsumableMasterDB.global.probe`; the per-client half still holds.) After the checks above, log out and open the SavedVariables file → `ConsumableMasterProbeDB` sits beside `ConsumableMasterDB` and `ConsumableMasterPerfDB` with `schemaVersion = 1`, and every record's `client` names this client (`retail` or `forever`) and its `build`. `ConsumableMasterDB` holds no probe data, and the macros and their picks are as they were before the probe. Retail's and Forever's files are separate, so each client holds only its own records.
- **Mark already on the row (not this run's result):** passed on Retail and Forever (owner, 2026-11-08)
- **Result:**

#### 38. PROBE-11 — The store moved under `db.global.probe`, and an old one comes with it (CM-8). (added)

- **Owed by:** CM-8 (CM-8: move the seed probe's store under db.global.probe, migrating ConsumableMasterProbeDB once)
- **Do, and what to expect** (each `→` leads to an expected result): Before updating, with probe records from an earlier build in the SavedVariables file under `ConsumableMasterProbeDB` (or hand-add one: `ConsumableMasterProbeDB = { schemaVersion = 1, items = { [113509] = { id = 113509, name = "Conjured Mana Bun" } } }`), back the file up, install this build and log in. `/cm probe seed status` → `store: db.global.probe, schema 1, N items` with N counting the old records. Log out and open the file → the records sit under `ConsumableMasterDB` → `global` → `probe`, and `ConsumableMasterProbeDB` is gone or `nil`. Probe one more item and log out again → it lands under `global.probe`, never back in a global. The profile (`ConsumableMasterDB` → `profiles`) holds no probe data.
- **Result:**

## Drop Watcher (`DropWatcher`), 9 rows

#### 39. PANEL-12 — A note sits the row gap above what it explains (LibKa0s#127, v1.129.0, ISS-LK127). (added)

- **Owed by:** RV-DropWatcher (RV-DropWatcher: adopt TextRow gapBelow and the row gap at the five LibKa0s#127 sites)
- **Do, and what to expect** (each `→` leads to an expected result): Client: both. `/dw config` → Messages › Templates: the line "Click a token …" has a clear gap (about one row gap, 8 px) above the token chips, and the preview's status line (the `n / 255` count) the same gap above Reset templates, where both sat flush. Window › Columns: the note's gap above the first checkbox is 8 px, two more than before. Drops › Item lists: the list's description sits 8 px (was 6) above the add box. Drops › Situations: the situation table sits 8 px (was 4) under the rows above it. Nothing else moves, and no Lua error.
- **Fails if:** a note touching the control under it, a doubled gap, or a Lua error.
- **Result:**

#### 40. INSPECT-6 — The queue resumes when the Combat restriction lifts after the combat (DW-14). (added)

- **Owed by:** DW-14 (DW-14 + DW-15: resume the inspect queue on a late Combat lift, and clear the notify flag on a raise)
- **Do, and what to expect** (each `→` leads to an expected result): Client: Retail. The headless `test_inspect` (`a Combat restriction that outlives the regen edge resumes the queue when it lifts`) covers the order where the client reports the Combat type's lift after `PLAYER_REGEN_ENABLED`; whether the client ever does is unmeasured. In a dungeon with `/dw debug on`, start a pull while members are still queued, and when it ends watch the `[RES] restrictions` lines (`reason/canSendChat/canInspect/canTrade/inCombat`) → record whether the line whose last field turns `false` comes before the one whose third field turns `true`, or is the same line. Either way the rest of the queue follows within a second or two of the later one: `[INSPECT]` lines resume, and `/dw diagnostics` shows `parked=false`.
- **Fails if:** the queue stays parked (`queued=` above 0, no `[INSPECT]` line) until a roster change or `/dw scan`.
- **Result:**

#### 41. ASK-7 — Post my tradeables. (re-run, row text unchanged)

- **Owed by:** DW-6
- **Why it is owed again:** its expected result moves to ASK-16's (Post my tradeables sends the first line at once)
- **Do, and what to expect** (each `→` leads to an expected result): Client: both. With two or more tradeable drops of yours, click `Post my tradeables` on the strip under the Drops table (since DW-E3) → one party (instance) chat line `Up for trade, whisper me: [item] [item]` with every link intact; with enough drops to pass 255 characters (or long names in a raid) it is two or more lines, none cut mid-link. Click it again → it posts again. With none tradeable the strip, and the button with it, is not shown (FEED-45). In test mode (`/dw test`) the lines are printed, not sent.
- **Mark already on the row (not this run's result):** passed in the client, 2026-10-23 (the owner).
- **Result:**

#### 42. ASK-8 — Auto-ask. (re-run, row text unchanged)

- **Owed by:** DW-5
- **Why it is owed again:** its expected result moves to ASK-15's (auto-ask now queues a one-click prompt; its pass recorded the old automatic whisper)
- **Do, and what to expect** (each `→` leads to an expected result): Client: both. Its timing, its checks and its cancel rules are headless-tested (`test_auto_ask`); this confirms the client's side. Settings › Messages › Auto-ask › Ask automatically on → chat reads the one-time notice (`Auto-ask is on: … 5 or more item levels … 10 seconds after the boss kill or the drop.` and how to turn it off); turn it off and on again → no second notice, and none after a `/reload`. `/dw test` with it on → about 10 seconds later chat reads `Test mode, not sent: …` for the sample drops that qualify, and nothing is whispered. In a dungeon with `/dw debug on`, kill a boss whose loot gives someone else a likely tradeable upgrade of 5+ item levels for you → `[MSG] auto-ask scheduled` when the drop lands, then 10 seconds after the kill (or the drop, if later) the whisper goes with `Whispered <name>: [item]` and the row's Ask reads `Asked`. Repeat with each cancel: press Ask yourself first (one whisper only) or have the looter leave the group (none; dismissing the row was a cancel until DW-D2 removed it); each logs `[MSG] auto-ask canceled` with its reason. Pull the next boss while one is waiting → nothing goes during the fight, and it goes 10 seconds after that boss dies.
- **Mark already on the row (not this run's result):** passed in the client, 2026-10-23 (the owner).
- **Result:**

#### 43. ASK-14 — A failed send is said in words (DW-1). (added)

- **Owed by:** DW-1 (DW-1: put a failed send into words in chat and the Retry tooltip)
- **Do, and what to expect** (each `→` leads to an expected result): Client: both. The headless `test_asks` (`fail words`), `test_mine_cells` and `test_window_group` cover it. In a party (not a raid), with one of your own drops in the feed, set Settings › Messages › Announce channel = **Raid**, open its Offer panel and press **Announce to group** → chat prints exactly one line, `Not sent: Your announce channel, Raid, does not match your group.`, nothing is posted, and the button reads Retry; hover it → `• Not sent:` with the same words, never `noChannel`. Leave the party and press it again → `Not sent: You are not in a group, so there is no channel to post in.` (or the Offer refusal of ASK-13 first). Set it back to Automatic after. A raw key (`noChannel`, `noApi`) or a file path in chat or in the tooltip is the failure.
- **Result:**

#### 44. ASK-15 — Auto-ask prompts; the whisper is your click (DW-5). (added)

- **Owed by:** DW-5 (DW-5: auto-ask queues a one-click prompt; the whisper goes only on the click)
- **Do, and what to expect** (each `→` leads to an expected result): Client: both. The headless `test_auto_ask`, `test_offspec_ask` and `test_sim_scenario` cover it; it moves ASK-8's expected result, whose pass recorded the old automatic whisper. Settings › Messages › Auto-ask › Ask automatically on → the one-time notice now reads `… a prompt shows 10 seconds after the boss kill or the drop; click its Ask to whisper your ask template.` (a profile that heard the old notice hears no new one). In a group, have a member loot a likely tradeable upgrade of 5+ item levels for you (or `/dw test`) → about 10 seconds after the kill or the drop a toast titled `Auto-ask: click Ask to whisper` shows and stays (no countdown), and nothing is whispered. Click its Ask → one whisper with `Whispered <name>: [item]` (in test mode `Test mode, not sent: …`) and the prompt goes. Repeat with Settings › Alerts › Toast off → the prompt still shows; click its close mark → it goes and nothing is whispered.
- **Fails if:** a whisper with no click, a prompt that closes itself, or a Lua error.
- **Result:**

#### 45. ASK-16 — Post my tradeables is paced, and says a failure once (DW-6). (added)

- **Owed by:** DW-6 (DW-6: pace Post my tradeables and say its failure once)
- **Do, and what to expect** (each `→` leads to an expected result): Client: both. The headless `test_offer_panel` (`handlers: Post my tradeables sends its first line now`, `a stand-down mid-post`, `a mismatched stored channel`) covers it; it moves ASK-7's expected result. With enough tradeable drops of yours for two or more lines (a raid, or long names), click **Post my tradeables** → the first line posts at once and each next one about 1.5 seconds after the one before, every link intact. In a party (not a raid), set Settings › Messages › Announce channel = **Raid** and click it → exactly one chat line, `Not announced: Your announce channel, Raid, does not match your group.`, and nothing posted. Set it back to Automatic after.
- **Fails if:** every line in the same instant, one failure line per post line, or a Lua error.
- **Result:**

#### 46. INSIGHT-9 — Insights open during loot settles (DW-4). (added)

- **Owed by:** DW-4 (DW-4: settle the Insights recompute after a burst of HistoryChanged)
- **Do, and what to expect** (each `→` leads to an expected result): Client: both. The headless `test_window_insights` (`settles`, `a filter pick`, `a hide`) covers the timer. In a dungeon, with the window open on the Insights tab, `/dw perf start`, then loot a boss whose drops land several at a time (or `/dw sim start dungeon` and play its loot steps) → the cards and charts update about 1.5 seconds after the last drop of a burst, not once per drop, and a filter pick during the burst updates at once. `/dw perf finish` and record the capture with `/dev-copilot:wow-perf-analysis` → its `insights.compute` bucket shows one call per burst, not one per drop.
- **Fails if:** a stale tab after 3 seconds, a pick that waits, or a Lua error.
- **Result:**

#### 47. SIM-27 — The Sim mode box hears the panel through the library (LibKa0s v1.129.0, Sim minor 7, RV-DropWatcher). (added)

- **Owed by:** RV-DropWatcher (RV-DropWatcher: adopt Sim panel.onShown for the Sim mode box)
- **Do, and what to expect** (each `→` leads to an expected result): Client: both. SIM-20 again, now that the library says when its panel shows and hides (`panel.onShown`) and Drop Watcher no longer hooks the panel frame: with General › Master controls open, `/dw sim` → the box ticks at once; the panel's close mark → it unticks at once; `/dw sim` then Escape → ticks, then unticks; tick the box → the panel opens; untick it → it closes. No Lua error with `/dw debug` on.
- **Fails if:** the box lagging the panel until the page is reopened, or a Lua error.
- **Result:**

## Item Search (`ItemSearch`), 9 rows

*Also here:* LibKa0s C-07 (ForeverDB base load refused in combat) can be played here on WoW Forever.

#### 48. IS-16 — The gathering nodes. (changed)

- **Owed by:** IS-46 (IS-46 + ISS-IS8: retire Item Search's own recipe table, nodes and generator)
- **Do, and what to expect** (each `→` leads to an expected result): Hover Copper Ore and Peacebloom → Gathered from names Mining 1 and Herbalism 1; on the live nodes the "Requires ... N" lines match the curated values (since ItemSearch#8, LibKa0s-Recipes-1.0's `GatherNodes.lua`) for a sample of five nodes.
- **Mark already on the row (not this run's result):** pass (owner sign-off 2026-11-28, ItemSearch#5)
- **Result:**

#### 49. IS-36 — ForeverDB_Full loaded by another addon (IS-38). (added)

- **Owed by:** IS-38 (IS-38: notice ForeverDB_Full loaded by another addon, whatever fullDB says)
- **Do, and what to expect** (each `→` leads to an expected result): With ForeverDB_Full and Ka0s TradeCraft installed, set Load ForeverDB (Full) to Never, `/reload` and `/is debug on`. Hover an item so ForeverDB loads, then open TradeCraft's Recipe tree (it loads Full) → the console (`/is debug`) shows one `[SEARCH]` line "ForeverDB_Full already loaded by another addon", and a vendor's Sold by row that read "No known spawn" before now shows its map spot. No Lua error.
- **Result:**

#### 50. IS-37 — A suffixed item's badge (IS-39). (added)

- **Owed by:** IS-39 (IS-39: judge and price the hovered link on the tooltip badge, not the base item)
- **Do, and what to expect** (each `→` leads to an expected result): On WoW Forever, hover an item whose name carries a random suffix ("... of the Bear") or an upgraded item level, with Auctionator loaded and a scan of that variant → the badge's Auction price is that variant's, not the plain item's, and the gear part judges its own stats. Note in the result whether the client produces such links at all (the question docs/ARCHITECTURE.md's Known Limitations leaves open). No Lua error.
- **Result:**

#### 51. IS-38 — A shift-click that opens chat leaves the edit box untainted (audit IS-28, events-frames-taint-§10). (added)

- **Owed by:** IS-28 (IS-28: add smoke IS-38 for the edit box a row shift-click opens)
- **Do, and what to expect** (each `→` leads to an expected result): On WoW Forever, with chat closed (no edit box open), open the window on Linen Cloth and shift-click a row → the chat edit box opens with the link (Item Search opened it through `ChatFrameUtil.OpenChat` or `ChatFrame_OpenChat`, `core/Compat.lua`'s `LinkInChat`). Clear the box, type `/target player` in it and press Enter → you target yourself, with no `ADDON_ACTION_BLOCKED` or `ADDON_ACTION_FORBIDDEN` naming Ka0s Item Search (`/console taintLog 1` beforehand shows any in `Logs/taint.log`). Repeat in combat (a training dummy): shift-click a row with chat closed, then `/target player` in that box. Note in the result whether either run was blocked. No Lua error.
- **Result:**

#### 52. IS-39 — Waypoints names who draws now (LibKa0s#133). (added)

- **Owed by:** RV-ItemSearch (RV-ItemSearch: adopt the function tooltip on Waypoints (LibKa0s#133, ISS-LK133))
- **Do, and what to expect** (each `→` leads to an expected result): Settings → Item Search → Waypoints, with TomTom loaded and Waypoints Automatic: hover Waypoints → its tooltip ends "Now: TomTom." Pick Item Search's arrow and hover again → "Now: Item Search's arrow." Disable TomTom, `/reload`, pick TomTom and hover → "Now: Item Search's arrow." (TomTom is not loaded, so the arrow draws). No Lua error.
- **Result:**

#### 53. IS-40 — Section order's help clears the list (LibKa0s#127). (added)

- **Owed by:** RV-ItemSearch (RV-ItemSearch: adopt TextRow gapBelow under Section order's help (LibKa0s#127, ISS-LK127))
- **Do, and what to expect** (each `→` leads to an expected result): Settings → Item Search → Sections → Section order: the line "The order the tooltip writes its sections in. Drag a section by its handle to move it." sits a row gap (8 px) above the first drag row, the same gap a setting row keeps under its line, not touching it. Drag a section and use Defaults → the gap holds after each repaint.
- **Result:**

#### 54. IS-41 — The recipe table is LibKa0s's (ItemSearch#8). (added)

- **Owed by:** IS-46 (IS-46 + ISS-IS8: retire Item Search's own recipe table, nodes and generator)
- **Do, and what to expect** (each `→` leads to an expected result): `/is diagnostics` → the report's recipes line reads `recipes: build=1.60.1.71139 count=2494`. Show Heavy Leather and select Crafting → its recipe rows are there as before (IS-7); open a profession window → the learner still adds a recipe the table lacks (IS-14); hover Copper Ore and Peacebloom → Gathered from names Mining 1 and Herbalism 1 (IS-16). No Lua error.
- **Result:**

#### 55. DIAG-3 — Feature verbs during a capture (LIB-ABT-6). (added)

- **Owed by:** RV-ItemSearch (RV-ItemSearch: adopt the Slash descriptor's isPerfHeld (LIB-ABT-6, Slash 24))
- **Do, and what to expect** (each `→` leads to an expected result): Start a perf capture, then type `/is lock`, `/is unlock`, `/is hide` and `/is skin` → each answers "Not available during a performance capture." on one line and nothing changes (the window's lock is as it was after the capture ends). `/is version` and `/is help` still answer. No Lua error.
- **Result:**

#### 56. LOC-1 — deDE / frFR client. (changed)

- **Owed by:** IS-46 (IS-46 + ISS-IS8: retire Item Search's own recipe table, nodes and generator)
- **Do, and what to expect** (each `→` leads to an expected result): What a translation could break: the gathering nodes are keyed by their English names (LibKa0s-Recipes-1.0's GatherNode: a localized node shows "?" for its skill), the verdict engine's tier-token words are read through `NS.L` (LibKa0s-Verdict-1.0's TierTokens.WORDS), and the profession window's learner and the merchant read take ids, not names. On a deDE or frFR client run IS-1, IS-6, IS-16 and DIAG-1 → the block, the search and the report work with no stray `%s` or `%d`; a gathering node's skill may read "?". Failure: a raw key with a format artifact, or an error.
- **Result:**

## KickCD (`KickCD`), 7 rows

#### 57. SLASH-25 — A feature verb during a performance capture (LibKa0s v1.129.0, Slash minor 24's `isPerfHeld`; slash-commands-§7, *Which refusal, by hold*). (added)

- **Owed by:** RV-KickCD (RV-KickCD: adopt Slash isPerfHeld for the perf-hold refusal)
- **Do, and what to expect** (each `→` leads to an expected result): With the addon enabled, `/kcd perf start`, then `/kcd unlock` → exactly one `[KCD]` line, `Not available during a performance capture.`, the grids stay locked, and nothing names `/kcd enable`. `/kcd lock`, `/kcd toggle`, `/kcd resetposition`, `/kcd sim` and `/kcd skin` answer the same one line. `/kcd perf finish`, `/kcd help`, `/kcd list` and `/kcd debug` still answer normally during the capture. Then `/kcd disable` during a fresh `/kcd perf start` and `/kcd unlock` → the disabled line (`Ka0s KickCD is disabled — enable it with /kcd enable`), which wins while both holds are taken; `/kcd perf cancel` and `/kcd enable` after.
- **Result:**

#### 58. PANEL-3 — The Units page's shape. (changed)

- **Owed by:** KCD-16 (KCD-16: call the settings page Units, not Grid, in the TOC and the smoke list)
- **Do, and what to expect** (each `→` leads to an expected result): Open Units → the Unit picker is a band across the top, full width; the rail is on the left with Icons · Cast bar · Text Label; the page opens on Icons; the rail's top edge is level with the top of the tab art. Click every tab on Icons → the Unit picker stays in the band, naming the same unit, on each one.
- **Mark already on the row (not this run's result):** pass (owner-marked 2026-10-10)
- **Result:**

#### 59. PANEL-24 — The pooled tab strip. (changed)

- **Owed by:** KCD-16 (KCD-16: call the settings page Units, not Grid, in the TOC and the smoke list)
- **Do, and what to expect** (each `→` leads to an expected result): On General, Units → Icons and Units → Cast bar, cycle every tab three times, ending on the first → each pass shows each tab's own label, the tab you pressed selected, the body under the right tab, and a band that never changes height.
- **Mark already on the row (not this run's result):** pass (owner-marked 2026-10-10)
- **Result:**

#### 60. COMBAT-3 — The AddOns sidebar in combat. (changed)

- **Owed by:** KCD-16 (KCD-16: call the settings page Units, not Grid, in the TOC and the smoke list)
- **Do, and what to expect** (each `→` leads to an expected result): In combat, Game Menu → Options → AddOns → Ka0s KickCD, then General, Units, Spells and Profiles in turn → each page shows under the cover reading "Settings are locked during combat.", nothing on it can be clicked, and the Settings window stays open. Chat prints one gray `settings are locked during combat — changes are refused until it ends` line on the first page and none on the others (once per combat). Leave combat → the page on screen draws normally. This path skips `OpenOptionsPanel` and is guarded only by the library's page cover, so run all five pages, not a sample.
- **Mark already on the row (not this run's result):** pass (owner-marked 2026-10-10)
- **Result:**

#### 61. COMBAT-4 — The combat cover. (changed)

- **Owed by:** KCD-16 (KCD-16: call the settings page Units, not Grid, in the TOC and the smoke list)
- **Do, and what to expect** (each `→` leads to an expected result): Open Units, enter combat, click a rail entry → the whole page, rail included, is under the cover reading "Settings are locked during combat."; nothing changes; one gray locked line prints. After combat the page draws normally on the entry you were on.
- **Mark already on the row (not this run's result):** pass (owner-marked 2026-10-10)
- **Result:**

#### 62. COMBAT-5 — The linked note under the cover. (changed)

- **Owed by:** KCD-16 (KCD-16: call the settings page Units, not Grid, in the TOC and the smoke list)
- **Do, and what to expect** (each `→` leads to an expected result): Open Units with a linked Focus picked in the band, so the Linked-to-Target note shows, then pull a dummy → the cover goes over the note as well. Click the note's link → nothing happens: the page does not switch to General and no `cannot open settings during combat` line prints (the link's own combat refusal sits under the cover).
- **Mark already on the row (not this run's result):** pass (owner-marked 2026-10-10)
- **Result:**

#### 63. SIM-5 — Each refusal prints its one line and starts nothing (KC-05, SM-KC-5). (changed)

- **Owed by:** RV-KickCD (RV-KickCD: adopt Slash isPerfHeld for the perf-hold refusal)
- **Do, and what to expect** (each `→` leads to an expected result): Run `/kcd sim start pull` in each state below → exactly the line shown, no `Simulation started`, no strip, no step played, and the grid shows your real cooldowns: - `/kcd unlock` → `Lock the grids first (/kcd lock): unlocking is KickCD's preview.` (`/kcd lock` after); - attacking a training dummy → `A simulation cannot start in combat.`; - in a party → `A simulation cannot start in a group.`; - inside a dungeon, solo → `A simulation cannot start in an instance.`; - Target and Focus both unticked on General → Units → `Enable the Target or the Focus grid first: the simulation plays on them.` (re-tick both); - during `/kcd perf start` → `A performance capture is running: finish it first (/kcd perf finish).` (`/kcd perf finish`); amended 2026-12-08 (RV-KickCD, LibKa0s v1.129.0): typed as `/kcd sim start pull`, the dispatcher now answers first with `Not available during a performance capture.` (SLASH-25); the line above is what the Sim mode box and the launcher's Sim mode entry print during a capture; - with a simulation already running → `A simulation is already running.`
- **Mark already on the row (not this run's result):** pass (owner, 2026-10-23)
- **Result:**

## Ka0s Skin Tester (`LibKa0sSkinTester`), 2 rows

#### 64. SHOW-68 — Opacity 0 closes the showroom (LKST-16). (added)

- **Owed by:** LKST-16 (LKST-16: close the showroom at opacity 0 and refuse to open it there)
- **Do, and what to expect** (each `→` leads to an expected result): `/st show`, then drag General -> Master opacity to 0. → The showroom closes, and the row's tooltip says it will not open at 0. Click where the window was: the world or the frame under it takes the click. `/st show` → one chat line says the opacity is 0 and nothing opens. Raise Master opacity, `/st show` → the window opens at that opacity.
- **Fails if:** a click swallowed where the invisible window sat, or the window opening at opacity 0.
- **Result:**

#### 65. SHOW-69 — The dropped place survives a reload and a scale change (LKST-20). (added)

- **Owed by:** LKST-20 (LKST-20: clear user-placed at the showroom drag stop and save its place in UIParent units)
- **Do, and what to expect** (each `→` leads to an expected result): `/st show`, drag the showroom by its title bar to the top-left quarter of the screen and note where its corner sits. `/reload`, `/st show` → it opens where you dropped it, not centered and not somewhere the game remembered on its own. Drag General -> Master scale to its minimum, then its maximum → the window grows and shrinks but its anchored corner stays on the same spot of the screen. General -> Reset position → it centers, and after a `/reload` it opens centered.
- **Fails if:** the window jumping when the scale moves, opening somewhere other than the drop after a reload, or coming back to an old place after Reset position.
- **Result:**

## Loot History (`LootHistory`), 13 rows

*Also here:* LibKa0s C-08 (glow corners), the LibKa0s performance spot-check, and S-EXP-3 / S-EXP-4 (inside HIST-57) are played in this addon too. Owner check LH-101 is a forever-probes.md entry (FOREVER-T5), listed under "Owner checks named by the plan".

#### 66. PANEL-28 — Notes keep the row gap above the control under them (LibKa0s#127, RV-LootHistory). (added)

- **Owed by:** RV-LootHistory (RV-LootHistory: adopt TextRow gapBelow at the six #127 note sites)
- **Do, and what to expect** (each `→` leads to an expected result): `/lh config` → General → **Filters** → on each of Blacklist, Whitelist and Currency blacklist the description stands one row gap (8 px) above the add box, and **Clear all…** one row gap below the list (both were 6 px). General → **AH price**: the note above the table is spaced as before. **Toasts** → **Presets**: the intro sits a row gap above the **Preset** dropdown, and the last *What it sets* line a row gap above **Apply preset…** / **Stop preview** (both were flush). **Toasts** → **Layout**, an element whose slot has its own wording: the *This slot has its own wording* line sits a row gap above **Use the template here**.
- **Fails if:** a note touching the control under it, a doubled gap, or a Lua error.
- **Result:**

#### 67. HIST-57 — The export modal is the library's, with a Format picker (LibKa0s#122, RV-LootHistory). (added)

- **Owed by:** RV-LootHistory (RV-LootHistory + ISS-LK122: move the export modal and formats onto LibKa0s-Export-1.0 (History, Insights))
- **Do, and what to expect** (each `→` leads to an expected result): History → **Export** → the modal reads **Export History** with a **Data set** row (All Data, Current View) and a **Format** row offering **CSV** and **TSV** only; the button reads **Export to CSV** with its spreadsheet mark, and **Export to TSV** once TSV is picked. Export TSV → paste into a spreadsheet: one column per header, the same headers as the CSV, money in its own columns. Insights → **Export** → **Export Insights**, Format offering **CSV**, **TSV**, **Markdown** and **Plain text**: paste Markdown into Discord → a table renders, with single `|` separators (the pipes survive the copy box); Plain text → the columns line up in a monospace paste. Reopen the modal → the last format is still picked. Lock the History window → the modal does not drag. Press Escape with a menu open → modal and menu both close. Do the same in combat → no error, no taint report (`/console taintLog 1`).
- **Fails if:** a Format row missing, a History Markdown option, a TSV header unlike the CSV's, doubled pipes, or a Lua error.
- **Result:**

#### 68. HIST-58 — The Timeline exports its chart (LibKa0s#122, RV-LootHistory). (added)

- **Owed by:** RV-LootHistory (RV-LootHistory + ISS-LK122: export the Timeline chart and the Holdings list through LibKa0s-Export-1.0)
- **Do, and what to expect** (each `→` leads to an expected result): Timeline → pick Gold, range 30 d → **Export** is enabled → the modal reads **Export Timeline**, no Data set row, Format offering **CSV**, **TSV**, **Markdown** and **Plain text**. Export CSV → paste into a spreadsheet: a **Holdings over time** block (Date, one column per line in the legend, Total last, each with its Raw copper column) and a **Flows** block (Date, In, Out), money as `Ng Ns Nc`, no coin icons. Hide a character in the legend, export again → its column is gone. Pick Today → the Date column carries the time too. Turn ledger tracking off (Settings, Capture) → Export prints why in chat and opens nothing.
- **Fails if:** a texture code (`|T`) in a cell, a hidden line exported, or a Lua error.
- **Result:**

#### 69. HIST-59 — Holdings exports every group and thing (LibKa0s#122, RV-LootHistory). (added)

- **Owed by:** RV-LootHistory (RV-LootHistory + ISS-LK122: export the Timeline chart and the Holdings list through LibKa0s-Export-1.0)
- **Do, and what to expect** (each `→` leads to an expected result): Holdings → Group by Type, collapse one group, leave every thing closed → **Export** is enabled → the modal reads **Export Holdings**, Data set **Current View** and **Current View, per character**. Current View → CSV → a Group column first, one row per thing, the collapsed group's things included, AH price, Total and Value as `Ng Ns Nc` with their Raw copper. Per character → one row per thing and holder, with Holder, Count, Containers and Scanned. Group None → the Group column is gone.
- **Fails if:** a collapsed group missing, a Group column ungrouped, coin icons, or a Lua error.
- **Result:**

#### 70. HIST-60 — The Farm tab exports its sessions and its insights (LibKa0s#122, RV-LootHistory). (added)

- **Owed by:** RV-LootHistory (RV-LootHistory + ISS-LK122: export the Farm sessions list and the Farm Insights book)
- **Do, and what to expect** (each `→` leads to an expected result): Farm → Sessions, with a Character filter on and the list sorted by Total → **Export** is enabled → the modal reads **Export Farm**, Data set **All Data** and **Current View**. Current View → CSV → the rows the list shows, in its order, scrolled-off rows included: Date (with the time), Name, Character as Name-Realm, Zone, Active, Total and Gross/h as `Ng Ns Nc` beside integer Raw columns, and Best reading `best` on the starred rows. All Data → every saved session, the filter ignored, in the same order. Switch to **Insights** → Export → one data set, a book of **Summary**, **By zone**, **Top items** and **Money**.
- **Fails if:** a coin icon or star glyph in a cell, a fractional Raw, a filtered All Data, or a Lua error.
- **Result:**

#### 71. TOAST-15 — Hiding Blizzard's alerts. (changed)

- **Owed by:** LH-91 (LH-91: make probe a top-level verb whose status is a D:Report)
- **Do, and what to expect** (each `→` leads to an expected result): Client: both. With the Loot feed on, take a reward the game shows its own loot pop-up for (a dungeon's end reward, a bonus roll, a world quest's money) → the pop-up shows (the hiding is off by default). Tick **Loot and money alert toasts** on Behavior → the next such reward shows no Blizzard pop-up, only the feed. Untick it → Blizzard's pop-up is back. Tick it again, then `/lh disable` → Blizzard's pop-up is back while disabled; `/lh enable` → hidden again. On WoW Forever, record `/lh probe` FOREVER-T1 first.
- **Fails if:** a pop-up hidden with the box off or the addon disabled.
- **Result:**

#### 72. TOAST-21 — Retail skill-ups on an expansion line. (changed)

- **Owed by:** LH-91 (LH-91: make probe a top-level verb whose status is a D:Report)
- **Do, and what to expect** (each `→` leads to an expected result): Client: Retail. Raise a current expansion's profession a rank → a skill-up card with the right rank. Run `/lh probe start` and read `start.skills.professions` for that profession's line.
- **Fails if:** no card, or a rank that is not the profession's.
- **Result:**

#### 73. FARM-42 — The Details window exports a tab or all six (LibKa0s#122, RV-LootHistory). (added)

- **Owed by:** RV-LootHistory (RV-LootHistory + ISS-LK122: the Farm Details window exports a tab or all six, and the export doc sync)
- **Do, and what to expect** (each `→` leads to an expected result): Client: both. Open a saved session's **Details** → an **Export** button sits at the tab strip's right end, inside the window at its 760 px minimum. On **Items**, sort by Qty, click Export → the modal reads **Export Items**, Data set **This tab** and **All tabs**, every format. This tab → CSV → the rows in the Qty order, Vendor/u, Vendor, AH/u and AH as `Ng Ns Nc`, each with its Raw copper. All tabs → one book: Items, Money, Currencies, Costs, Activity and Log, a costs row negative, a Log money line reading `Ng Ns Nc looted`. Export from the **Log** tab while scrolled → the Log list still shows the same lines afterwards.
- **Fails if:** a coin icon in a cell, the button clipped or over a tab, the Log list repainting wrong, or a Lua error.
- **Result:**

#### 74. FOREVER-6 — The bank and the keyring (rulings R5 and R8, LH-08 to LH-10; probes P1, P2 and P3). (changed)

- **Owed by:** LH-91 (LH-91: make probe a top-level verb whose status is a D:Report)
- **Do, and what to expect** (each `→` leads to an expected result): Client: WoW Forever. `/lh probe start`. At a banker, open the bank → Holdings' **Bank** column fills to what the bank shows. Deposit one item stack from your bags → one `↔ Transfer` row (Bags to Bank) and no gain or loss (TR-2 on Forever). Close the bank, open it again in the same session, then once more after a relog → no **Untracked** row appears when nothing changed, even on the first open after login. With keys in the keyring → they are counted in **Bags** on Holdings, and moving one in or out of the keyring writes no gain or loss. Record whether a key can be put in the bank (probe P3). A bag in a bank socket is ignored for now (ruling R6): note what Holdings shows for it.
- **Fails if:** an empty Bank column after the bank opened, Untracked rows on an unchanged bank, or keys missing from Bags.
- **Mark already on the row (not this run's result):** PASS (owner, 2026-11-24)
- **Result:**

#### 75. FOREVER-12 — The probe session (ruling R4, LH-13). (changed)

- **Owed by:** LH-91 (LH-91: make probe a top-level verb whose status is a D:Report)
- **Do, and what to expect** (each `→` leads to an expected result): Client: both. On WoW Forever, run the session [`forever-probes.md`](forever-probes.md) describes: `/lh probe start`, two banker visits, solo and dungeon loot, a group roll won, a trade, a mail to an alt, a currency transfer if any is transferable, a dungeon zone-in, then `/lh probe stop` and log out. `/lh probe status` before the stop answers running, with an entry count under the cap of 500. The file's `LootHistoryDB.global.probe` holds the client stamp (`forever`, the version and build, the addon version) and at least the `start`, `interaction`, `bank`, `cue`, `chat` and `stop` kinds. On Retail, do the P1, P2 and P9 parts again (a banker visit and the `start` entry) → stamped `retail`. `/lh sim start loot` while the probe runs → the probe records nothing during the simulation, and `/lh probe start` during a simulation is refused.
- **Fails if:** no record, a missing stamp, or a probe entry written during a simulation.
- **Mark already on the row (not this run's result):** PASS (owner, 2026-11-24) on Retail Result: PASS (owner, 2026-11-24) on WoW Forever
- **Result:**

#### 76. FOREVER-14 — The bank at a banker and a warband-only banker (R8, LH-09, LH-10; probe P1). (changed)

- **Owed by:** LH-91 (LH-91: make probe a top-level verb whose status is a D:Report)
- **Do, and what to expect** (each `→` leads to an expected result): Client: Retail. LED-2 and TR-2 again: at a banker, open the bank → the Bank and Warband columns fill; a stack deposited from your bags is one `↔ Transfer` row. Close the bank, open it again in the same session, then once more after a relog → no Untracked row when nothing changed, and a deposit made in the first seconds after opening still lands as one Transfer row. With `/lh probe start` running, open the warband bank where only it opens (the `AccountBanker` interaction, which the probe's `interaction` entry names) → the warband tabs read, and the character's Bank column keeps its old count and age, with no Untracked row on the bank (`CanViewBank` answers false for the character bank there).
- **Fails if:** Untracked rows on an unchanged bank, a character bank emptied or re-dated by a warband-only visit, or a deposit lost.
- **Mark already on the row (not this run's result):** PASS (owner, 2026-11-24)
- **Result:**

#### 77. FOREVER-20 — Skill-ups from the profession lines only (FOREVER-T3). (changed)

- **Owed by:** LH-91 (LH-91: make probe a top-level verb whose status is a D:Report)
- **Do, and what to expect** (each `→` leads to an expected result): Client: WoW Forever. Raise a profession a rank out of combat → one skill-up card with its name and new rank, not two. Raise a weapon skill → no card. Run `/lh probe start` and read `start.skills.skillLines` against the profession list.
- **Fails if:** a weapon skill card, a doubled card, or no card.
- **Result:**

#### 78. FOREVER-21 — The alert hiding and its probe (FOREVER-T1). (changed)

- **Owed by:** LH-91 (LH-91: make probe a top-level verb whose status is a D:Report)
- **Do, and what to expect** (each `→` leads to an expected result): Client: WoW Forever. `/lh probe start` → `start.alerts.present` is true and `start.alerts.registered` names the loot toast events AlertFrame has. Run TOAST-15 → a name it has is hidden and restored; one it has not is skipped with no error.
- **Fails if:** a Lua error, or a pop-up hidden after the box goes off.
- **Result:**

## Multi Meters (`MultiMeters`), 2 rows

#### 79. PANEL-61 — A note sits one row gap from what it describes (RV-MultiMeters, LibKa0s#127, v1.129.0). (added)

- **Owed by:** RV-MultiMeters (RV-MultiMeters: adopt TextRow gapBelow for the two note gaps (ISS-LK127))
- **Do, and what to expect** (each `→` leads to an expected result): Settings → Windows → Columns, the Columns tab → the explanatory line ("Every statistic this build offers...") sits one row gap (8 px, the gap between two schema rows) above the first block, a little tighter than before (10). Settings → General → Statistic colors → the note under the swatches ("These colors are worn wherever...") sits the same one row gap under the last swatch row, where it sat about twice that (18).
- **Fails if:** either line flush on what it describes, a visibly larger gap than between two rows, or a Lua error.
- **Result:**

#### 80. DIAG-47 — `/mm probe` is the probes' top-level verb (slash-commands-§2; audit MM-A-37). (added)

- **Owed by:** MM-8 (MM-8: add the top-level probe verb, with /mm debug recap|identity|feign kept as aliases)
- **Do, and what to expect** (each `→` leads to an expected result): `/mm help` → the index lists `probe` right after `version`, its row naming `recap`, `identity` and `feign`. `/mm probe recap` and `/mm probe identity` → each writes the same report DIAG-45's `/mm debug` form writes, with one chat pointer. `/mm probe feign on` → `feign trace ON …`; `/mm probe feign` → the recording in the console; `/mm probe feign off` → `feign trace off.`. A bare `/mm probe`, then `/mm probe wibble` → one chat line naming the probe words each, the console does not move. `/mm disable`, then `/mm probe recap` → the report, no refusal line; `/mm enable`.
- **Fails if:** `probe` missing from the help, a report differing from its `/mm debug` alias, an unknown word toggling the console, a refusal while disabled, or a Lua error.
- **Result:**

## Outfitter Reborn (`OutfitterReborn`), 2 rows

#### 81. SM-IC-OR-4 — no glyph, reset, profiles (changed)

- **Owed by:** ORB-17 (ORB-17: the default icon's opener asks for a FileDataID-only browser)
- **Do:** Open the browser from the row and look at its tabs. Close it, open the outfit menu's *Change icon...* on any outfit and look again. Then click the row's *Reset icon*. Then pick a game icon again, switch to another profile and back
- **Expect:** From the row the browser offers no *Glyphs* and no *Markers* tab, so no glyph can be picked (ORB-17, LibKa0s v1.129.0); from the outfit menu the same browser has both tabs back. *Reset icon* puts the chest-armor icon back everywhere. The other profile shows its own default (chest armor) on every surface, and switching back shows the pick
- **Result:**

#### 82. SM-IC-OR-6 — window close, ORB-9 (added)

- **Owed by:** ORB-9 (ORB-9: leave the Settings chooser's icon browser open when the outfit window hides)
- **Do:** With the outfit window open on the character sheet, open Settings > Outfit Window > List and click *Choose icon...*; then press `C` to close the character sheet. Then open the outfit window again, open the outfit menu's *Change icon...* and press `C`
- **Expect:** The first browser stays open after the sheet and the outfit window close, and Choose still writes the default icon. The outfit menu's browser closes with the window. No Lua error
- **Result:**

## Panel Master (`PanelMaster`), 4 rows

#### 83. SLASH-8 — `/pm panels` is a report. (changed)

- **Owed by:** PM-064 (PM-064: print each panel's id in /pm panels as the CLI handle on a shared first word)
- **Do, and what to expect** (each `→` leads to an expected result): With at least two panels, the debug console closed and logging off (`Debug: OFF`), type `/pm panels` → chat shows exactly one line, `[PM] panels: N lines written to the debug console. Use Copy to share it.`, and the console opens. Its last lines are a `/pm panels` header, then `Panels (N)` and one row per panel (name, `(id N)`, size, anchor), all under `[Report]`; a disabled panel is listed in gray. Logging is still `Debug: OFF`. Press Copy → the pasted text has no `|cff` color codes.
- **Result:**

#### 84. COMBAT-8 — An unlock made before the pull is put away for it. (added)

- **Owed by:** PM-063 (PM-063: put a pre-pull unlock away for combat and replay it after)
- **Do, and what to expect** (each `→` leads to an expected result): Out of combat, `/pm unlock`, then pull a training dummy → the outlines and names go at once, a gray "panels locked for combat" notice prints, and no panel can be dragged or hovered for the whole fight. Leave combat → the panels unlock by themselves and print "panels unlocked". Repeat with one panel unlocked on its own (**Unlock this panel** on the **Panels** page) → the same, for that panel alone. Repeat and `/pm lock` mid-fight → they stay **locked** after combat (PM-063).
- **Result:**

#### 85. SKIN-47 — The one-time skin notice is account-wide and lands once (PM-057). (added)

- **Owed by:** PM-057 (PM-057: name db.global.skinNotice in the schema docs, with a smoke check)
- **Do, and what to expect** (each `→` leads to an expected result): With the game closed, delete `skinNotice` from the `global` table of `PanelMasterDB` in this account's SavedVariables (and the same key of every other Ka0s addon, so none has seen it), then log in → the skin picker shows once, from whichever Ka0s addon claims the notice first; close it. `/dump PanelMasterDB.global.skinNotice` → `1`. `/reload`, then switch profiles on the Profiles page → the notice does not show again.
- **Fails if:** the picker showing again after the reload or the switch, or the key still nil after the close.
- **Result:**

#### 86. SKIN-48 — The skin notice waits out combat, and a disable stops it (RV-PanelMaster, LibKa0s v1.129.0 `O.SkinNoticeArm`). (added)

- **Owed by:** RV-PanelMaster (RV-PanelMaster: adopt O.SkinNoticeArm for the skin notice's combat retry)
- **Do, and what to expect** (each `→` leads to an expected result): Delete `skinNotice` as SKIN-47 does, then log in and start a fight with a training dummy before the picker shows (within two seconds of the load screen) → no picker in combat. Leave combat → within about five seconds the skin picker shows once; close it. Repeat with the key deleted again, and in the fight type `/pm disable` → leave combat and wait ten seconds: no picker, and `/dump PanelMasterDB.global.skinNotice` → still `nil`. `/pm enable`.
- **Fails if:** the picker in combat, no picker after the first fight, or a picker or a recorded key after the disable.
- **Result:**

## Party Frame Enhanced (`PartyFrameEnhanced`), 4 rows

*Also here:* Owner check PFE-16 (FOREVER-4, issue #15) is listed under "Owner checks named by the plan".

#### 87. INSTALL-4 — A clean load on the vendored LibKa0s. (changed)

- **Owed by:** RV-PartyFrameEnhanced, PFE-10 (RV-PartyFrameEnhanced: re-vendor LibKa0s v1.129.0 + PFE-15; PFE-10: restate smoke INSTALL-4 for the v1.124.1 tag and all twelve icons)
- **Do, and what to expect** (each `→` leads to an expected result): With `libs/LibKa0s` at the tag `CLAUDE.md`'s provenance line names (v1.129.0 today; the per-file LibStub minors are that tag's, recorded in its [revendor/](revendor/) bundle, so this check does not restate them), log in, then `/reload` twice → no Lua error, and no chat line from LibKa0s about a missing or older module. `/pfe config` → every page draws as it did. `/pfe status` writes its report to the debug console, and `/pfe unlock` unlocks the frames.
- **Fails if:** a page that comes up empty, or an error naming `PartyFrameEnhanced\libs\LibKa0s\…`. Then the twelve icons the `LibKa0s icons:` line declares, each where it draws: - **clear, copy, close**: `/pfe debug on`, open the console → its Clear and Copy controls and its close x draw as icons, not blank squares or text; **Copy** → the copy window's close x draws too; `/pfe perf` → the step panel's close x draws as an icon, matching the console's. - **eye, settings, chevron-down, reset**: `/pfe skin` → the skin picker's preview eye and its header gear draw as icons, and its skin dropdown's arrow is a chevron; pick a font or texture override in the picker → the reset mark beside that row draws as an icon. - **chevron-down, chevron-up, confirm**: with a Ka0s skin applied, `/pfe config` → a dropdown's arrow (General's frame-source dropdown, say) is a chevron; a page long enough to scroll shows chevron arrows on its scrollbar's up and down steps; General → Skin → with the EllesmereUI skin source picked, each EllesmereUI condition line leads with a check (met) or an x (not met) drawn as an icon. - **info, move, volume-high**: declared with the library's skinned-chrome set (the v1.85.0 re-vendor, [revendor/2026-11-01-v1.85.0/](revendor/2026-11-01-v1.85.0/)); they draw on surfaces this addon does not build today (an IdList's or a drag strip's help mark, a reorder handle, a sound row), so there is nothing to look at. Note it if one shows up anywhere as a blank square. *Failure:* a blank square is a name missing from the declaration: the prune removed its art, the path still resolves, and no headless gate sees it.
- **Mark already on the row (not this run's result):** pending (restated for all twelve declared icons and the v1.124.1 tag, 2026-12-08, PFE-10; reopened by the v1.129.0 re-vendor, RV-PartyFrameEnhanced; last passed 2026-11-24 against five icons)
- **Result:**

#### 88. CAST-5 — Can't be interrupted. (re-run, row text unchanged)

- **Owed by:** PFE-3
- **Why it is owed again:** secret-value truth tests became nil comparisons; a mock cannot trap a truth test. Owed again in a dungeon on Retail 12.1.5 with zero Lua errors; the 2026-10-10 pass stays until re-run
- **Do, and what to expect** (each `→` leads to an expected result): A cast flagged uninterruptible shows the gray fill and the shield icon. In a dungeon, in combat, zero Lua errors throughout (the flag is secret there).
- **Fails if:** an error mentioning `secret` or `compare` from `CastBars.lua`.
- **Mark already on the row (not this run's result):** pass (owner-marked 2026-10-10)
- **Result:**

#### 89. UNIT-2 — Health moves. (re-run, row text unchanged)

- **Owed by:** PFE-3
- **Why it is owed again:** as CAST-5
- **Do, and what to expect** (each `→` leads to an expected result): The member's target takes damage → the bar and percent drop within a fraction of a second (the 0.2 s refresh), in combat, with zero Lua errors in a dungeon.
- **Fails if:** an error naming `secret`, `compare` or `index` from `TargetFrames.lua` or `UnitButtons.lua`.
- **Mark already on the row (not this run's result):** pass (owner-marked 2026-10-10)
- **Result:**

#### 90. DIAG-18 — Feature verbs under a capture (LibKa0s v1.129.0, Slash minor 24). (added)

- **Owed by:** RV-PartyFrameEnhanced (RV-PartyFrameEnhanced: adopt Slash isPerfHeld for the perf-hold refusal)
- **Do, and what to expect** (each `→` leads to an expected result): `/pfe perf start`, then during arm B (the addon inert) `/pfe unlock`, `/pfe resetposition` and `/pfe skin` → each prints one line, *Not available during a performance capture.*, after the `[PFE]` tag, and nothing unlocks, moves or opens. Tick *Lock frame* off in the settings panel during the same arm → the same line, and the box stays ticked. `/pfe version` still answers. Then `/pfe disable` while the capture still holds → `/pfe unlock` prints the disabled line instead. Finish the walk and `/pfe enable`.
- **Fails if:** the gray *cannot unlock* wording, a second line, or an unlock during the arm.
- **Result:**

## Premade Groups Filter Extension (`PremadeGroupsFilterExtension`), 9 rows

#### 91. PANEL-7 — The note gaps (RV-PremadeGroupsFilterExtension, LibKa0s#127, 2026-12-08). (added)

- **Owed by:** RV-PremadeGroupsFilterExtension (RV-PremadeGroupsFilterExtension: adopt TextRow{gapBelow} and Section{gapAbove} on the settings notes (ISS-LK127))
- **Do, and what to expect** (each `→` leads to an expected result): Settings → General → *Region tags*, under Ka0s Default and one other skin → each portal's preview line of colored tags sits one row gap (8px, two pixels more than before) above its color pickers, and each portal heading has the same gap above it as before, the first one included, never a doubled gap. With EllesmereUI loaded and Premade Groups Filter's EllesmereUI skin not installed, *Filters* → the "is not installed" line sits one row gap above its CurseForge link box, not touching it.
- **Fails if:** a line touching the control under it, a doubled gap, or a Lua error.
- **Result:**

#### 92. TEST-6 — Reset all settings is the library's reset (PGE-41, 2026-12-08). (added)

- **Owed by:** PGE-41 (PGE-41: let LibKa0s-Options' RestoreAllDefaults run, never shadowed)
- **Do, and what to expect** (each `→` leads to an expected result): With the Group Finder closed, `/pgfe test` → the panel shows alone. General → *Reset all settings* → Yes → the settings page redraws at the defaults, and the first-run skin picker opens (a reset profile has not seen it) with the panel showing alone under it as its preview. Close the picker → the panel is gone and the Master controls **Test mode** box reads off. With `/pgfe debug` on, the reset writes one `reset profile '<name>' to defaults (<n> rows)` line.
- **Fails if:** the picker up with no panel under it, the panel staying up after the picker closes, a second reset line, or a Lua error.
- **Result:**

#### 93. COMBAT-3 — Clear refused in combat (PGE-44, 2026-12-08). (added)

- **Owed by:** PGE-44 (PGE-44: refuse a Clear in combat with its own "Cannot clear in combat." line)
- **Do, and what to expect** (each `→` leads to an expected result): Attack a training dummy, press Clear (and type `/pgfe clear`) → the line `Cannot clear in combat.`; nothing in PGF changes.
- **Fails if:** the line `Cannot apply in combat.`, a changed filter expression, or a Lua error.
- **Result:**

#### 94. APPLY-6 — User expression kept. (changed)

- **Owed by:** PGE-50 (PGE-50: snapshot PGF's dungeon ticks on Apply and restore them on Clear)
- **Do, and what to expect** (each `→` leads to an expected result): Type `voice` in PGF's advanced filter, Apply → the marked block wraps your text; Clear → exactly `voice` remains and the dungeon ticks are back as before the Apply (amended for PGE-50, 2026-12-08; APPLY-29). Repeat with `mprating > 2000 or partyfit` → results honor both the block and the `or`.
- **Mark already on the row (not this run's result):** pass (owner-marked 2026-10-10)
- **Result:**

#### 95. APPLY-11 — Maximum group age. (changed)

- **Owed by:** PGE-39 (PGE-39: spell the panel's age label "Maximum group age")
- **Do, and what to expect** (each `→` leads to an expected result): *Maximum group age* on, 5 minutes, Apply → no listing older than five minutes appears (PGF's age column or the listing tooltip).
- **Mark already on the row (not this run's result):** pass (owner-marked 2026-10-10)
- **Result:**

#### 96. APPLY-19 — Tooltips. (changed)

- **Owed by:** PGE-39 (PGE-39: spell the panel's age label "Maximum group age")
- **Do, and what to expect** (each `→` leads to an expected result): Hover each checkbox row, on the box and on its label → a tooltip names the option and says what it does (Untimed dungeons, Smart, Server regions, Playstyle, Composition, Experienced leader, Maximum group age); clicking the label toggles the box. Hover the three number boxes, the four dropdown buttons, Save, Save as…, Delete, Apply, Clear and the copy field → each has a tooltip. Open the Server regions, Playstyle and Composition menus and hover each row, *Any* included → the row names the entry and says what it does (OCE: Oceanic realms, in the Sydney data center); the button's own tooltip no longer lists the entries. No tooltip sticks after the pointer leaves or the menu closes.
- **Mark already on the row (not this run's result):** Passed (owner, 2026-11-02) Amended by AD-92-PGFE (LibKa0s#92): where each of these tooltips opens is APPLY-27's; the content checked here is unchanged.
- **Result:**

#### 97. APPLY-20 — Smart key level. (changed)

- **Owed by:** PGE-39 (PGE-39: spell the panel's age label "Maximum group age")
- **Do, and what to expect** (each `→` leads to an expected result): On a character that never used the addon, *Smart* is ticked and the panel matches the owner's defaults: Toggle, Untimed dungeons, Smart, Server regions, Playstyle and Composition ticked (all three dropdowns read Any); Experienced leader and Maximum group age (15) unticked. Note your best timed levels on the Mythic+ tab. Tick *Smart* → the level box grays out and cannot be focused or typed in (hovering it still shows its tooltip), and shows the lowest best timed level + 1 (best timed 12, 13, 13, 14 → 13; all four at 13 → 14); the readout and the copy field follow. Apply → that level is targeted. Time a key that raises your lowest best → after the key completes the level moves up by itself. `/pgfe apply` with Smart on uses the same level. Untick *Smart* → the box is editable again and keeps the last level. Save a preset with Smart on, load another without it, load the first → Smart is ticked again.
- **Mark already on the row (not this run's result):** pass (owner-marked 2026-10-10)
- **Result:**

#### 98. APPLY-29 — Clear puts the dungeon ticks back (PGE-50, 2026-12-08). (added)

- **Owed by:** PGE-50 (PGE-50: snapshot PGF's dungeon ticks on Apply and restore them on Clear)
- **Do, and what to expect** (each `→` leads to an expected result): Open PGF's dialog on Dungeons, tick two dungeons by hand and note which. Apply with key targeting on → the ticks change to the untimed dungeons. Apply again at another key level, then press Clear → exactly your two hand-picked dungeons are ticked again and the advanced filter holds only your own text. `/reload` between an Apply and a Clear → Clear still restores them. With key targeting off, Apply then Clear → the ticks are left as they were.
- **Fails if:** Clear leaving Apply's ticks, restoring the first Apply's ticks instead of yours, or a Lua error.
- **Result:**

#### 99. APPLY-30 — The panel's edges after a scale change (RV-PremadeGroupsFilterExtension, LibKa0s#132, 2026-12-08). (added)

- **Owed by:** RV-PremadeGroupsFilterExtension (RV-PremadeGroupsFilterExtension: adopt Core.PixelStop on the panel, so no pixel watch hooks PGF's dialog or PVEFrame (ISS-LK132))
- **Do, and what to expect** (each `→` leads to an expected result): Open PGF's dialog on Dungeons with the panel under it; note the 1px edges of the four dropdowns (Region, Playstyle, Composition, preset). Change the UI scale in the game's settings and reopen the Group Finder → the dropdown edges are still one crisp pixel, not blurred or two pixels wide. Turn on the test mode (`/pgfe test`) with PGF closed, then off → the edges stay crisp in both placements. `/fstack` over the dialog shows nothing new, and no Lua error or taint message appears when opening the Group Finder or starting a search.
- **Fails if:** a blurred or doubled edge, a Lua error, or an "interface action failed" message.
- **Result:**

## Pretty Chat (`PrettyChat`), 7 rows

#### 100. INSTALL-8 — The game menu's Logout is not tainted. (added)

- **Owed by:** PCS-4 (PCS-4: register the two reset popups on first use, not at load)
- **Do, and what to expect** (each `→` leads to an expected result): Retail. `/console taintLog 1`, then `/reload` with only PrettyChat and its libraries enabled. Without opening PrettyChat's settings, open the game menu and click Logout (cancel the countdown), then Settings and Macros → no `ADDON_ACTION_FORBIDDEN` dialog, and `Logs/taint.log` holds no line naming PrettyChat. Then `/pc config` → General → *Reset all settings* → the confirmation shows; click No.
- **Fails if:** a forbidden-action dialog naming PrettyChat; a reset popup is being written at load again (PCS-4). `/console taintLog 0`.
- **Result:**

#### 101. SLASH-12 — A lone `%` is refused. (added)

- **Owed by:** PCS-2 (PCS-2 + PCS-3: refuse a format string.format cannot render)
- **Do, and what to expect** (each `→` leads to an expected result): `/pc config` → Categories → Loot → `LOOT_ITEM_SELF`, type `+5% %s` into the New box and press Enter → `Not saved — Loot.LOOT_ITEM_SELF.format: a lone % is not a conversion; write %% for a literal percent sign.`, and the box snaps back to the stored format. Repeat with `/pc set Loot.LOOT_ITEM_SELF.format Loot 100%` → the same refusal. Then set `100%% %s`, loot an item → it saves and the chat line reads `100% ` followed by the item link. `/pc reset Loot.LOOT_ITEM_SELF.format`. Repeat the first step on WoW Forever.
- **Fails if:** a format with a lone `%` that saves; the matching chat line then raises inside Blizzard's chat handler (PCS-2).
- **Result:**

#### 102. PANEL-26 — The tree fit rides the addon's own watcher. (added)

- **Owed by:** PCS-11 (PCS-11: fit the category tree from an addon-owned watcher, not a hook on the pooled scroll)
- **Do, and what to expect** (each `→` leads to an expected result): On a fresh login open Categories → the box fills about 90% of the space under the Enable row, as PANEL-12. Drag the Settings window's edge taller and shorter → the box follows each time. Then open another addon's options page that uses an AceGUI scroll frame, drag its window edge, and come back → no Lua error, and PrettyChat's box still follows a resize.
- **Fails if:** the box stops following the window edge (the watcher is not sized with the scroll), or an error naming `fitTree` (PCS-11).
- **Result:**

#### 103. STATE-7 — A stand-down cancels the skin notice's combat retry. (added)

- **Owed by:** PCS-1, RV-PrettyChat (PCS-1: cancel the skin notice's combat retry at stand-down; RV-PrettyChat: adopt O.SkinNoticeArm for the skin notice's combat retry (PCS-25))
- **Do, and what to expect** (each `→` leads to an expected result): Retail. With the account's skin notice pending (`/run PrettyChatDB.global.skinNotice = nil`, then `/reload` while in combat on a training dummy, with no other Ka0s addon enabled), stay in combat, `/pc disable`, then leave combat and wait ten seconds → no skin picker shows, no Lua error, and `/dump PrettyChatDB.global.skinNotice` still prints `nil`. `/pc enable`.
- **Fails if:** the picker shows, or the dump prints a number; the retry outlived the stand-down and recorded the notice on a disabled addon (PCS-1; since PCS-25 the retry is the library's `O.SkinNoticeArm`).
- **Result:**

#### 104. STATE-8 — The skin notice waits out combat and shows once (PCS-25). (added)

- **Owed by:** RV-PrettyChat (RV-PrettyChat: adopt O.SkinNoticeArm for the skin notice's combat retry (PCS-25))
- **Do, and what to expect** (each `→` leads to an expected result): Retail. With the account's skin notice pending (`/run PrettyChatDB.global.skinNotice = nil`, then `/reload` while in combat on a training dummy, with no other Ka0s addon enabled), stay in combat about fifteen seconds → no picker shows and no Lua error. Leave combat → within about five seconds the skin picker shows, once, and `/dump PrettyChatDB.global.skinNotice` prints a number. Close it and wait another ten seconds → it does not come back.
- **Fails if:** the picker shows in combat, never shows after combat, or shows twice; the library's retry (LibKa0s v1.129.0) is not asking as the hand-rolled one did.
- **Result:**

#### 105. RESET-10 — `/pc resetall`. (changed)

- **Owed by:** PCS-21 (PCS-21: /pc resetall confirms a profile reset, and only one that ran)
- **Do, and what to expect** (each `→` leads to an expected result): Scatter changes across categories and `/pc disable`, then `/pc resetall` → `profile reset to defaults` (the active profile's scope, as the popup says; it read `all settings reset to defaults` before PCS-21), `/pc get General.enabled` → `true`, and `/pc list` reads all defaults.
- **Result:**

#### 106. RV-129 — A clean load on LibKa0s v1.129.0 (RV-PrettyChat). (added)

- **Owed by:** RV-PrettyChat (RV-PrettyChat: revendor bundle decisions)
- **Do, and what to expect** (each `→` leads to an expected result): `/reload` with PrettyChat enabled → no Lua error naming a file under `libs/LibKa0s/`. Open `/pc config` and its Skin tab → every mark draws, as in RV-85, and the skin note stands a small gap above its radio group (the library's own `gapBelow`). Open Categories → the footnote stands one row gap off *Enable Loot*, as before (now `TextRow`'s `gapBelow`). `/pc test` and `/pc debug` behave as before.
- **Fails if:** a Lua error, a blank control where a mark should be, or the footnote sitting flush on the checkbox.
- **Result:**

## Quick Comms (`QuickComms`), 6 rows

#### 107. DIAG-4 — The press and Thank debug lines appear with logging on (2026-12-08, QCS-14, review F-004). (added)

- **Owed by:** QCS-14 (QCS-14: build the press, Thank-click and caster debug lines only with logging on)
- **Do, and what to expect** (each `→` leads to an expected result): The hot paths now build their debug lines only while logging is on (`NS.DebugEnabled`). `/qc debug on`, open the console, press a pad button → one `[Send] press <id> on <surface> -> <chat types>` line. With auto-thank on and a stranger's buff landing (THANK rows), the console holds the `[Thank] caster ...` line, and a click on the Thank button adds `click <id>: button=LeftButton ... type=macro macro=[...]` lines. `/qc debug off`, press and click again → the send and the thank-you go out as before, and the console gains no new `[Send]` or `[Thank]` line.
- **Fails if:** a missing line with logging on, a line with logging off, or a Lua error.
- **Mark already on the row (not this run's result):** owed
- **Result:**

#### 108. EDIT-38 — The icon browser's color picker closes with it (2026-12-08, QCS-15, LibKa0s v1.129.0 IconBrowser minor 4). (added)

- **Owed by:** QCS-15 (QCS-15: drop the host's HookScript on the icon browser's pooled swatch)
- **Do, and what to expect** (each `→` leads to an expected result): Groups → pick a group → Edit callout → Choose icon… → Glyphs → Icon color → Blizzard's color picker opens above the browser. Press the browser's Cancel → the browser and the picker close together. Open the browser again, open Icon color, then close the settings window → the picker goes with the browser. Open Blizzard's color picker from another addon's swatch, then open and cancel the icon browser → that picker stays up. With BugSack or `/console scriptErrors 1`, no Lua error.
- **Fails if:** a picker left up after its browser closed, or another addon's picker closed by the browser.
- **Result:**

#### 109. LAYOUT-7 — A note sits one row gap above the control under it (2026-12-08, LibKa0s#127, LibKa0s v1.129.0 OptionsWidgets minor 47). (added)

- **Owed by:** RV-QuickComms (RV-QuickComms: adopt O.TextRow gapBelow at the eight flush-note sites)
- **Do, and what to expect** (each `→` leads to an expected result): Each of these gray or green lines now has the same gap under it as a setting row has, where it used to touch the control: Dial → General, the key line over **Delete dial…**; Dial → Groups and Pad → Groups, *Higher groups come first… Drag to reorder.* over the list; Pad → General with the pad closed by its X, the closed line over **Show this pad**; Groups → General, the Restore line over **Restore built-in groups**; Groups → What it sends, *Active now.* over the table; Groups → When, *Active now.* over **Inherit when conditions** and the *Every condition you set must match.* line over the first drawer, one gap, not two. Check on Retail and on WoW Forever.
- **Fails if:** a line touching its control, or a double gap.
- **Result:**

#### 110. SKIN-37 — The one-time skin notice waits out combat, raised (2026-12-08, LIB-PCS-25, LibKa0s v1.129.0 O.SkinNoticeArm). (added)

- **Owed by:** RV-QuickComms (RV-QuickComms: adopt O.SkinNoticeArm for the skin notice's combat retry)
- **Do, and what to expect** (each `→` leads to an expected result): With Quick Comms the only Ka0s addon enabled, clear the account record (`/run QuickCommsDB.global.skinNotice = nil`) and the profile's (`/qc set skin.pickerSeen true`), then `/reload` while in combat with a target dummy, and stay in combat about 15 seconds → no picker in combat and no Lua error. Leave combat → within about 5 seconds the skin picker opens once, in front of the pads and their buttons, which take no click through it. Close it, `/reload` → it does not open again. Once more from a cleared record: `/reload` in combat, `/qc disable` before leaving combat, leave combat and wait 10 seconds → no picker.
- **Fails if:** a picker in combat, a picker behind a pad, a second picker, or one after the disable.
- **Result:**

#### 111. FOREVER-22 — `/qc probe` where you are, beside the ids record. (changed)

- **Owed by:** QCS-4 (QCS-4: store /qc probe records under db.global.probe, with schema step 22 moving global.probes)
- **Do, and what to expect** (each `→` leads to an expected result): Out of combat, once in the open world and in any Forever dungeon, raid or battleground you happen to enter (no visit is owed: the ids are FOREVER-16's and FOREVER-25's), type `/qc probe` → four lines in the debug console under its `[Probe] /qc probe` header, and one chat pointer line (DIAG-3; amended by AD-79-QC, 2026-11-18): *Probe N saved for forever (...)*, then the place (its name, type, difficulty id and name, max players and instance id), then the content kind, group and role, then the spec, the talent groups with their points and the emote count (a few hundred). In combat → one line, *The probe is not available in combat.*, and nothing is recorded. Then `/qc probe ids` (FOREVER-25). Log out, then send Claude `_forever_/WTF/Account/<ACCOUNT>/SavedVariables/QuickComms.lua`: its `global.probe.forever` holds one record per probe, oldest first, the place records (no `kind`, each with every `GetInstanceInfo` value, the situation, the role and source, the spec and the emote tokens) and the ids record (`kind = "ids"`) in one list. Record any place whose content kind or instance id differs from `defaults/GameIds_Clients.lua`.
- **Mark already on the row (not this run's result):** owed (the expected result changed: AD-79-QC, 2026-11-18, moved the report lines to the debug console; it passed on 2026-11-10, owner, when they were in chat)
- **Result:**

#### 112. FOREVER-23 — `/qc probe` on Retail, and `probe clear`. (changed)

- **Owed by:** QCS-4 (QCS-4: store /qc probe records under db.global.probe, with schema step 22 moving global.probes)
- **Do, and what to expect** (each `→` leads to an expected result): On Retail, type `/qc probe` in the open world → the same four lines in the debug console, *saved for retail*, with no talent groups (*none*). Then `/qc probe clear` → *Probes cleared: N removed.*, N being the probes taken on this client; after a /reload the file has no `probe` table. `/qc help` lists `probe`.
- **Mark already on the row (not this run's result):** owed (the expected result changed: AD-79-QC, 2026-11-18, moved the report lines to the debug console; it passed on 2026-11-10, owner, when they were in chat)
- **Result:**

## Range Master (`RangeMaster`), 9 rows

#### 113. MODES-9 — The step panel is pinned when idle too (RNG-3, LibKa0s v1.129.0, Sim minor 7's `panel.close = false`). (added)

- **Owed by:** RNG-3 (RNG-3: pin the Sim step panel by its descriptor (panel.close = false), drop pinPanel)
- **Do, and what to expect** (each `→` leads to an expected result): Let a sweep end, then `/rm sim panel` → the idle `Range Master - SIM` step panel opens with no close mark, the settings mark alone in its corner; Escape leaves it up; `/rm sim panel` again (or the panel's own Start, then `/rm sim stop`) closes it.
- **Fails if:** a close mark on the idle panel, Escape closing it, or a panel that cannot be closed at all.
- **Result:**

#### 114. DIAG-5 — A feature verb under a capture (LibKa0s v1.129.0, Slash minor 24's `isPerfHeld`; slash-commands-§7, *Which refusal, by hold*). (added)

- **Owed by:** RV-RangeMaster (RV-RangeMaster: adopt the Slash descriptor's isPerfHeld, retire the per-verb perf wrap)
- **Do, and what to expect** (each `→` leads to an expected result): `/rm debug` with logging on, `/rm perf` and start a capture, then `/rm unlock` → one chat line, `Not available during a performance capture.`, nothing unlocks, and the console gains `[Cmd] refused unlock: perf`. Cancel the capture, `/rm unlock` → it unlocks.
- **Fails if:** the frames unlocking under the capture, the disabled line (`... enable it with /rm enable`), or two chat lines.
- **Result:**

#### 115. DRAW-7 — Fixed colors follow the skin. (changed)

- **Owed by:** RNG-11 (RNG-11: fold the caption's Label tab into the Text tab, six tabs on Display)
- **Do, and what to expect** (each `→` leads to an expected result): Show the caption (Display → Text → Label → Show label): under Ka0s Default it reads the skin's gold label color, not white. Set the Number's Color from to Fixed color → it draws the skin's HUD text color whatever the swatch says; untick Use the skin's color → the swatch draws. Do the same for the Text element, the Dot, the border and the background (the border then takes the skin's bar edge color, the background its bar background). Switch the skin (General → Skin) → every part on Fixed with its companion ticked repaints at once, no reload. A part on Band color keeps the band's color under every skin, and one on Class color the unit's class color (SD-SK-RM.3, RM.4; owner U-30).
- **Result:**

#### 116. CONT-7 — The Dot tab. (re-run, row text unchanged)

- **Owed by:** RNG-11
- **Why it is owed again:** the owed register marks it amended: Display's tabs now read Layout, Frame, Number, Text, Dot, Spell chips
- **Do, and what to expect** (each `→` leads to an expected result): Display's tabs read Layout, Frame, Number, Text, Label, Dot, Spell chips. Dot shows Show dot, Shape, Size (px), Dot color and Color from, then **Style**: six tiles (Plain, Matte, Glossy, Glowing, Neon, Gem), each the stored shape in that style tinted as the dot draws, the stored one edged in gold (Matte on a new container). Click Gem → the on-screen dot turns gem and the tile is edged. Change Shape to Star → the tiles redraw as stars at once; to Bar or Spell icon → the tiles gray, a line says Bar and Spell icon take no style, and a click does nothing; back to Hexagon → the tiles light again. Change Dot color (fixed) → the tiles take the new tint. Plain, Matte, Glossy and Gem fill the tile as the v0.1.0 dot did; Glowing and Neon draw a smaller core with the halo around it, nothing clipped at the tile's edge. No preview box shows on the tab.
- **Mark already on the row (not this run's result):** PASS (owner, 2026-11-24, both clients)
- **Result:**

#### 117. CONT-9 — The caption's text and positions. (re-run, row text unchanged)

- **Owed by:** RNG-11
- **Why it is owed again:** the owed register marks it amended: the caption's rows (Show label, Label text, Position, Align, Gap) sit on the Text tab
- **Do, and what to expect** (each `→` leads to an expected result): Display → Label: the tab shows Show label, Label text, Position, Align, Gap (px), then the Font block; a new container has Show label off and draws no caption. Tick **Show label** → a caption reading the container's name shows above its elements, inside its border; rename the container on General → the caption follows. Type a Label text and press Enter → the caption reads it; clear it → the name again. Position Bottom, Left, Right → the caption moves to that side and the container grows to hold it, the elements and the caption centered on each other; Align shows only for Top and Bottom, where Left / Center / Right moves the caption along the edge. Raise Gap (px) → the space between the caption and the elements widens. `/rm unlock` with the caption on Top → the drag strip sits above the border, clear of the caption. Turn every element off → the caption alone, with no gap. Set Layout's Size to Fixed size → the box keeps its width and height, the caption inside it. Position lists Inside and Outside for each side: Outside top / bottom / left / right → the caption sits beyond the border, Gap (px) off the edge, and the container shrinks to its elements; Align moves an outside top or bottom caption along the edge. `/rm unlock` with Outside top → the drag strip sits above the caption, not over it; `/rm test` while locked → the TEST strip sits above it too. Untick Show label → the caption goes and the container shrinks back.
- **Mark already on the row (not this run's result):** PASS (owner, 2026-11-24, both clients)
- **Result:**

#### 118. CONT-12 — The skin companion rows. (changed)

- **Owed by:** RNG-11 (RNG-11: fold the caption's Label tab into the Text tab, six tabs on Display)
- **Do, and what to expect** (each `→` leads to an expected result): Display → Number (and Text, both its Font block and its Label font block): after the color pair and Font flags, the block ends with Use the skin's color and Use the skin's shadow, both ticked; Font flags leads with From skin, picked; the Font picker has no companion (its Skin's font value is the skin's). Frame → Border ends with Use the skin's border and Use the skin's color, then Border opacity; Frame → Background and Dot each end their color pair with Use the skin's color. Hover each Use the skin's color → its tooltip says it is read while Color from is Fixed color. `/rm set container.elements.number.colorFromSkin false` unticks the row.
- **Result:**

#### 119. PRESET-6 — No note sits flush on the control under it (LibKa0s#127, v1.129.0's `TextRow{gapBelow}`). (added)

- **Owed by:** RV-RangeMaster (RV-RangeMaster: adopt O.TextRow gapBelow at the three flush-note sites (LibKa0s#127))
- **Do, and what to expect** (each `→` leads to an expected result): General > **Presets** → each card's last item line has the same 8 px gap above its **Apply …** button that a settings row has above the next one. Containers > Display > **Layout** → the element order's note has that gap above the drag list; on the **Dot** tab with Shape **Bar**, the no-style note has it above the tiles.
- **Fails if:** a line of text touching the button, the list or the tiles.
- **Result:**

#### 120. ANCHOR-11 — The cast bar part, and strata on a plate. (changed)

- **Owed by:** RNG-5 (RNG-5 + RNG-6: spill the hub's Known Limitations and Settings Schema; rewrite stale claims from the smoke record)
- **Do, and what to expect** (each `→` leads to an expected result): Run it with EllesmereUI Nameplates on, its Casts In Front of Nameplates (Cast Overlay) first off, then on, and once with EllesmereUI Nameplates off (Blizzard plates). 1. A target container on Nameplate and an All nameplates container: Containers → Position → On the nameplate shows **Attach to part** for both, offering Nameplate, Cast bar and Cast bar while casting, else nameplate (and not for a container on screen, a unit frame or the cursor). **Nameplate** (the default): each sits under its plate's health bar, as before. 2. **Cast bar** → each sits under its plate's cast bar (TOP to BOTTOM, 2 px), not under the health bar; with the cast bar hidden between casts it stays in the same place and does not jump. The same with Cast Overlay on (the bar lifted out of the plate) and on Blizzard plates (the game's own cast bar). Retarget, pull a pack and kill it (plates recycling): each copy stays on its own plate's cast bar, no error. 3. **Cast bar while casting, else nameplate** → between casts each sits under its plate; the moment the mob starts a cast or a channel its copy drops under the cast bar, and when the cast ends, is interrupted (kick it) or fails, it goes back under the plate, with no lag of a frame or more and no flicker on the other plates. In combat, in a pack where several mobs cast at once, each copy follows its own mob. Target a mob that is already casting → the target container appears on the cast bar. !!AddonProfiler shows Range Master's cost only as casts start and stop, none per frame. On WoW Forever (no cast read in the client) the same, and a plate that comes into view mid-cast starts on the bar. 4. A plate with no cast bar EllesmereUI or the game knows of (a friendly name-only plate with Friendly nameplates too) keeps its copy on the plate under every choice, no error. 5. Frame strata **Background** on a container on a plate, a cast overlapping it: with Cast Overlay **on**, the cast bar draws over the container; record what draws with Cast Overlay **off** (expected: the container over the bar; see `docs/known-limitations.md`). Then Frame level **1** with Background, Cast Overlay off, and record again. The probe below, with the target's plate casting, records the numbers: `/run local p=C_NamePlate.GetNamePlateForUnit("target") local e=EllesmereNameplates_NS and EllesmereNameplates_NS.plates[p.namePlateUnitToken] print(p:GetFrameStrata(),p:GetFrameLevel(),e and e.cast:GetFrameStrata(),e and e.cast:GetFrameLevel())` 6. Frame level: two screen containers overlapping in one strata, the older one on **1** → it draws under the newer Auto one; **100** → over it; **0** → back to Auto. Changing Frame strata on a container with every element on keeps the number, text and chips over the fill and the border (nothing drops behind the background).
- **Result:**

#### 121. ANCHOR-14 — The drag strip is placed by the library (PS-RM, LibKa0s#120 place spec). (changed)

- **Owed by:** RNG-11 (RNG-11: fold the caption's Label tab into the Text tab, six tabs on Display)
- **Do, and what to expect** (each `→` leads to an expected result): A screen container and a target container on Nameplate, `/rm unlock`, out of combat. Each strip (name, ?, gear, X) sits centered 2 px above its display, as wide as the display, or as its own name and marks where the display is narrower (a wide display now gets a strip as wide as it). Give the screen container an outside-top caption (Display → Text → Label, Position Outside top): the strip sits 2 px over the caption, never on it. The nameplate container's strip sits over the red preview nameplate and its name line. Change the screen container's layout so it grows (add an element, or Fixed size and a larger width): the strip follows the new width at once. Drag each by its strip, then `/reload` → each is where it was dropped (the save is unchanged), and the gear and a right-click still open the Containers page on that display (ANCHOR-13). `/rm resetposition` and switching profile move the displays and each strip goes with its display.
- **Fails if:** a strip off-center, narrower than its display, over a caption or the preview plate, left behind after a move, or a drop that does not stick.
- **Result:**

## Character Ledger (`CharacterLedger`), 3 rows

#### 122. SM-CS-CL-1 (added)

- **Owed by:** CL-2 (CL-2: ratify the Skills-tab writers; the plain fallback prints instead of showing the panel)
- **Do, and what to expect** (each `→` leads to an expected result): (new, CL-2: the ratified events-frames-taint-§10 row) Turn on taint logging (`/console taintLog 1`), `/reload`, close the character panel. Hover a weapon row in the main window (Guns, say) and click its mark: the panel opens on the Skills tab with that line selected. Click a second weapon row's mark with the panel already on the Skills tab, then a stat row's mark (the paper doll). No Lua error, and `Logs/taint.log` names no `CharacterLedger` line against `CharacterFrame`, `SkillsFrame` or `PlayerFrame`. Any such line is the deviation row's re-check trigger: copy it to the author.
- **Result:**

#### 123. SM-CS-CL-2 (added)

- **Owed by:** CL-2 (CL-2: ratify the Skills-tab writers; the plain fallback prints instead of showing the panel)
- **Do, and what to expect** (each `→` leads to an expected result): (new, CL-2) With an addon that replaces the micro menu (so `CharacterMicroButton` is gone) and the character panel closed, click a weapon row's mark, then a stat row's: the panel does not open, and each click prints one line, "Open the character panel yourself: Character Ledger shows it only through its secure button." Open the panel on the Skills tab yourself and click the weapon row's mark again: its line is selected, no line printed.
- **Result:**

#### 124. SM-RV129-CL-1 (added)

- **Owed by:** RV-CharacterLedger (RV-CharacterLedger: adopt TextRow gapBelow under the three drag-list notes (ISS-LK127))
- **Do, and what to expect** (each `→` leads to an expected result): (new, LibKa0s#127: the note's row gap) Open Options > Character Ledger > Layout > Block order, then Rows (any block's tab), then Broker > Pins. On each the note at the top sits one row gap (8 px) above the first boxed row or column header, the same gap a schema row leaves under its line: not flush on it, and not the doubled gap of two spacers. Switch skin once and look again.
- **Result:**

## TradeCraft (`TradeCraft`), 7 rows

*Also here:* LibKa0s C-05 (Recipes empty list) and C-07 (ForeverDB base load in combat) are played in this addon on WoW Forever.

#### 125. TREE-20 — The Footer. (changed)

- **Owed by:** RV-TradeCraft (RV-TradeCraft: adopt Footer pixelStopAt, the pixel watch stops at our window (LibKa0s#132))
- **Do, and what to expect** (each `→` leads to an expected result): Docked and floating, along the window's bottom: a one-pixel hairline, the roll-up on the left, `v<version>` on the right (`v0.2.0` in this release), no fill under it; the action bar sits above it and the rows end above the action bar. Docked, `/tc diagnostics` and `/fstack` show nothing of ours on ProfessionsFrame (TC-07 retired: the Footer's pixel watch stops at our window, LibKa0s#132). After `/console uiscale` to another value and back, the hairline is still one pixel, docked and floating.
- **Result:**

#### 126. BAR-28 — The Order tab's note has room under it (added)

- **Owed by:** RV-TradeCraft (RV-TradeCraft: adopt TextRow gapBelow on the Order tab's note (LibKa0s#127))
- **Do, and what to expect** (each `→` leads to an expected result): (LibKa0s#127, LibKa0s v1.129.0). Open the Mats bar page's Order tab → an 8 px gap, the same as under a settings row, separates the note (`Both layouts list the categories in this order. ...`) from the first drag row; the note no longer touches it.
- **Result:**

#### 127. ROWS-6 — Disable. (changed)

- **Owed by:** TC-23 (TC-23 + TC-23a: unregister the two Blizzard callbacks on the stand-down)
- **Do, and what to expect** (each `→` leads to an expected result): `/tc disable` with the window open → every pip, dim and the chip go; scroll the list → nothing is drawn; `/tc enable` → they come back, and scrolling the list draws pips on the rows it lays out (the row initializer, unregistered by the disable, is registered again).
- **Result:**

#### 128. ROWS-7 — The recipe row's tooltip (changed)

- **Owed by:** TC-34 (TC-34: guard the recipe-row hooks by generation and cap the re-hooks per row)
- **Do, and what to expect** (each `→` leads to an expected result): (Recipe Tree round 4). Point anywhere on a recipe row with a pip (its name, the pip, the empty space right of the name) → the TradeCraft tooltip opens beside the Professions window, titled with the recipe's name and its pip (`Minor Healing Potion (1/2)`), then one line per reagent: a green check or a red cross, the reagent's name and, at the right, held / needed (`4/2` in green when held in full, `0/1` in gold when short), and no other text. A green `×N` row shows every reagent checked; a blue `+N` row the reagents it is short of crossed. A row with no pip shows only the client's own behavior. Click the row → the recipe is selected, as before; the client's own row hover still shows. `/tc disable` → no tooltip. Round 5: this was silent on WoW Forever; run `/tc probe` after hovering a few rows and note the Recipe row tooltip re-hooks count (above 0 confirms the client re-sets the row's OnEnter). 2026-12-08 TC-34: scroll the list up and down a few times, then hover one row → the tooltip opens once, laid out once; `/tc probe` shows Recipe rows at the re-hook cap 0 with no other addon hooking the rows (a nonzero count with one says that addon hooks them after TradeCraft, and the tooltip still opens once).
- **Result:**

#### 129. ROWS-16 — Count the bank and alts names its source (added)

- **Owed by:** RV-TradeCraft (RV-TradeCraft: adopt the function row tooltip, Count the bank and alts names its source (LibKa0s#133))
- **Do, and what to expect** (each `→` leads to an expected result): (LibKa0s#133, LibKa0s v1.129.0). Open the Recipe list page and point at Count the bank and alts: with Ka0s Loot History enabled → the tooltip ends `Counting through Ka0s Loot History.`; with Loot History disabled and Syndicator enabled → `Counting through Syndicator.` (with both, Loot History). Log in with Syndicator only and hover before it finishes its first scan, then again after → the second hover names Syndicator with no `/reload`. With neither the row is grayed and shows no tooltip (a disabled check box runs no hover).
- **Result:**

#### 130. BADGES-5 — Disable. (changed)

- **Owed by:** TC-23 (TC-23 + TC-23a: unregister the two Blizzard callbacks on the stand-down)
- **Do, and what to expect** (each `→` leads to an expected result): `/tc disable` with a recipe selected → the tags and the two buttons go; select another recipe → nothing is drawn; `/tc enable` → they come back, and changing a reagent's quality allocation keeps the two buttons under the reagents (the `AllocationsModified` callback, unregistered by the disable, is registered again).
- **Result:**

#### 131. DIAG-3 — Verbs during a capture (added)

- **Owed by:** RV-TradeCraft (RV-TradeCraft: adopt the Slash isPerfHeld gate, every feature verb refuses during a capture)
- **Do, and what to expect** (each `→` leads to an expected result): (LibKa0s-Slash-1.0 24, LibKa0s v1.129.0). Start a capture from `/tc perf`'s panel (Start perf run), then `/tc unlock`, `/tc lock`, `/tc shop` and `/tc probe` → each prints one line, `Not available during a performance capture.`, and nothing moves, opens or unlocks; `/tc perf` and `/tc help` still answer. Finish perf run, then `/tc unlock` works again.
- **Result:**

## What Group (`WhatGroup`), 3 rows

#### 132. COMBAT-15 — A visible popup does not drag in combat (WHG-1). (added)

- **Owed by:** WHG-1 (WHG-1: refuse the popup title-bar drag in combat)
- **Do, and what to expect** (each `→` leads to an expected result): **Lock frame** off, *General visibility* = *Always*, `/wg debug on`. `/wg test notify` and leave the popup on screen, pull a dummy, then press and drag the popup's title bar → it does not move, no error, nothing in BugGrabber names WhatGroup (no `ADDON_ACTION_BLOCKED` on `WhatGroupFrame:StartMoving()`), and the debug console shows `[Frame] popup drag refused: in combat`. Drop combat and drag again → the popup moves; `/reload` keeps the new position. If the client turns out to permit the move in combat, record that here: the guard is then only conservative.
- **Result:**

#### 133. LFG-9 — A loading screen while an application is out (WHG-3). (added)

- **Owed by:** WHG-3 (WHG-3: wipe outstanding applications only on the group-leave edge)
- **Do, and what to expect** (each `→` leads to an expected result): Solo, `/wg debug on`, apply to a dungeon listing whose teleport you know as one role (e.g. **Damage** only). Before the invite arrives, take a portal or hearth (a loading screen). Then accept the invite → the popup and the chat summary name that group, with `Role:` and the teleport filled in, not `No data`. Record whether the console showed a `[Roster] inGroup=false wasInGroup=false` line across the loading screen: that is the solo tick this row exists for, and it must not have dropped the capture. Leave the group → `/wg show` answers `No group info available. …` (LFG-4).
- **Result:**

#### 134. SKIN-44 — The skin notice waits out combat through the library's retry (LibKa0s v1.129.0, O.SkinNoticeArm, LIB-PCS-25). (added)

- **Owed by:** RV-WhatGroup (RV-WhatGroup: adopt O.SkinNoticeArm for the skin notice's combat retry (LIB-PCS-25))
- **Do, and what to expect** (each `→` leads to an expected result): With WhatGroup the only Ka0s addon enabled, `/run WhatGroupDB.global.skinNotice = nil`, log out, and log back in beside a training dummy; attack it at once, before the login start fires → no picker in combat; leave combat → the skin picker shows within about five seconds, once. Repeat, typing `/wg disable` while still in combat → leave combat and wait ten seconds: no picker.
- **Fails if:** a picker in combat, a picker twice, a picker on a disabled addon, or a Lua error.
- **Result:**

## LibKa0s v1.129.0 (played inside consumers), 11 checks

Source: `LibKa0s/docs/reviews/2026-12-08/03_SMOKE_TESTS.md` (new this run; its C-01 to C-04, C-06, C-09 and C-10 are docs or headless and are not listed). Record results in that bundle's sign-off table, and the regression and performance results in the release notes.

#### 135. LibKa0s C-05 — Recipes empty list (added)

- **Owed by:** LKA-20 (review F-006; commit 83f211a2 "LKA-20: Recipes' empty answer is a fresh table each call")
- **Where to play it:** WoW Forever, inside TradeCraft (re-vendored)
- **Do:** Logged in on any character. 1. `/run local R=LibStub("LibKa0s-Recipes-1.0"); local e=R.ByMade(1); table.insert(e, 99); print(#R.ByMade(2))` 2. Open TradeCraft's tree on an item that no recipe makes (any quest item).
- **Expect:** Step 1 prints `0`. Step 2 shows the item as not crafted, with no phantom recipe row, and no Lua error appears.
- **Result:**

#### 136. LibKa0s C-07 — ForeverDB base load refused in combat (added)

- **Owed by:** LKA-21 (review F-007; commit c7d600c1 "LKA-21: ForeverDB Available() refuses the base load in combat, not kept")
- **Where to play it:** WoW Forever, inside Item Search or TradeCraft
- **Do:** A fresh `/reload` (ForeverDB not yet loaded: `/run print(C_AddOns.IsAddOnLoaded("ForeverDB"))` prints `false`), a target dummy nearby. 1. Attack the dummy to enter combat. 2. `/run print(LibStub("LibKa0s-ForeverDB-1.0").Available())` 3. Leave combat, wait for the regen, and repeat step 2.
- **Expect:** Step 2 prints `false combat`, and `IsAddOnLoaded("ForeverDB")` is still `false`. Step 3 prints `true nil` (the combat refusal was not cached).
- **Result:**

#### 137. LibKa0s C-08 — Glow corners (added)

- **Owed by:** LKA-24 (review F-010; commit 5ac6af3a "LKA-24: Feed glow side strips inset by the thickness, no corner lit twice"); the zero-glow half is LKA-23 (commit 909a0f8a)
- **Where to play it:** Retail, inside Loot History (re-vendored)
- **Do:** Set the toast glow thickness to 4 in Loot History's toast settings, glow intensity at the default. Open the toast preview so a highlighted row shows, and zoom a screenshot to each of the row's four corners. Then set glow intensity to 0 (m3-handoff.md, M6 adopters).
- **Expect:** The glow ring has an even intensity at the corners, with no brighter square (no bright corner dot) at any corner. At glow intensity 0 the glow holder is hidden and its clock sleeps.
- **Result:**

#### 138. LibKa0s C-11 — Secret-safe number readers (added)

- **Owed by:** LKA-25 (review F-011; commit abe86e7c "LKA-25: Toast, Core and DragHandle number readers ask issecretvalue first")
- **Where to play it:** Retail, inside Combat Trail (re-vendored; it uses LibKa0s-Toast-1.0)
- **Do:** In combat against a target dummy, trigger Combat Trail's best toast (its preview verb, if available).
- **Expect:** The toast shows and no `attempt to compare … secret` error appears.
- **Result:**

#### 139. LibKa0s PERF (F-009) — Feed allocation spot-check (added)

- **Owed by:** LKA-23 (review F-009; commit 909a0f8a "LKA-23: measure Feed's warm push, merge and glow tick; a zero glow sleeps")
- **Where to play it:** Retail, inside Loot History
- **Do:** With a highlighted preview row shown: `/run collectgarbage("collect"); C=collectgarbage("count")`, wait 30 s, then `/run print(collectgarbage("count")-C)`. Repeat with the preview cleared. If the harness is wired for Loot History, record the capture with `/dev-copilot:wow-perf-analysis`.
- **Expect:** Report both deltas. Orientation only: the headless C-09 case is the evidence, and a recorded capture is read by its bucket figures, not the frame-time delta.
- **Result:**

#### 140. LibKa0s REG-1 — regression suite (added)

- **Owed by:** LK-REL-129 and the v1.129.0 re-vendor of each consumer (RV-<addon>)
- **Do:** In each re-vendored consumer: `/reload` cleanly.
- **Expect:** No Lua error on login.
- **Result:**

#### 141. LibKa0s REG-2 — regression suite (added)

- **Owed by:** LK-REL-129 and the v1.129.0 re-vendor of each consumer (RV-<addon>)
- **Do:** Loot History: loot an item, then loot it again; hover the toast, then leave it.
- **Expect:** The toast enters, holds, fades and merges on the repeat loot; the feed freezes on hover and unfreezes on leave.
- **Result:**

#### 142. LibKa0s REG-3 — regression suite (added)

- **Owed by:** LK-REL-129 and the v1.129.0 re-vendor of each consumer (RV-<addon>)
- **Do:** Loot History: unlock the feed, drag it to another screen edge, `/reload`.
- **Expect:** It comes back where it was dropped.
- **Result:**

#### 143. LibKa0s REG-4 — regression suite (added)

- **Owed by:** LK-REL-129 and the v1.129.0 re-vendor of each consumer (RV-<addon>)
- **Do:** TradeCraft (Forever): open the tree for a crafted item, then load the full database from the tree's own control out of combat.
- **Expect:** `FullStatus()` reads `loaded`.
- **Result:**

#### 144. LibKa0s REG-5 — regression suite (added)

- **Owed by:** LK-REL-129 and the v1.129.0 re-vendor of each consumer (RV-<addon>)
- **Do:** Enter and leave combat with every consumer's UI shown.
- **Expect:** No `Interface action failed because of an AddOn` line appears.
- **Result:**

#### 145. LibKa0s REG-6 — regression suite (added)

- **Owed by:** LK-REL-129 and the v1.129.0 re-vendor of each consumer (RV-<addon>)
- **Do:** With all 21 roster addons loaded, type each addon's root slash command; then open Settings → AddOns.
- **Expect:** Each slash command reaches its own addon; each addon appears exactly once, and each multi-page addon's pages appear once each.
- **Result:**

## Owner checks named by the plan

From `01_SPEC.md` §7 step 3: *CT#13, PFE-16, ABT-17, IS-28, LH-101, WHG-1/S-01*. The text comes from `plan-data/work/<repo>.json` (finding title and fix) and the `RULING` table in `plan-data/gen-items.py`; S-EXP-3 and S-EXP-4 come from `plan-data/m3-handoff.md`. `gen-items.py` marks PFE-16, ABT-17, IS-28 and LH-101 `OWNER_ONLY`, meaning the agent did only the doc or smoke part.

### CT#13 — CombatTrail#13, buffs in the Used column

- **Plan item:** ISS-CT13 (`gen-items.py`: "CombatTrail#13: OWNER: left untouched this run (record only in the report)"). It has no `work/CombatTrail.json` entry and no `RULING` key; the owner ruling is `01_SPEC.md` §2: *Left untouched this run. The report records what shipped (2026-11-25) and what is owed: the owner's seed questions and smoke rows SM-CT-R34 to R39.*
- **Owner questions (CT-13-D, `inputs/issue-CT-13.md`):** (1) name the current-expansion Retail fight buffs, each to become a `BUFF_CATALOG` pattern in a new Retail seed run; (2) review the "needs owner review" rejections listed in the two `-buffs` bundles' `ANALYSIS.md` files.
- **Close-out (CT-13-E):** on a pass of SM-CT-R34 to SM-CT-R39, move the issue to `state:done` and close it; if SM-CT-R34 fails on Forever, read CT-13-B's diagnostics line for risk R1 and apply the fallback in Risks.
- **Rows owed (pre-existing in `CombatTrail/docs/smoke-tests.md`, not changed by this run):**

#### 146. SM-CT-R34 (owed, pre-existing)

- **Owed by:** CT#13 (ISS-CT13)
- **Client:** Forever
- **Do:** Get Camp Benefits (Sharpening Wheel, Camp Chair) and Might of Stormwind, then pull a target and finish a saved fight; `/ct results`
- **Expect:** The fight's Used column and its Usage section list Camp Benefits and Might of Stormwind with their spell icons and names, *active at the start*; hovering one shows the spell's tooltip (CombatTrail #13)
- **Result:**

#### 147. SM-CT-R35 (owed, pre-existing)

- **Owed by:** CT#13 (ISS-CT13)
- **Client:** Retail
- **Do:** **Event-gated.** Every Retail seeded buff is a Classic-era world, faire or festival buff, and no current-expansion buff is seeded yet (`docs/seed-research/2026-11-25-retail-buffs/ANALYSIS.md`). During Midsummer (Fire Festival Fortitude or Fury) or the Lunar Festival (Lunar Fortune), pull with that buff up, then `/ct results`
- **Expect:** The buff is listed in Used under its spell's icon and name (CombatTrail #13). Outside those events, record the row as not runnable, not as failed. It becomes runnable on any day once the owner names the current Retail fight buffs and they are seeded
- **Result:**

#### 148. SM-CT-R36 (owed, pre-existing)

- **Owed by:** CT#13 (ISS-CT13)
- **Client:** Both
- **Do:** Pull while still eating a plain food or drinking plain water (Forever: Dwarven Mild, Sweet Nectar, Longjaw Mud Snapper); then pull with Well Fed up from a buff food; then drink a potion in a fight
- **Expect:** The first fight lists no food or drink; the second lists Well Fed once and not the food item; the potion is listed as before (CombatTrail #13)
- **Result:**

#### 149. SM-CT-R37 (owed, pre-existing)

- **Owed by:** CT#13 (ISS-CT13)
- **Client:** Both
- **Do:** On a fight listing a buff: Usage *Edit*, untick the buff, *Save*; *Edit*, tick it again, *Save*; *Edit*, right-click it, *Never show*; then History → Usage
- **Expect:** Unticked it leaves the list and its row stays in the edit; ticked again it reads *active at the start*; Never show takes it off every fight and it appears under *Hidden buffs*, beside the hidden items; its X there brings it back (CombatTrail #13)
- **Result:**

#### 150. SM-CT-R38 (owed, pre-existing)

- **Owed by:** CT#13 (ISS-CT13)
- **Client:** Both
- **Do:** `/ct results` on a fight saved before this version that listed a plain food (*at -0:06*)
- **Expect:** The fight opens with no error; the food item is no longer listed, its other entries are (CombatTrail #13)
- **Result:**

#### 151. SM-CT-R39 (owed, pre-existing)

- **Owed by:** CT#13 (ISS-CT13)
- **Client:** Both
- **Do:** Eat a buff food whose buff is not named Well Fed, wait for its buff, then pull and finish a saved fight; `/ct results` (Forever: Dirge's Kickin' Chimaerok Chops for *Increased Stamina*, Blessed Sunfruit or Dragonbreath Chili; Retail: Grilled Squid for *Increased Agility* or Nightfin Soup for *Mana Regeneration*)
- **Expect:** Used lists Well Fed (food) once, and not the food item or its Eat aura (CombatTrail #13, CL-REV)
- **Result:**

### PFE-16 — Party Frame Enhanced issue #15

#### 152. FOREVER-4 confirmation, then close #15 (owner check)

- **Finding:** Issue #15 (Forever settings Lua errors) is still open though its cause was fixed in c3cf185
- **Fix (work list):** Owner confirms checkboxes draw on Forever, then closes #15 as state:done citing c3cf185 and 1e5c92a.
- **RULING:** Owner list: confirm checkboxes draw on Forever, then close #15. No agent action beyond the smoke row.
- **Do:** on WoW Forever, run FOREVER-4 (*Checkboxes and the color picker (#15)*, `PartyFrameEnhanced/docs/smoke-tests.md`): on General and a feature page, tick and untick several boxes; open a color swatch, drag the opacity to about 25% and accept.
- **Expect:** each box draws its check and its grayed state, no `SetDesaturation` error appears, and the element is faint, not nearly opaque. Then close #15 as `state:done` citing c3cf185 and 1e5c92a.
- **Mark already on the row (not this run's result):** passed (owner, 2026-11-08). The row was not changed by this run.
- **Result:**

### ABT-17 — Absorb Tracker BAR-18

- **Finding:** Known limitation 'Master scale may move a dragged bar' still reads 'Pending smoke check BAR-18', but BAR-18 was marked 'pass', which answers neither 'moved' nor 'stayed'
- **Fix (work list):** Owner re-runs BAR-18 in a client and records moved/stayed per change in docs/smoke-tests.md:147; then either delete the limitation (stayed) or design the fix (moved: store positions unscaled or compensate in NS.RestoreBarPosition) and update docs/ARCHITECTURE.md:526-530 to match.
- **RULING:** Owner list: re-run BAR-18 and record moved/stayed. The agent rewords the limitation to name the owed smoke check.
- **Row:** BAR-18, item 2 above (Absorb Tracker). Record `moved` or `stayed` for each Master scale change there; it is not counted again here.

### IS-28 — Item Search shift-click chat taint

- **Finding:** Row shift-click opens chat through Blizzard's OpenChat from addon code; taint of the edit box unconfirmed (events-frames-taint-§10)
- **Fix (work list):** Owner smoke on WoW Forever, added to docs/smoke-tests.md first: shift-click a row with chat closed, then type `/target player` in that box, out of and in combat; agent never fills Result:. Blocked -> make Compat.LinkInChat insert only into an already-open box (Compat.InsertChatLink) and otherwise print 'open chat first', with a suite case on the no-box branch and a README note. Clean -> record the measurement in docs/forever-quirks.md's own section and close.
- **RULING:** Add the smoke row first; the owner runs it. No code change until it is measured.
- **Row:** IS-38, item 51 above (Item Search). It is not counted again here. Blocked → the work list's fallback (insert only into an already-open box); clean → record the measurement in `docs/forever-quirks.md` and close.

### LH-101 — Loot History Forever skill-scan echo

#### 153. FOREVER-T5 — the skill scan's own echo (probe entry, `LootHistory/docs/forever-probes.md`)

- **Finding:** Forever skill scan expands/collapses headers and may re-trigger itself via SKILL_LINES_CHANGED (unverified)
- **Fix (work list):** First add a probe entry to docs/forever-probes.md (owner fills Result:): with a collapsed header, /lh probe start, open nothing, wait 5 s, check whether SKILL_LINES_CHANGED recurs at ~2 Hz in the progress log. If it does: ListSkillLines returns out, expandedAny; scanBody stamps self._echoUntil = GetTime() + 0.5 when expandedAny; the SKILL_LINES_CHANGED handler returns early inside the window (CHAT_MSG_SKILL row unchanged). Test in tests/test_progress.lua: mock ExpandSkillHeader fires SKILL_LINES_CHANGED; assert exactly one scan after a 2 s fake-clock advance; '-- red under: removing the echo check gives one scan per 0.5 s'.
- **RULING:** Add the probe entry to docs/forever-probes.md (Result: owner-only). No code change until it is measured.
- **Owed by:** LH-101 (commit 996d2093 "LH-101: add the skill-scan echo probe (FOREVER-T5) for the owner to run")
- **Do:** WoW Forever, skill feed on (the default). Collapse at least one header in the Skills pane and close the pane, then `/lh probe start` and trigger one scan (gain a skill point, or `/reload` and start the probe again at once, as P13 does). Open nothing and wait 5 s, then `/lh probe stop`, and read the `progress` entries.
- **Expect:** one `SKILL_LINES_CHANGED` per real change is clean. A run of them about 0.5 s apart with nothing opened is the echo, and a finding: the LH-101 fix is then designed (echo window). No code change until it is measured.
- **Result:**

### WHG-1 / S-01 — What Group popup drag in combat

- **Finding:** Popup title-bar drag calls f:StartMoving() in combat with no InCombatLockdown guard, although f parents a SecureActionButtonTemplate button
- **Fix (work list):** First run the review's S-01 in-client (drag the visible popup's title bar mid-combat, watch for ADDON_ACTION_BLOCKED). If blocked: in modules/FrameLayout.lua OnMouseDown add `if InCombatLockdown() then NS.Debug("Frame", "popup drag refused: in combat") return end` before f:StartMoving(); keep OnMouseUp's StopMovingOrSizing/Save unconditional. Test: with WHG-4's mock change, a case in tests/test_frame.lua (or test_testmode.lua) that sets mock.combat=true, shows the popup, fires the title bar OnMouseDown and asserts mock.blocked is empty and f:IsMoving() is false, `-- red under: drop the InCombatLockdown guard`. Add a COMBAT-15 smoke row. If the client permits the move, drop to low and record the outcome in docs/frame.md.
- **RULING:** Add the InCombatLockdown guard before StartMoving now (harmless either way), with a mock test, and add smoke row S-01.
- **Row:** COMBAT-15, item 132 above (What Group). It is the review's S-02 (the drag refused with the guard in place) plus S-01's question, and is not counted again here. The guard shipped with WHG-1, so S-01 as written (*run BEFORE applying C-01*, `WhatGroup/docs/reviews/2026-12-08/03_SMOKE_TESTS.md`) can only be observed on a build without the guard. COMBAT-15 asks you to record it if the client permits the move in combat, which would make the guard only conservative.

### S-EXP-3 and S-EXP-4 — LibKa0s-Export-1.0 copy fidelity (`plan-data/m3-handoff.md`)

`m3-handoff.md`: *Smoke S-EXP-3 and S-EXP-4 (whether pipes and tabs survive the EditBox) still need in-game verification before the release notes promise Markdown or TSV.* Loot History's re-vendor summary puts both inside HIST-57 (`LootHistory/docs/revendor/2026-12-08-v1.129.0/05_SUMMARY.md`). Run them on both clients. If tabs do not survive, TSV is dropped from `Export.FORMATS` in a later minor, not worked around (`inputs/issue-LK-122.md`, Risks).

#### 154. S-EXP-3 (owner check, part of HIST-57, item 67)

- **Owed by:** ISS-LK122 (LibKa0s-Export-1.0), adopted by RV-LootHistory
- **Do:** Loot History → Insights → **Export** → Format **Markdown** → paste into Discord.
- **Expect:** The table renders, and the `|` separators survive the EditBox and the clipboard as single pipes (no doubled `||`).
- **Result:**

#### 155. S-EXP-4 (owner check, part of HIST-57, item 67)

- **Owed by:** ISS-LK122 (LibKa0s-Export-1.0), adopted by RV-LootHistory
- **Do:** Loot History → History → **Export** → Format **TSV** → paste into a spreadsheet.
- **Expect:** The tabs survive the EditBox: one column per header, the same headers as the CSV, money in its own columns.
- **Result:**
