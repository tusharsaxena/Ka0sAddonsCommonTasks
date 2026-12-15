# Smoke tests: fade and the folded mode marker (2026-12-15)

In-game checks owed by this run. Each row names the addon's own smoke ID; the full steps are in that addon's
`docs/smoke-tests.md`. Results are blank: only the owner signs a check off. Load the `feat/2026-12-15-fade-fold-marker`
branch in every addon (the game loads each repo folder).
**218 checks** (213 in the addons, 5 in the library).


**Defaults to expect everywhere:** General > Window tab: *Fade windows and displays* on, *Fade-in duration (s)* 0.20,
*Fade-out duration (s)* 0.20; both sliders gray while the box is off. Escape still hides a window at once.

## LibKa0s v1.134.0 (checked through any addon)

| ID | Client | Check | Result |
|---|---|---|---|
| LK-FADE-1 | Both | The debug console, its Copy window, the export window, the perf panel and the sim step panel fade in on open and out on close, and follow the addon's Window tab (off = instant). | |
| LK-FADE-2 | Both | The waypoint arrow fades in when a waypoint is set and out when it is cleared. | |
| LK-FADE-3 | Both | Opening and closing a window twice quickly reverses the fade from where it is, with no blink and no window left hidden. | |
| LK-FADE-4 | Retail | A secure/protected frame (OutfitterReborn's bar, ConsumableMaster's macro bar) fades in and hides at once, with no error in combat. | |
| LK-FOLD-1 | Both | A folded window in test mode shows TEST MODE (amber) in its title bar and no strip; in a sim it shows SIM (cyan); expanding brings the strip back and the word goes; the word follows a skin switch's color. | |

## AbsorbTracker

| ID | Client | Check | Result |
|---|---|---|---|
| FADE-1 | Retail | General strip reads Master controls, Behavior, Window, Skin; Window has the fade box and two 0-1 s sliders at 0.20 that gray while the box is off; Defaults tooltip names Window and Defaults restores the sliders | |
| FADE-2 | Retail | Target bar at 50% opacity fades in on target (about 1 s at 1.00) and stops at 50%, with all its parts together | |
| FADE-3 | Retail | Clearing the target fades the bar out and only then hides it; retargeting fades it back in at 50% | |
| FADE-4 | Retail | Double /at toggle player inside the fade reverses it from the current alpha with no blink; single presses fade out, then in | |
| FADE-5 | Retail | Both sliders at 0: bars appear and disappear at once, at their own opacity | |
| FADE-6 | Retail | Fade switch off: bars and /at debug console show and hide at once; switch on: console fades in, close fades out, Escape hides at once | |
| FADE-7 | Retail | A shield cast mid fade-in updates the number but does not jump the bar past its 50% ramp | |
| FADE-8 | Retail | Debug console, its Copy window, the sim step window and the perf panel each fade in and out | |
| FADE-9 | Retail | In-combat visibility: bars fade in and out at combat edges with no error or taint; the fade setting follows a profile switch | |
| FADE-10 | WoW Forever | Re-run FADE-1, FADE-2, FADE-4 and FADE-6 on Forever with the same outcomes and no Lua error | |

## AuraMaster

| ID | Client | Check | Result |
|---|---|---|---|
| FADE-1 | Retail, Forever | General tabs read ... Dispel colors, Window, Skin; three rows at defaults; sliders gray when the fade is unticked; /am get general.fadeIn; Defaults restores | |
| FADE-2 | Retail, Forever | /am preset fades the picker in over ~0.2 s; with Fade-in 1 it takes ~1 s | |
| FADE-3 | Retail, Forever | Not now / close mark fade the picker out then hide it; unlock hint once, skin picker once; Escape hides at once | |
| FADE-4 | Retail | Fade-out 1: Not now then /am preset mid-fade reverses from current alpha, never hidden; a later Escape is a normal close | |
| FADE-5 | Retail | both durations 0: picker appears and goes at once | |
| FADE-6 | Retail, Forever | fade unticked: picker and debug console show/hide at once; re-ticked they fade again | |
| FADE-7 | Retail, Forever | /am disable hides containers at once; /am enable fades them in to container opacity x Master opacity (50% x 80% = 40%) | |
| FADE-8 | Retail | /am enable in combat shows nothing and no error; containers fade in after combat; visibility rules stay instant | |
| FADE-9 | Retail | debug console, its copy window and the perf panel fade in/out; reopening the console mid-fade-out brings it back | |

