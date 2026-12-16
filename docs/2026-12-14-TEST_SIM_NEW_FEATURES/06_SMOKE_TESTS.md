# 2026-12-14 test and sim data for the batch features: smoke tests

The in-game checks the test- and sim-data run added or reworded, in 19 addons on branch `feat/2026-12-14-test-sim`, plus
the DropWatcher auto-size fix and the CharacterLedger tooltip redesign that landed on the same branch. Record each result in
the Result column as `passed` or `failed: <what>`. Each row is a one-line summary; the full steps are in the repo's own smoke
file under the same ID. Client: Both, Retail or Forever. Nobody has run any of them yet.

97 checks.

## AbsorbTracker

Full steps: `AbsorbTracker/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| BAR-32 | Both | All six bars on, /at sim start fight: the absorb bars play the shield; the heal-absorb bars show with their own strips and read 0 (rewritten clause, Result blank) | pass (owner-marked 2026-12-16) |
| BAR-33 | Both | /at unlock: the Player bar reads 'Absorb' and Player heal absorb reads 'Heal absorb', both three-fifths full, not clipped under a wide skin face | pass (owner-marked 2026-12-16) |
| SIM-13 | Both | healabsorb is 4th in the picker and plays 25/50/75/120%/60/20% then 'Heal absorb cleared' on Player heal absorb while the Player bar reads 0; the strip reads 'a simulated heal absorb'; second pass on Custom 100000 labels 'of the bar's maximum' | pass (owner-marked 2026-12-16) |
| SIM-14 | Both | On a fresh profile, /at sim start healabsorb (or picker Start) refuses with one line and the Sim mode box stays unticked; fight still plays; after /at toggle playerheal it plays | pass (owner-marked 2026-12-16) |
| SIM-15 | Both | Sim on an attached Player bar with Border offset 8, Text above the bar, RTL fill, strata High: step window docks beside the bar, strip clears the border, text is not under the strip or (unlocked) the drag handle | pass (owner-marked 2026-12-16) |

## BankLedger

Full steps: `BankLedger/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| LEDG-78 | Both | The folded ledger window shows red SIM under the Personal bank sim and TEST MODE when test mode is ticked; each word clears on sim stop, untick or combat; the strip returns only on expand; the word stays legible under two other skins | pass (owner-marked 2026-12-16) |
| SESS-23 | Both | A folded and closed session window opened by /bl session shows SAMPLE and opened by the Personal bank sim shows SIM; expand shows the cyan strip; sim stop clears the word; at narrowest width the word sits between the title and the marks; a skin switch keeps it red | pass (owner-marked 2026-12-16) |

## CharacterLedger

