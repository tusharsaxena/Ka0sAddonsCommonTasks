# Addon polish 2026-12-09: owed in-game smoke checks

Every check below is owed in the live client. The full steps, the expected result and the `Result:` line live in
each addon's own `docs/smoke-tests.md`, under the row ID given. Agents never fill a Result. Tick a box here only
after you have signed off the row in the addon's file. Where a row says "Both", play it on Retail and on WoW
Forever.

## AbsorbTracker

See `AbsorbTracker/docs/smoke-tests.md`.

- [x] PANEL-3: General shows the tabs Master controls / Behavior / Skin. Behavior has the Performance and Simulator headings, and the tooltips use the new wording.
- [x] PANEL-6: Appearance Defaults resets every unit and tab, re-enables a hidden Target bar and leaves the throttle alone. Check the amended Defaults tooltip.
- [x] PANEL-11: after the update and a /reload, General values persist, and /at list shows units.<unit>.enabled under [appearance / <unit>].
- [x] PANEL-12: with the Reset all settings popup open, enter combat and click Yes. Nothing resets and the locked notice appears at most once. Out of combat the reset works.
- [x] LOOK-1: Appearance shows a one-row band (Unit picker plus Enable this unit), then the tabs Size and position / Bar / Text, with no Unit or Link tab.
- [x] LOOK-3: Unit picker, Enable this unit, Link to Player and Copy from Player sit level in four cells in the pinned band (now drawn by the library's Flow group). The band does not move across tabs or units.
- [x] LOOK-17: tab clicks keep the band intact. Untick Enable this unit, press Defaults, and it ticks itself again.
- [x] LOOK-22: Size and position has the Position heading, X/Y offsets and the Reset unit position button, and the sliders move the bar live.
- [x] LOOK-23: dragging a bar updates its sliders. Reset unit position moves back only that bar. Check the new reset and Defaults tooltip text.
- [x] LOOK-24: a linked Focus shows no Position rows but can still be dragged. /at set/get/reset units.focus.position.y works.
- [x] BAR-26: the X tooltip on a strip says "Re-enable it with Enable this unit on the Appearance page, or with /at toggle focus.", and the bar comes back with its settings.
- [x] SIM-1 (rewritten, sign-off cleared): the window title reads "Absorb Tracker - SIM". The fight starts at 60% of max health, drains to 10%, jumps to 125% (bar full), then breaks to 0.
- [x] SIM-9: start a sim with the bars locked and attack a dummy. It stops with "Simulation stopped: combat started." and the bars show live shields. Repeat with the bars unlocked: same line, then the re-lock.
- [x] SIM-10: bars locked, visibility Only in combat or Never, no target. /at sim shows Player, Target and Focus while it runs and hides them on stop. A disabled Focus stays hidden.
- [x] SIM-11: step values follow your own max health (60%, 48% and so on), the 125% step fills the bar, and a low-level character gets its own scale.
- [x] DIAG-57: /at diagnostics shows [Sim] session=idle. During drain step 2/5 it shows running, panel shown, hold armed and scale equal to max health. The report does not disturb the sim.
- [x] LOOK-19 and SKIN-8 (owed by the re-vendor): re-run after the PageHeader Flow change. Their October passes stand, but the re-vendor marks them owed.
- [x] BAR-13: the way-back wording changed. The placement clause (AD-92-AT / BAR-17) is still open from before.

## AuraMaster

See `AuraMaster/docs/smoke-tests.md`.

- [x] PANEL-2: the General strip reads Master controls / Presets / Spell categories / Dispel colors / Skin. Master controls ends with Test mode, then Hide Blizzard buffs and debuffs, then the resets.
- [x] PANEL-5: Containers > General has Enable this container alone and unheaded, then "Name and what it shows" (Name, Unit, Aura type, Style).
- [x] SETLAYOUT-1: the General strip as rewritten. The Hide Blizzard rows sit in Master controls, still hide their frames out of combat, and keep their values across /reload.
- [x] SETLAYOUT-2: the Containers General tab reads Enable alone, then "Name and what it shows", then Duplicate and Delete. /reload changes nothing.
- [x] SETLAYOUT-5: the Bar style strip is Bar, Name text, Time text, Stack text, Icon, Pandemic. Bar holds Size, Fill, Background, Border and Spark. Edits survive /reload.
- [x] SETLAYOUT-10: Layout > Label (Show, Font, Placement). Icon style > Border has no heading, the Text style strip has Text, the Dispel colors bullet says "(Text style > Text)", and the first-run footer fits on one line.
- [x] COMBAT-8: each of the settings confirmations, left open into combat, does nothing on Yes and prints one gray locked line. The slash verbs keep their own rules. Both.
- [x] CONT-38: /am test full draws 16 per container, respects Max auras and wraps by Per line, and shows a 12-stack and a two-hour timer. /am test brings back the usual five. Retail, then Forever.
- [x] STYLE-32: with Highlight the pandemic window on, only the running-out sample shows the highlight, it follows the color, and it goes away when unticked. Retail, then Forever.
- [x] FOREVER-16: on Forever, /am test samples are Forever spells with real icons. Dispel border draws each type's edge (write down the Bleed edge color). The Text preview reads Lightning Shield.
- [x] DEGRADED-2: with libs/LibKa0s renamed aside, /am test draws a small TEST above each top-of-chain container's samples, not over any of them, and /am test off clears it. Retail, then Forever.
- [x] No row of its own: the Layout Position and growth tab and the Text General tab open with no error, and the Growth and Text template headings sit where they did (after the stray-row fix).

## BankLedger

See `BankLedger/docs/smoke-tests.md`.

- [x] PANEL-6: Capture shows the Items and gold heading first (Record items, Minimum quality / Record gold), then Banks to record. Minimum quality lists six colored qualities.
- [x] PANEL-36: with a settings confirmation open (Purge history, Clear all, Reset all settings), enter combat and press Yes. Nothing happens and the library's lock line prints once. A typed /bl purge still runs.
- [x] LEDG-22: the test-mode sample reads like a real bank: every class, qualities 0 to 5, one Artifact and one Heirloom row on Retail.
- [x] LEDG-23: right-click a sample row. All four menu entries are grayed out, including Link to chat.
- [x] LEDG-58: /bl sim start bank shows a cyan strip under the title bar reading "SIM: Personal bank. Nothing here is saved. /bl sim stop ends it."
- [x] LEDG-70: group the sample by Character. Thirteen Sample/Mock characters, one per class, and the same thirteen after /reload.
- [x] LEDG-75 (Both): test mode, session preview and the empty-bag sim name real items of that client, and Wowhead links open the right item.
- [x] LEDG-76: sort the sample by Qty descending. The near-cap gold rows are cut short in the cell, while the tooltip and the Insights cards show the full amount.
- [x] SESS-19: /bl session preview has the amber SAMPLE strip under the title bar, and the strip goes on toggle, on right-click end and on a real bank visit.
- [x] SESS-20: after resetting position, /bl session shows 16 rows that overflow the default height and scroll cleanly.
- [x] SIM-1: full bank sim from start to stop, with the cyan SIM strip, the panel titled "Ka0s Bank Ledger - SIM", three rows, and real history untouched.
- [x] SIM-15: the Master controls Sim mode box behaves exactly like /bl sim (closing the panel from the launcher).
- [x] SIM-16: the Sim mode box follows the panel. During a run, closing the ledger window or pressing Escape leaves the panel up.
- [x] SIM-17: every start (start, restart, bare /bl sim, the box, the menu) shows the step panel.
- [x] SIM-18: no close button and no Escape on the panel while a session runs. Once idle the close button is back and Escape works.
- [x] FOREVER-4: on WoW Forever, the sample has Character and Guild Bank rows only, all nine classic classes and classic capitals, and the session preview matches.

## CombatTrail

See `CombatTrail/docs/smoke-tests.md`. Also fill in the three new feat/2026-12-09-addon-polish sign-off log rows
(settings rework, test-sim re-look, LibKa0s v1.130.0 re-vendor).

- [x] SM-CT-S18 (Both): open every settings page. The new tab strips and subsection headings match the 2026-12-09 layout, Lock the lanes is on Lanes > General > Both lanes, Show DPS HUD in combat is on DPS HUD > Behavior, and every row kept its value.
- [x] SM-CT-S19: leave the Reset all settings / Purge history / Reset lane popups open, pull a dummy and click Yes in combat. Nothing changes and the library's single "settings are locked during combat" line shows. /ct resetall still resets in combat.
- [x] SM-CT-S20: Reset all settings during /ct test ends test mode. During a sim, /ct set general.testMode false leaves the sim playing.
- [x] SM-CT-M10 (Both): the Player lane wears the amber (test) or cyan (sim) strip on its top edge. A docked Pet lane wears none, a free one wears its own, and the strip flips under the lane near the screen top.
- [x] SM-CT-M11 (Both): the detached Combat Sequence window wears the test or sim strip under its title bar, or on its top edge when the title bar is hidden.
- [x] SM-CT-M12 (Both): the sim refuses in test mode, in a group and in an instance, each with one chat line. Test mode refuses while a sim runs.
- [x] SM-CT-M13 (Forever): sample fights are Molten Core, Stratholme, Winterspring and Warsong Gulch, with no Midnight names. /ct sim first fights Ragnaros.
- [x] SM-CT-M14 (Both): the sample Combat Sequence shows a DEBUFF row on you (Recently Bandaged). Retail: race-died ends with your death line.
- [x] SM-CT-M15 (Both): the sample fight's Loadout shows talents (Retail: Single target, Dark Ranger, with View Talents grayed; Forever: Hunter 31/20/0), never Not recorded.
- [x] SM-CT-M16 (Retail): the sample gear, trinket and potion draw names and icons. They are still TWW S1 items until the release re-look.
- [x] SM-CT-M17 (Forever): every sample gear slot and the trinket draw a name and icon (16939, 16942, 16938, 19991 from the item cache).
- [x] SM-CT-M18: the test toast and test race toast read "TEST · New best:", sim toasts read "SIM · New best:", and a real new best is untagged.
- [x] SM-CT-RM102 (Retail): /ct test race idle shows the Race window idle body on the sample dummy, and Arm Race is grayed with the sample-race line.
- [x] SM-CT-RM103 (Retail): in test mode NEW BEST carries a small TEST line. Every sim countdown number, STOP, NEW BEST and FAILED carries SIM. A real race carries no tag.
- [x] SM-CT-M1 (amended): /ct test lanes show one interrupted cast, and the 200-character sample note is cut with an ellipsis in the Note cell, with the full note in its tooltip.
- [x] SM-CT-M6 and SM-CT-M9 (amended): Forever sample names read First Surname with no realm. Retail names stay one word.
- [x] SM-CT-M5 (amended, Forever): run /ct test, then /ct test off and /ct sim. No "Unknown spell" row.
- [x] SM-CT-H8, SM-CT-R26, SM-CT-RM94, SM-CT-RM46 (amended): /ct sim newbest (or the race scenarios) started only after /ct test is turned off. Strip placement as before.
- [x] Step paths updated, sign-offs kept (re-check only the new location): SM-CT-N27, LG14, LG27, SQ1, S9, S13, S16, RM7, RM22, RM48, RM82, RM86, RM100, R4-CT-SM8, R4-CT-SM9.

## ConsumableMaster

See `ConsumableMaster/docs/smoke-tests.md`. PANEL-33, BAR-36 and PRIO-32 keep their earlier pass but now carry
amendment notes with the reworded tooltips, so a quick re-read is worthwhile.

- [x] PANEL-24: the Macros page opens with a one-row Empty macro icon band (preview, Choose icon..., Reset icon) above a 16-tab strip, both staying put while the body scrolls.
- [x] PANEL-37: hover each page's top-right Defaults. The tooltip says exactly what that page resets and what it keeps.
- [x] MACRO-24: the Empty macro icon row in the Macros band picks what an empty macro shows (cooking pot on Retail, note on Forever), with Reset icon grayed until changed.
- [x] PRIO-16: Reset category... resets one tab. The Macros page Defaults asks first, then restores every tab (lists, AIO order, icon) and keeps discovered items and stat priorities. In combat, Yes shows the gray notice.
- [x] PRIO-35: in combat, Reset category... and Reset all priorities... open no popup and print the gray combat notice once.
- [x] BAR-1: Macro Bar shows seven tabs in order: General, Layout, Bar appearance, Button appearance, Text, Flyout, Buttons (no Labels tab).
- [x] BAR-3: General opens on Enable macro bar alone, then Visibility holding Combat visibility/Fade, Bar/Faded opacity, and Show tooltips on its last line.
- [x] BAR-13: the Text tab reads Content, Position and Font headings, with the canonical Font size label and Background color naming.
- [x] BAR-48: with Show tooltips off, moving across bar slots leaves the world unit tooltip to fade on its own (step paths updated).
- [x] BAR-50: Border rows and Show tooltips/Show stack count mention the flyout. Flyout and Text rows show their Needs tails. Location strings read Page > Tab.
- [x] BAR-51: lock, set General visibility to Never so the bar hides, then /cm unlock shows the bar with its wash and strip, and /cm lock hides it again.
- [x] BAR-52: with Show GCD swipe off, no GCD flash appears over slots. A potion's cooldown swipe runs with its last second hidden and no sparkle.
- [x] BAR-53: a stack of 1000+ at Button size 16 shows its count in full or clipped by the client font, never drawn over a neighbor.
- [x] FOREVER-27: on WoW Forever, /cm unlock shows the wash and draggable strip. /cm skin unlocks behind the picker with the eye lit, and pressing the eye relocks.

## DropWatcher

See `DropWatcher/docs/smoke-tests.md`.

- [x] LAYOUT-1 (rewritten, Both): General's tabs (no Role tab on Forever), Situations' Opening and closing and Tracking headings, Kinds, Retention's storage readout with Purge history... under it, the Drops table and Show only headings, the compact-run tooltip, and on Forever Role under Comparison > Scoring surviving that page's Defaults.
- [x] HIST-6: Drops > Retention shows Keep history for, then the "N groups, M drops · kept for 30 days" line, then Purge history... on its own line. Its confirmation empties History and the line drops to 0 with the page still open. In test mode it clears only the samples.
- [x] PANEL-13: in combat, Reset all settings, Defaults and Purge history... open no popup and print one gray line. A confirmation left open into combat does nothing on Yes. /dw resetall still works in combat.
- [x] STATE-13: /dw test shows 39 drops. The sixth boss adds Lockbox, Container, Reagent and Item rows with no verdict, no Ask, no glow and no toast.
- [x] STATE-14: Reset all settings ends test mode (samples, TEST strip and checkbox all go). Test mode turned on by the skin picker preview ends when the picker closes.
- [x] TOAST-10: during /dw sim start raid, each simulated upgrade toast carries the cyan SIM strip (it flips under the toast near the screen's top, and stacked toasts don't cover it). No amber TEST strip.
- [x] SIM-28: while a sim runs the step panel has no close mark and Escape does nothing. Once stopped the close mark returns. /dw sim panel, the Sim mode box and the launcher entry open and close it.
- [x] SIM-20 (pass mark cleared): the Sim mode box and panel toggle, checked through /dw sim panel, since the close mark and Escape now work only on an idle panel.
- [x] SIM-27 (amended the same way): the Master controls Sim box unticks on /dw sim panel.
- [x] SKIN-37 (pass mark cleared): the step panel's title band shows no close mark while a session runs.

## ItemSearch

See `ItemSearch/docs/smoke-tests.md`. ItemSearch is Forever-only.

- [x] PANEL-1: the Item Search page tabs read Item tooltip, Contents, Badge, Item Search window, Waypoints. No heading repeats its tab's name. Waypoint pins comes before Waypoints, and its tooltip ends with the "Needs Enable the Item Search window..." tail.
- [x] IS-27: with no TomTom and Waypoints set to Automatic, Arrow look, Arrow text and Arrow position hide. Map pins (Waypoint pins, then Waypoints) stays. Picking Item Search's arrow brings them back.
- [x] IS-39: the Waypoints tooltip says "Now: TomTom." / "Now: Item Search's arrow." just before its closing "Needs Waypoint pins."
- [x] IS-40: Section order's help clears the drag list, now reached at Settings > Item Search > Contents.
- [x] WINDOW-3: /is test shows eleven sample items (the list scrolls; gray, white, green and blue names), the verdict panel headed "You have 12", and a Drops from pin that sets a waypoint in Elwynn Forest.
- [x] WINDOW-7: in test mode the badges read Keep (Light Leather), Hold (Tough Jerky), Auction (Greater Shadow Protection Potion), Vendor (Ruined Pelt) and Toss (Broken Fang), the same on a character with professions and Auctionator. No blank icons.
- [x] WINDOW-8: in test mode check Light Leather's Skinned from and Quests roles, Mild Spices' other-faction vendor with its red Faction cell, Tigerseye's Rare/Rare Elite drops and Mithril Deposit, the Shard's container, crate and fishing sources, and Broken Fang's Boss drop.
- [x] PANEL-3: with test mode on, Reset all settings ends test mode. The re-armed skin picker previews in test mode, and closing it leaves test mode off and the window hidden.
- [x] COMBAT-2: pressing Yes on Reset all settings in combat prints one "locked during combat" notice and no reset line, and Master scale keeps 1.5.

## KickCD

See `KickCD/docs/smoke-tests.md`.

- [x] PANEL-31: General shows three tabs in the order Master controls, Simulator, Skin, and the Defaults tooltip names both the Master controls and Simulator tabs.
- [x] PANEL-34: the cast bar's Interruptible and Non-interruptible tabs run Fill, Spell name, Background, Border, and the Show spell name tooltip says where the spell name's color is set.
- [x] PANEL-35: the Text label > Font color row reads Font color, and the tooltip on its Use the skin's color box names Font color.
- [x] PANEL-40: on the Spells page the spec picker sits over the Add a spell box with the same gap, the status line shows under the box, and switching spec re-renders once with no doubled controls.
- [x] COMBAT-12: open Reset all settings or the Spells Defaults popup, pull a dummy, click Yes. Nothing resets and one gray locked-in-combat line prints. Out of combat both popups still work.
- [x] SIM-11 (amendment): in `miss`, after the shield goes back up the bar takes the uninterruptible colors, the next kick prints the uninterruptible line, and the cast runs on to its completion step. The Non-interruptible Bar color tooltip names `/kcd sim start miss` and the Interruptible one does not.
- [x] SIM-13 (amendment; the 2026-10-31 pass is withdrawn): while a session runs the step panel's settings mark sits in the close mark's corner, and after `/kcd sim stop` the close mark is back, with the two marks not overlapping.
- [x] SIM-24: during a session, `/kcd spells reset`, `/kcd spells resetall` and the Spells Defaults Yes each print the line telling you to end the simulation first, reset nothing, and leave the session running. After `/kcd sim stop` all three reset normally.
- [x] SIM-25: in `boss`, at the "cast is pushed back" step the bar's fill steps back and the time text grows by a second. The kick still ends the cast, and at a 4-second step delay the cast is still on the bar when the kick lands.
- [x] Unsigned from before this run: SIM-10, SIM-12, SIM-15 (step path changed this run), SIM-16 and SIM-19 not run; the SIM-14 amendment and SIM-20 pending; SIM-21 to SIM-23 blank.

## LootHistory

See `LootHistory/docs/smoke-tests.md`.

- [x] TIP-6 (rewritten): Tooltip > General shows the lead switch, then Lines and Display, each heading once, and each switch still works.
- [x] TOAST-23: the hover tooltip still works, and Behavior's six feed rows now draw under the On screen heading, not under Highlights and sounds.
- [x] FARM-24: Farm > General shows three headings, each once: Session, Farm panel and Instances. The Instances switches work.
- [x] TOAST-4 (step path amended, Result blank): toasts are read before the capture filters, using the renamed Minimum toast quality (Behavior > Details) as the feed's own floor.
- [x] TOAST-15 (amended, Result blank): hiding Blizzard's alerts, where the step path now says the alert row is on the General tab.
- [x] TM-5 (read on each client): in test mode, the sample hovers show the sample tooltip and not a real game item, History and Insights show currency and gold rows, and the farm zones and subzones are ones your client has. Check each subzone name first (see OWNER_CHECKS.md).
- [x] COMBAT-9: accepting a settings confirmation (reset or purge) in combat is refused.
- [x] TIP-26: the `/lh tooltip test` placeholder shows the effect of each setting: a Warband line on Retail (none on Forever), an old-count age, and every container icon.
- [x] TOAST-38: `/lh toast test edge` shows a reputation loss, a level-up and two caps.
- [x] SIM-17: the new craft scenario (gather, craft, and on Retail mill and prospect), the vendor buyback, and the loot scenario's new loss, level-up and removal steps all record with the right sources.
- [x] SIM-18: the sim step panel stays pinned while a session runs and goes back to the idle panel after it ends.
- [x] FOREVER-25: on WoW Forever the XP toast sample shows a level of 60 or lower.

## MultiMeters

See `MultiMeters/docs/smoke-tests.md`. MultiMeters is Retail-only.

- [x] PANEL-62: walk the reworked panel. Check the Meter data heading, the General Defaults tooltip against what the button actually does (all windows unlock, Test and Sim mode end, the minimap button stays hidden), the Text and Column list tab names, the Size/Position/Layer and Font headings, the new unit labels, and that every setting keeps its value.
- [x] PANEL-63: open Delete window or Reset all settings out of combat, press Yes mid-pull. Nothing happens and one gray locked line prints. Also check /mm resetall typed mid-pull. Both still work out of combat.
- [x] WIN-61: in test mode the segment picker offers only Current and Overall. Real fights and any pinned segment come back when test mode is off.
- [x] GRID-36: in test mode Sampleiron is the last row, and with Maximum rows 5 and Always show yourself on it is pinned into slot 5.
- [x] GRID-37: in test mode with Merge pets off a Mockfang pet row shows. Turning Merge pets on folds it into Samplehunter's Damage.
- [x] GRID-38: in test mode the grid shows bare names, and Export to CSV keeps -Mockrealm on Mockflame, Mockshield, Mockcopper and Samplepalm.
- [x] TIP-42: in test mode, clicking a Deaths cell or a death row prints the cannot-open line and no Blizzard recap frame opens.
- [x] TIP-43: with Show targets on, a Targets section shows in test mode (Arcanotron Custos, Seranel Sunlash, Gemellus) and in a dungeon simulation (trash, then the boss on Overall).
- [x] TIP-44: with Death timestamps set to ago, deaths in test mode and in a simulation read seconds or minutes ago, never hours, months or the future.
- [x] EXPORT-59: in a party in test mode, Print to Chat on Party or Whisper prints [test] lines only and nobody receives anything. Normal sending works again with test mode off.
- [x] SIM-5 (pass cleared by TS-3): /mm sim start dungeon enters Magisters' Terrace, and the segment list shows Trash, then Arcanotron Custos.
- [x] SIM-8 (pass cleared): the zone scenario uses current-season zones (hidden during Leave to Harandar, back in Windrunner Spire), and a mate leaves before the hop while Overall keeps their row.
- [x] SIM-14: the step panel rows read Pull Trash (10 s) / Pull Arcanotron Custos with the new names, and each Pull lasts about 10 s in every scenario.
- [x] SIM-19: /mm sim start contexts runs seven steps, and a window with Arena and Delve unticked hides only on Cage of Carnage and The Shadow Enclave. Diagnostics shows resolved=delve.
- [x] SIM-20: every sample spell shows a name and icon in test mode and in the raid simulation, with no #id, question-mark icon or Unknown spell.
- [x] STATE-12: the ten test-mode placeholders are the expected names (Sampleiron marked as you), in a stable order across reloads.

## OutfitterReborn

See `OutfitterReborn/docs/smoke-tests.md`. Also open every settings page once, so LibKa0s OptionsFlow 4 can
report stray rows.

- [x] S2 (rewritten, new sign-off): General shows the tabs Master controls, Behavior, Skin, Keybindings. Behavior shows Tooltips (2 rows), then Outfit changes (4 rows), then Delete all outfits last.
- [x] R3W1 (rewritten, new sign-off): Outfit Window page. Character sheet shows Outfit window (3 rows), then Item flyouts (click-to-open, then flyout arrows). The flyout tooltips say the two work separately, and the Defaults tooltip mentions click-to-open.
- [x] RB3 (path amended): Worn outfit highlight, now at Outfit Bar > Icons > Size and highlight. Each value draws the right mark or border. Opacity in combat and both Reset position buttons still work.
- [x] R3S4 (path amended): Character sheet rows behave as before, with the flyout-arrows switch now under Item flyouts.
- [x] RT1 (count amended): /or test shows seven samples, including the dimmed lightning with (Disabled) and the banked color with a colored shirt glyph.
- [x] TSM-OR-1: in /or test, each Worn outfit highlight value marks only Test Outfit 1 on the bar, and clicking it equips nothing.
- [x] TSM-OR-2: in /or test, Test Outfit 6 shows a dimmed lightning and (Disabled) in the skin's disabled color.
- [x] TSM-OR-3: in /or test, Test Outfit 7's name is in the banked color and repaints when the skin changes.
- [x] TSM-OR-4 (Forever): in /or test, Test Outfit 3 shows the default chest icon on the bar and the window, never a blank or question mark.
- [x] TSM-OR-5: in /or test, Test Outfit 7 shows a light-blue shirt glyph, whole on the window row and colored on the bar. Note whether the bar crops its edges.
- [x] SM-RV130-OR-1: with General visibility set to Never, and again to In combat, ticking Test mode shows the bar with its samples and lets you drag it. Unticking it under Never hides the bar again.
- [x] SM-RV130-OR-2: leave the Reset all settings popup (or the Delete all outfits popup) open, enter combat, click accept. Nothing changes, and chat shows the gray refusal.
- [x] SM-RV130-OR-3: Outfit Bar > Labels (Grouped). The Font, skin color and skin shadow tooltips end "Needs Show category labels.", and the rows dim when labels are off (the swatch excepted).

## PanelMaster

See `PanelMaster/docs/smoke-tests.md`. PANEL-9 and PANEL-37 had passed earlier and now need a new sign-off.

- [x] FRAME-34 (Both): on a fresh profile, unlock via /pm unlock, Lock frame, the launcher and the skin picker's eye. Each unlock prints the "No panels yet - make one with /pm new <name>" line once, never on a lock, never when the picker opens by itself, and not once a panel exists.
- [x] FRAME-35: with General visibility set to never, /pm unlock shows every panel with outline and name, and each drags. /pm lock hides them all again.
- [x] FRAME-36: while unlocked, untick Show names while unlocked and the names go but the outlines stay. Tick it and the names return on the right panels.
- [x] FRAME-37: a 30-letter name and "Übersicht" on 8x8 panels read clearly and centered when unlocked, with no ? or mojibake.
- [x] PANEL-9: Defaults on General shows the same tooltip as Master controls > Reset all settings. Defaults on Panels reads "Delete every panel. This cannot be undone."
- [x] PANEL-37: the Panels page has five tabs and General has the Panel and Visibility headings with a gap above Reset/Delete. The new tooltip endings (Master scale/opacity multipliers, "Needs Fade unless hovered.", "Panels > Size and position") are there, and edits survive /reload.
- [x] PANEL-38: Master controls tooltips show Lock frame's library text plus the session/combat note, Enable's stand-down, the Master scale/opacity multiplier notes, Visibility and Debug console with the library sentence only, and Reset position naming the panels. Border and bar tooltips read as before.
- [x] PANEL-39: every editor subsection heading looks like a General page heading and follows skin changes. Switching tabs and panels never doubles, loses or strands a heading.
- [x] PANEL-40: the Panels band shows the Panel picker and New panel box at half width each as the window resizes. Enter in New panel makes and selects the panel and leaves the box empty.
- [x] COMBAT-9: in combat, accepting Delete panel, Reset panel, Panels Defaults or Reset all settings changes nothing, with at most one gray "settings are locked" line per fight. /pm resetall still runs (do it last).

## PartyFrameEnhanced

See `PartyFrameEnhanced/docs/smoke-tests.md`.

- [x] PANEL-12: hover General > Defaults for the new tooltip text. On the three feature pages, Size and position shows a "Position" heading and every pixel row ends in "(px)" (Marker offsets too). Icon side, Target health refresh and the Marker rows end their tooltips with "Needs ...".
- [x] PROFILE-11: open the Reset all settings popup, enter combat and press Yes. It refuses with one gray locked line and keeps your settings. After combat, Yes resets.
- [x] PREV-10 (Retail): unlocked in a party or in free placement, each cast bar shows its own state (cast, channel, can't-interrupt with shield, held interrupt, empowered on your own bar). Each color swatch repaints its bar at once, and Show shield toggles party3's shield.
- [x] PREV-11 (Retail): unlocked with reaction coloring on, the target placeholders read red, yellow, green, and party4 in Hunter green labeled with the sample hunter's name and no realm. The swatches repaint live. Turning reaction off gives your class color while party4 stays Hunter green.
- [x] FOREVER-17: on Forever solo, party1's cast shows the Flash Heal icon, and the target and pet placeholders show skulls. In free placement your own bar is a plain cast (no empower), party2 to party4 show the states, and party4's target name (first name and surname) is cut with an ellipsis inside the frame.
- [x] CAST-9 (amended, already owed): with class color on, only the plain-cast preview bar (party1) and the targets take your class color. The state bars keep their state colors, and party4's target keeps its own class.
- [x] INSTALL-4 (restated for v1.130.0, Result still pending): all twelve declared icons still resolve after the re-vendor.

## PremadeGroupsFilterExtension

See `PremadeGroupsFilterExtension/docs/smoke-tests.md`. Retail-only.

- [x] PANEL-5 (expectation changed): Settings > General > Filters ends at its note line, with no EllesmereUI skin advice under it.
- [x] PANEL-7 (step path moved from Filters): with EllesmereUI loaded and the PGF EllesmereUI skin not installed, the "is not installed" line at the end of the Skin tab sits one row gap above its link box.
- [x] PANEL-8: each Region tags color picker's tooltip ends "Needs Show region tags in the Group Finder.", the pickers are not grayed, and the preview line still updates.
- [x] TEST-1 (2026-11-04 pass cleared): /pgfe test shows the panel alone with the plain title and the amber test strip under it, and works as it does under PGF.
- [x] TEST-5 (2026-11-04 pass cleared): alone, the panel matches the docked look apart from the strip, is taller by the strip, reads "Test mode: ..." when collapsed, and has no strip when docked.
- [x] TEST-7: the amber strip sits under the title band in each skin and hides with the body when collapsed (the title then reads "Test mode:"). Right-click > End test mode unticks the Test mode box. No strip shows when docked.
- [x] COMBAT-4: accepting the Reset all popup in combat prints one "settings are locked during combat" line and resets nothing. Out of combat it resets. /pgfe resetall in combat still resets.
- [x] APPLY-31: each portal's Region tags preview line ends with a "?" in the unknown-realm color, which follows a skin change and matches SKIN-46's listing "?".
- [x] SKIN-28: keeps its 2026-10-30 pass, signed when the line was on Filters. Re-check it at its new place, the end of the Skin tab.

## PrettyChat

See `PrettyChat/docs/smoke-tests.md`.

- [x] PANEL-7 (amended, new sign-off): General > Master controls shows the "Test messages" and "Reset all settings" buttons on one row, with no bare "Test" button.
- [x] PANEL-10 (amended): the Categories footnote reads "(General > Master controls)". The Enable Loot, Rewrite this message and New tooltips end with their "Needs ..." notes.
- [x] RESET-3 (amended): the Categories Defaults popup and tooltip use the new wording that lists everything reset and still warns that edits are discarded. The reset still covers every tab.
- [x] TEST-8 (Retail): set LOOT_ITEM_SELF New to `|cff00ff00+ %s and more`. The Preview shows Sample in uncommon green and "and more" not green, and a real loot line agrees about the color after the link.
- [x] RESET-14: open Reset all (and separately Categories Defaults), enter combat, click Yes. Nothing resets, and a single gray "settings are locked during combat" line prints. Out of combat the reset works.
- [x] RV-130: clean /reload on LibKa0s v1.130.0. Open General, all eight Categories tabs and Profiles. No Lua error or OptionsFlow error report on any page.
- [x] FOREVER-15: TEST-8 on the Forever client. The Preview and the live loot line agree about the color after the %s slot.
- [x] FOREVER-16: on a fresh Forever profile, the first-run skin picker opens the debug console with the /pc test sample (no report header, no chat pointer). The eye button hides and shows it without writing a second sample, and Apply closes the console.

## QuickComms

See `QuickComms/docs/smoke-tests.md`.

- [x] LAYOUT-1: General > Behavior shows only the Sending and Pads and dials headings, with Role under Pads and dials and no Your role heading. The Defaults tooltip is unchanged.
- [x] LAYOUT-4: the Dial strip reads General, Groups, Layout and animation, Wheel, Paging, Text, Icons, Ring map on one row. Each tab's headings are as listed. Defaults resets those tabs and keeps name, groups, position and key.
- [x] LAYOUT-8 (Both): Pad > Layout has a Shape and size heading. The Pad Defaults tooltip follows strip order. Auto-thank shows General and Filter tabs (Where, then Casters and buffs). The two rewritten tooltips read correctly, and /qc get still reads the old values.
- [x] DIAL-44: /qc test puts an amber TEST MODE strip above dial 1, as wide as the disc and ignoring clicks. It flips under near the top of the screen and keeps its width at radius 180 and 70. Nothing on the hub.
- [x] DIAL-45: with Dial glow set to After sending, clicking a test or preview wedge flashes and glows only that wedge, the dial stays open, and nothing is sent.
- [x] DIAL-46: Preview as > Arathi Basin shows an amber "PREVIEW: BG - Arathi Basin" strip on dial 1 (and "PREVIEW: Arena" for Arena). The edit preview shows the group name. No PREVIEW on the hub. The strip goes away at End preview.
- [x] PAD-29: with pad glow set to After sending, clicking a placeholder in test mode, or a previewed button, flashes and glows only that button, prints the echo, sends nothing and leaves no spam-guard dim.
- [x] FOREVER-28: on Forever, /qc test shows four test groups with no Arena callouts and no blank icons, the pad strip reads "Comms Pad  TEST MODE", dial 1 shows the amber strip and pages on group 4, and the sample toast appears. Combat ends it.
- [x] COMBAT-2: accepting a Delete group or Reset all confirmation in combat does nothing and shows the locked notice once. Delete pad opens no confirmation in combat. /qc resetall keeps its own rule.
- [x] THANK-14: the /qc test sample toast leads with a green TEST tag. A real stranger's toast has none.
- [x] DIAL-9 (lost its pass mark): test mode's marker is the amber strip above the dial, not TEST MODE on the hub.
- [x] DIAL-29 (lost its pass mark): the hub styles still show the stale hint, LOCKDOWN and PREVIEW labels in place, with test mode's marker now the strip.
- [x] PREVIEW-9 (lost its pass mark): previews look like live, with the dial's preview marker now the amber strip and the pad strip still reading PREVIEW.
- [x] LAYOUT-2 / EDIT-27: re-check the Groups band half, now drawn by the library's PageHeader Flow layout (noted owed in the summary paragraph; the rows themselves were not edited).

## RangeMaster

See `RangeMaster/docs/smoke-tests.md`. Play on both clients where the row says so.

- [x] PANEL-3: hover General's Defaults and check the tooltip says it is a page reset that keeps the minimap button, containers, band sets and profiles. Then Defaults resets scale and keeps the minimap button hidden.
- [x] DRAW-7: fixed colors follow the skin, with the caption reached via Display > Text > Caption > Show caption.
- [x] CONT-1: a new container's General tab shows Enable alone, then the Name and what it tracks, Visibility and Sounds headings, then the acts.
- [x] CONT-2: the rail reads only General and Display. Sounds (rows plus the note above Duplicate container) disappears for All nameplates and comes back after.
- [x] CONT-5: Display's Defaults resets only Display tabs. General's Defaults also resets a Visibility row, for that container only.
- [x] CONT-7: the Dot tab shows Shape and size, Style tiles and Color. Style disappears for Bar or Spell icon and comes back for art shapes. Style still shows with Show dot off.
- [x] CONT-9: the Text tab has Show band label alone, Font with Uppercase last, then Caption and Caption font. The caption shows, follows renames and hides.
- [x] CONT-10: caption styling (font, color from Fixed, Band or Class) applies live. Copy settings from keeps the destination's own Caption text.
- [x] CONT-11: one line, Align and Band span at their new locations (Number > Reading, Layout > Arrangement and Size and opacity). The join tooltip ends with the Needs tail. Width and Height show only for Fixed size.
- [x] CONT-12: skin companion rows on Number, Text and Caption font, Frame and Dot.
- [x] PRESET-6: no note sits flush. The Sounds note has a gap above Duplicate container.
- [x] VIS-1: Show Only in combat / Only out of combat hides and shows at the pull with no ADDON_ACTION_BLOCKED (rows now under General > Visibility).
- [x] VIS-2: Reaction Hostile only shows on enemies, hides on friendlies, and shows when a duel starts.
- [x] VIS-3: out-of-combat opacity, General visibility Never and In combat, Master opacity and scale.
- [x] MODES-4: Test mode ends at the pull. Separately, Sim mode ends at the pull.
- [x] MODES-9: the idle Sim panel has a close mark and Escape closes it (unticking the box). While a sweep runs there is no close mark and Escape does nothing.
- [x] MODES-10: with Test mode on, /rm sim, the box, the launcher and /rm sim start sweep each refuse with one gray line and nothing starts.
- [x] MODES-11: in a party, and inside a dungeon entrance, Sim refuses with one gray line. Test mode still starts.
- [x] MODES-12 (worth a re-run after v1.130.0): /rm sim panel ticks the Sim mode box and the launcher entry. Unticking closes the panel. Escape on the idle panel now unticks the box.
- [x] MODES-13: the sweep shows Target at 7 yd out and back and draws DEAD (Forever Hunter) or CLOSE (Warrior).
- [x] MODES-14: the sweep's last step, Range unknown, shows the gray ? on every container and dims the chips with no chime, then live range returns.
- [x] COMBAT-2: Yes clicked in combat on Delete container, Delete band set, Reset all settings or Apply preset does nothing, shows one gray notice per combat and closes the popup. The slash verbs' Yes still acts.
- [x] BANDS-18: the re-vendor moved the Band sets header to the library's Flow group. Its 2026-11-25 pass was left in place. Re-check the header on first open and after New, Duplicate, Copy bands from and Delete.

## CharacterLedger

See `CharacterLedger/docs/smoke-tests.md`. CharacterLedger is Forever-only.

- [x] SM-SR-1: the Settings sidebar shows 9 pages (no Skills or Tooltips). Layout's 8 tabs sit on one line, each window tab has its own subsections, Block width reads (px), dragging on All windows reorders the window, and the Defaults tooltip lists everything.
- [x] SM-SR-2: on Bars > Main window tooltip > Size, check the 4 sliders. On Bars > LDB tooltip in the Main window style, Size shows only the note. In Classic the 4 sliders show. Check the per-tab Thresholds labels, and that Defaults resets the moved rows.
- [x] SM-SR-3: Broker > Tooltip opens on Style and size. The other style's rows are hidden, not dimmed, and the three tree switches are merged into one subsection.
- [x] SM-SR-4: Alerts > Alerts has 4 headings. Play a sound names the 3 toasts, Play a sound on skill up ends "Needs Skill-up alert.", and each Muted weapons row ends "Needs Weapon skill alert. (Alerts > Alerts)".
- [x] SM-TS-1: with test mode on, Reset all settings and closing the skin picker removes the strip. With a sim session running, the session and its panel end too.
- [x] SM-TS-2: in test mode, detached and merged windows show the amber strip, including with Title band set to On hover or Never, with no overlap.
- [x] SM-TS-3: during the fishing trip, detached and merged windows show only the cyan sim strip, and it clears when the session stops.
- [x] SM-TS-4: in the test Currencies window, Honor Points shows an icon and 1,200 / 25,000. Compare with the Forever Currency tab.
- [x] SM-TS-5: note where Darkmoon Faire, Bloodsail Buccaneers and the five statistics are listed, and compare with /cl test (answers probe P12).
- [x] SM-TS-6: with the secondary block's At cap filter in test mode, First Aid shows 150/150 with a full bar.
- [x] SM-TS-7: in test mode, Skinning shows a +5 permanent segment and its tooltip names Enchant Gloves - Skinning.
- [x] SM-TS-8: the test Reputations window shows a red Hostile Bloodsail bar, an Exalted Gnomeregan bar, and a Steamwheedle header with its own bar.
- [x] SM-TS-9: the test Currencies window shows Tarnished Undermine Real at 165 / 165 with a full bar.
- [x] SM-TS-10: /cl test empty shows each window's empty line, an empty Journal Log and Alts tab, no pins and no toasts. /cl test bogus prints usage.
- [x] SM-LG-1: Copy settings and Reset all settings popups clicked in combat do nothing and print the library's gray notice once. /cl reset in combat still resets.
- [x] SM-LG-2: test toast titles start "TEST ·" with no strip on the stack. The sim Cooking cap toast starts "SIM ·", and a real skill-up toast has no tag.
- [x] SM-LG-3: the sample arrow has exactly one amber strip, and it leaves with the sample (Clear waypoint, or test mode off).
- [x] SM-STD-1: with Classic picked, Bars > LDB tooltip > Content shows a note naming the hidden rows and where the style is set. With Main window picked, that note goes and the rows return.
- [x] SM-FB-4 (rewritten): Trainers and Waypoints has a Trainer popup subsection (Show all trainers alone on its line), Map pin and chat, then the Arrow, Arrow text and Arrow position subsections. No row is unheaded.
- [x] SM-WIN-5 (SMW-04, rewritten): Layout has one tab per window. Changing the Character Stats width and strata affects only that window, and each corner grip writes to its own window's size.
- [x] SM-PIN-5 (amended SF-2): Broker > Pins uses drag handles. Dragging stops at the feed's end, and no other feed's pins change.
- [x] SM-PIN-6 (amended TS-14): the test Professions feed shows three pins: Fishing, Leatherworking, Skinning.
- [x] SM-PRE-1 (amended TS-7/8): Bloodsail and Darkmoon Faire appear before the headers, Honor Points reads 1,200 / 25,000, Tarnished Undermine Real reads 165 / 165, and Statistics lists Character, Combat, Kills, Deaths.
- [x] SM-PRE-2 (amended): the test Currencies feed pin reads "Honor Points 1,200 / 25,000".
- [x] SM-PRE-3 (amended TS-17): the fishing trip's last 3 steps take Stormwind into Revered, Honor Points +150, and Tarnished Undermine Real to its 165 cap.
- [x] SM-FB2-1 (amended TS-6): untick and re-tick Sim mode (the panel has no close mark), then /cl sim restart runs a fresh session.

## TradeCraft

See `TradeCraft/docs/smoke-tests.md`. TradeCraft is Forever-only. BAR-18, BAR-22, BAR-29 and TEST-3 explicitly owe
a new sign-off. Also open each settings page once, as the OptionsFlow 4 stray-row report asks.

- [x] BAR-18: the Mats bar page shows five tabs (General first, with Show the mats bar, then Visibility). Rows carry units, the Needs tail shows when the bar is off, and the Defaults tooltip names the lists. Grid layout hides the Flyout block and Bar layout brings it back, with Scale drawn once.
- [x] BAR-22: Visibility rows on Mats bar > General work. Faded opacity dims until hovered, When the bar shows On hover and Out of combat only behave correctly, Combat opacity dims in fights, and the Faded opacity tooltip ends with the Master opacity tail.
- [x] BAR-29: Mats bar Defaults opens a Yes/No popup naming the lists. No keeps everything, Yes resets, and Yes pressed in combat refuses with a gray line. Other pages still reset on the click.
- [x] BAR-5: the smallest Icon size (px) keeps each label on one line (wording now carries the unit).
- [x] BAR-19, BAR-20, BAR-21: grow, wrap and flyout rows, and the color and border rows, still behave under their renamed unit labels (Buttons before wrap (0 = never), Padding (px), Flyout scale (%), Gap from the bar (px), Close after leaving (seconds), Border thickness, Icon zoom (%)).
- [x] BAR-23: the Only my Always show list hint now reads "on Mats bar > Items." with nothing cut off or overlapping.
- [x] TEST-1: the sample bar follows the Order tab, Herb's flyout holds eight mats with Stranglekelp grayed, Cloth's 1216 fits at the smallest icon size, and quality edges show. The toast previews once. Copper Ore and Copper Bar tooltips show gathered and crafted samples, and each reagent card lists its own sources.
- [x] TEST-2: /tc test opens the shopping window on the sample row under an amber band, not beside a vendor. Buy, Later and the row buttons do nothing, and turning test mode off restores your own list.
- [x] TEST-3: with the arrow row on, /tc test shows the sample arrow with exactly one band (now the library's). It hides on /tc disable. Clear waypoint ends test mode, and a real target comes back after test mode ends.
- [x] TEST-4: Reset all settings during test mode ends it, and closing the skin picker that follows leaves test mode off.
- [x] LOC-1: TEST-1's tooltip lines show no stray format tokens, and the reagent-card zones (uiMapIDs 1429, 1426, 1433) show in the client language. An English name means the map ID did not resolve on Forever.
- [x] WAY-3: unticking Recipe tree > General > Sources > Show the waypoint arrow hides the arrow (new path).

## WhatGroup

See `WhatGroup/docs/smoke-tests.md`. Retail-only.

- [x] PANEL-2 (amended, pass mark off): Notifications shows Delay after joining alone at the top with no Timing heading.
- [x] PANEL-21 (re-opened): the seven chat-line tooltips end "Needs Print to chat." and Width/Height end with the Master scale line. Unticking Print to chat grays out the seven toggles (tooltips still show), and ticking it brings them back with their values.
- [x] COMBAT-1 (amended, pass mark off): in combat, Yes on the reset popup is refused (at most one gray locked line, nothing reset). Out of combat it accepts. No taint on the Logout path.
- [x] COMBAT-16: change the delay, open Defaults, pull a dummy, click Yes. Nothing resets, no reset line, one [Cfg] refusal in the debug console. After combat the reset works.
- [x] TEST-4 (amended, pass mark off): /wg test with an unknown word prints a four-line usage naming on|off, sparse and notify [sparse].
- [x] TEST-14: Test mode shows the amber strip under the title bar, rows below it, nothing covered, teleport icon beside its label. Right-click > End test mode works. No overlap at frame.height 200. No ADDON_ACTION_BLOCKED when combat starts in test mode.
- [x] TEST-15: /wg test sparse shows Unknown instance, dashes for Role and Playstyle, and an empty Teleport row. /wg test ends it. /wg test notify sparse prints no Role, Playstyle or Teleport line. A leader-assigned role overrides the dash.
- [x] TEST-16: the /wg test sample reads Dungeons > Mythic+ > Windrunner Spire with a valid Path of the Windrunners icon. Confirm Windrunner Spire is in this season's Mythic+ rotation.