## BankLedger

| ID | Client | Check | Result |
|---|---|---|---|
| PANEL-37 | both | General strip shows Window between History and Skin; three rows, sliders gray when fade off, per-profile, reset to on/0.20/0.20 | |
| LEDG-79 | both | Ledger window fades in/out; double toggle reverses fade-out; ends at Master alpha; 0 s and fade off are instant; Escape instant | |
| LEDG-80 | both | Export dialog fades in/out; instant at 0 s or fade off; Data Set menu closes with it | |
| SESS-24 | both | Session window fades in/out at bank and via /bl session; second toggle during fade-out reverses; 0 s/off instant; visibility rule never reopens a player-closed window | |
| DIAG-35 | both | Debug console, copy box and sim step panel follow the Window tab (slow at 1.0 s, instant when off); Debug console checkbox double-tick reverses | |
| LEDG-81 | both | Folded ledger window: TEST MODE in amber / SIM in cyan right of title, repaints on skin switch, no strip, no red word | |
| SESS-25 | both | Folded session window: SAMPLE amber (preview) / SIM cyan (simulation), repaints on skin switch, no strip, no red word | |
| LEDG-77, LEDG-78, SESS-22, SESS-23 | both | amended (no pass mark): folded word colors red -> amber/cyan | |

## CharacterLedger

| ID | Client | Check | Result |
|---|---|---|---|
| SM-FF-1 | Forever | library windows (debug console, sim step panel, copy window) fade in/out; Escape hides at once | |
| SM-FADE-1 | Forever | General > Window tab: three rows, defaults on/0.2/0.2, sliders gray out when off | |
| SM-FADE-2 | Forever | each of the six family windows fades in and out (/cl <family>, /cl toggle) | |
| SM-FADE-3 | Forever | double toggle during a 1 s fade-out reverses the fade, no vanish or flicker | |
| SM-FADE-4 | Forever | 0 s durations open and close at once | |
| SM-FADE-5 | Forever | setting off: all windows, Journal, popup, detached, merged, debug console instant | |
| SM-FADE-6 | Forever | fade-in ends at Master opacity 60% and Detached windows opacity 70% | |
| SM-FADE-7 | Forever | Journal fades in/out; Escape instant | |
| SM-FADE-8 | Forever | trainer popup fades in/out; closes with the Skills window | |
| SM-FADE-9 | Forever | detached block fades in on detach, out on dock with rows drawn; merged window fades out on Dock all | |
| SM-FADE-10 | Forever | no click target over a fading-out window; combat start finishes a fade-out at once | |
| SM-FOLD-1 | Forever | folded family window: plain title + amber Test mode / cyan Simulation marker, no strip | |
| SM-FOLD-2 | Forever | folded Journal: plain title + amber/cyan marker, no strip | |
| SM-FOLD-3 | Forever | mode toggled while folded shows/hides the marker at once; skin switch recolors it | |

## CombatTrail