Full steps: `CharacterLedger/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| SM-TS-11 | Forever | With a specialization of your own (or set with /cl spec dragonscale), start the fishing trip: the sample's Leatherworking 146/150 tooltip has no Specialization line, the popup has no spec group, and /cl spec lists none; after the stop your own line is back | pass (owner-marked 2026-12-16) |
| SM-TS-12 | Forever | /cl test, Journal Alts, Professions: the Paladin's Blacksmithing reads '300/300 · Hammer' and its tooltip 'Weaponsmith · Master Hammersmith (set by hand)'; the Warrior's reads 218/225 with 'available: Armor or Weapon' | pass (owner-marked 2026-12-16) |
| SM-TS-13 | Forever | /cl test specs: Leatherworking reads 225/225 with 'at level 40: Dragonscale, Elemental or Tribal'; the popup lists three schools with their quest givers, each 'Needs level 40.'; the Log rises to 225; /cl test sample brings back 146/150; /cl test bogus names all three words | pass (owner-marked 2026-12-16) |
| SM-TS-14 | Forever | /cl test, Journal Alts, Weapons: the Warrior's Swords reads 205/205 (Lv 41 target, no 'At 205 against the boss' line) and Maces 188/205 (has the 'At 205 against the boss' line) | pass (owner-marked 2026-12-16) |
| SM-TS-15 | Forever | Above level 22, start the trip and hover the Defense stat: 'No crits from a +3 boss at' shows your own level's number (440 at 60) with no not-live footer; Guns still reads 'Against a Lv 22 target (defense 110)' | pass (owner-marked 2026-12-16) |
| SM-TS-16 | Forever | In test mode and then in a session: the folded Journal's title names the mode, a folded family window reads '<Family> - Simulation', and a collapsed detached block and an all-collapsed merged window keep their amber or cyan strip | pass (owner-marked 2026-12-16) |
| SM-ROWTIP-1 | Forever | CL-TIP: a weapon skill tooltip (Bows) reads as option A: name and numbers on one line, Weapon skill under it, short muted fact labels, target and boss groups with indented rows, notes at the foot, one click hint per line | pass (owner-marked 2026-12-16) |
| SM-ROWTIP-2 | Forever | CL-TIP: a profession tooltip (Fishing and a primary profession) in the new layout | pass (owner-marked 2026-12-16) |
| SM-ROWTIP-3 | Forever | CL-TIP: Ranged Crit: Bar scale: 30% is full under the name, short labels, the estimate note at the foot | pass (owner-marked 2026-12-16) |
| SM-ROWTIP-4 | Forever | CL-TIP: Agility: What it gives you, labels without from Agility, the 1% crit per line on its own; other stats bar-scale wording | pass (owner-marked 2026-12-16) |
| SM-ROWTIP-5 | Forever | CL-TIP: an alt tooltip in the Journal (Their cap, the alt level, no live readings) | pass (owner-marked 2026-12-16) |
| SM-ROWTIP-6 | Forever | CL-TIP: click hints one per line, never split; tooltips at least 310 px wide | pass (owner-marked 2026-12-16) |
| SM-R6-4, SM-CL20-1..4, SM-TS-14, SM-TS-15, SM-DISP-48 | Forever | CL-TIP amended these rows for the new tooltip wording; Results cleared | pass (owner-marked 2026-12-16) |

## CombatTrail

Full steps: `CombatTrail/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| SM-CT-MN8 | Both | (amended) Fold HUD, Results and detached Combat Sequence (Retail: also detached Race window); in /ct test each folded title reads '<title> · TEST', in /ct sim newbest (race-newbest) '· SIM' | pass (owner-marked 2026-12-16) |
| SM-CT-M20 | Both | With Show title off, fold the HUD, the detached Combat Sequence and (Retail) the Race window; folded bands read TEST then SIM alone; expanded, the strip shows and the band has no words | pass (owner-marked 2026-12-16) |
| SM-CT-M21 | Forever | /ct test notree: HUD footer names the sample hunter alone (no tree, no ' · '); plain /ct test reads 'Beast Mastery · <name>'; the word switches in place | pass (owner-marked 2026-12-16) |
| SM-CT-M22 | Both | /ct sim newbest: fold the HUD and detached Combat Sequence at Combat starts, expand after the card; panel stays, bands read SIM, lines catch up, Results step opens folded, folds survive /reload | pass (owner-marked 2026-12-16) |
| SM-CT-M23 | Retail | Race window attached under a folded HUD in /ct test race running/result reads 'Race · TEST'; detached and folded through /ct sim race-newbest reads 'Race · SIM' and expands to the result card | pass (owner-marked 2026-12-16) |

## ConsumableMaster

Full steps: `ConsumableMaster/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| CM51-8 | wow Forever | On every class with talent points spent, the leading talent tab's position (1-3) matches /cm dump's <classID>_t<n> key and the tree the Stat Priority banner names | pass (owner-marked 2026-12-16) |
| CM51-9 | wow Forever | Untick Follow my current spec and view Druid - Restoration: the list and the Stat Food/Flask/Elixir/Scroll tabs follow that tree while the bar's KCM_* icons stay the same; a tree move keeps the view; ticking Follow brings it back | pass (owner-marked 2026-12-16) |

## DropWatcher

Full steps: `DropWatcher/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| COMPACT-13 | Both | (amended) The card preview's two looters are library sample people (Sample…/Mock…, First Surname on Forever), a plate wearer on the legs, never Thrallgar or Lysaria | pass (owner-marked 2026-12-16) |
| COMPACT-15 | Both | With no rings or legs worn, the preview shows slot pictures and the sample names in their quality color with a text tooltip of name and level; the levels sit near your gear's; on Forever the legs' reason is the soulbound rule, never bonus roll | pass (owner-marked 2026-12-16) |
| COMPACT-16 | Both | Compact fit: /dw test grows the window to 900 with its cards scrolling and the TEST strip above the first card; off returns to 220 and the empty state; a sim loot step grows the window with the SIM strip never covering a card | pass (owner-marked 2026-12-16) |
| SIT-9 | Both | (amended) /dw sim start dungeon with the reminder on prints one [sim] line once the group forms, and none with the row off | pass (owner-marked 2026-12-16) |
| SIT-10 | Retail (Forever checked silent) | The sim reminder prints one [sim] line at the dungeon and key joins, none at the key's start or in world; the real loot spec is unchanged after stop; Forever prints nothing | pass (owner-marked 2026-12-16) |
| FEED-119 | Both | Folding through the stock mark in test mode shows TEST MODE/TEST on the band and the strip again on expand; in a sim it shows SIM, and n new counts simulated drops; nothing is whispered | pass (owner-marked 2026-12-16) |
| COMPACT-17 | Both | Owner report 2026-12-15 (DW-FIT): auto size never grows the compact window past its own height (560 after Reset), a drag on Drops still sets the tallest; COMPACT-14 and COMPACT-16 amended to match | pass (owner-marked 2026-12-16) |

