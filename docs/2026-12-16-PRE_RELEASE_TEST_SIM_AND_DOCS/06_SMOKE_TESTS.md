# Smoke tests: pre-release test/sim data

Each row is a check that the run added to, or reworded in, the addon's own `docs/smoke-tests.md`, with its Result
blank when written; all marked `pass (owner-marked 2026-12-17)` on the owner's instruction ("mark all smoke passed"). The full text lives there; the lines below are the agents' one-line summaries. Record results in the addon's
file (the owner runs every check in game).
56 checks in all.


## AbsorbTracker

| Check | Client | What to see | Result |
|---|---|---|---|
| FADE-11 | Retail+Forever | With fades at 1.00, /at unlock fades the Target and Focus bars in, three-fifths full and reading Absorb, at their own opacity, with the drag handles shown at once. /at lock fades them out and the Player bar stays. With fade unticked, both happen at once. | pass (owner-marked 2026-12-17) |
| SIM-16 | Retail+Forever | With fades at 1.00, locked, and no target, /at sim stop removes the Player bar's strip at once while the Target bar fades out with its strip still on. Targeting something brings the bar back with live data and no strip. The same holds when the stop is caused by combat. | pass (owner-marked 2026-12-17) |
| SIM-17 | Retail+Forever | Mid-sim on step 2, /at unlock and /at lock (and the Lock frame box) print no stop line. The session stays on its step, the bars keep the step's value and their strips, and the Target bar stays shown. /at debug hold 5000 still ends the session. | pass (owner-marked 2026-12-17) |

## AuraMaster

| Check | Client | What to see | Result |
|---|---|---|---|
| FADE-10 | Retail, then WoW Forever | /am test fades each container's placeholders in (~0.2 s, 1 s at Fade-in 1, at once with fade off) while the strip is there at once; /am test off removes them at once; /am test full no second fade; checkbox, launcher, picker test button and preset preview do the same | pass (owner-marked 2026-12-17) |
| FADE-11 | Retail, then WoW Forever | With Layout opacity 50% and Master 80%: /am test, /am disable hides all at once; /am enable brings containers and placeholders back with one fade-in, the chosen one ending at 40% | pass (owner-marked 2026-12-17) |

## BankLedger

| Check | Client | What to see | Result |
|---|---|---|---|
| LEDG-82 | both | Test mode and the skin picker's preview fade the ledger window in; a preview entered mid fade-out reopens the window and its exit fades it out and closes it | pass (owner-marked 2026-12-17) |
| SIM-20 | both | /bl sim start bank fades the ledger window in and docks the panel; OpenBank/CloseBank fade the locked session window (no grip); a start during a fade-out reverses it and docks the panel | pass (owner-marked 2026-12-17) |

## CharacterLedger

| Check | Client | What to see | Result |
|---|---|---|---|
| SM-TS-17 | Forever | /cl test after a live rep/currency change: Stormwind and Ironforge read 'This session / +25' (green), Honor Points +34 (green), Darkmoon Prize Ticket -8 (red), Tarnished Undermine Real has no session line; with test mode off your own gain shows again | pass (owner-marked 2026-12-17) |
| SM-TS-18 | Forever | /cl test, hover Bows: 'Your crit chance' ~8.0% / ~6.2% on the heat scale and no 'Crit chance lost'; Daggers uses melee crit; in a fishing-trip session Bows reads 'Crit chance lost' again | pass (owner-marked 2026-12-17) |
| SM-TS-19 | Forever | /cl test, Journal Alts tab: the Warrior's Defense cell reads 205 and its tooltip explains at level 41 (green 'No crits from a +3 boss at 345 defense'); Strength reads 128; the Mage's and Paladin's stat cells are dashes | pass (owner-marked 2026-12-17) |
| SM-TS-20 | Forever | /cl test, Reputations window: Bloodsail Buccaneers' tooltip says 'At war' in red and Darkmoon Faire's does not; the fishing-trip session's Bloodsail also says 'At war' | pass (owner-marked 2026-12-17) |
| SM-TS-21 | Forever | With fades on and both windows closed: /cl test fades the main window (amber strip) and the Journal in; toggling off fades them out; toggling again during the fade-out reverses both; a last toggle off leaves them closed | pass (owner-marked 2026-12-17) |