| ID | Client | Check | Result |
|---|---|---|---|
| SM-CT-FD1 | Both | General page tabs read Master controls, Window, Skin, Keybindings; the Window tab's three rows, defaults 0.2, sliders 0 to 1 in 0.05, greyed out while the fade is off | |
| SM-CT-FD2 | Both | DPS HUD fades in on /ct hud show and out on hide or its X; Escape closes it at once | |
| SM-CT-FD3 | Both | Toggle DPS HUD key pressed twice inside the fade-out reverses it, with no blink | |
| SM-CT-FD4 | Both | Results window fades in and out, a double press reverses it; Timeline, Compare and gear view fade in and out, the cover goes, and they fade with the Results window | |
| SM-CT-FD5 | Both | Detached Combat Sequence fades out and in; a quick double /ct sequence reverses it and the log stays on | |
| SM-CT-FD6 | Retail | Race window fades in and out by /ct race show/hide, the flag double press, the dummy auto-close and with the HUD when attached | |
| SM-CT-FD7 | Both | Cast lane with Show In combat fades in at the pull and out after Hide after; back to Always it fades in to its 50% opacity; icons never fade | |
| SM-CT-FD8 | Both | HUD opacity 50% (and Master opacity 50%): the fade-in ends at 50% (25%), never at full | |
| SM-CT-FD9 | Both | Both sliders at 0: HUD, Results and a lane show and hide at once; at 1 they take a second each way | |
| SM-CT-FD10 | Both | Fade unticked: HUD, Results, debug console, perf panel and sim step window show and hide at once; ticked, all of them fade | |
| SM-CT-FD11 | Both | General visibility Only out of combat: at the pull the HUD and Combat Sequence fade out and fade back after combat, the log still open | |
| SM-CT-FD12 | Both | A different fade-in speed per profile applies on a profile switch, with no reload | |
| SM-CT-MN10 | Both | Folded HUD in test mode shows TEST after the title in amber, and SIM in cyan in a sim, under each skin; the word goes on expand | |
| SM-CT-MN8 (amended) | Both | Folded windows keep their own title words and the fold's marker shows TEST or SIM in the strip color | |
| SM-CT-M20 (amended) | Both | With Show title off, a folded band shows the marker word alone where the title starts | |
| SM-CT-M22 (amended) | Both | During a sim the folded HUD, Combat Sequence and Results bands show their own titles plus SIM in cyan | |
| SM-CT-M23 (amended) | Retail | Folded Race window shows Race plus TEST (amber), and Race plus SIM (cyan) in a sim race | |

## ConsumableMaster

| ID | Client | Check | Result |
|---|---|---|---|
| FADE-1 | Retail | General strip reads Master controls, Window, Maintenance, Skin; Window has the 3 rows at on/0.2/0.2; sliders gray when Fade is off; Defaults restores; values follow the profile; /cm get general.fadeIn | |
| FADE-2 | Retail | /cm bar off then /cm bar on: the bar fades in to full opacity over about 0.2 s; it also fades in after /reload | |
| FADE-3 | Retail | /cm bar off, the strip's X and Visibility=Never each hide the bar at once with no fade-out (secure); showing it again fades in | |
| FADE-4 | Retail | Fade-in 1.0: off/on, then off/on again mid-fade, ends shown at full opacity, never stuck half-transparent or hidden | |
| FADE-5 | Retail | Fade-in 0 shows the bar at once; Fade-out 0 hides the debug console at once | |
| FADE-6 | Retail | Fade windows and displays unticked: the bar and the console show and hide instantly; ticking it brings the fades back | |
| FADE-7 | Retail | Bar opacity 0.5 x Master opacity 0.5: the bar fades up to 0.25 and stops there with no flash; with Fade unless hovered it fades up to Faded opacity | |
| FADE-8 | Retail | /cm debug fades the console in and out; a second press mid-fade-out reverses it; the Debug console checkbox reads unticked during the fade-out; Escape closes at once | |
| FADE-9 | Retail | the console's Copy window and the /cm perf panel fade in and out; the Empty macro icon browser and the /cm skin picker fade in and close at once | |
| FADE-10 | Retail | Combat visibility = Only in combat: the client's toggle, no taint; a fade-in under way when combat starts completes at once and the buttons work | |
| FADE-11 | WoW Forever | FADE-1, -2, -4, -6 and -8 on Forever: same tab, same fades, no Lua error | |

## DropWatcher

| ID | Client | Check | Result |
|---|---|---|---|
| FADE-1 | both | Settings > General > Window strip holds Fade windows + Fade-in/Fade-out rows after Simulator | |
| FADE-2 | both | /dw show and close fade the main window in and out at the Master opacity | |
| FADE-3 | both | a second toggle during a fade-out reverses it | |
| FADE-4 | both | 0 s durations or the switch off show/hide instantly | |
| FADE-5 | both | the Offer panel and the Edit message box fade | |
| FADE-6 | both | the Rolls panel fades in and out | |
| FADE-7 | both | the roll popup's side card and the stand-ins fade | |
| FADE-8 | both | the library's windows (copy/export/debug) follow the setting | |
| FADE-9 | both | combat ladder hides the window in combat and fades it back after, no taint | |
| FADE-10 | both | folded window shows TEST MODE/TEST or SIM after the title in the strip's color (amber/cyan), never with the strip, recolors on skin switch | |