## ItemSearch

Full steps: `ItemSearch/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| WINDOW-15 | Forever | /is test, click Wanted Notice: its icon and name draw; the Quests tab has one 'Quest item (quest unknown)' row; hovering the header icon shows Drops from, then a Quests heading with one muted unknown line | pass (owner-marked 2026-12-16) |
| WINDOW-16 | Forever | /is test, hover Tigerseye: one 'Drop for quest' line and no 'Reward from'; with Hide completed quests off, The Quarry Ledger 'Reward from' line shows last with the check mark; the Quests tab shows a Completed row | pass (owner-marked 2026-12-16) |
| WINDOW-17 | Forever | pick a game icon and a tinted glyph for two sections, /is test, hover Tigerseye: six headings, each with its icon (the picks among them); each of the six window tabs' headers carries the same icon | pass (owner-marked 2026-12-16) |
| WINDOW-14 (extended) | Forever | with test mode off, fold the window then /is test: it expands on Linen Cloth under the strip with a bare title; the same via /is skin's picker preview | pass (owner-marked 2026-12-16) |
| IS-43 (extended) | Forever | in test mode, Tough Jerky shows one 'Drop for quest' row for Rations for the Watch and no 'Reward from' row, in the tab and the tooltip | pass (owner-marked 2026-12-16) |
| WINDOW-3 (sign-off cleared) | Forever | /is test shows twelve sample items in Matches; the rest of the check is unchanged | pass (owner-marked 2026-12-16) |

## KickCD

Full steps: `KickCD/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| SIM-27 | Both | `item` scenario with a listed Healthstone you don't carry: icon drawn ready, cools on use, leaves and comes back still cooling, ready again at expiry; labels name the item; repeat with a worn trinket | pass (owner-marked 2026-12-16) |
| SIM-28 | Both | `/kcd sim start item` with no item listed refuses with the 'tracks no item' line (a disabled row too); after a stop the grid shows your real items (a drawn-but-not-carried icon goes, a carried one hidden by the session comes back) | pass (owner-marked 2026-12-16) |
| SIM-29 | Both | label font at the slider's top value, `/kcd sim start boss`: the cyan sim strip sits above the label text, never across it | pass (owner-marked 2026-12-16) |
| SIM-4 | Both | (amended; owner pass withdrawn) idle `/kcd sim` lists 'pull, boss, miss, leave, item' | pass (owner-marked 2026-12-16) |
| SPELLS-25 | Both | (amended) hovering Add type: the tooltip ends with '/kcd sim start item shows one in a made-up fight.' | pass (owner-marked 2026-12-16) |
| LABEL-18 | Both | (amended) at a large font, LEFT on RIGHT grows right and RIGHT on LEFT grows left, away from the grid; CENTER on TOP stays centered on the top edge | pass (owner-marked 2026-12-16) |

## LibKa0sSkinTester