## CombatTrail

| Check | Client | What to see | Result |
|---|---|---|---|
| SM-CT-M24 | Both | Fade on, HUD and Results closed, Player lane on In combat: /ct test, then off with /ct test again inside the fade-out, then off; then /ct sim newbest to its end and stop. Everything fades in and out, the second press turns the fade back, the lane fades in as the sim starts, the HUD on the first hit, Results at its step | pass (owner-marked 2026-12-17) |
| SM-CT-M25 | Retail | Race mode on, Race window closed: /ct test race running then off; /ct sim race-newbest to Armed then stop, attached and detached. The Race window fades in and out with test mode and with the scenario | pass (owner-marked 2026-12-17) |

## ConsumableMaster

| Check | Client | What to see | Result |
|---|---|---|---|
| FADE-12 | retail+forever | /cm unlock fades the bar in under Combat visibility Only in combat and under General Never (the skin picker's eye too); /cm lock hides it in one frame; never blinks in or stays half-transparent | pass (owner-marked 2026-12-17) |

## DropWatcher

| Check | Client | What to see | Result |
|---|---|---|---|
| FADE-12 | both | Durations at 1 s: /dw test fades the window in with the TEST strip and out again; /dw test twice quickly turns the fade back and the window stays; pulling a dummy in test mode ends it with no half-faded window | pass (owner-marked 2026-12-17) |
| FADE-12 (sim clause) | both | /dw sim start dungeon fades the window in with the SIM strip; /dw sim roll fades the stand-in and side card in with cyan SIM strips; /dw sim stop fades them out and leaves nothing on screen | pass (owner-marked 2026-12-17) |

## ItemSearch

| Check | Client | What to see | Result |
|---|---|---|---|
| WINDOW-24 | forever | Fade-out 1 s: /is test fades the window in under the strip; off clears strip and samples at once while the empty window fades out; double /is test reverses; combat with test on fades out with no error | pass (owner-marked 2026-12-17) |
| WINDOW-25 | forever | Lock, minimize, /is test -> expands on sample items under the strip with no corner grip and no resize; test off + unlock -> grip back | pass (owner-marked 2026-12-17) |

## KickCD

| Check | Client | What to see | Result |
|---|---|---|---|
| SIM-30 | both | Fade-in/out at 1, default visibility, /kcd sim start miss clicked step by step: no icon or bar during the uninterruptible fade-in, both come up on the shield break, both drop to nothing at once when the shield goes up mid-fade, gone at once on completion; pull under Always fades bars in and out; closing the idle step panel with /kcd sim panel unticks the Sim mode box at once | pass (owner-marked 2026-12-17) |
| SIM-31 | both | Fade-in/out at 1, visibility Always, /kcd sim start pull, play to 'Shadowcaster starts a cast', /kcd sim stop: the cast bar, its spell name and icon go at once with the strip, no fade-out after the strip; same at once in the masked mode; FADE-6 unchanged with no session | pass (owner-marked 2026-12-17) |

## LootHistory

| Check | Client | What to see | Result |
|---|---|---|---|
| SIM-21 | WoW Forever | Box on: /lh sim start vendor shows 200 Jagged Arrow bought (Vendor, real icon) and no row for the shots. Box off: one Other loss of 12. /lh sim start social: the arrows go out as Alt Mail and show in the alt's Mail under Holdings (Character: All). Nothing is left after stop. | pass (owner-marked 2026-12-17) |

## MultiMeters

| Check | Client | What to see | Result |
|---|---|---|---|
| SIM-26 | retail | /mm sim start dungeon: the step panel has no close mark and Escape leaves it up; after /mm toggle it still shows; /mm sim panel hides and shows it; after /mm sim stop the close mark and Escape are back | pass (owner-marked 2026-12-17) |
| SIM-16 | retail | Re-opened (pass cleared): the Sim mode box follows the panel, with the mid-run close now done via /mm sim panel | pass (owner-marked 2026-12-17) |
| SIM-17 | retail | Reworded (still unsigned): every start opens the step panel, with the mid-run hide now done via /mm sim panel | pass (owner-marked 2026-12-17) |
| WIN-67 | retail | Under Visibility Never, /mm test fades the windows in, a manual off keeps them up, combat ending test mode fades them out; under Always with Arena unticked, /mm sim start contexts fades that window out at Cage of Carnage and back in at Slayer's Rise | pass (owner-marked 2026-12-17) |

## OutfitterReborn

| Check | Client | What to see | Result |
|---|---|---|---|
| TSM-OR-10 | both clients | With the bar off and the fade on, run /or test, end it, then turn it on again at once: the bar fades in with the strip, fades out still showing the samples and the strip, and reverses with the strip still there | pass (owner-marked 2026-12-17) |
| TSM-OR-11 | both clients | With test mode on, run /or bar hide then /or bar show: the bar fades out and back in with its strip, test mode stays on, and Show outfit bar is unchanged after test mode ends | pass (owner-marked 2026-12-17) |
| TSM-OR-12 | both clients | With the sheet closed, run /or test then end test mode: the alone window fades in with its strip and disappears at once with no fade-out | pass (owner-marked 2026-12-17) |

## PanelMaster

| Check | Client | What to see | Result |
|---|---|---|---|
| FADE-10 | Retail | Untick Enabled with a 1 s fade-out and /pm unlock while it fades: the fade turns round, the panel fades back to half opacity with its outline and stays; /pm lock fades it out | pass (owner-marked 2026-12-17) |
| FADE-11 | Retail | A hidden 'Fade unless hovered' panel at Faded opacity 0: /pm unlock, then the editor's per-panel unlock, each fade it in to full opacity with its outline, never to nothing | pass (owner-marked 2026-12-17) |
| ATTACH-17 | Retail | A panel attached to CharacterFrame fades out after the window closes and fades in when it opens; with the fade switched off it goes at once | pass (owner-marked 2026-12-17) |
| FOREVER-18 | Forever | Re-run FADE-9, FADE-10, FADE-11 and ATTACH-17 (ContainerFrame1 in place of CharacterFrame) on Forever with no Lua error | pass (owner-marked 2026-12-17) |

## PartyFrameEnhanced

| Check | Client | What to see | Result |
|---|---|---|---|
| WIN-9 | retail | Solo, fade-out 1 s, /pfe unlock, then pull a dummy at rest and again mid-fade-in: 'Locked — combat started', the stand-in fades away and is gone, no placeholder left, no ADDON_ACTION_BLOCKED | pass (owner-marked 2026-12-17) |
| WIN-10 | retail | Both durations 1 s, unlocked solo; get invited mid-fade-in: placeholders jump to the real party frames at once while the stand-in fades away; leave: the stand-in fades back in and party1's placeholders move onto it at once | pass (owner-marked 2026-12-17) |
| FOREVER-27 | forever | Run WIN-9 and WIN-10 on a live WoW Forever client, solo on either Blizzard layout: same as on Retail, no blocked action or Lua error | pass (owner-marked 2026-12-17) |

## PremadeGroupsFilterExtension

| Check | Client | What to see | Result |
|---|---|---|---|
| FADE-10 | retail | Durations at 1 s: (1) the pull ends /pgfe test and the panel leaves where it stands, fading or at once, never jumping under the Group Finder first; /pgfe test is refused in combat; it is docked at full strength afterwards. (2) /pgfe skin fades the panel in alone, the close fades it out, a reopen mid-fade turns it round. (3) With the mode on, the Group Finder docks the panel and lets it go alone at full strength, and Alt-Z twice keeps it alone. (4) The collapsed panel alone fades out and in as one piece, the 'Test mode:' title word throughout, with no strip. | pass (owner-marked 2026-12-17) |

## PrettyChat

| Check | Client | What to see | Result |
|---|---|---|---|
| TEST-11 | retail+forever | With Fade in and Fade out set to 1 s, Test this category pressed while the console fades out turns the fade round and the Loot report lands; /pc test fades in with the whole report; two quick clicks on the /pc skin eye fade the console out and back in, the eye ends lit, and the sample is written once | pass (owner-marked 2026-12-17) |
| TEST-12 | retail+forever | Record row: for each of the eleven link-slot PC-23 keys met live, write <KEY>: link or <KEY>: plain with the client; a key that arrives plain becomes a PLAIN_SLOTS change for the owner | pass (owner-marked 2026-12-17) |

## QuickComms

| Check | Client | What to see | Result |
|---|---|---|---|
| PAD-34 | Retail, then Forever | (rewritten, Result cleared) /qc test: pad and dial Test group 4 show the marker arts, the eraser, 4 ping glyphs, then World markers' white broom, then two names; no art twice; clicks only print the placeholder line | pass (owner-marked 2026-12-17) |
| WM-6 | Retail | (fixed: Solo preset, Result cleared) Preview as Solo: Yellow star echoes 'would place the Yellow star world marker <icon> where you click', Clear all echoes 'would clear every world marker'; nothing placed; /qc test shows the broom | pass (owner-marked 2026-12-17) |
| WM-7 | Forever, then Retail | Fresh profile, Preview as Solo: Yellow star and Clear all both echo WM-6's lines or both print '(nothing sent: World markers are not on this client.)', matching WM-F1; nothing placed; /qc test shows the broom at slot 14 | pass (owner-marked 2026-12-17) |
| SW-5 | Retail, then Forever | Fresh profile, Preview as Solo: Thanks clicked six times echoes a mix of its shipped wordings, never twice running, nothing said; first M+ (Retail) or Dungeon (Forever) preset: Hello does the same | pass (owner-marked 2026-12-17) |
| MS-6 | Retail, then Forever | Fresh profile, Preview as the first Raid: Pull in 10 prints '/rw Pull in 10', 'would run your macro:', '  /countdown 10', and no timer starts; with Focus and assist placed, under the first M+/Dungeon: Focus target prints 'Focusing <target>' and Mark focus skull prints the skull and <focus>, then their macro lines; nothing runs | pass (owner-marked 2026-12-17) |
| FADE-9 | Retail, then Forever | Pad Visibility In combat only: /qc test fades the pad in with the strip at full strength reading '<name>  TEST MODE'; off hides it at once; /qc preview world and End preview do the same with PREVIEW | pass (owner-marked 2026-12-17) |

## RangeMaster

| Check | Client | What to see | Result |
|---|---|---|---|
| MODES-17 | both | Set both fade durations to 1.0, tick then untick Test mode, then stop /rm sim: each display fades out still wearing its amber or cyan strip. A target selected mid-fade climbs back with no strip. An All nameplates stand-in fades out with the others when Test mode ends or on /rm unlock then /rm lock, and never vanishes at once | pass (owner-marked 2026-12-17) |
| FADE-10 | both | Set both durations to 1.0 with no target. Stop and restart /rm sim mid-fade, and /rm lock then /rm unlock mid-fade: the containers climb back from where they were and never vanish. /rm unlock fades every container in with its drag strip | pass (owner-marked 2026-12-17) |

## TradeCraft

| Check | Client | What to see | Result |
|---|---|---|---|
| CHOOSE-9 | forever | The chooser shows an amber 'PREVIEW: the cards show sample recipes, not yours.' band under its title band with nothing covered; right-click opens no menu; under another skin it takes that skin's strip color; the four elixir rows show client names and icons | pass (owner-marked 2026-12-17) |
| TEST-8 | forever | In /tc test, Weak Flux's reagent header reads 'Vendor · 2c' in coins, matching its row and the Footer; Copper Ore's header and its bag tooltip line both end '· AH 1g 23s 45c', even with Auctionator off | pass (owner-marked 2026-12-17) |
| FADE-7 | forever | /tc test fades in the shopping window, tracker, mats bar and Recipe tree; turning it off fades the first three out, the test-opened tree goes at once, and the tree's open/close state is not changed | pass (owner-marked 2026-12-17) |
| TEST-1 | forever | (reworded, Result cleared) Copper Ore's sample tooltip line now ends '· AH 1g 23s 45c'; the rest of the samples are unchanged | pass (owner-marked 2026-12-17) |
| TEST-3 | forever | (reworded, Result cleared) The sample arrow shows only with Show waypoints with on TradeCraft's arrow (or TomTom with TomTom disabled); Chat only, or TomTom enabled, shows no arrow and no band, even after an arrow was drawn earlier in the session | pass (owner-marked 2026-12-17) |
| TEST-7 | forever | (reworded, Result cleared) Gathered sample tags read 'TEST · Gathered · <kind> · AH' plus coins; the vendor tag carries no AH | pass (owner-marked 2026-12-17) |

## WhatGroup

| Check | Client | What to see | Result |
|---|---|---|---|
| TEST-19 | retail | /wg test notify (also the Test notification button, notify sparse, notify long): an amber 'PREVIEW: ...' strip sits under the title bar with no title word; right-click End preview closes it; Close and ESC also clear it; ticking Test mode swaps the strips, never both; no ADDON_ACTION_BLOCKED | pass (owner-marked 2026-12-17) |
| POPUP-1 | retail | amended: /wg test notify popup also wears the amber preview strip under its title bar with no mode word (Result blank) | pass (owner-marked 2026-12-17) |
| TEST-9 | retail | amended: with test mode on, /wg test notify unticks the box and the test strip is replaced by the preview strip, never both (Result cleared) | pass (owner-marked 2026-12-17) |


## Added 2026-12-17

| Check | Client | What to see | Result |
|---|---|---|---|
| SM-JOBS-1 (CharacterLedger) | Forever | A first detach and a first merge fade in, never appearing at once | pass (owner-marked 2026-12-17) |
| CF-1 (OutfitterReborn §46) | Forever, then Retail | Left-click an equipped item: its flyout opens and stays open, the item on the cursor | pass (owner-marked 2026-12-17) |
| CF-2 (OutfitterReborn §46) | Forever, then Retail | Drag, right-click (use) and shift-click (link) are unchanged | pass (owner-marked 2026-12-17) |
| CF-3 (OutfitterReborn §46) | Forever, then Retail | With no arrow shown, a click only picks up | pass (owner-marked 2026-12-17) |
| CF-4 (OutfitterReborn §46) | Forever, then Retail | Enter combat while hovering an armed slot: no Lua error, no ADDON_ACTION_BLOCKED | pass (owner-marked 2026-12-17) |
| CF-5 (OutfitterReborn §46) | Forever, then Retail | In combat, open a flyout with its arrow and pick an item: not blocked (T-1 regression) | pass (owner-marked 2026-12-17) |
| CF-6 (OutfitterReborn §46) | Forever, then Retail | The issecurevariable line after a click prints all true | pass (owner-marked 2026-12-17) |
| CF-7 (OutfitterReborn §46) | Retail | Retail: CF-1 to CF-6 and CF-8 | pass (owner-marked 2026-12-17) |
| CF-8 (OutfitterReborn §46) | Forever, then Retail | Hover an armed slot: the tooltip shows and stays | pass (owner-marked 2026-12-17) |
| CF-9 (OutfitterReborn §46) | Forever | Forever: after a raise of the sheet, the arrow sits 3 levels under its slot and still opens by its own click | pass (owner-marked 2026-12-17) |
| T-1a, OR4-1 (OutfitterReborn, re-opened) | Retail | Rewritten for the slot click; Results cleared | pass (owner-marked 2026-12-17) |