## ItemSearch

| ID | Client | Check | Result |
|---|---|---|---|
| WINDOW-18 | Forever | the window fades in (~0.2 s) to its Master opacity on /is toggle and fades out then hides on the next toggle; 50% opacity is where the fade-in ends | |
| WINDOW-19 | Forever | with Fade-out 1 s, two quick presses of the Show window key: the fade-out reverses from where it was, never vanishing | |
| WINDOW-20 | Forever | Fade-in 0 shows the window at once; Fade-out 0 hides it at once | |
| WINDOW-21 | Forever | fade switched off: open/close/Ctrl-Alt-S are instant, Escape still closes at once | |
| PANEL-4 | Forever | General tabs read Master controls, Window, Skin, Keybindings; Window has the three rows at on/0.2/0.2, sliders dim while the fade is off, Defaults and profile switch work | |
| DIAG-6 | Forever | /is debug console fades in and out, opens/closes at once with the fade off, Escape closes at once | |
| WINDOW-14 | Forever | (reworded) folded in test mode the title bar reads Item Search followed by an amber Test mode marker; expand brings the strip back | |
| WINDOW-22 | Forever | folded marker is the library fold's: Test mode after the title in the test-strip amber, clear of the marks, repainted on a skin switch, gone on expand | |

## KickCD

| ID | Client | Check | Result |
|---|---|---|---|
| FADE-1 | both | General strip reads Master controls / Simulator / Window / Skin; three rows at on/0.2/0.2, sliders 0-1 step 0.05, disabled while off; /kcd get/set general.*, /reload persists, Defaults restores | |
| FADE-2 | both | Visibility In combat, locked, Master alpha 0.5, 1 s fades: grid fades in to half alpha entering combat, fades out and hides leaving it, stays at half alpha | |
| FADE-3 | both | Visibility In combat, out of combat: unlock fades grid in, lock starts fade-out, unlock again before it ends reverses from current alpha without blinking out (also Lock checkbox clicked twice) | |
| FADE-4 | both | Fade-in/out 0: grid and cast bar appear and disappear at once | |
| FADE-5 | both | Fade switch off: grid, cast bar and /kcd debug window show/hide at once; on again fades | |
| FADE-6 | both | Visibility Always, locked: cast bar fades in on cast start, out after it ends; a new cast mid-fade-out reverses with no blink; unlock/lock fades the placeholder bar | |
| FADE-7 | both | Interruptible-only mode: interruptible cast fades grid and bar in; uninterruptible cast never shows during the fade; cast end hides both at once (no fade-out by design) | |
| FADE-8 | both | Library windows follow KickCD's Window tab: debug console and sim step panel fade in/out at 1 s, Debug console box unticks at once, Escape closes at once, 0 s opens at once | |
| FADE-9 | both | /kcd disable with grid up hides grid and bar at once; /kcd enable fades them back in | |
| FADE-10 | both | Units > Focus > untick Enable this unit fades the focus grid out; tick fades it in | |
| PANEL-31 | both | (amended, pass withdrawn) General shows four tabs incl. Window; Defaults tooltip names Master controls, Simulator and Window tabs | |
| SKIN-4 | both | (amended, pass withdrawn) General strip reads Master controls / Simulator / Window / Skin, Skin last | |

## LibKa0sSkinTester

| ID | Client | Check | Result |
|---|---|---|---|
| PANEL-23 | retail | General shows Master controls, Window, Skin, Keybindings; Window has the 3 library rows (on, 0.2, 0.2; 0-1 step 0.05), sliders gray when off, values persist per profile and list under [general] | |
| DIAG-9 | retail | With both sliders at 1 the debug console, copy window and perf panel fade in/out at that speed; with the fade off they open/close at once | |
| SHOW-74 | retail | /st show (also launcher entry, key binding) fades the showroom in over the set time and stops at the Master opacity (0.6) | |
| SHOW-75 | retail | X, /st show, key binding and launcher fade the showroom out; Escape closes at once; reopened window is at full opacity | |
| SHOW-76 | retail | Second key-binding press (or /st show) during a fade-out reverses it from its current alpha; the window never vanishes | |
| SHOW-77 | retail | Both durations at 0: the showroom appears and goes at once | |
| SHOW-78 | retail | Fade unticked: the showroom shows/hides at once at its Master opacity; re-ticked it fades again | |
| FOREVER-15 | forever | Window tab present; with sliders at 1 the showroom fades in/out, a double toggle reverses, /st debug fades; unticked is instant | |