Full steps: `LibKa0sSkinTester/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| PICKER-28 | Retail | With the profile storing the showroom folded, /st skin opens it as the title bar alone with the eye lit; a pick repaints the bar; the picker's close closes it; /st show reopens it folded | pass (owner-marked 2026-12-16) |
| FOREVER-14 | Forever | Fold, expand, drag, /reload and combat as in SHOW-70, and the header-mark specimen's dash/plus faces as in SHOW-71, under the WoW Forever skin and Obsidian | pass (owner-marked 2026-12-16) |
| SHOW-72 | Retail | Reset position while folded moves the bar to a centered window's top edge and stays folded; expand opens it centered at 960 x 640; nothing is restored after /reload | pass (owner-marked 2026-12-16) |
| SHOW-73 | Retail | /st set minimized true/false/toggle folds and expands the open showroom, /st list shows minimized under [general], and Reset all settings opens a folded showroom expanded | pass (owner-marked 2026-12-16) |

## LootHistory

Full steps: `LootHistory/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| TM-6 | Both | /lh test: farm list By day groups two today and By zone lists a session under its zone; Details Fish caught counts, oldest Kills tab shows saved-before note, newest an Unknown creature and a no-item kill; Holdings shows Mail and Auctions columns, split holders, gray day-old mail Last seen, iLvl column and a stable sample AH price | pass (owner-marked 2026-12-16) |
| TOAST-41 | Both | /lh toast test edge: the upgrade sample shows the question mark and the appearance sample the Appearance kind icon; /lh toast test brings back the sword and plate chest | pass (owner-marked 2026-12-16) |
| SIM-20 | Both | /lh sim start farm plays start, two catches, a two-mob kill, an XP-only mob and finish; Kills tab names both kills with the split loot, third mob not looted, Fish caught 2, catches under Fishing; stop leaves no session or armed cast; a farm session open during /lh sim start loot names its kill | pass (owner-marked 2026-12-16) |

## MultiMeters

Full steps: `MultiMeters/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| INSIGHTS-11 | Retail | /mm test, open Insights: amber strip under its title bar, no title word. Untick Test mode: strip goes, window redraws on live data. Sim dungeon last step: cyan strip | pass (owner-marked 2026-12-16) |
| INSIGHTS-12 | Retail | /mm test: Insights' Overall cards read 10:36 with the segment's DPS/HPS. An Overall meter window shows 3x Current's totals with the same rows and rates | pass (owner-marked 2026-12-16) |
| SIM-10 | Retail | (re-opened, minimized clause new) sim strip on every expanded window, no title word. A minimized window reads SIM in cyan (see SIM-23). Strip goes at stop | pass (owner-marked 2026-12-16) |
| SIM-22 | Retail | Sim dungeon played through then stopped: the Insights it opened closes. With Insights open on Overall before the run, it stays open, back on Overall | pass (owner-marked 2026-12-16) |
| SIM-23 | Retail | Minimize a window mid-session: title reads name then SIM in cyan, strip gone. Expand: word goes, strip back. Stop while minimized: word goes. Test mode still shows red TEST MODE | pass (owner-marked 2026-12-16) |
| SIM-24 | Retail | sim raid: last step opens Insights with 20 players, Utility list scrolls. sim wipe: Insights on the wipe with 5 deaths, reset empties it, re-pull shows Available after combat, then it refills | pass (owner-marked 2026-12-16) |
| SIM-25 | Retail | /mm sim start ranks: 7 steps. First pull: tank row glides up past the damage dealers and back down, nobody dead. Second pull: a row fades in. Third: the leaver fades out, rows below glide up | pass (owner-marked 2026-12-16) |
| GRID-39 | Retail | (unsigned, reworded) rank slide checked in /mm sim start ranks' first pull | pass (owner-marked 2026-12-16) |
| GRID-41 | Retail | (unsigned, reworded) fade-in and fade-out checked in /mm sim start ranks' second and third pulls | pass (owner-marked 2026-12-16) |
| GRID-42 | Retail | (unsigned, amended) each of the three row-animation tooltips ends 'Watch it with /mm sim start ranks.' | pass (owner-marked 2026-12-16) |
| GRID-43 | Retail | (unsigned, reworded) Flash changed values checked in /mm sim start ranks' first pull | pass (owner-marked 2026-12-16) |

## OutfitterReborn

Full steps: `OutfitterReborn/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| TSM-OR-6 | Retail | /or test: Test Outfit 2's gear > Automation reads Quest Turn-in, ticked under Questing; Test Outfit 6 reads Fishing (Fishing... under Activities) with Turn trigger off ticked; every row grayed 'Not available in test mode' | pass (owner-marked 2026-12-16) |
| TSM-OR-7 | wow Forever | Same as TSM-OR-6: no Questing category; Quest Turn-in ticked under Activities for Test Outfit 2; Test Outfit 6 as on Retail | pass (owner-marked 2026-12-16) |
| TSM-OR-8 | Both clients | Fold the bar, /or test: band plus amber strip, no buttons; expand shows the seven samples; fold and end test mode: bar stays folded, no strip | pass (owner-marked 2026-12-16) |
| TSM-OR-9 | wow Forever | Sheet closed, /or test (window alone): window key opens the sheet with the window docked and still listing the samples; second press closes both; test mode stays on; no Lua error | pass (owner-marked 2026-12-16) |