## LootHistory

| ID | Client | Check | Result |
|---|---|---|---|
| PANEL-29 | both | General > Window tab: Fade windows, Fade-in time, Fade-out time with library words; the sliders gray while off; sits after History and before Skin (nine tabs wrap); defaults on / 0.20 / 0.20 | |
| HIST-65 | both | History window fades in and out, a double /lh toggle reverses, 0 s and off are instant, rests at master opacity, the visibility hide fades | |
| HIST-66 | both | Folded History window shows the fold's marker: TEST MODE in amber or SIM in cyan, following the mode while folded, no strip, no second word | |
| DIAG-34 | both | Debug console, export window and sim panel fade at this addon's Window settings; off is instant | |
| FARM-58 | both | Farm panel fades in and out, a double /lh farm reverses, 0 s and off are instant, the sessions list fades out with it | |
| FARM-59 | both | Sessions list fades in and out, double Sessions click reverses, 0 s and off are instant | |
| FARM-60 | both | Details window fades in and out, a double Details click reverses, 0 s and off are instant | |
| FARM-61 | both | Session summary fades in and out, reopen and close reverses, 0 s and off are instant | |
| FARM-62 | both | Instance offer fades; its own fade-out is not an answer (it asks again), Escape and the close mark are still Not now; off is instant | |
| FARM-63 | both | Folded Details shows the fold's marker: SIM in cyan or TEST MODE in amber, no word on a real session | |
| PRESET-15 | both | Toast preset picker fades in and out, a double /lh toast preset reverses, its own fade-out is not a close, 0 s and off are instant | |

## MultiMeters

| ID | Client | Check | Result |
|---|---|---|---|
| PANEL-66 | Retail | General shows a Window tab between Statistic colors and Skin, holding Fade windows and displays (on) and Fade-in / Fade-out duration (s) at 0.20, 0 to 1 in 0.05 steps; the sliders gray out while the fade is off; Defaults restores all three and its tooltip names Window | |
| WIN-64 | Retail | Meter windows fade out and in on /mm toggle and come back to their Window opacity; a quick double press reverses the fade without a blink; 1 s makes the fade slow; 0 s or the fade off is instant; a visibility rule hide fades; the rows stay on while the window fades out | |
| INSIGHTS-13 | Retail | Insights fades in on open and out from its close mark; reopening during the fade-out reverses it; 0 s or the fade off is instant; Escape is instant; /mm disable hides it | |
| EXPORT-60 | Retail | The Export modal fades in on open and out from its close mark; reopening during the fade-out reverses it; the CSV copy window fades too; Escape is instant; 0 s or the fade off is instant | |
| DIAG-50 | Retail | The debug console, perf panel, sim step panel and copy window follow General > Window (fade at the defaults, slow at 1 s, instant with the fade off); /mm debug twice fast reverses the console's fade-out | |
| WIN-65 | Retail | A minimized window in test mode shows TEST MODE in the test strip's amber after its name, and SIM in the sim strip's cyan during a session, never both; the word goes on expand or when the mode ends; it sits after the name for Center alignment and before it for Right; it moves with a rename and a font size change, and takes the new skin's strip color on a skin switch | |

## OutfitterReborn