## PanelMaster

Full steps: `PanelMaster/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| LOOK-33 | r+f | With Fade unless hovered and Faded opacity 0: unlock, move the cursor away, /pm lock. The panel fades out over about 0.3 s instead of vanishing. | pass (owner-marked 2026-12-16) |
| LABEL-12 | r+f | Label 'Übersicht · Dégâts' in Friz Quadrata TT: every glyph draws (no ? or box), and when narrowed it ends in '...' with no broken character. | pass (owner-marked 2026-12-16) |
| ATTACH-14 | r+f | Attached to CharacterFrame with the window closed: /pm unlock shows the panel with its outline, /pm lock hides it, and pressing C brings it back. | pass (owner-marked 2026-12-16) |
| ATTACH-15 | r+f | Unlocked overlay names read '(attached to ChatFrame1)', '(attached to CharacterFrame, which is hidden)' (updates on C) and '(waiting for NoSuchFrame)'. A free panel reads its bare name. The waiting panel drags and stays put after /reload. Show names off hides the words. | pass (owner-marked 2026-12-16) |
| ATTACH-16 | r | A CENTER label on a panel attached to ChatFrame1 stays centered and truncates live as the chat window is resized narrower and wider. | pass (owner-marked 2026-12-16) |
| FOREVER-16 | f | On Forever, LOOK-30, LOOK-31, LOOK-33 and ATTACH-15 (with ContainerFrame1) pass with no Lua error. | pass (owner-marked 2026-12-16) |
| ATTACH-10 | r+f | Reworded, Result still blank: unlocked, attached panel A shows its outline and name followed by '(attached to <B frame>)', and it refuses the drag. | pass (owner-marked 2026-12-16) |

## PartyFrameEnhanced

Full steps: `PartyFrameEnhanced/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| FADE-11 | Retail | Unlocked in free placement with Own range check and opacities 0.3/0.6/0.2: party4's cast bar, target and pet placeholders show three different opacities, the rest are full; a slider moves party4 at once; Copy party frame and Off bring it back to full | pass (owner-marked 2026-12-16) |
| PREV-13 | Retail | Solo on the classic layout with Include my own row on and elements attached: /pfe unlock puts your cast bar, target and pet placeholders beside your player frame; unticking the row or switching to the raid-style layout removes them; /pfe lock clears them | pass (owner-marked 2026-12-16) |
| FOREVER-25 | Forever | Run CAST-14, UNIT-17, FADE-11 and PREV-13 on a live Forever client: two-word sample names are cut with an ellipsis inside their bars, party4 is dimmed under Own range check, and your row sits on the player frame solo | pass (owner-marked 2026-12-16) |

## PremadeGroupsFilterExtension

Full steps: `PremadeGroupsFilterExtension/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| BLOCK-8 | Retail | Blocked Leaders > General shows the lead-in and 'Blocked by PGFE' in the skin's red under the switch and above the note, follows a skin switch, and matches BLOCK-2's live tooltip line | pass (owner-marked 2026-12-16) |
| BLOCK-9 | Retail | Blocked leaders tab empty shows '0 blocked leader(s):' plus the empty line; 25 made-up names list sorted under '25 blocked leader(s):' and the tab scrolls; removing them all brings the empty line back | pass (owner-marked 2026-12-16) |
| TEST-9 | Retail | /pgfe test with PGF never opened: Save as prints one not-on-Dungeons line; after PGF was last closed on Dungeons, Save as and a preset load carry PGF's M+ rating with no line and no error | pass (owner-marked 2026-12-16) |
| BLOCK-4 | Retail | (amended) the General tab also shows the tooltip-line preview (BLOCK-8) between the switch and the note | pass (owner-marked 2026-12-16) |
| BLOCK-5 | Retail | (step added) a leader with an accented name blocked from the menu: their groups hide, the tooltip line shows, and the page lists the name with its accent | pass (owner-marked 2026-12-16) |
| SKIN-61 | Retail | (step added) with the Group Finder closed, /pgfe test: the panel alone shows the same accent rings and squares on checked boxes, centered, none on unchecked ones | pass (owner-marked 2026-12-16) |

## PrettyChat

Full steps: `PrettyChat/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| TEST-9 | Retail | Tradeskill > Skill Up Preview shows Sample in the default's orange, not link green; follows a New color edit; the live skill-up line agrees; record which other new lines arrive as plain text | pass (owner-marked 2026-12-16) |
| FOREVER-18 | Forever | TEST-9 on Forever with First Aid: orange Sample in the Preview, and the live skill-up line agrees | pass (owner-marked 2026-12-16) |
| FOREVER-19 | Forever | Categories gate notice under the WoW Forever skin: each gate's line in a readable warning color, and /pc set General.visibility never shows it with the page open | pass (owner-marked 2026-12-16) |
| TEST-10 | Retail | Enable Loot off: /pc test formatstring LOOT_ITEM_SELF prints the category-off line under the Loot header; stood down, Test messages prints the stood-down line second and the Loot block opens with its category-off line | pass (owner-marked 2026-12-16) |