| ID | Client | Check | Result |
|---|---|---|---|
| FF-OR-1 | both | General page tabs read Master controls, Behavior, Window, Skin, Keybindings; Window holds the fade switch (on) and two 0.2 s sliders | |
| FF-OR-2 | both | /or bar show then hide: bar fades in to Master opacity, fades out then disappears | |
| FF-OR-3 | both | Toggle outfit bar pressed twice quickly: the fade-out reverses, the bar never blinks out | |
| FF-OR-4 | both | Master opacity 50%: bar fades in to half, hover still brings full opacity and eases back | |
| FF-OR-5 | both | outfit window fades in beside the sheet, closes at once (secure), reopens on one click | |
| FF-OR-6 | both | New outfit dialog fades in, fades out on X and Cancel, Escape closes at once | |
| FF-OR-7 | both | close New outfit and reopen mid-fade: it fades back in and stays open with an empty name | |
| FF-OR-8 | both | /or debug console fades in and out with the same timing | |
| FF-OR-9 | both | both durations 0: bar and dialogs appear and vanish at once | |
| FF-OR-10 | both | fade switch off: sliders gray out, nothing fades | |
| FF-OR-11 | both | fade off on one profile only; another profile still fades; switching back restores off | |
| FF-OR-12 | both | /or test with sheet closed: bar (with strip) and stand-alone window fade in; ending test mode fades the bar out with its strip | |

## PanelMaster

| ID | Client | Check | Result |
|---|---|---|---|
| FADE-1 | retail | General shows five tabs, with Window fourth: the three rows, defaults on/0.20/0.20, sliders grayed while the fade is off, and /pm set settings.fadeIn 5 refused | |
| FADE-2 | retail | Ticking a panel's Enabled fades it in over about 0.2 s to its own 0.5 opacity, never to full | |
| FADE-3 | retail | Unticking Enabled fades the panel out and hides it; ticking again brings it back at 0.5, not invisible | |
| FADE-4 | retail | Reversal by double toggle: with fade-out at 1 s, untick then tick Enabled mid-fade and the panel turns round without hiding; the same for /pm disable then /pm enable | |
| FADE-5 | retail | With both durations at 0 the panel hides and shows at once, at 0.5 opacity | |
| FADE-6 | retail | Fade switched off: panel and debug console show and hide at once; switched back on, both fade again | |
| FADE-7 | retail | /pm unlock fades in a disabled panel and /pm lock fades it out; a mouseover panel locks down to its faded opacity with no jump | |
| FADE-8 | retail | The debug console fades in on /pm debug and out on its close mark; Escape closes it at once; quick double presses end on the last press | |
| FADE-9 | retail | Delete panel removes it at once with no fade; with Only out of combat, a pull fades panels out and leaving combat fades them back in, with no Lua error | |
| FOREVER-17 | forever | Run FADE-1 to FADE-8 on the Forever client: the Window tab draws, and panels and the console fade, reverse and go instant as on Retail, with no Lua error | |

## PartyFrameEnhanced

| ID | Client | Check | Result |
|---|---|---|---|
| WIN-1 | retail | General strip reads Master controls, All elements, Window, Skin; the three rows with 0-1 s sliders at 0.2 in 0.05 steps; sliders dim when the fade is off; Defaults tooltip names Window and Defaults restores 0.2 | |
| WIN-2 | retail | Solo, fade-in 1 s, /pfe unlock: the stand-in fades in over about a second | |
| WIN-3 | retail | Solo, unlocked, fade-out 1 s, /pfe lock: the stand-in fades out and is gone; /pfe status while it fades reads it as not shown | |
| WIN-4 | retail | /pfe lock then /pfe unlock within half a second: the stand-in turns round from its current strength and never disappears | |
| WIN-5 | retail | Both durations 0: the stand-in appears and goes at once | |
| WIN-6 | retail | Fade switch off: stand-in and debug console show and hide at once | |
| WIN-7 | retail | Library windows follow the durations: debug console, Copy window and perf step panel fade in and out; Escape closes at once | |
| WIN-8 | retail | Per profile: each profile keeps its own fade values; a profile switch applies them with no /reload | |
| FOREVER-26 | forever | Run WIN-1 to WIN-7 on a live WoW Forever client | |
| PANEL-2 | retail | Amended and reopened: the General strip now has four tabs, with Window before Skin | |
| INSTALL-4 | retail | Reopened: clean load and the 14 declared icons on the v1.134.0 vendored copy | |

## PremadeGroupsFilterExtension

| ID | Client | Check | Result |
|---|---|---|---|
| FADE-1 | Retail | General > Window tab: tab order is Master controls, Filters, Region tags, Window, Skin; three rows with defaults on / 0.2 / 0.2 and 0-1 sliders in 0.05 steps; sliders dim when the switch is off; /pgfe list shows window.* | |
| FADE-2 | Retail | Docked panel fades in when PGF is on Dungeons and fades out on a category switch (1 s durations) | |
| FADE-3 | Retail | Switching category away and straight back, or closing and reopening the Group Finder, reverses the fade with no flicker or hide | |
| FADE-4 | Retail | /pgfe test fades the panel in alone at center; turning it off fades it out where it stands, then the panel docks normally under PGF | |
| FADE-5 | Retail | Toggling test mode off and on quickly reverses the fade-out; the panel stays up alone at full alpha with its strip | |
| FADE-6 | Retail | 0 s fade-in and fade-out make the panel's show and hide instant, docked and alone | |
| FADE-7 | Retail | With the switch off, the panel (docked and alone) and the debug console show and hide instantly; switched back on, they fade | |
| FADE-8 | Retail | Debug console and its copy window fade with this addon's durations; Escape still closes them at once | |
| FADE-9 | Retail | /pgfe disable during test mode fades the panel out with no error; re-enable docks it at full alpha; a new profile reads the defaults while the old profile keeps its values | |

## PrettyChat

| ID | Client | Check | Result |
|---|---|---|---|
| RV-134 | Retail+Forever | Clean load on LibKa0s v1.134.0; /pc debug fades the console in and out; the Copy window fades too; Escape closes at once; the fold still works | |
| PANEL-30 | Retail+Forever | General strip reads Master controls, Window, Skin; three rows with library wording at defaults on/0.2/0.2, sliders 0-1 in 0.05 steps, grayed while the fade is off; value survives /reload and follows profile switch and reset | |
| DIAG-29 | Retail+Forever | With both durations at 1 s the console fades in and out over about 1 s; the Debug console box clears the moment the fade-out starts | |
| DIAG-30 | Retail+Forever | /pc debug twice fast during a fade-out reverses it to full strength and it never hides; the checkbox ends ticked | |
| DIAG-31 | Retail+Forever | Both durations at 0: the console shows and hides at once | |
| DIAG-32 | Retail+Forever | Fade windows and displays unticked: the console and Copy window show and hide at once whatever the sliders say; ticked again, they fade | |
| DIAG-33 | Retail+Forever | The console's Copy window fades in and out with the setting; Escape closes it at once | |
| FOREVER-20 | Forever | PANEL-30 and DIAG-29..33 on Forever with the WoW Forever skin | |
| PANEL-7 (amended, pass mark removed) | Retail+Forever | The General page now shows three tabs: Master controls, Window, Skin | |
| SLASH-3 (amended, already pending) | Retail+Forever | /pc list shows 211 rows and 221 lines; General lists 4 Master rows, then the 3 window.* rows, then the 8 skin.* rows | |

## QuickComms

| ID | Client | Check | Result |
|---|---|---|---|
| FADE-1 | Retail, then Forever | General tabs read Master controls, Behavior, Window, Skin, Keybindings; the three rows default on/0.2/0.2; the sliders go gray when the fade is off; values survive /reload and a profile switch | |
| FADE-2 | Retail, then Forever | /qc preview world fades the Preview window in; End preview fades it out, then it is gone | |
| FADE-3 | Retail, then Forever | Reversal by double toggle: /qc preview arena during the fade-out turns the window back without hiding it; /qc toggle twice hides a pad at once and fades it back in | |
| FADE-4 | Retail, then Forever | 0 s durations, and separately the fade unticked: the Preview window, pads and callout popup show and hide at once at full alpha | |
| FADE-5 | Retail, then Forever | A pad fades in on /qc toggle and on Show this pad, and hides at once with no fade-out; nothing fades in combat, no Lua error | |
| FADE-6 | Retail, then Forever | A pad's fade-in ends at its own alpha (Master 0.5 x out-of-combat fade 0.4); a hover mid-fade does not snap it | |
| FADE-7 | Retail, then Forever | The callout popup and its dim fade in on Add; Cancel and Escape close it at once | |
| FADE-8 | Retail, then Forever | The debug console and perf panel fade with the setting, and open and close at once when it is off; Escape closes the console at once | |

## RangeMaster