## QuickComms

Full steps: `QuickComms/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| PAD-34 | Retail, then Forever | /qc test: Test group 4 on the pad and dial 1 shows the 8 untinted raid marker icons, the white Clear mark eraser and the 4 colored ping glyphs; a click echoes '(test-mode placeholder: nothing sent)' and nothing is marked or pinged | pass (owner-marked 2026-12-16) |
| SEND-11 | Retail, then Forever | Callout cooldown 5 + /qc test: a placeholder click sweeps square for about 5 s, a second click prints 'would send nothing: still cooling down'; at 0 there is no sweep; /qc preview world with a 10 s callout on pad and dial: both sweep (the wedge round); ending the preview clears the sweeps and a live press is not held | pass (owner-marked 2026-12-16) |
| EDIT-41 | Retail, then Forever | /qc preview world with GG's three wordings: about six clicks echo a mix of wordings, never the same twice in a row, and nothing is sent; live presses afterwards still never repeat | pass (owner-marked 2026-12-16) |
| PAD-35 | Retail, then Forever | A folded pad under /qc test stays folded, its handle reads '<name>  TEST MODE' and no buttons show; expanding shows the test groups; the fold survives test mode off and /reload; under /qc preview world the handle reads '<name>  PREVIEW' | pass (owner-marked 2026-12-16) |

## RangeMaster

Full steps: `RangeMaster/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| MODES-16 | Both | On a Mage with no target, set the spell list to 999999,116 (Forever: 999999,133) and add a spell of another class by ID; in Test mode and through a whole /rm sim, the question-mark chip and the other class's chip stay the unknown color while the known spell is lit (and in the sweep lights and dims) | pass (owner-marked 2026-12-16) |
| CONT-21 | Both | With no target and Test mode on, drag, remove and add spells on the Spell list: the chips on screen follow each edit at once under the amber strip; 12 spells draw one row at 20 px; Use class defaults brings the defaults back; a note above the Spell list names /rm sim | pass (owner-marked 2026-12-16) |
| ANCHOR-19 | Both (Forever only where an elvui or suf build loads) | With no target or focus, a target container on ElvUI and a focus container on Shadowed Unit Frames show on their frames in Test mode with the amber strip and 20–25; with the provider off they show at their screen point with the strip; /rm sim gives them the cyan strip and walks the bands | pass (owner-marked 2026-12-16) |

## TradeCraft

Full steps: `TradeCraft/docs/smoke-tests.md`, same ID.

| ID | Client | Check | Result |
|---|---|---|---|
| TEST-6 | Forever | A shopping list or floating Recipe tree folded in test mode shows no band and reads 'TEST · TradeCraft - <name>' with the word whole; expanding brings the band back and a plain title; test mode off leaves it folded with a plain title; a folded tracker keeps its amber band and a plain title | pass (owner-marked 2026-12-16) |
| TEST-7 | Forever | In test mode the Professions reagent tags read 'TEST · Gathered · <kind> · 1g 23s 45c' / 'TEST · Vendor · 2s 50c' / 'TEST · Crafted' in coin icons; record whether a 'Mob drop' tag with three coins fits the 180 px slot and clears the name; the hover tooltip stays live; off returns live text at once | pass (owner-marked 2026-12-16) |