| ID | Client | Check | Result |
|---|---|---|---|
| FADE-1 | both | General > Window is the second tab with the three library rows at 0.2; sliders gray when unticked; value survives /reload; per profile | |
| FADE-2 | both | a Target container fades in/out on target and General visibility, to Master opacity 50% without flashing full; /rm test fades in/out | |
| FADE-3 | both | at 1.0 s, re-selecting the target or /rm test twice mid-fade reverses from the current alpha, never hides | |
| FADE-4 | both | preset picker fades in/out; /rm preset during fade-out reverses and reopens fresh; double Not now/Apply does nothing extra; Escape closes at once | |
| FADE-5 | both | band set dialog fades in/out with body kept until gone; New... during fade-out reverses with fresh body; Create during fade-out makes nothing; Escape at once | |
| FADE-6 | both | debug console, sim step panel and copy window fade in/out; a third /rm debug during fade-out reverses | |
| FADE-7 | both | Fade-in or Fade-out duration 0 shows/hides at once (containers, picker, console) | |
| FADE-8 | both | Fade windows and displays off: every window and display shows/hides at once | |
| FADE-9 | both | per-plate displays and the preview nameplate do not fade; entering combat ends a running fade-out at once | |
| PANEL-2 (rewritten, Result cleared) | both | General tabs read Master controls, Window, Presets, Skin | |
| PANEL-3 (rewritten, Result cleared) | both | page Defaults tooltip names Window and restores Fade-in duration to 0.2 | |

## TradeCraft

| ID | Client | Check | Result |
|---|---|---|---|
| PANEL-4 | Forever | General's tabs read Master controls, Window, Skin, Keybindings; Window has the 3 fade rows (on, 0.2, 0.2); the sliders gray out with the fade off; each profile keeps its own values | |
| FADE-1 | Forever | Shopping list fades in at a vendor and out on close; /tc shop during the fade-out brings it back; Escape closes it at once | |
| FADE-2 | Forever | Tracker fades in on Track and out on /tc track; a double /tc track reverses it mid-fade; untracking the last recipe fades it out | |
| FADE-3 | Forever | Recipe tree fades in and out floating and docked, and a double toggle reverses it; the player's close is remembered, including when the Professions window closes mid-fade | |
| FADE-4 | Forever | Mats bar fades in to its 60% opacity (not full) and out when locked; the hover fade still works; it fades out in combat under Out of combat | |
| FADE-5 | Forever | Fade-in 0 shows at once, fade-out 0 hides at once; with the switch off every window and the bar show and hide at once | |
| FADE-6 | Forever | The /tc debug console fades with the tab's durations; with the fade off it is instant | |
| TEST-6 | Forever | (reworded) A folded shopping list or floating tree in test mode shows an amber TEST at the title bar's left with the title after it; the word goes when expanded or when test mode ends and repaints on a skin switch; the tracker keeps its strip | |

## WhatGroup

| ID | Client | Check | Result |
|---|---|---|---|
| FADE-1 | Retail | General > Window tab: three rows, defaults on/0.2/0.2, sliders gray out with the fade off, /wg get/set, Defaults, per-profile | |
| FADE-2 | Retail | /wg test fades the popup in; Close hides it at once, no fade-out | |
| FADE-3 | Retail | double toggle (Show window key / launcher menu) at 1 s fade-in: second press closes mid-fade at once, third fades in afresh to full opacity | |
| FADE-4 | Retail | 0 s fade-in shows the popup at once; 0 s fade-out closes the debug console at once | |
| FADE-5 | Retail | fade setting off: popup and debug console show and hide at once | |
| FADE-6 | Retail | popup fades to Master opacity 0.5 without a flash; opacity changed mid-fade is where the fade ends | |
| FADE-7 | Retail | Close in combat mid-fade-in leaves the popup invisible, no ADDON_ACTION_BLOCKED; /wg test in combat defers and fades in at combat end | |
| FADE-8 | Retail | debug console and its Copy window fade in and out; Escape closes at once; fade-out 1 s takes about a second | |
| PANEL-2 (amended) | Retail | General strip reads Master controls / Notifications / Window / Skin / Keybindings (pass mark off) | |
| SKIN-2 (amended) | Retail | strip includes Window before Skin (pass mark off) | |

