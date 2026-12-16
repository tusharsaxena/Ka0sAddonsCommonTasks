# 2026-12-13 issue batch: smoke tests

These are the in-game checks that the 2026-12-13 issue batch added or rewrote in 21 addon repos, on branch
`feat/2026-12-13-issue-batch`. The owner runs them in game. Record each result in the Result column as `passed` or
`failed: <what>`. Each row is a one-line summary. The full steps live in the repo's own smoke file, which is named
under each section, and the ID matches the check there. Item is the batch item in `plan-data/items.tsv` that added the check.

How to read the Client column: Retail means the check runs on Retail only, Forever means WoW Forever only, and Both
means it runs on each client. Forever-only addons (for example Item Search) are Forever throughout.

## Summary

| Repo | Checks | Clients |
|---|---|---|
| AbsorbTracker | 23 | Both 7, Forever 1, Retail 15 |
| AuraMaster | 4 | Both 4 |
| BankLedger | 2 | Both 2 |
| CharacterLedger | 18 | Forever 18 |
| CombatTrail | 4 | Both 3, Forever 1 |
| ConsumableMaster | 9 | Both 2, Forever 6, Retail 1 |
| DropWatcher | 16 | Both 13, Retail 3 |
| ItemSearch | 9 | Forever 9 |
| KickCD | 9 | Both 8, Retail 1 |
| LibKa0sSkinTester | 1 | Both 1 |
| LootHistory | 27 | Both 27 |
| MultiMeters | 21 | Retail 21 |
| OutfitterReborn | 70 | Both 40, Forever 14, Retail 16 |
| PanelMaster | 38 | Forever 3, Retail 35 |
| PartyFrameEnhanced | 31 | Both 1, Forever 7, Retail 23 |
| PremadeGroupsFilterExtension | 12 | Retail 12 |
| PrettyChat | 13 | Both 5, Forever 2, Retail 6 |
| QuickComms | 19 | Both 17, Retail 2 |
| RangeMaster | 8 | Both 8 |
| TradeCraft | 5 | Forever 5 |
| WhatGroup | 5 | Retail 5 |
| **Total** | **344** | |

## AbsorbTracker

Smoke file: `../AbsorbTracker/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| BAR-30 | AT-8 | Both | Appearance's Unit picker lists the three heal-absorb bars after Player, Target and Focus, all off by default; enabling one shows a red-purple bar stacked below Player, and `/at toggle targetheal` and `focusheal` stack below it, with no absorb bar moving. | pass (owner-marked 2026-12-16) |
| BAR-31 | AT-8 | Retail | A heal-absorb bar fills only from a heal absorb (against max health) and drains as healing is eaten, while a shield moves only the absorb bar; Target heal absorb follows the target, class color works, and restricted content gives no Lua error. | pass (owner-marked 2026-12-16) |
| BAR-32 | AT-8 | Retail | Target and Focus heal absorb link to and copy from Player heal absorb (never the Player bar); the CLI `get` shows the mirrored note, `barColorFromSkin` works, and Defaults and the sim cover the three bars. | pass (owner-marked 2026-12-16) |
| LOOK-26 | AT-9 | Both | Size and position gains a Layer heading with Frame strata (Background, Low, Medium, High; default Medium) and its tooltip; Low puts the bar under the character panel and High draws it over. | pass (owner-marked 2026-12-16) |
| LOOK-27 | AT-9 | Retail | Frame strata per unit: Target on High draws over Player, Link to Player follows Player's strata and keeps its own, `/at set units.target.strata` accepts LOW and refuses DIALOG, `/at list` shows the rows, and Defaults resets to Medium. | pass (owner-marked 2026-12-16) |
| LOOK-28 | AT-3 | Both | Bar > Border gains Border offset (px), -10 to 20, default 0, with its tooltip; 10 px moves a visible border out evenly at once without moving the fill or text, and the drag strip sits above the moved border. | pass (owner-marked 2026-12-16) |
| LOOK-29 | AT-3 | Retail | Border offset per unit through Link to Player and Copy from Player, applies to the skin's edge too, `/at set` clamps 99 to 20, `/at list` shows the rows, and Defaults resets it. | pass (owner-marked 2026-12-16) |
| LOOK-30 | AT-4 | Both | Bar > Fill gains Fill direction (Left to right, Right to left) with its tooltip; Right to left makes the placeholder and the live shield fill from the right edge at once and survives `/reload`. | pass (owner-marked 2026-12-16) |
| LOOK-31 | AT-4 | Retail | Fill direction per unit through Link to Player and Copy from Player; `/at set units.target.fillDirection LTR` works and LEFT is refused naming LTR, RTL; `/at list` shows the rows and Defaults resets them. | pass (owner-marked 2026-12-16) |
| LOOK-32 | AT-2 | Both | Text tab gains Text position (eight choices, default Inside, center) and Text X/Y offsets; each choice moves the placeholder text to the right place at once. | pass (owner-marked 2026-12-16) |
| LOOK-33 | AT-2 | Retail | Text position per unit through Link to Player, Copy from Player and the CLI; record whether text below or above a bar collides with a drag strip, sim strip or stacked bar (a known risk, not a fail). | pass (owner-marked 2026-12-16) |
| LOOK-34 | AT-15 | Both | Bar > Fill gains Bar maximum (Max health, Custom value, Percentage of max health) with its value row; a known shield fills against max health, a typed custom value, or a share of max health. | pass (owner-marked 2026-12-16) |
| LOOK-35 | AT-15 | Retail | Bar maximum per unit through Link to Player and Copy from Player; a max-health change does not move a Custom value bar but does move a Max health bar; the CLI and Defaults cover it. | pass (owner-marked 2026-12-16) |
| LOOK-36 | AT-15 | Retail | With Percentage of max health at 50% in restricted content, while diagnostics shows max health as secret the bar fills against full max health with no Lua error; inconclusive if max health is never secret. | pass (owner-marked 2026-12-16) |
| LOOK-37 | AT-6 | Both | Size and position gains Attach (Attach to frame, Pick a frame, two anchor points); Pick a frame outlines named frames (never this addon's), left-click attaches the bar without moving it, and right-click or Escape cancels. | pass (owner-marked 2026-12-16) |
| LOOK-38 | AT-6 | Retail | A typed frame name attaches; this addon's own frames are refused; an unknown name is accepted with one debug line; a late-loading unit-frame addon's frame is picked up after `/reload`; attaching in combat is refused. | pass (owner-marked 2026-12-16) |
| LOOK-39 | AT-6 | Retail | Bars attached to the player and target frames follow them through a training dummy fight, show and hide per visibility, update numbers and still drag out of combat, with no ADDON_ACTION_BLOCKED or Lua error. | pass (owner-marked 2026-12-16) |
| LOOK-40 | AT-6 | Retail | Reset unit position, General's Reset position (or `/at resetposition`) and Appearance's Defaults each detach attached bars and put them back in the stack, and both reset tooltips say attached bars are detached. | pass (owner-marked 2026-12-16) |
| SKIN-50 | RV-AT | Retail | On a profile that already closed the first-run skin picker, General's Defaults, a `/reload` and a profile switch never reopen the picker. | pass (owner-marked 2026-12-16) |
| SIM-5 | RV-AT | Retail | Re-run (Sim moved a minor in v1.132.0): every sim start path opens the step window. | pass (owner-marked 2026-12-16) |
| SIM-7 | RV-AT | Retail | Re-run (Sim moved a minor in v1.132.0): the SIM strip docks on the drag strip. | pass (owner-marked 2026-12-16) |
| SIM-12 | AT-15 | Retail | With Custom value 100000 the sim's steps read "of the bar's maximum" and fill against it; with Percentage 50% they fill against half max health; `/at debug hold` follows the maximum and Max health keeps its 100K floor. | pass (owner-marked 2026-12-16) |
| FOREVER-16 | AT-8 | Forever | With Player heal absorb on and a heal absorb taken, the bar fills and drains and `/at debug events` lists no rejected UNIT_HEAL_ABSORB_AMOUNT_CHANGED; if no heal absorb is available, diagnostics showing the event registered counts as partial. | pass (owner-marked 2026-12-16) |

## AuraMaster

Smoke file: `../AuraMaster/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| FILT-68 | RV-AM | Both | On a player buffs and a target debuffs container, the Filters page's Categories and Situations subsection headings appear once each, in order, with the right rows under each. | pass (owner-marked 2026-12-16) |
| LAYOUT-40 | RV-AM (LK-FP) | Both | Pick a frame uses the library's picker: a skin-colored outline and name track named frames (never AuraMaster's own), left-click attaches and reopens settings, right-click and Escape cancel without swallowing keys, it follows a skin switch, and `/am pick` is refused in combat. | pass (owner-marked 2026-12-16) |
| STYLE-33 | RV-AM | Both | Spark width, Spark color and its class-color companion end "Needs Show spark." and Spark width dims when the spark is off; the Font block rows on the Name, Time and Stack text tabs end "Needs Show.". | pass (owner-marked 2026-12-16) |
| TEXT-39 | RV-AM | Both | On a text container's Glow tab, the color, Intensity, Thickness and offset tooltips end "Needs Glow behind the text." and those rows dim when the glow is off. | pass (owner-marked 2026-12-16) |

## BankLedger

Smoke file: `../BankLedger/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| SESS-21 | RV-BL | Both | Away from a bank, `/bl session` draws no Character column, and no row, the amber preview strip, the title or any tooltip shows your real character name or realm. | pass (owner-marked 2026-12-16) |
| SIM-19 | RV-BL | Both | `/bl sim start bank` (and on Retail `warband`) records every row under the sample "you" in your class color, the Character filter lists only sample names, and `/bl sim stop` brings back your saved ledger under your real name. | pass (owner-marked 2026-12-16) |

## CharacterLedger

Smoke files: `../CharacterLedger/docs/smoke-tests.md`, `../CharacterLedger/docs/forever-probes.md` (P15)

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| SM-RV132-1 | RV-CL | Forever | In `/cl test` (Professions, Skills, Character Stats windows, Journal, LDB tooltip) and through the fishingTrip sim, your character name or realm appears nowhere; the summary names the sample character. | pass (owner-marked 2026-12-16) |
| SM-RV132-2 | RV-CL | Forever | Character Stats block headers, the Rows sub-tabs, the Journal stat chips and both LDB tooltip styles read "Base and Combat" and so on, never "&"; a detached block reads "Stats · Base and Combat"; rows hidden under the old names stay hidden. | pass (owner-marked 2026-12-16) |
| SM-RV132-3 | RV-CL | Forever | A `/cl perf` capture's report opens its context with a `client: WoW Forever (<interface>)` line, and `who:` shows your full two-word name with the realm ruleset in brackets. | pass (owner-marked 2026-12-16) |
| SM-CL21-1 | CL-21 | Forever | Dev tool, out of game: the next `/dev-copilot:validate-seeds CharacterLedger forever` run completes status, derive, check, report, apply and evidence on the split seed tool with no import error, every file under tools/seeds/ at or under 1500 lines. | pass (owner-marked 2026-12-16) |
| SM-SPEC-1 | CL-12 | Forever | With Engineering 200+ and no school, the row tooltip reads "available: Gnomish or Goblin" and the trainer window lists the Gnomish and Goblin masters with the Show Your Work quest; each waypoint lands on its NPC. | pass (owner-marked 2026-12-16) |
| SM-SPEC-2 | CL-12 | Forever | With a school learned, the Engineering row reads "Specialization: Gnomish Engineering" (or Goblin) without "(set by hand)" and `/cl spec` says "(from your spellbook)"; record if the spellbook reports nothing. | pass (owner-marked 2026-12-16) |
| SM-SPEC-3 | CL-12 | Forever | With Leatherworking 225+ at level 40+, the row reads "available: Dragonscale, Elemental or Tribal" and the trainer window lists the faction's three masters with quests; spot-check one pin and one quest's requirements. | pass (owner-marked 2026-12-16) |
| SM-SPEC-4 | CL-12 | Forever | Blacksmithing 200+ at 40+ shows "available: Armor or Weapon" with the city masters; a Weaponsmith at 250+ shows Axe, Hammer or Sword with the Everlook masters; an Armorsmith sees none; record which quest ids Forever uses. | pass (owner-marked 2026-12-16) |
| SM-SPEC-5 | CL-12 | Forever | The Journal's Alts tab shows another character's specialization as a suffix on its profession cell (for example "230/300 · Gnomish") with a tooltip; a character with none shows no suffix. | pass (owner-marked 2026-12-16) |
| SM-SPEC-6 | CL-12 | Forever | At a specialization master, record whether the school can be unlearned or switched without unlearning the profession (the data says no). | pass (owner-marked 2026-12-16) |
| SM-SPEC-7 | CL-12 | Forever | `/cl spec` lists specializations; setting one the spellbook contradicts is refused; setting by hand, `clear` and an invalid id behave as described; setting is refused in test mode. | pass (owner-marked 2026-12-16) |
| SM-SPEC-8 | CL-12 | Forever | Talk to Norzsh in Durotar (40.5, 68.1) and record what he trains; the data keeps him a Journeyman Blacksmithing trainer until known. | passed (owner, 2026-12-14) |
| SM-CL20-1 | CL-20 | Forever | Out of combat, each primary stat's tooltip has a "What it means" section (no "~") whose numbers match the stock character panel's stat tooltips for your class. | pass (owner-marked 2026-12-16) |
| SM-CL20-2 | CL-20 | Forever | Attack Power, Ranged AP, Melee Hit, Spell Hit, Armor, Defense and a resistance tooltips explain their values (DPS and per-hit AP, miss chances against same level and +3 boss, armor reduction matching stock, defense against crits). | pass (owner-marked 2026-12-16) |
| SM-CL20-3 | CL-20 | Forever | A weapon row below its cap lists miss, dual-wield miss, dodge, parry, glancing and crit change for same level and a +3 boss, marked "~", then "At 300 against the boss"; ranged weapons drop parry, glancing and dual-wield; a capped weapon has no "At" line. | pass (owner-marked 2026-12-16) |
| SM-CL20-4 | CL-20 | Forever | The Explain stats and weapon skills switch (on by default) removes and restores the section; test mode still explains with the sample note and none of your numbers; Alts weapon tooltips use that character's level. | pass (owner-marked 2026-12-16) |
| SM-CL20-5 | CL-20 | Forever | In combat, hovering a stat row gives no Lua error and secret readings are left out or shown as "~" estimates; the lines return after combat. | pass (owner-marked 2026-12-16) |
| P15 | CL-20 | Forever | Probe: each stat and weapon-skill explanation number equals the stock panel's; the "~" estimates are the vanilla figures; optionally print GetGlancingBlowChance/Penalty at level 60 with a 300 weapon; record any figure that differs. | pass (owner-marked 2026-12-16) |

## CombatTrail

Smoke file: `../CombatTrail/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| SM-CT-L10 | RV-CT | Both | A `/ct perf` capture's report opens its context with a `client:` line (Retail or WoW Forever with the interface) above `who:`, which reads Name-Realm on Retail and "First Surname (Ruleset)" on Forever. | pass (owner-marked 2026-12-16) |
| SM-CT-H26 | CT-REV | Forever | On a Forever character with no talent point spent, the DPS HUD footer names your character instead of being blank; with a talent tree it reads "<tree> · <name>". | pass (owner-marked 2026-12-16) |
| SM-CT-S21 | RV-CT | Both | On a profile with Global font scale set before this build, the Skin tab has no Global font scale row, `/ct get general.fontScale` says not found, diagnostics reads schema 13, and no text changes size. | pass (owner-marked 2026-12-16) |
| SM-CT-M19 | RV-CT | Both | Through test mode (HUD, Results, detail, Loadout, Race states on Retail, test toast) and the newbest sims, your name and realm appear nowhere, only the sample hunter; with test and sim off the HUD footer names you again. | pass (owner-marked 2026-12-16) |

## ConsumableMaster

Smoke file: `../ConsumableMaster/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| RVCM-1 | RV-CM | Both | In combat, Force resync, Force rewrite macros and `/cm resetall` Yes print "in combat — ... not run." and nothing runs after combat; no "deferred until regen" line. | pass (owner-marked 2026-12-16) |
| RVCM-2 | RV-CM | Both | After `/reload` no Lua error; every config page opens; Lock frame tooltip includes "or your own content"; a `/cm perf` report leads with a `client:` line. | pass (owner-marked 2026-12-16) |
| CM51-1 | CM-51 | Forever | On a Druid, Stat Priority lists Druid General, Balance, Feral Combat and Restoration (every class has General plus three trees); the banner names your leading tree with its order; `/cm dump` shows `11_t<n>`. | pass (owner-marked 2026-12-16) |
| CM51-2 | CM-51 | Forever | Making another tree lead out of combat moves the page to it and re-picks stat food and flask without `/reload`; debug shows `tree=11_t1->11_t2`; a point in the leading tree changes nothing. | pass (owner-marked 2026-12-16) |
| CM51-3 | CM-51 | Forever | With no talent points or two tied trees, the banner names General and shows the old class-wide order. | pass (owner-marked 2026-12-16) |
| CM51-4 | CM-51 | Forever | A profile saved before this change with a stat override logs in without error, all four rows start from the edited order, the old `<class>_<14xx>` key is gone, and added or blocked items remain. | pass (owner-marked 2026-12-16) |
| CM51-5 | CM-51 | Forever | `/cm stat` help names `<classID>_t<tree>` and `CLASS:TREE`; `DRUID:RESTORATION`, `11_t2` and `DRUID:GENERAL` reach the right rows. | pass (owner-marked 2026-12-16) |
| CM51-6 | CM-51 | Retail | Stat Priority page and `/cm stat` unchanged: specs by name with icons, keys `<classID>_<specID>`, picks as before. | pass (owner-marked 2026-12-16) |
| CM51-7 | CM-51 | Forever | A talent event in combat logs "tree read held until regen", the banner holds during the fight, and the event replays after combat with no Lua error. | pass (owner-marked 2026-12-16) |

## DropWatcher

Smoke file: `../DropWatcher/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| STATE-15 | RV-DW | Both | In `/dw test`, your drops read `Sampleself [YOU]` (Forever: Sampleself Mockmirror) in your class color across Drops, History, Character dropdown, Insights and message previews; ending test mode restores your name. | pass (owner-marked 2026-12-16) |
| SIM-29 | RV-DW | Both | In `/dw sim start dungeon` and `raid` runs, your drops, toast, detail card, Rolls row, History and Insights read `Sampleself [YOU]`; after stop a real drop names your real character. | pass (owner-marked 2026-12-16) |
| SIT-8 | DW-7 | Retail | Loot specialization reminder (off on a fresh profile): with another loot spec set, entering an instance prints one chat line per entry; no line on Current Specialization, your own spec or with the row off; the addon never changes your loot spec. | pass (owner-marked 2026-12-16) |
| SIT-9 | DW-7 | Both | Retail: the reminder waits for combat to end and simulations print none; Forever: no Loot specialization heading, no setting, nothing printed on entering a dungeon. | pass (owner-marked 2026-12-16) |
| COMPACT-12 | DW-9 | Both | Card style (default Detailed) offers Detailed, Two lines, Three lines and Four lines with the described shapes on Drops and History; tooltips keep full numbers; Ask and Offer work; Rolling now cards keep four lines; the style survives `/reload`. | pass (owner-marked 2026-12-16) |
| COMPACT-13 | DW-9 | Both | Under Card style, a two-card live preview redraws per style, font size and skin; its tooltips work but clicks do nothing; it is drawn once and never left on another tab. | pass (owner-marked 2026-12-16) |
| COMPACT-14 | DW-23 | Both | Fit the compact view to its drops (default on): Drops grows downward to fit its cards (220 min, 900 max, then scroll), re-fits on expand, fold, style or skin, honors a dragged cap, leaves History alone, works in combat; unticked behaves as before. | pass (owner-marked 2026-12-16) |
| SKIN-3 | DW-15 | Both | (Second half only) Untick Use the skin's border, `/reload` and restart: it stays unticked and your own border style returns. | pass (owner-marked 2026-12-16) |
| SKIN-14 | DW-15 | Both | With Use the skin's border on and `/dw test`, item icon borders follow each of the nine skins; unticked uses your own style. | pass (owner-marked 2026-12-16) |
| SKIN-15 | DW-15 | Both | Each skin draws its own font family with no fallback squares; the largest Font size holds across skin switches. | pass (owner-marked 2026-12-16) |
| SKIN-32 | DW-15 | Both | Switching Ka0s Default and WoW Default changes the face from Prototype to Ubuntu; the Skin tab's Font override follows. | pass (owner-marked 2026-12-16) |
| SKIN-38 | DW-15 | Both | On Ka0s Default in `/dw test`: flat black icon border, main-spec glow #19FF19, off-spec #3FC7EB, soft black text shadow. | pass (owner-marked 2026-12-16) |
| SKIN-40 | DW-15 | Both | Between two non-default skins the main and off-spec glows and the icon border take each skin's colors; warning tints do not move. | pass (owner-marked 2026-12-16) |
| SKIN-45 | DW-15 | Both | With the skin's border, every item icon has a flat 1-pixel edge under Ka0s Default, Azeroth, Ember, WoW Midnight and WoW Default; unticked restores your style. | pass (owner-marked 2026-12-16) |
| ITEM-6 | DW-15 | Retail | A tier token reads `Token: <slot>` from its use text (also after `/reload`), an omni Curio reads `Token: any slot`, with the matching diagnostics source; record any token whose text reads another slot. | pass (owner-marked 2026-12-16) |
| ITEM-7 | DW-15 | Retail | A token is judged against your worn piece in its slot (no score); another class group's token reads Can't use; a Curio reads any slot with a Best in hint. | pass (owner-marked 2026-12-16) |

## ItemSearch

Smoke file: `../ItemSearch/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| WINDOW-9 | RV-IS | Forever | `/is test` shows nothing with your character's name or realm in the window, strip or sample tooltip. | pass (owner-marked 2026-12-16) |
| IS-42 | IS-9 | Forever | Quests section lines are labeled Starts quest, Drop for quest, Used in quest (with "and N more") or Reward from, keeping the `!`/`?` mark; no Also heading; completed quests hide with Hide completed quests on. | pass (owner-marked 2026-12-16) |
| IS-43 | IS-9 | Forever | The window's Quests tab Role column reads the same relations, sorts Starts, Drop for, Used in, Reward from, and matches in test mode samples and row tooltips. | pass (owner-marked 2026-12-16) |
| IS-44 | IS-9 | Forever | Wanted Notice (221314) shows a Quests section with "Quest item (quest unknown)" and one Quests-tab row whose tooltip says ForeverDB ties it to no quest. | pass (owner-marked 2026-12-16) |
| IS-45 | IS-9 | Forever | Sections shown lists six switches (no Reward from / starts quest); a profile with the old switch on keeps Quests on; Defaults restores the order; no login error. | pass (owner-marked 2026-12-16) |
| IS-46 | IS-7 | Forever | Each tooltip section heading and window section header carries its shipped icon (skull, flower, coin, note, hammer, pelt) at text height, scaling with Section headings size; no question-mark boxes. | pass (owner-marked 2026-12-16) |
| IS-47 | IS-7 | Forever | Contents > Section icons: Choose icon... picks a game icon or a colored glyph that shows in the tooltip and window; a game icon drops the color; the reset mark restores the default. | pass (owner-marked 2026-12-16) |
| IS-48 | IS-7 | Forever | Section icon picks survive `/reload`, reset with Defaults, follow profile switches; `/is disable` closes the browser and blocks Choose icon...; combat refuses it. | pass (owner-marked 2026-12-16) |
| DIAG-4 | RV-IS | Forever | A `/is perf` report's context opens with `client: WoW Forever (<interface>)` and the `who:` line shows your full name with surname and ruleset. | pass (owner-marked 2026-12-16) |

## KickCD

Smoke file: `../KickCD/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| PANEL-41 | RV-KC | Both | Units > Cast bar and Text label, Target then Focus: every dependent row's tooltip ends with a Needs tail naming its parent switch (Enable cast bar, Show label), the parent itself has none, and nothing newly grays out. | pass (owner-marked 2026-12-16) |
| LABEL-18 | KC-35 | Both | Default label at the top Font size grows upward and stays 12 px above the icons; with anchor TOP on BOTTOM it hangs below and grows down; back to size 14 it sits where it did. No text over an icon. | pass (owner-marked 2026-12-16) |
| SPELLS-25 | KC-5 | Both | Spells page: Add type dropdown sits aligned beside the picker; Item adds a carried healthstone, potion or shift-clicked trinket with its icon and an Item carried check; id 999999 is refused; reopening resets Add type to Spell. | pass (owner-marked 2026-12-16) |
| SPELLS-26 | KC-5 | Both | A listed, carried item shows on the grid with its icon and tooltip; using it runs the swipe and countdown and dims it like a spell, then reads ready; same for an on-use trinket, and in combat. | pass (owner-marked 2026-12-16) |
| SPELLS-27 | KC-5 | Both | Using the last healthstone removes its icon and turns its row to the red X Item not carried; making one brings it back without a reload; unequipping and equipping a trinket does the same; unrelated loot logs no rebuild line. | pass (owner-marked 2026-12-16) |
| SPELLS-28 | KC-5 | Both | /kcd spells add, disable, enable, category, remove and list all work on item:5512 and on a shift-clicked link; item:999999 is refused; /kcd diagnostics lists the item row (not carried when you have none). | pass (owner-marked 2026-12-16) |
| SPELLS-29 | KC-5 | Retail | In a Mythic+ or raid pull, use a listed item mid-fight: the swipe and countdown run with no Lua error; if the icon stays ready, report that the client restricts item cooldowns in combat. | pass (owner-marked 2026-12-16) |
| SIM-26 | RV-KC | Both | /kcd unlock and the pull, boss, miss and leave sim scenarios show only placeholder and sample names: never your character's name, surname or realm on screen or in chat. | pass (owner-marked 2026-12-16) |
| DIAG-50 | RV-KC | Both | /kcd perf start, finish, report: the context block leads with a client: line naming Retail or WoW Forever with the interface; on Forever who: shows first name, surname and ruleset. | pass (owner-marked 2026-12-16) |

## LibKa0sSkinTester

Smoke file: `../LibKa0sSkinTester/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| DIAG-7 | RV-ST | Both | Run /st perf through to its report on each client: the context block leads with a client: line (Retail or WoW Forever with the interface), and on Forever who: shows the full name and ruleset, not Name-. | pass (owner-marked 2026-12-16) |

## LootHistory

Smoke file: `../LootHistory/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| CAP-41 | LH-16 | Both | With `/lh debug on`, buy something priced in an item, sell it back inside the buyback timer; record the chat line and whether a `src=REFUND conf=CERTAIN` loot line logged; the Browser row should read Refund, Certain. | pass (owner-marked 2026-12-16) |
| HIST-57 | LH-54 | Both | History Export offers CSV and TSV only with matching headers; History Insights Export reads Export History Insights with CSV, TSV, Markdown and Plain text; last format remembered, lock, Escape and combat give no error or taint. | pass (owner-marked 2026-12-16) |
| HIST-60 | LH-54 | Both | Farm sessions Export (Current View in list order, All Data ignoring filters, plain money and Raw columns, `best` on starred rows); Farm Insights tab Export reads Export Farm Insights with Summary, By zone, Top items and Money. | pass (owner-marked 2026-12-16) |
| HIST-61 | LH-54 | Both | Tab strip reads History, History Insights, Timeline, Holdings, Farm, Farm Insights; all six fit at minimum width under three skins; an old saved Insights view opens in History Insights; debug logs `tab -> History Insights`. | pass (owner-marked 2026-12-16) |
| LED-15 | LH-56 | Both | Holdings columns are Name, only the used locations, Total, Value, Last seen (no Quality, Type, SubType, AH price); item row sums add up; click lists each holder's counts; AH price only in the row tooltip; sorting and Group by Character work. | pass (owner-marked 2026-12-16) |
| LED-16 | LH-56 | Both | iLvl column shows only for gear; at minimum width columns drop in order iLvl, Last seen, Value, then rarest locations, with Name and Total kept and nothing overlapping; widening restores them; skins repaint. | pass (owner-marked 2026-12-16) |
| LED-17 | LH-56 | Both | Holdings Export Current View keeps the flat form with every location column (numbers, 0 where none); per-character export lists Holder, location columns, Count, Scanned; no Containers column, no coin icons. | pass (owner-marked 2026-12-16) |
| TIP-10 | LH-55 | Both | (Amended) The Open in Loot History binding opens Holdings with `<name> (exact)` in Search, that item alone listed and its row open. | pass (owner-marked 2026-12-16) |
| TIP-28 | RV-LH | Both | `/lh tooltip test` placeholder's own holder line reads Sampleself (Forever: Sampleself Mockmirror) in your class color, never your name or realm. | pass (owner-marked 2026-12-16) |
| TIP-29 | LH-55 | Both | With Thick Leather and a Thick Leather Ammo Pouch held, Ctrl-Alt-L on Thick Leather lists only it with `Thick Leather (exact)`; a typed search shows both; Clear leaves no id filter and Save keeps the plain name. | pass (owner-marked 2026-12-16) |
| STATE-22 | RV-LH | Both | (Rewritten) The four test-mode parts stand alone; `/lh toast test` shows each enabled feed's sticky samples titled TEST with no feed strip; refusals and usage lines as written. | pass (owner-marked 2026-12-16) |
| TOAST-18 | RV-LH | Both | `/lh sim start loot` shows simulated toasts each titled SIM with no feed strip; `/lh sim stop` lets them fade still reading SIM. | pass (owner-marked 2026-12-16) |
| TOAST-39 | RV-LH | Both | Test samples (toast test, Settings Test, unlocked preview) start their title with orange TEST, sim toasts with blue SIM, real toasts untagged, no feed strip, and the tag survives a narrow toast. | pass (owner-marked 2026-12-16) |
| TOAST-40 | LH-57 | Both | Use the item's icon (under Show icon, default on) shows each looted item's real icon (a brief question mark at worst) and the source item's icon on appearance toasts; unticked gives a bag or the old chest; on Forever confirm first-seen icons resolve. | pass (owner-marked 2026-12-16) |
| FARM-43 | LH-58 | Both | Fish seven catches (autoloot on and, on Retail, off) during a session: the HUD's Fish caught reads 7, a two-item catch adds one, and every Forever catch counts. | pass (owner-marked 2026-12-16) |
| FARM-44 | LH-54 | Both | The Farm tab is the sessions list alone (no Sessions/Insights or Gross/Net switch); only Search, Zone, Character, Export and Save/Reset/Clear show, other filters hidden; History shows every control again. | pass (owner-marked 2026-12-16) |
| FARM-45 | LH-54 | Both | Farm Insights tab shows its band, Gross/Net switch, tiles and tables; own filters and Measure separate from Farm; a By zone row or best tile click opens Farm filtered to it; Save survives `/reload`. | pass (owner-marked 2026-12-16) |
| FARM-46 | LH-54 | Both | A Farm view saved on Insights in the old build migrates (v24 to v25 in `[Migrate]`): Farm Insights keeps its Measure and Character, Farm opens on the sessions list. | pass (owner-marked 2026-12-16) |
| FARM-47 | LH-53 | Both | Sessions list tool row has zone filter, No groups, Vendor/AH and Gross/Net; all four pairs retitle headers and move the stars, Vendor never above AH; choice survives `/reload` and mirrors Settings; Forever without an AH addon shows equal totals. | pass (owner-marked 2026-12-16) |
| FARM-48 | LH-53 | Both | Group by zone (subzones indented), day or week; header counts, time and totals add up; folds work and open no summary; column sort stays within groups; grouping kept after `/reload`. | pass (owner-marked 2026-12-16) |
| FARM-49 | LH-53 | Both | Exactly one blue star marks the best session listed (beside its gold star); footer and header tooltip explain both; it follows zone filter, Vendor/AH and Gross/Net, matches the Farm Insights best tile, and follows skins. | pass (owner-marked 2026-12-16) |
| FARM-50 | LH-FK | Both | After a kill-and-loot session, Details has a Kills tab with strip totals, one row per mob with correct name and money and items matching the Money and Items tabs; rows unfold to individual kills with hover detail. | pass (owner-marked 2026-12-16) |
| FARM-51 | LH-FK | Both | AoE-looted corpses each get their own row with only their own loot; skinning or mining a corpse adds to its row, not a new one. | pass (owner-marked 2026-12-16) |
| FARM-52 | LH-FK | Both | An unlooted kill worth experience lists as not looted with its XP and Looted one below Kills; a looted kill of the same mob is one row; the tab's note explains unlisted kills. | pass (owner-marked 2026-12-16) |
| FARM-53 | LH-FK | Both | Kills Group by None, Mob, Subzone, Zone and 10-minute block each group and sort correctly; the pick persists across sessions and `/reload`; an old session's tab says it was saved before kills were recorded. | pass (owner-marked 2026-12-16) |
| FARM-54 | LH-FK | Both | Kills Export follows Group by (per mob or per kill), plain money with raw copper columns and no coin icons; All tabs includes a Kills table. | pass (owner-marked 2026-12-16) |
| SIM-19 | RV-LH | Both | During `/lh sim start loot` every Character column, dropdown, header, Insights bar, Holdings line, Timeline legend, Farm tab and tooltip line reads Sampleself in your class color; `/lh sim stop` restores your name. | pass (owner-marked 2026-12-16) |

## MultiMeters

Smoke file: `../MultiMeters/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| PANEL-64 | RV-MM | Retail | Every Header row on the Title bar, Text and Controls tabs ends its tooltip with "Needs Show title bar" once (Show title bar itself has none); unticking Show title bar removes the title, text and controls. | pass (owner-marked 2026-12-16) |
| WIN-62 | MM-137 | Retail | Minimize now comes from LibKa0s: one tooltip, the window folds to its title bar without the top edge moving, Custom control color holds both ways, no grip while locked or collapsed, collapsed state and height survive /reload, folds in combat, test strip handled, only the clicked window changes. | pass (owner-marked 2026-12-16) |
| GRID-39 | MM-62 | Retail | New Bars boxes (Slide rows and Fade rows ticked, Flash changed values unticked); in /mm sim raid, reordered rows glide to their new rank in under half a second and land exactly in line, also with growth Up; wheel scrolling moves rows at once. | pass (owner-marked 2026-12-16) |
| GRID-40 | MM-62 | Retail | In a real group pull under the Combat restriction rows still glide on reorder, same class and spec pairs jump, and nothing slides or fades as combat starts or ends. | pass (owner-marked 2026-12-16) |
| GRID-41 | MM-62 | Retail | In the sim zone change and raid scenarios, a joining player fades in and a leaving one fades out while rows below glide up; a fading row takes no tooltip or clicks and leaves nothing behind. | pass (owner-marked 2026-12-16) |
| GRID-42 | MM-62 | Retail | Each animation has its own switch: unticking Slide or Fade disables only that one, /mm set window.bars.animateRank and animateFade bring them back, all three off behaves as before. | pass (owner-marked 2026-12-16) |
| GRID-43 | MM-62 | Retail | With Flash changed values ticked, in the sim dungeon scenario only a cell whose number changed lights briefly; no flash and no error in a real pull under the Combat restriction. | pass (owner-marked 2026-12-16) |
| GRID-44 | MM-62 | Retail | Disable and enable, minimize and expand, and toggle a window mid-animation leave every row on its slot with no ghost; /mm perf A/B with the animations on and off shows no meaningful difference. | pass (owner-marked 2026-12-16) |
| INSIGHTS-1 | MM-61 | Retail | Out of combat the segment menu ends with a divider and an unticked Insights entry that opens a centered Insights window (close mark, no gear) on that window's segment. | pass (owner-marked 2026-12-16) |
| INSIGHTS-2 | MM-61 | Retail | /mm insights opens on the panel's window segment, /mm insights <name> on that window's, an unknown name prints the no-window line, and it is refused while the addon is disabled. | pass (owner-marked 2026-12-16) |
| INSIGHTS-3 | MM-61 | Retail | The cards (Damage, Group DPS, Group HPS, Interrupts, Dispels, Deaths, Avoidable damage) match a meter window's column totals on the same segment, and each card's hover explains it. | pass (owner-marked 2026-12-16) |
| INSIGHTS-4 | MM-61 | Retail | On Current or a stored segment an Overall divider adds four whole-run cards; picking Overall in the picker shows Overall's cards without moving the meter window's segment. | pass (owner-marked 2026-12-16) |
| INSIGHTS-5 | MM-61 | Retail | The Shares, Utility vs output, Avoidable damage and Deaths sections show the right players, class colors, hovers and order. | pass (owner-marked 2026-12-16) |
| INSIGHTS-6 | MM-61 | Retail | In combat the window shows only "Available after combat" (also when opened mid-pull) with no error or debug line, and the charts return by themselves after combat. | pass (owner-marked 2026-12-16) |
| INSIGHTS-7 | MM-61 | Retail | The picker lists stored segments newest first then Current and Overall; picking changes the content, a finished pull redraws Current, a meter reset shows "No data for this segment." | pass (owner-marked 2026-12-16) |
| INSIGHTS-8 | MM-61 | Retail | Test mode shows the sample group's numbers, and the sim dungeon's last step opens Insights on the boss segment with the dead damage dealer's killing blow under Deaths. | pass (owner-marked 2026-12-16) |
| INSIGHTS-9 | MM-61 | Retail | A skin switch repaints the window, Escape and the close mark close it, a perf capture closes it and refuses /mm insights, and nothing is saved in MultiMetersDB after /reload. | pass (owner-marked 2026-12-16) |
| INSIGHTS-10 | MM-REV | Retail | With Insights open on Current through a group pull, the charts return about a fifth of a second after combat ends in one redraw with no hitch (checked under /mm perf); with it closed nothing changes. | pass (owner-marked 2026-12-16) |
| DIAG-48 | RV-MM | Retail | A /mm perf capture's report context opens with a "client: Retail (<interface>)" line before the who: line, which still reads Name-Realm. | pass (owner-marked 2026-12-16) |
| SIM-18 | RV-MM | Retail | Amended: the sim group uses the library's sample crowd with no old invented names and pets intact, and your own row now wears the sample name Sampleself (SIM-21 checks it). | pass (owner-marked 2026-12-16) |
| SIM-21 | RV-MM | Retail | In the sim dungeon and raid runs your row reads Sampleself in your class color and spec icon, pinned where Always show yourself puts it, also in tooltip, drill-down, death recap and mid-run chat export; after /mm sim stop your real name returns. | pass (owner-marked 2026-12-16) |

## OutfitterReborn

Smoke file: `../OutfitterReborn/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| B5 | OR-4 | Both | Click a slot's arrow (a click on the slot itself now opens nothing): the flyout opens, sorted. | pass (owner-marked 2026-12-16) |
| T-1a | OR-4 | Retail | Regression: clicks on an empty off-hand slot open no flyout; in combat the arrow's flyout pick equips the weapon with no blocked action, BugSack entry or OutfitterReborn taint.log line. | pass (owner-marked 2026-12-16) |
| T-1b | OR-4 | Retail | After /reload, open the off-hand flyout by its arrow only, enter combat and pick a weapon: it equips with no blocked action, BugSack entry or taint.log line. | pass (owner-marked 2026-12-16) |
| RV132-OR-1 | RV-OR | Both | /reload, open the sheet and outfit window, click through every settings page and tab: no Lua error and everything works as before the re-vendor. | pass (owner-marked 2026-12-16) |
| RV132-OR-2 | RV-OR | Both | /or test then open the sheet and hover every sample: only sample outfits show, and your name and realm appear nowhere the addon draws. | pass (owner-marked 2026-12-16) |
| RV132-OR-3 | RV-OR | Both | /or perf start, measure a, wait 20 s, finish, report: the context starts with a client: line with the interface; on Forever who: shows full name and ruleset, not Name-. | pass (owner-marked 2026-12-16) |
| OR4-1 | OR-4 | Both | Left-click an empty slot, a filled slot with an item on the cursor, and a filled slot with an empty cursor: no Blizzard flyout opens, the held item drops in as the game does, no Lua error. | pass (owner-marked 2026-12-16) |
| OR4-2 | OR-4 | Both | Arrow clicks toggle the flyout, Escape closes it, another slot's arrow moves it; the list is sorted with worn items left out; no Lua error. | pass (owner-marked 2026-12-16) |
| OR4-3 | OR-4 | Both | With outward arrows on, leave a left-column flyout open and close then reopen the sheet: the flyout closes with the sheet and stays closed; every arrow shows outward and none is stuck reversed. | pass (owner-marked 2026-12-16) |
| OR4-4 | OR-4 | Retail | With a flyout open, /or set window.drawer false: that flyout and its arrow stay, every other arrow hides; closing it hides its arrow; drawer true brings all arrows back. | pass (owner-marked 2026-12-16) |
| OR4-5 | OR-4 | Retail | With a flyout open, switch to the Equipment Manager tab and back: the flyout closes, arrows show again afterward, none hidden or stuck open. | pass (owner-marked 2026-12-16) |
| OR4-6 | OR-4 | Forever | Hunter: clicking the ammo slot with ammo on the cursor (or empty), and its arrow, still opens the addon's ammo picker, and a pick equips out of combat. | pass (owner-marked 2026-12-16) |
| OR4-7 | OR-4 | Both | Settings > Outfit Window > Character sheet: the first Item flyouts row reads Sort the item flyout and leave out what you're wearing, its tooltip says the arrow opens it, Defaults names the flyout's sorting; unticking restores Blizzard's order. | pass (owner-marked 2026-12-16) |
| OR2-1 | OR-2 | Forever | Out of combat with the sheet closed, the Toggle outfit window key opens the sheet on the character tab with the window docked, no chat line, no TextStatusBar secret-number taint error. | pass (owner-marked 2026-12-16) |
| OR2-2 | OR-2 | Forever | A second press closes window and sheet; with the sheet opened by C, presses open then close the window; a press meant to open never closes the sheet. | pass (owner-marked 2026-12-16) |
| OR2-3 | OR-2 | Forever | /or disable with the sheet closed: the key leaves it closed and chat says disabled; after /or enable the key opens sheet and window. | pass (owner-marked 2026-12-16) |
| OR2-4 | OR-2 | Forever | In combat the key opens a closed sheet (window follows after combat); one stale press on a sheet opened in combat may close it; after combat the key works; no ADDON_ACTION_BLOCKED or Lua error. | pass (owner-marked 2026-12-16) |
| OR2-5 | OR-2 | Both | Forever: /or show and the minimap Show window still print Open the character sheet and open nothing. Retail: the key and /or show open sheet and window as before. The key stays bound after /reload on both. | pass (owner-marked 2026-12-16) |
| OR1-1 | OR-1 | Forever | New Outfit from current items: Include worn ammo is ticked on a hunter, unticked on a mage; the dialog fits; the saved outfit shows a ticked, correctly sized box on the ammo slot. | pass (owner-marked 2026-12-16) |
| OR1-2 | OR-1 | Forever | Wearing Arrows, Bullets, Arrows swaps the ranged weapon and ammo together with the full count shown, stacks unmoved, nothing on the cursor, no Lua error. | pass (owner-marked 2026-12-16) |
| OR1-3 | OR-1 | Forever | Wearing Bullets, trigger Arrows in combat: nothing changes and no ADDON_ACTION_BLOCKED; the bow and arrows go on when combat ends. | pass (owner-marked 2026-12-16) |
| OR1-4 | OR-1 | Forever | Unticking an outfit's ammo box leaves the worn ammo alone when worn; ticking records the current ammo; an outfit saved with Include worn ammo unticked never touches the ammo slot. | pass (owner-marked 2026-12-16) |
| OR1-5 | OR-1 | Forever | With no arrows in the bags, the Arrows tooltip's Missing line, the row's missing mark and /or missing name the arrows; wearing it says it can't find them and leaves the ammo slot. | pass (owner-marked 2026-12-16) |
| OR1-6 | OR-1 | Forever | Birthday Suit leaves the ammo slot alone; an Equipment Manager outfit shows no ammo box and never changes the ammo. | pass (owner-marked 2026-12-16) |
| OR1-7 | OR-REV | Forever | Shooting the last arrows makes no temporary outfit and Arrows keeps its arrows; the ammo box stays unticked with no ammo worn, and All ticks other slots without changing the ammo. | pass (owner-marked 2026-12-16) |
| OR3-1 | OR-3 | Retail | Druid, Automation picker: categories General, Activities, PvP, Questing, Druid, Specialization in that order with the listed triggers in each (no Entertainment, no Spirit Regeneration); no Lua error. | pass (owner-marked 2026-12-16) |
| OR3-2 | OR-3 | Forever | Druid, Automation picker: General, Activities, PvP, Druid only; Spirit Regeneration under General, Quest Turn-in under Activities, no Pet Battle or Chosen Specializations; no Lua error. | pass (owner-marked 2026-12-16) |
| OR3-3 | OR-3 | Both | Rogue: Rogue: Lockpicking sits beside Rogue: Stealth in the class category, and Activities no longer lists it. | pass (owner-marked 2026-12-16) |
| OR3-4 | OR-3 | Both | Outfits given Talent Tree (Forever) or Spirit Regen (Retail) on the old build: first login prints one removal line per outfit, the outfit keeps items and icon with no automation mark, /reload prints nothing, others untouched. | pass (owner-marked 2026-12-16) |
| OR3-5 | OR-3 | Both | Instance Type with 5-man only: on inside a dungeon, off outside; the dialog is titled Instance Type. | pass (owner-marked 2026-12-16) |
| OR3-6 | OR-3 | Retail | Instance Difficulty with normal dungeons only: on in a normal dungeon, off in a heroic one. | pass (owner-marked 2026-12-16) |
| OR3-7 | OR-3 | Both | Has Buff on a self-buff: on while up, off when it fades; in combat on Retail a secret aura holds the outfit without flapping or error. | pass (owner-marked 2026-12-16) |
| OR3-8 | OR-3 | Both | Target (renamed): picker and dialog read Target, and targeting a listed creature wears the outfit. | pass (owner-marked 2026-12-16) |
| OR3-9 | OR-3 | Both | Trinket Queue with two on-use trinkets: using the first equips the second within about a second. | pass (owner-marked 2026-12-16) |
| OR3-10 | OR-3 | Both | Boot Queue with two boots: the ready pair goes on when the used pair goes on cooldown; the row reads Boot Queue. | pass (owner-marked 2026-12-16) |
| OR3-11 | OR-3 | Both | In Zones with the current zone and a minimap sub-zone: on inside each, off outside. | pass (owner-marked 2026-12-16) |
| OR3-12 | OR-3 | Both | Spellcast (now under General): on when a listed cast-time spell starts, off when another spell is cast. | pass (owner-marked 2026-12-16) |
| OR3-13 | OR-3 | Both | Summon Pet When Worn: wearing the outfit summons the picked companion about 2 s later. | pass (owner-marked 2026-12-16) |
| OR3-14 | OR-3 | Both | Herbalism: hovering an orange or red herb node wears it, off a second after leaving; record the tooltip lines if it does not fire. | pass (owner-marked 2026-12-16) |
| OR3-15 | OR-3 | Both | Mining: as OR3-14 with a mining node. | pass (owner-marked 2026-12-16) |
| OR3-16 | OR-3 | Both | Skinning: as OR3-14 with an orange or red skinnable corpse; a gray one does not fire. | pass (owner-marked 2026-12-16) |
| OR3-17 | OR-3 | Both | Riding: on while mounted, off on dismount (not in a dungeon or battleground by default). | pass (owner-marked 2026-12-16) |
| OR3-18 | OR-3 | Both | Swimming: on in water, off about 2.5 s after leaving it. | pass (owner-marked 2026-12-16) |
| OR3-19 | OR-3 | Retail | Fishing: Find Fish tracking is selected while worn and restored when removed. | pass (owner-marked 2026-12-16) |
| OR3-20 | OR-3 | Both | Dining: on while eating or drinking below 85 percent, off when both are above 85 percent or the buff ends. | pass (owner-marked 2026-12-16) |
| OR3-21 | OR-3 | Both | Falling: on after about 4 s of falling, off on landing. | pass (owner-marked 2026-12-16) |
| OR3-22 | OR-3 | Both | Resting: on inside an inn, off outside. | pass (owner-marked 2026-12-16) |
| OR3-23 | OR-3 | Retail | Cooking: on while the Cooking window is open (Pierre summoned if owned and on), off when it closes. | pass (owner-marked 2026-12-16) |
| OR3-24 | OR-3 | Retail | Pet Battle (now under Activities): on at a pet battle's start, off at its end. | pass (owner-marked 2026-12-16) |
| OR3-25 | OR-3 | Both | PvP Flagged: on when flagged, off when the flag drops. | pass (owner-marked 2026-12-16) |
| OR3-26 | OR-3 | Retail | Argent Tournament: on while riding a tournament steed, off after. | pass (owner-marked 2026-12-16) |
| OR3-27 | OR-3 | Retail | Vigilance on Wings: on while riding an Aviana's Guardian on the quest, off after. | pass (owner-marked 2026-12-16) |
| OR3-28 | OR-3 | Retail | Flame Leviathan: on in the Ulduar encounter vehicle, off after exiting once combat ends. | pass (owner-marked 2026-12-16) |
| OR3-29 | OR-3 | Retail | The Multiphase Survey: on in Draenor Nagrand while on the quest, off after. | pass (owner-marked 2026-12-16) |
| OR3-30 | OR-3 | Both | Quest Turn-in: on at a completed quest's turn-in window, off when it closes. | pass (owner-marked 2026-12-16) |
| OR3-31 | OR-3 | Both | Druid: Caster Form: on in caster form (about 0.1 s late), off in a form. | pass (owner-marked 2026-12-16) |
| OR3-32 | OR-3 | Both | Druid: Bear Form: on in Bear Form; on Forever at 40+ record whether Dire Bear Form wears it (expected not, pending D10). | pass (owner-marked 2026-12-16) |
| OR3-33 | OR-3 | Both | Druid: Cat Form: on in the form, off out of it. | pass (owner-marked 2026-12-16) |
| OR3-34 | OR-3 | Both | Druid: Travel Form: on in the form, off out of it. | pass (owner-marked 2026-12-16) |
| OR3-35 | OR-3 | Both | Druid: Moonkin Form: on in the form, off out of it. | pass (owner-marked 2026-12-16) |
| OR3-36 | OR-3 | Retail | Druid: Tree of Life: on while Incarnation: Tree of Life lasts, off after. | pass (owner-marked 2026-12-16) |
| OR3-37 | OR-3 | Both | Druid: Prowl: on while prowling; on Forever record whether Prowl rank 2 or 3 wears it (expected not, pending D10). | pass (owner-marked 2026-12-16) |
| OR3-38 | OR-3 | Both | Rogue: Lockpicking: on while hovering an orange or red locked lockbox; record its tooltip lines on Retail if it does not fire. | pass (owner-marked 2026-12-16) |
| OR3-39 | OR-3 | Both | Rogue: Stealth: on while stealthed; on Forever record whether Stealth rank 2 to 4 wears it (expected not, pending D10). | pass (owner-marked 2026-12-16) |
| OR3-40 | OR-3 | Both | Shaman: Ghost Wolf: on in the form, off after. | pass (owner-marked 2026-12-16) |
| OR3-41 | OR-3 | Both | Hunter: Feign Death: on while feigning, off after. | pass (owner-marked 2026-12-16) |
| OR3-42 | OR-3 | Retail | Chosen Specializations: on about 0.5 s after switching to the ticked spec, off after switching away. | pass (owner-marked 2026-12-16) |
| OR3-43 | OR-3 | Forever | Spirit Regeneration (mana user): off for the five seconds after a mana spell, back on after. | pass (owner-marked 2026-12-16) |
| OR3-44 | OR-3 | Both | Spec rows: Retail, on about 0.5 s after switching to the outfit's spec and off on switching back; Forever, the class's one spec row is under its class category and wears its outfit at login. | pass (owner-marked 2026-12-16) |
| OR3-45 | OR-3 | Retail | Zones: in a battleground and an arena the map's outfit wins over the generic one, and /or zone shows the map id and active ids. | pass (owner-marked 2026-12-16) |

## PanelMaster

Smoke file: `../PanelMaster/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| LOOK-30 | PM-8 | Retail | With Fade unless hovered and Faded opacity 0, hovering fades the panel in over about 0.15 s and leaving fades it out over about 0.3 s, smoothly. | pass (owner-marked 2026-12-16) |
| LOOK-31 | PM-8 | Retail | Reversing mid-fade (in then straight out, or out then back) turns around from the current opacity with no jump or restart. | pass (owner-marked 2026-12-16) |
| LOOK-32 | PM-8 | Retail | A fully faded-in panel under a still cursor stays visible through a re-render (entering combat or changing zone). | pass (owner-marked 2026-12-16) |
| LABEL-1 | PM-2 | Retail | The Panels strip has six tabs with Label last; its defaults are Enable label unticked, empty text, Friz Quadrata 14 white Outline no shadow, CENTER at 0,0, no skin rows, and no text on the panel. | pass (owner-marked 2026-12-16) |
| LABEL-2 | PM-2 | Retail | Enabling with empty text draws nothing; typing a label shows white outlined centered text, and toggling Enable label hides and restores it unchanged. | pass (owner-marked 2026-12-16) |
| LABEL-3 | PM-2 | Retail | Font picker, size 6 to 48, outline None, Outline and Thick, and Font shadow each redraw the label at once. | pass (owner-marked 2026-12-16) |
| LABEL-4 | PM-2 | Retail | A half-opacity red colors the label; Use class color swaps in your class color at the same opacity and unticking restores the red. | pass (owner-marked 2026-12-16) |
| LABEL-5 | PM-2 | Retail | All nine Label position points pin the text correctly, and at TOPLEFT with X 8 and Y -6 it sits 8 in and 6 down. | pass (owner-marked 2026-12-16) |
| LABEL-6 | PM-2 | Retail | Over-long text stays on one line and ends in "..." at the panel edge, truncating earlier when the panel narrows. | pass (owner-marked 2026-12-16) |
| LABEL-7 | PM-2 | Retail | The label draws over above-border artwork and an accent bar, under the gold unlock name while unlocked, and fades with the panel. | pass (owner-marked 2026-12-16) |
| LABEL-8 | PM-2 | Retail | With panels locked, a click on the label passes through to what is behind. | pass (owner-marked 2026-12-16) |
| LABEL-9 | PM-2 | Retail | /pm panel <name> labelText, labelOutline and labelPoint apply; an unknown labelFont is refused naming the valid fonts; the dump lists the eleven label fields. | pass (owner-marked 2026-12-16) |
| LABEL-10 | PM-2 | Retail | Copy settings from panel copies the label, deleting the source leaves no floating text, and the copy's label survives /reload. | pass (owner-marked 2026-12-16) |
| LABEL-11 | PM-2 | Retail | A label font from another addon that is then disabled falls back to the standard face with no error, one debug line names the missing font, and the picker keeps the stored name. | pass (owner-marked 2026-12-16) |
| ATTACH-1 | PM-13 | Retail | Size and position opens with an Attach to a frame block (Target frame, Pick a frame, disabled Detach, Not attached status, four paddings at 0) above the unchanged, enabled Size, Position and Layer. | pass (owner-marked 2026-12-16) |
| ATTACH-2 | PM-13 | Retail | Typing ChatFrame1 attaches the panel to exactly cover the chat window, the status says Attached, the size and position controls disable and Detach enables, with no error. | pass (owner-marked 2026-12-16) |
| ATTACH-3 | PM-13 | Retail | Padding sliders move each edge live while dragging and write one [Set] line on release; a negative Top pulls inside the target. | pass (owner-marked 2026-12-16) |
| ATTACH-4 | PM-13 | Retail | Moving and resizing the unlocked chat window moves and resizes the attached panel at once, keeping the paddings. | pass (owner-marked 2026-12-16) |
| ATTACH-5 | PM-13 | Retail | A panel attached to CharacterFrame hides when the window closes and returns when it opens. | pass (owner-marked 2026-12-16) |
| ATTACH-6 | PM-13 | Retail | Pick a frame shows a named outline and hint; left-click attaches with a chat line, right-click or Escape cancels without closing the settings window. | pass (owner-marked 2026-12-16) |
| ATTACH-7 | PM-13 | Retail | Attaching to NoSuchFrame keeps the panel in place with a Waiting status; attaching to a not-yet-loaded on-demand frame such as EncounterJournal attaches as soon as it loads, with no /reload. | pass (owner-marked 2026-12-16) |
| ATTACH-8 | PM-13 | Retail | Detach (button or attachTo none) returns the panel to its exact pre-attach size and position and re-enables the geometry controls. | pass (owner-marked 2026-12-16) |
| ATTACH-9 | PM-13 | Retail | Panel A attached to panel B follows B's moves and hides with it; attaching B to A or A to itself is refused in chat, and the picker skips A when picking for B. | pass (owner-marked 2026-12-16) |
| ATTACH-10 | PM-13 | Retail | An attached panel cannot be dragged while unlocked (chat explains how to detach) and stays click-through when locked. | pass (owner-marked 2026-12-16) |
| ATTACH-11 | PM-13 | Retail | The pickframe verb starts the picker, picking is refused in combat and ends when a pull starts, hide and show with the target work in combat without taint, attachment survives /reload, and diagnostics and the panel dump show the attach state. | pass (owner-marked 2026-12-16) |
| ATTACH-12 | PM-13 | Retail | Copy settings copies the paddings but not the attachment; /pm disable hides every panel including attached ones and /pm enable brings them back attached. | pass (owner-marked 2026-12-16) |
| ATTACH-13 | PM-13 | Retail | Attaching to a frame that only accepts trusted anchors (for example BuffFrame) either attaches or waits with found=yes attached=NO in diagnostics, with no Lua error; note which happened. | pass (owner-marked 2026-12-16) |
| PANEL-10 | PM-2 | Retail | Reopened: the Panels page shows a six-tab strip ending in Label, with the Panel picker and New panel on one chrome-band row above it. | pass (owner-marked 2026-12-16) |
| PANEL-22 | PM-5 | Retail | Reworded: Frame level and Panel opacity sliders and a color pick still apply on release (the geometry sliders now follow the drag). | pass (owner-marked 2026-12-16) |
| PANEL-37 | PM-13 | Retail | Reopened: walk the Panels page line by line, now six tabs and with Size and position opening on the Attach to a frame block; changes survive /reload. | pass (owner-marked 2026-12-16) |
| PANEL-38 | RV-PM | Retail | Reopened: the Lock frame tooltip now reads "placeholder content, or your own content" and the other Master controls tooltips read as listed. | pass (owner-marked 2026-12-16) |
| PANEL-39 | PM-2 | Retail | Reopened: every editor subsection heading on all six tabs, including Label's Text, Font and Position, matches the General page's headings and follows the skin, never doubled or left behind. | pass (owner-marked 2026-12-16) |
| PANEL-41 | PM-5 | Retail | Width, Height, Panel scale and X and Y offset sliders move or resize the panel live while dragging (border, bars, art and unlock outline follow) and it stays at the released value. | pass (owner-marked 2026-12-16) |
| PANEL-42 | PM-5 | Retail | With debug on, one Width drag, even with a pause mid-drag, writes exactly one [Set] line, on release. | pass (owner-marked 2026-12-16) |
| PANEL-43 | PM-5 | Retail | Mouse-wheel nudges on the X offset slider move the panel and store one [Set] line shortly after; the value survives a tab switch and /reload. | pass (owner-marked 2026-12-16) |
| FOREVER-13 | PM-5 | Forever | Run PANEL-41 and PANEL-42 on Forever: Width and X offset drag live and a held drag writes one [Set] line on release. | pass (owner-marked 2026-12-16) |
| FOREVER-14 | PM-2 | Forever | Run LABEL-2, LABEL-3 and LABEL-5 on Forever: the label draws, every picker font renders, outline and shadow show, and the nine positions pin, with no error. | pass (owner-marked 2026-12-16) |
| FOREVER-15 | PM-13 | Forever | Run ATTACH-2, 3, 5, 6 and 8 on Forever with ChatFrame1 and ContainerFrame1: cover, follow, hide, pick and detach all work with no Lua or secret-value error. | pass (owner-marked 2026-12-16) |

## PartyFrameEnhanced

Smoke file: `../PartyFrameEnhanced/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| INSTALL-4 | RV-PFE | Retail | Reopened for v1.132.0: log in and /reload twice with no Lua error or LibKa0s module line; every /pfe config page draws, status and unlock work, and the twelve declared icons draw where they belong. | pass (owner-marked 2026-12-16) |
| PANEL-3 | PFE-13 | Retail | General > All elements shows the new Out-of-range fade heading, dropdown and three opacity rows between Party frames and Health updates; values survive /reload and /pfe list shows rangeFadeMode and rangeAlpha paths in place of rangeFade. | pass (owner-marked 2026-12-16) |
| PANEL-9 | PFE-7 | Retail | Target Frames has six tabs including Auras (Show harmful auras, Only dispellable by me, Number of auras, Icon size, Icon position, grayed while off) and Text gains the two target-of-target rows; a change on each tab survives /reload. | pass (owner-marked 2026-12-16) |
| PANEL-13 | PFE-16 | Both | Cast Bars > Icon: unticking Show spell icon grays Icon side at once (Show shield stays live, tooltip still ends Needs Show spell icon); ticking it restores the side it had. | pass (owner-marked 2026-12-16) |
| PANEL-14 | PFE-5 | Retail | Cast Bars, Target Frames and Pet Frames each show a Style for picker (All units, Player, Party 1 to 4); picking a unit shows only the style tabs plus Same as others; All units brings every tab back. | pass (owner-marked 2026-12-16) |
| PANEL-15 | PFE-5 | Retail | An own style set for Party 2 (Cast Bars), Party 1 (Target Frames) and Player (Pet Frames) changes only that unit, is marked (own style), unchanged shared rows still reach it, and it survives /reload with each page back on All units. | pass (owner-marked 2026-12-16) |
| PANEL-16 | PFE-5 | Retail | Same as others drops Party 2's own style at once; Target Frames Defaults and a Pet Frames profile reset clear own styles; Same as others in combat is refused with the gray notice. | pass (owner-marked 2026-12-16) |
| PREV-12 | RV-PFE | Retail | /pfe unlock on each frame system look: the stand-in's name is the one-word sample name plus (test), never your name or realm, with your class color and portrait; attachments and target clicks work as before. | pass (owner-marked 2026-12-16) |
| CAST-11 | PFE-4 | Retail | Evoker empowered casts draw a light mark at each stage boundary (none at the end), marks track a resize, toggle live with Show empower stages, take the new skin's color; no Lua error in a dungeon; record whether combat shows marks or the secret-stages console line. | pass (owner-marked 2026-12-16) |
| CAST-12 | PFE-4 | Retail | Free placement + /pfe unlock: only your Preview empower bar shows three marks (about 30, 55, 80 percent); unticking Show empower stages removes them. | pass (owner-marked 2026-12-16) |
| CAST-13 | PFE-6 | Retail | Show cast target (off by default): a healer's heal reads Spell » Tank in class color, a targetless cast shows the spell alone, toggles behave; no Lua error in a dungeon; record whether combat shows the colored, white or no target. | pass (owner-marked 2026-12-16) |
| CAST-14 | PFE-6 | Retail | Free placement + /pfe unlock with Show cast target: cast and channel placeholders read label » sample name in its class color; the interrupted bar reads Interrupted alone. | pass (owner-marked 2026-12-16) |
| UNIT-12 | PFE-8 | Retail | Classic party frames with Include my own row: your cast bar, target and pet frames attach beside PlayerFrame over its art, follow an Edit Mode move, toggle with the setting, stay in a vehicle, move to raid-style when switched; record whether they cover Blizzard's target frame and the offsets that clear it. | pass (owner-marked 2026-12-16) |
| UNIT-13 | PFE-7 | Retail | Show harmful auras out of combat: up to four debuff icons with stack counts beside the right member's target frame, gone when the debuff ends; Number, Icon size and Icon position apply live; untick hides them. | pass (owner-marked 2026-12-16) |
| UNIT-14 | PFE-7 | Retail | Pulling the mob hides the aura icons in combat and they return just after; record whether they ever show in combat and any Lua error, in a dungeon too. | pass (owner-marked 2026-12-16) |
| UNIT-15 | PFE-7 | Retail | Only dispellable by me shows only debuffs your class can dispel; unticked shows all; record what you tested it on. | pass (owner-marked 2026-12-16) |
| UNIT-16 | PFE-7 | Retail | Show target of target: a » Name line under the member's target frame in the victim's class color follows the mob's target in and out of combat; Above the bar moves it; record whether an attached pet frame covers it. | pass (owner-marked 2026-12-16) |
| UNIT-17 | PFE-7 | Retail | /pfe unlock with auras and target of target on: every target placeholder shows sample debuffs (one stacked 3) and a » sample name; Number of auras changes the icon count. | pass (owner-marked 2026-12-16) |
| FADE-4 | PFE-13 | Retail | Out-of-range fade Off puts every element at full opacity; Copy party frame dims the far member again; /pfe unlock shows every placeholder at full opacity and lock restores the fade. | pass (owner-marked 2026-12-16) |
| FADE-6 | PFE-13 | Retail | A profile that had Fade with party frames unticked before the update reads Off, others read Copy party frame; the three opacity rows (0.5) are dimmed except on Own range check with a Needs tooltip; /pfe get general.rangeFade is refused. | pass (owner-marked 2026-12-16) |
| FADE-7 | PFE-13 | Retail | Healer on Own range check with opacities 0.3, 0.6, 0.2: out of heal range a member's cast bar, target and pet frames dim to three opacities within half a second and return; party frame fade is not copied; status and diagnostics report own range check, friendly and rez spell ids, ticking=true. | pass (owner-marked 2026-12-16) |
| FADE-8 | PFE-13 | Retail | Evoker or Rogue with Shadowstep on Own range check: at about 35 yards the member's elements dim though the party frame (40 yards) does not. | pass (owner-marked 2026-12-16) |
| FADE-9 | PFE-13 | Retail | Resurrect class on Own range check: a dead member is measured by the corpse, not the ghost; in a dungeon in combat members dim and return with no Lua error; record whether dimming continues in combat. | pass (owner-marked 2026-12-16) |
| FADE-10 | PFE-13 | Retail | Warrior, Hunter, Mage or Demon Hunter on Own range check: elements dim past about 40 yards at the three opacities; diagnostics shows friendly=nil and ticking=false; classic frames behave the same. | pass (owner-marked 2026-12-16) |
| FOREVER-18 | RV-PFE | Forever | /pfe unlock: the stand-in reads the sample's first name and surname plus (test), never yours, ellipsized on the raid-style look, with your class color. | pass (owner-marked 2026-12-16) |
| FOREVER-19 | PFE-4 | Forever | Show empower stages appears after Show spark, but no stage mark ever draws on any cast or channel, preview or live, and no Lua error. | pass (owner-marked 2026-12-16) |
| FOREVER-20 | PFE-6 | Forever | Show cast target on a member's heal: record whether the bar shows a colored target, an uncolored target or the spell alone (any is fine) in forever-quirks.md; no Lua error, no target on the wrong bar. | pass (owner-marked 2026-12-16) |
| FOREVER-21 | PFE-8 | Forever | Classic party frames with Include my own row: your elements attach beside your player frame and follow an Edit Mode move; untick removes them; record whether they cover Blizzard's target frame. | pass (owner-marked 2026-12-16) |
| FOREVER-22 | PFE-13 | Forever | Priest, Paladin, Shaman or Druid on Own range check: out of heal range the three elements dim and return; diagnostics names your heal's highest rank and updates without /reload after training a new rank; record in forever-quirks.md whether dimming survived the rank change. | pass (owner-marked 2026-12-16) |
| FOREVER-23 | PFE-7 | Forever | Run UNIT-13, UNIT-14 and UNIT-16 on Forever; record in forever-quirks.md whether icons show out of combat, hide in combat, and the target of target follows; no aura Lua error. | pass (owner-marked 2026-12-16) |
| FOREVER-24 | PFE-5 | Forever | Run PANEL-14 and PANEL-15 on Forever (Cast Bars and Target Frames suffice): banner present, own styles stay on their unit, no Lua error. | pass (owner-marked 2026-12-16) |

## PremadeGroupsFilterExtension

Smoke file: `../PremadeGroupsFilterExtension/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| TEST-8 | RV-PGFE | Retail | `/pgfe test` with the Group Finder closed: the title band, test strip, rows, Region tags preview and the Apply, Clear and title-bar tooltips never show your character or realm name, collapsed or expanded. | pass (owner-marked 2026-12-16) |
| APPLY-32 | RV-PGFE | Retail | Hover Clear: the tooltip says it removes the addon's block, keeps your own text and puts the dungeon ticks back; tick two dungeons, Apply, Clear, and your two ticks return. | pass (owner-marked 2026-12-16) |
| APPLY-33 | PGFE-27 | Retail | Set PGF's own Dungeons rows, ticks and advanced text, save preset `p27`, change everything, load it: all PGF rows, your ticks and text return with no `[pgfe]` block and no chat line; check minimized, Raids, combat, an old preset and `/reload`. | pass (owner-marked 2026-12-16) |
| BLOCK-1 | PGFE-3 | Retail | Right-click a listing: *Block leader (PGFE)* sits below Blizzard's entries after a divider; picking it prints one line and the leader's groups leave the results at once; unticking *Hide blocked leaders* shows them and offers *Unblock leader (PGFE)*. | pass (owner-marked 2026-12-16) |
| BLOCK-2 | PGFE-3 | Retail | With hiding off, a blocked leader's listing tooltip ends with *Blocked by PGFE* in the skin's red, sized to fit; none on unblocked groups; also works on Raids. | pass (owner-marked 2026-12-16) |
| BLOCK-3 | PGFE-3 | Retail | `/pgfe block`, `unblock` and `blocklist` give the right lines (already blocked, usage, not on list, none blocked); `blocklist` puts the list in the debug console with date and note; refused while the addon is disabled. | pass (owner-marked 2026-12-16) |
| BLOCK-4 | PGFE-3 | Retail | Settings has a Blocked Leaders page between General and Profiles with a hide switch and a sorted list (add by Name-Realm, notes that persist, Remove); Defaults and Reset all settings keep the list; the list is account-wide and follows the skin. | pass (owner-marked 2026-12-16) |
| BLOCK-5 | PGFE-3 | Retail | Same-realm leaders are stored as Name-YourRealm; realms with spaces, hyphens or apostrophes match from the menu, and `/pgfe unblock` matches them typed differently. | pass (owner-marked 2026-12-16) |
| BLOCK-6 | PGFE-3 | Retail | With a leader blocked, sign-up (normal and PGF one-click) works with no blocked-action or taint; closing the menu does nothing; `/pgfe block` in combat works; `not pgfe_blocked` hides them on Raids or Custom. | pass (owner-marked 2026-12-16) |
| BLOCK-7 | PGFE-3 | Retail | `/pgfe diagnostics` shows `blocklist: entries=N hide=true menu=true tooltip=true`; unticking the hide switch gives `hide=false`. | pass (owner-marked 2026-12-16) |
| SKIN-60 | RV-PGFE | Retail | Under the EllesmereUI skin the panel's checkboxes show EllesmereUI's border inset around the box itself, and hovering a box changes nothing (no hover wash). | pass (owner-marked 2026-12-16) |
| SKIN-61 | PGFE-28 | Retail | Beside the Premade Groups Filter - EllesmereUI Skin, checked panel boxes show the same accent ring and square as PGF's dialog, following accent changes; unchecked show only the gray border; with that skin disabled the boxes revert to EllesmereUI's own; take a side-by-side screenshot. | pass (owner-marked 2026-12-16) |

## PrettyChat

Smoke file: `../PrettyChat/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| SLASH-3 | PC-23 | Retail | Amended count: /pc list prints nine group headings and 208 setting rows, 218 lines in all, General and its skin rows first. | pass (owner-marked 2026-12-16) |
| SLASH-5 | PC-23 | Retail | Amended count: /pc list formatstring prints "Format strings (94)" and 94 sorted Category.GLOBALNAME pairs; /pc list category still lists nine. | pass (owner-marked 2026-12-16) |
| PANEL-10 | PC-20 | Retail | The Categories gate notice appears only while a master gate is closed, as one orange line with the right wording for Enable off, Never, Only in combat and Only out of combat; gone on Always; stays orange under a skin; the dependency tooltips are unchanged. | pass (owner-marked 2026-12-16) |
| PANEL-27 | PC-20 | Retail | The gate notice follows /pc set and /pc disable writes on an open or hidden Categories page without a click, follows a profile switch, and the debug console opening or closing redraws nothing. | pass (owner-marked 2026-12-16) |
| PANEL-28 | PC-21 | Both | Unchecking Enable <Category> grays that tab at once (selected tab still reads as selected, selection and layout kept); slash writes and resets gray or restore tabs without a click; the gray holds across skins. | pass (owner-marked 2026-12-16) |
| PANEL-29 | PC-22 | Both | A Test this category button sits beside Enable <Category> on every tab, labels unclipped; it writes that category's block to the console with the category-off note when disabled, grays only on /pc disable, and wears the skin. | pass (owner-marked 2026-12-16) |
| OVR-11 | PC-23 | Both | A skill-up reads "Tradeskill \| Skill Up \| <skill> \| <rank>" in magenta; test custom formats on Skill Up and Skill Up (Alternate) and record which key the client used; also new skill, recipe and (Retail) discovery lines; the Tradeskill list and tab tooltip show the new rows. | pass (owner-marked 2026-12-16) |
| OVR-12 | PC-23 | Both | Exploration, learned spell, ability and passive lines, and (Retail) collection lines are rewritten on Misc, one line each with no wrap; the Misc list and tab tooltip show the new rows; Forever-absent systems are not failures. | pass (owner-marked 2026-12-16) |
| TEST-3 | PC-22 | Retail | Amended: /pc test category Loot with Enable Loot off still prints the block, now with the "(Enable Loot is off ...)" line under its header; with the addon disabled the report still writes its disabled line. | pass (owner-marked 2026-12-16) |
| RV-129 | PC-20 | Retail | Rewritten: on LibKa0s v1.129.0 behavior, with a master gate closed the Categories gate notice stands one row gap off Enable Loot; clean load and marks as in RV-85. | pass (owner-marked 2026-12-16) |
| RV-132 | RV-PC | Both | A clean /reload on LibKa0s v1.132.0 on both clients: every settings page and Categories tab draws its labels and marks, EllesmereUI checkboxes keep its look, and /pc test never shows your character's name or realm. | pass (owner-marked 2026-12-16) |
| FOREVER-9 | PC-23 | Forever | Amended count: /pc test fills the console per category with real Original lines and the footer reads "end of test output (94 strings shown)". | pass (owner-marked 2026-12-16) |
| FOREVER-17 | PC-23 | Forever | A First Aid skill-up on Forever prints "Tradeskill \| Skill Up \| First Aid \| <rank>" with no error, and OVR-11's key check is recorded for this client. | pass (owner-marked 2026-12-16) |

## QuickComms

Smoke file: `../QuickComms/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| SEND-8 | QC-3 | Both | Set *Callout cooldown (seconds)* to 5: a sent callout shows a radial sweep on its pad button and dial wedge, a press during it sends nothing with no note or error, other callouts are not held, and 0 turns it off. | pass (owner-marked 2026-12-16) |
| SEND-9 | QC-3 | Both | A callout's own *Cooldown* dropdown (Profile default, a value, None) overrides the profile setting, survives `/reload`, and `/qc set callout.cooldown <id> 99` is refused with the 0-to-60 line. | pass (owner-marked 2026-12-16) |
| SEND-10 | QC-3 | Both | Record `restrictedClock` from `/qc diagnostics` per client; in combat with a 10 s cooldown, true holds the second press and false sends both (advisory sweep); no blocked-action error either way. | pass (owner-marked 2026-12-16) |
| EDIT-39 | QC-1 | Retail | A callout's Text box takes several lines (Enter adds a line); What it sends lists the wordings live; blank lines drop on save, a line over 255 characters is refused, and one wording shows no list. | pass (owner-marked 2026-12-16) |
| EDIT-40 | QC-1 | Retail | Pressing a three-wording callout about ten times sends a random wording, never the same twice in a row; in combat it repeats the one armed at the pull; the preview echoes one wording and sends nothing. | pass (owner-marked 2026-12-16) |
| PREVIEW-16 | RV-QC | Both | A `Go {me}` callout previews as *Go Sampleself* (Forever: *Go Sampleself Mockmirror*) in the tooltip and echo, never your name, while a live press still sends your own name. | pass (owner-marked 2026-12-16) |
| PING-6 | QC-24 | Both | A fresh profile lists the Pings set (Attack, Warning, On my way, Assist) in Groups but on no pad or dial until you add it; added to the Comms Pad it shows four buttons with glyphs. | pass (owner-marked 2026-12-16) |
| PING-7 | QC-24 | Both | An existing profile gains Pings once with pads and dials unchanged; a deleted set stays gone after `/reload` and returns through *Restore built-in groups*, still on no surface. | pass (owner-marked 2026-12-16) |
| PING-8 | QC-24 | Both | Each Pings callout places its own ping on the target with no chat line, also in combat and in an encounter; no target prints a note; Preview as World prints what it would ping. | pass (owner-marked 2026-12-16) |
| PING-9 | QC-24 | Both | A Pings callout saves with Channel None and no text; adding a Party line sends the line and the ping on one press. | pass (owner-marked 2026-12-16) |
| MARK-8 | QC-23 | Both | A fresh profile lists the Raid marks set (eight markers plus Clear mark, untinted marker art) in Groups but on no pad or dial until added; added to the Comms Pad it shows nine buttons. | pass (owner-marked 2026-12-16) |
| MARK-9 | QC-23 | Both | An existing profile gains Raid marks once with pads and dials unchanged; a deleted set stays gone after `/reload` and returns through *Restore built-in groups*, still on no surface. | pass (owner-marked 2026-12-16) |
| MARK-10 | QC-23 | Both | Each Raid marks callout marks the target (Clear mark removes it) with no chat line, also in combat and in an encounter; preview prints and marks nothing; in a raid without assist the leader/assist note prints. | pass (owner-marked 2026-12-16) |
| MARK-11 | QC-23 | Both | A Raid marks callout saves with Channel None and no text; a Party line sends with the mark on one press; the Raid marker dropdown lists None, Clear mark, then the eight markers. | pass (owner-marked 2026-12-16) |
| MACRO-1 | QC-8 | Both | The callout popup has a four-line Macro box; What it sends shows the lines raw with tokens unfilled; save and reopen keeps them, the Groups row reads `+ macro`, and emptying the box removes it. | pass (owner-marked 2026-12-16) |
| MACRO-2 | QC-8 | Both | A party callout with a `/cast` and `/say` macro sends the line, casts the spell and says the text on one press, in and out of combat, with no blocked-action error; the tooltip lists the macro. | pass (owner-marked 2026-12-16) |
| MACRO-3 | QC-8 | Both | A macro-only callout saves, casts at the focus, `/qc check` reports the macro bytes, and the preview prints the macro without casting. | pass (owner-marked 2026-12-16) |
| MACRO-4 | QC-8 | Both | A long line plus a 60-character macro reports *No macro: Too long to send with its other actions*, saves, and sends only the line; a macro over 255 characters alone is refused naming the Macro field. | pass (owner-marked 2026-12-16) |
| MACRO-5 | QC-8 | Both | `/run print("QC macro " .. 1 + 1)` prints `QC macro 2`; a typed `\|` shows literally in the tooltip and What it sends; confirm you want `/run` allowed (anti-pattern #20 deviation). | pass (owner-marked 2026-12-16) |

## RangeMaster

Smoke file: `../RangeMaster/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| PANEL-5 | RV-RM | Both | With the first-run skin picker already closed, change Font outline, press General's Defaults, `/reload`: the outline is back to default and the skin picker does not open. | pass (owner-marked 2026-12-16) |
| MODES-15 | RV-RM | Both | Apply Expert, run Test mode (unlock, relock, end) and a full `/rm sim`: no display, strip, tooltip, step panel or chat line shows your character or realm name. | pass (owner-marked 2026-12-16) |
| CONT-17 | RM-14 | Both | Display > Spell chips shows a Spell list (class default note, rows with handle, icon, name, ID, X, Add a spell box); drag reorders the chips, X removes, adding by ID or name appends, a duplicate prints one line. | pass (owner-marked 2026-12-16) |
| CONT-18 | RM-14 | Both | The spell list is per class on a shared profile: another class sees its own defaults, the mage's list stays; *Use class defaults* and `/rm set container.elements.spells.list` set or reset it and survive `/rm reload`. | pass (owner-marked 2026-12-16) |
| CONT-19 | RM-14 | Both | An unknown spell ID shows *Unknown spell* with a question mark and draws its chip in the unknown color; a spell the character does not know stays the unknown color in and out of combat with no error. | pass (owner-marked 2026-12-16) |
| CONT-20 | RM-14 | Both | The 13th spell is refused with *The list holds at most 12 spells: remove one first.*; the chips row draws all 12 without a noticeable frame drop. | pass (owner-marked 2026-12-16) |
| ANCHOR-17 | RM-10 | Both | Target, focus and pet containers on ElvUI unit frames sit on `ElvUF_*` from login, follow `/moveui`, raise no ADDON_ACTION_BLOCKED; with ElvUI off they hide with one `[Anchor]` line; on Forever write *no ElvUI on this client* if none loads. | pass (owner-marked 2026-12-16) |
| ANCHOR-18 | RM-10 | Both | Target, focus and pet containers on Shadowed Unit Frames sit on `SUFUnit*` from login; note if a unit enabled after login stays hidden until reload; with SUF off they hide with one `[Anchor]` line; on Forever write *no SUF on this client* if none loads. | pass (owner-marked 2026-12-16) |

## TradeCraft

Smoke file: `../TradeCraft/docs/smoke-tests.md` (the batch changed only prose in `docs/forever-probes.md`, so no check comes from it)

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| BAR-30 | RV-TC | Forever | Mats bar > Look: Use class color beside Backdrop color and Border color fills the bar and flyouts (at the swatch's opacity) and draws the edge in your class color, over the skin's color, across skin switches; unticking restores the old colors. | pass (owner-marked 2026-12-16) |
| BADGES-7 | TC-5 | Forever | In Cooking, Herb Baked Egg: Mild Spices' Vendor tag shows its price in coin icons and Small Egg's Gathered tag shows its auction value; an unscanned mat shows `Gathered · <kind>` alone; record whether a long kind with three coins fits the 180 px box. | pass (owner-marked 2026-12-16) |
| PANEL-3 | RV-TC | Forever | Each one-tab feature page's tab is named for the page (Recipe list, Recipe tree, Shopping and tracker), Mats bar's and Tooltips' first tabs read General, and every row is where it was. | pass (owner-marked 2026-12-16) |
| TEST-5 | RV-TC | Forever | `/tc test`: the Recipe tree, reagent card, mats bar and flyout, tracker, shopping window, Ready to craft toast, waypoint arrow and item tooltips never show your character or realm name. | pass (owner-marked 2026-12-16) |
| DIAG-4 | RV-TC | Forever | A short `/tc perf` capture's report leads with a `client:` line naming WoW Forever and 16001, and its `who:` line gives your full name with surname and the realm ruleset, not `Name-`. | pass (owner-marked 2026-12-16) |

## WhatGroup

Smoke file: `../WhatGroup/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| TEST-4 | RV-WG | Retail | Amended: /wg test toggles the box and sample, on and off behave, and an unknown argument prints a five-line usage naming on\|off, sparse, long and notify [sparse\|long]. | pass (owner-marked 2026-12-16) |
| TEST-10 | RV-WG | Retail | Amended: with test mode on, /wg resetall ends your test mode and re-offers the skin picker with its own preview over the popup; closing it leaves test mode off; /reload unticks test mode with no state table saved. | pass (owner-marked 2026-12-16) |
| TEST-17 | RV-WG | Retail | At frame.width 320, /wg test long shows the Group and Instance rows on one line ending in "..." inside the border while other values read in full; width 700 shows more; /wg test notify long prints the full text in chat; restore 420. | pass (owner-marked 2026-12-16) |
| TEST-18 | RV-WG | Retail | /wg test, test sparse, test long and test notify never show your character's name or realm; the leader reads Mockshield-Mockrealm. | pass (owner-marked 2026-12-16) |
| SKIN-45 | RV-WG | Retail | With test mode off, /wg resetall opens the skin picker over the popup in test mode under the amber strip, chat shows "Test mode on" without an immediate "Test mode off", and closing the picker ends test mode. | pass (owner-marked 2026-12-16) |

## Needs setup or a ruling

These checks need special setup, a particular character or item, or an owner ruling before they can be run or judged. They also appear in the tables above.

- **AbsorbTracker BAR-31**: a source of a heal absorb on yourself and on a friendly target (a debuff or dungeon mechanic, or a class ability).
- **AbsorbTracker LOOK-33**: record what collides (text vs drag strip, sim strip or stacked bar); a collision is a known risk, not a fail.
- **AbsorbTracker LOOK-34**: a shield of known size (Ice Barrier on a mage, else a shield or potion).
- **AbsorbTracker LOOK-36**: Retail restricted content where max health reads as secret; record inconclusive if it never does.
- **AbsorbTracker LOOK-38**: optionally a unit-frame addon that loads after Absorb Tracker (ElvUI, Cell, Shadowed Unit Frames).
- **AbsorbTracker FOREVER-16**: a heal absorb on Forever; without one, record partial from diagnostics.
- **CharacterLedger SM-CL21-1**: a real validate-seeds run (out of game, dev tool).
- **CharacterLedger SM-SPEC-1**: a Forever character with Engineering 200+ and no specialization.
- **CharacterLedger SM-SPEC-2**: a character with an engineering school (or finish Show Your Work); record whether the spellbook reports spell 20219/20222.
- **CharacterLedger SM-SPEC-3**: Leatherworking 225+ at level 40+, no specialization.
- **CharacterLedger SM-SPEC-4**: Blacksmithing 200+ at level 40+, plus a Weaponsmith at 250+ and an Armorsmith; record which quest ids Forever uses.
- **CharacterLedger SM-SPEC-5**: a second character with a specialization logged once.
- **CharacterLedger SM-SPEC-6**: record the answer from a specialization master.
- **CharacterLedger SM-SPEC-8**: visit Norzsh in Durotar and record what he trains. Passed (owner, 2026-12-14).
- **CharacterLedger SM-CL20-3**: a weapon skill below its cap.
- **CharacterLedger P15**: compare every figure with the stock panel; ideally level 60 with a 300 weapon for the glancing probe; record any figure that differs.
- **CombatTrail SM-CT-S21**: a profile whose Global font scale was set away from 100% on a build before this one.
- **CombatTrail SM-CT-H26**: a Forever character below level 10 with no talent point spent.
- **ConsumableMaster CM51-1**: a Druid on WoW Forever.
- **ConsumableMaster CM51-3**: a Forever character with no talent points spent, or two tied trees.
- **ConsumableMaster CM51-4**: a profile saved before this change holding a Stat Priority override.
- **ConsumableMaster CM51-7**: a level-up or talent point spent in combat.
- **DropWatcher SKIN-3, SKIN-14, SKIN-15, SKIN-32, SKIN-38, SKIN-40, SKIN-45**: currently marked "Passed (provisional)"; the DW-15 pre-check says they go on this sheet by the owner's ruling, and SKIN-14, SKIN-38, SKIN-40 are the likeliest to fail.
- **DropWatcher ITEM-6, ITEM-7**: an omni Curio and a current-season tier token; they keep issue #15 open by the owner's ruling.
- **DropWatcher DW-15 pre-check (not rows here)**: the owner to confirm round sign-offs for COMPACT-10, SKIN-46 to SKIN-51, PANEL-9, PANEL-10, PANEL-11, SIM-18 and SKIN-34 to SKIN-36 and fill their Result lines; SKIN-44 cannot be staged without hand-editing SavedVariables (schema 11), a ruling is needed.
- **ItemSearch IS-45**: a profile that had the old "Reward from / starts quest" switch on.
- **KickCD SPELLS-29**: a Mythic+ or raid pull with a listed item; record whether the client restricts item cooldowns in combat.
- **LootHistory CAP-41**: a vendor that takes an item (token or reagent) as payment; record the chat line and which event logged it (issue #16 decides from it).
- **LootHistory FARM-43**: record which client the owner's 2.0.0 capture (2 of 7) was taken on; needs a fishing session on each client.
- **LootHistory FARM-46**: a Farm view saved on Insights (Measure Vendor plus a Character) on the old build, before updating.
- **LootHistory HIST-61**: a profile with a saved Insights view from before this build, for the saved-view part.
- **LootHistory FARM-52**: a character below the level cap.
- **LootHistory TOAST-40**: a new appearance to learn (Retail: a BoE piece whose look you lack) and items not seen this session.
- **MultiMeters GRID-40**: a real group pull under the Combat restriction, ideally with two players of the same class and spec.
- **MultiMeters INSIGHTS-10**: a group pull with a /mm perf capture timed around the last mob's death.
- **MultiMeters SIM-21 and SIM-18**: SIM-18 notes a Hunter or Warlock for the own-pet row.
- **OutfitterReborn OR3-4**: outfits given Talent Tree (Forever) and Spirit Regen (Retail) on the pre-batch build before installing this one.
- **OutfitterReborn OR1-1 to OR1-7, OR4-6**: a WoW Forever hunter with a bow (or crossbow), a gun, arrows and bullets; OR1-1 also a mage.
- **OutfitterReborn OR2-1 to OR2-5**: the Toggle outfit window key bound first.
- **OutfitterReborn OR3-32, OR3-37, OR3-39**: record Forever rank behavior for Dire Bear Form, Prowl rank 2-3 and Stealth rank 2-4, pending the owner's D10 ruling.
- **OutfitterReborn OR3-1, OR3-2, OR3-31 to OR3-37**: a druid on each client (OR3-36 needs Incarnation: Tree of Life); OR3-3, OR3-38, OR3-39 a rogue; OR3-40 a shaman; OR3-41 a hunter; OR3-43 a Forever mana user.
- **OutfitterReborn OR3-26 to OR3-29**: specific Retail content (Argent Tournament steed, Vigilance on Wings quest, Flame Leviathan in Ulduar, The Multiphase Survey quest); OR3-23 Pierre if owned; OR3-9, OR3-10 two on-use trinkets and boots.
- **OutfitterReborn OR3-14, OR3-38**: record the tooltip lines if the trigger does not fire.
- **PanelMaster LABEL-11**: a font supplied by another addon that you can then disable.
- **PanelMaster ATTACH-13**: a frame that only accepts trusted anchors (another addon's aura container or BuffFrame); record which outcome happened (attached, or waiting with found=yes attached=NO).
- **PartyFrameEnhanced FADE-6**: a second profile with Fade with party frames unticked on the pre-batch build, then update.
- **PartyFrameEnhanced CAST-11**: an Evoker in the party; record marks vs the secret-stages console line in combat.
- **PartyFrameEnhanced CAST-13**: a healer in the party; record which target form shows in combat.
- **PartyFrameEnhanced UNIT-12, FOREVER-21**: record whether your elements cover Blizzard's target frame (and the offsets that clear it).
- **PartyFrameEnhanced UNIT-14, UNIT-16**: record in-combat aura behavior and target-of-target overlap with the pet frame.
- **PartyFrameEnhanced UNIT-15**: a class with a dispel matching a debuff on the target; record what was tested.
- **PartyFrameEnhanced FADE-7**: a healer class; FADE-8: an Evoker or Rogue with Shadowstep; FADE-9: a class with a resurrect, record whether dimming continues in combat; FADE-10: Warrior, Hunter, Mage or Demon Hunter.
- **PartyFrameEnhanced FOREVER-20, FOREVER-22, FOREVER-23**: record results in docs/forever-quirks.md; FOREVER-22 needs a Priest, Paladin, Shaman or Druid able to train a new heal rank.
- **PremadeGroupsFilterExtension APPLY-33**: a preset saved by a build from before PGFE-27, and a combat target on the Dungeons category.
- **PremadeGroupsFilterExtension BLOCK-5**: leaders from your own realm and from realms with a space, hyphen or apostrophe (Azjol-Nerub, Mal'Ganis, Area 52, Twisting Nether).
- **PremadeGroupsFilterExtension SKIN-60, SKIN-61**: EllesmereUI with its Blizzard Skin installed; SKIN-61 also needs Premade Groups Filter - EllesmereUI Skin and a side-by-side screenshot for GitHub #28.
- **PrettyChat OVR-11**: a profession or (Forever) weapon or First Aid skill that can still rise, ideally a new skill, a learnable recipe and (Retail) a discovery; record which key the client used, SKILL_RANK_UP or ERR_SKILL_UP_SI, or both.
- **PrettyChat OVR-12**: an undiscovered no-XP subzone, a trainable spell, and on Retail a new collectible (mount, pet, toy, heirloom or appearance).
- **PrettyChat FOREVER-17**: a Forever character who can train First Aid and make bandages until it rises; record OVR-11's key for Forever.
- **PrettyChat PANEL-27**: a profile whose General visibility is Only out of combat.
- **PrettyChat RV-132**: EllesmereUI installed for the skin part of the check.
- **QuickComms SEND-10**: record `restrictedClock=true/false` from `/qc diagnostics` on each client; the expected result depends on it.
- **QuickComms PING-7, MARK-9**: a profile saved by a build from before QC-23/QC-24.
- **QuickComms MARK-10**: a raid where you lack leader or assist, plus a boss encounter.
- **QuickComms MACRO-5**: owner ruling on whether `/run` stays allowed in the Macro action (documented deviation from anti-pattern #20). Ruled 2026-12-14: `/run` stays allowed and the deviation is ratified; the check itself still runs.
- **RangeMaster CONT-18**: a second character of another class on the same profile (the example steps use a Mage).
- **RangeMaster ANCHOR-17**: ElvUI with its UnitFrames module (and a Forever build of ElvUI, if one exists).
- **RangeMaster ANCHOR-18**: Shadowed Unit Frames (and a Forever build, if one exists); record whether a lazily enabled unit needs a reload.
- **TradeCraft BADGES-7**: ForeverDB and a scanned Auctionator, a Cooking character, and a record of whether the three-coin tag fits the 180 px box.
- **TradeCraft DIAG-4**: a character with a surname on Forever to read the `who:` line.

## Added 2026-12-14: owner rulings and M6 (minimize rollout)

These checks were added or rewritten on 2026-12-14, after the sheet above was written: the owner's rulings (AT-8,
KC-5, PFE-7b, QC-23b, OR-D10, SM-SPEC-8, MACRO-5) and the M6 minimize rollout (`M6_MINIMIZE_ROLLOUT.md`: the
LibKa0s v1.133.0 re-vendor RV133-xx, the stock minimize mark MIN-xx, the title bar that can no longer be hidden
TB-xx, and the review fixes xx-M6REV). A row marked Amended or Reopened rewrites a check, and any earlier pass for
it is withdrawn; where that check also has a row above, this row replaces it. Item is the commit id prefix that
added or rewrote the check. Where the commit's prefix differs from the item the check itself names, the check's own
item is in brackets.

### Summary

| Repo | Checks | Clients |
|---|---|---|
| AbsorbTracker | 2 | Retail 2 |
| AuraMaster | 1 | Both 1 |
| BankLedger | 3 | Both 3 |
| CharacterLedger | 13 | Forever 13 |
| CombatTrail | 20 | Both 14, Retail 6 |
| ConsumableMaster | 1 | Both 1 |
| DropWatcher | 3 | Both 3 |
| ItemSearch | 6 | Forever 6 |
| KickCD | 1 | Both 1 |
| LibKa0sSkinTester | 4 | Retail 4 |
| LootHistory | 6 | Both 6 |
| MultiMeters | 3 | Retail 3 |
| OutfitterReborn | 15 | Both 11, Forever 3, Retail 1 |
| PanelMaster | 1 | Retail 1 |
| PartyFrameEnhanced | 7 | Forever 1, Retail 6 |
| PremadeGroupsFilterExtension | 1 | Retail 1 |
| PrettyChat | 1 | Both 1 |
| QuickComms | 10 | Both 10 |
| RangeMaster | 1 | Both 1 |
| TradeCraft | 4 | Forever 4 |
| WhatGroup | 1 | Retail 1 |
| **Total** | **104** | |

### AbsorbTracker

Smoke file: `../AbsorbTracker/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| DIAG-2 | RV133-AT, AT-M6REV | Retail | Amended: the debug console's title bar holds five marks and no words (copy, clear, minimize, settings, close), Debug and Diagnostics stay words at the left and the title centered; a gap, a word, an × or a blank square fails. | pass (owner-marked 2026-12-16) |
| DIAG-58 | RV133-AT | Retail | The console's minimize mark folds it to its title bar (log, scrollbar, footer and grip hide, the bar stays put) and turns to expand; the folded bar drags; expand restores the grip's height; a close keeps the fold, a `/reload` opens expanded; works in combat. | pass (owner-marked 2026-12-16) |

### AuraMaster

Smoke file: `../AuraMaster/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| DIAG-23 | RV133-AM | Both | The debug console's minimize mark draws (no blank square) and folds the console to its title bar where it stands, turning to "Expand window"; it reopens folded, expands to the grip's height, and opens expanded after `/reload`. | pass (owner-marked 2026-12-16) |

### BankLedger

Smoke file: `../BankLedger/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| LEDG-77 | MIN-BL | Both | The ledger window's minimize mark (between padlock and gear) folds it to its title bar where it stood and stays folded across close and `/reload`; expand restores its height and tab; folded test mode shows TEST MODE in the title; per profile; works in combat; Export and copy windows carry no mark. | pass (owner-marked 2026-12-16) |
| SESS-22 | MIN-BL | Both | The session window folds to its title bar, comes back folded at the next bank visit and after `/reload`, and expands to its height; a folded preview reads SAMPLE and a folded simulation SIM in the title instead of the strip. | pass (owner-marked 2026-12-16) |
| DIAG-34 | MIN-BL (RV133-BL) | Both | The debug console's title bar reads Copy, Clear, minimize, gear, close, each drawn; the mark folds the console to its title bar where it stood and expands it back at its height. | pass (owner-marked 2026-12-16) |

### CharacterLedger

Smoke file: `../CharacterLedger/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| SM-RV133-1 | RV133-CL | Forever | `/cl debug`: the title bar reads Copy, Clear, minimize, settings, close with the mark drawn; it folds the console to its title bar in place and expands it back; a close keeps the fold, a `/reload` opens expanded. | pass (owner-marked 2026-12-16) |
| SM-MIN-1 | MIN-CL | Forever | The Professions, Skills, Character Stats, Currencies, Reputations and Statistics windows each carry a minimize mark before settings and close that folds the window to its title bar in place and expands it back to its Window height with its rows. | pass (owner-marked 2026-12-16) |
| SM-MIN-2 | MIN-CL | Forever | A folded Skills window stays folded across `/reload`, and the fold follows the profile (expanded on a profile that never folded it, folded again on switching back). | pass (owner-marked 2026-12-16) |
| SM-MIN-3 | MIN-CL | Forever | Folds, expands and a folded `/reload` never change the Professions window's size, place, or its Window width and height settings. | pass (owner-marked 2026-12-16) |
| SM-MIN-4 | MIN-CL | Forever | In combat the Professions window's minimize mark folds nothing and prints one "Can't minimize or expand this window in combat." line; out of combat it folds; a folded window leaves no click target where its rows were. | pass (owner-marked 2026-12-16) |
| SM-MIN-5 | MIN-CL | Forever | Folded in `/cl test` the amber strip goes and the title reads "Professions - Test mode", "Simulation" under `/cl sim`; expand brings the strip back and the plain title. | pass (owner-marked 2026-12-16) |
| SM-MIN-6 | MIN-CL | Forever | The Journal's title bar reads lock, minimize, settings, close; it folds to its title bar, expands to its saved size, stays folded across `/reload`, and folds in combat. | pass (owner-marked 2026-12-16) |
| SM-MIN-7 | MIN-CL | Forever | A detached block (Weapon Skills, and a sub-category such as Reputations > Alliance) has the minimize mark in place of the old chevron, collapsing the block to its band and expanding it again. | pass (owner-marked 2026-12-16) |
| SM-MIN-8 | MIN-CL | Forever | A merged window's band reads Dock all, minimize, settings; the mark collapses every section and expands them all, and shows expand once the last section is closed by its own chevron. | pass (owner-marked 2026-12-16) |
| SM-MIN-9 | CL-M6REV | Forever | The Professions window and the Journal, dragged while folded into the lower and then the upper half of the screen, reopen folded after `/reload` with the title bar where dropped and expand downward from it. | pass (owner-marked 2026-12-16) |
| SM-TB-1 | TB-CL | Forever | Settings > Layout > Detached windows > Window lists Window scale, Window opacity and Detached block strata, with no Title band row. | pass (owner-marked 2026-12-16) |
| SM-TB-2 | TB-CL | Forever | On a profile whose Title band was Never or On hover before this build, every detached and merged window shows its band, title and marks and drags by it; SavedVariables hold no `titleBand` key after a logout. | pass (owner-marked 2026-12-16) |
| SM-TB-3 | TB-CL | Forever | `/cl test` with a block detached puts the amber strip right under the window's band and the rows under the strip. | pass (owner-marked 2026-12-16) |

### CombatTrail

Smoke file: `../CombatTrail/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| SM-CT-L11 | MIN-CT (RV133-CT) | Both | The debug console's title bar reads Copy, Clear, Minimize, Settings, Close; the mark folds the console to its title bar and turns to expand, a hide and show keeps the fold, the second click restores its height, and `/reload` opens it expanded. | pass (owner-marked 2026-12-16) |
| SM-CT-MN1 | MIN-CT | Both | The DPS HUD's minimize mark (between Lock and Settings) folds the HUD and its docked Combat Sequence to the title band in place; the band drags; expand restores the width, spell rows and Combat Sequence rows where the drag left it. | pass (owner-marked 2026-12-16) |
| SM-CT-MN2 | MIN-CT | Both | A folded HUD comes back folded after `/reload`, each profile keeps its own folded or expanded state, and a profile from before this build opens expanded. | pass (owner-marked 2026-12-16) |
| SM-CT-MN3 | MIN-CT | Retail | An attached Race window has no minimize mark of its own and folds and expands with the HUD on every side, mid-race and on a result card. | pass (owner-marked 2026-12-16) |
| SM-CT-MN4 | MIN-CT | Retail | A detached Race window shows the mark between Attach and Settings, folds alone in place, stays folded across `/reload`, expands to its own size, and follows the HUD again once reattached. | pass (owner-marked 2026-12-16) |
| SM-CT-MN5 | MIN-CT | Both | The Results window's mark (between the view arrow and Settings) folds it to its title band in place; Reset position moves it and keeps it folded; expand restores its saved size and view. | pass (owner-marked 2026-12-16) |
| SM-CT-MN6 | MIN-CT | Both | The Results view arrow's tips read "Hide the detail: the list alone (a click opens a fight in its place)" and "Show the detail beside the list"; only the minimize mark's tip speaks of folding or minimizing. | pass (owner-marked 2026-12-16) |
| SM-CT-MN7 | MIN-CT | Both | The detached Combat Sequence folds mid-fight with no Lua error and stays up, catches up with the fight's lines at its saved size on expand, and comes back folded after `/reload`. | pass (owner-marked 2026-12-16) |
| SM-CT-MN8 | MIN-CT | Both | With the HUD, Results and detached Combat Sequence folded, test mode and `/ct sim newbest` hang no strip under a band and put the sample or Test word in each title instead; expand restores the strip and the plain title. | pass (owner-marked 2026-12-16) |
| SM-CT-MN9 | MIN-CT | Both | A fight's Timeline, Compare and gear view, and the lanes while unlocked, carry no minimize mark (ruling D7). | pass (owner-marked 2026-12-16) |
| SM-CT-H17 | MIN-CT | Both | Amended: the DPS HUD's title bar reads Results, Race (Retail with Race mode on), Lock, Minimize, Settings, Close, evenly spaced with their tooltips (Minimize window among them), and the same under the other skin. | pass (owner-marked 2026-12-16) |
| SM-CT-R17 | MIN-CT | Both | Amended: the Results title bar's view arrow (formerly the fold arrow) shows a right chevron collapsed and a left one expanded; the Character column opens at 104 px, resizes from its header edge, survives `/reload` and resets with Reset position. | pass (owner-marked 2026-12-16) |
| SM-CT-R27 | MIN-CT | Both | Amended: the Results title bar reads the view arrow, Minimize, Settings, Close, evenly spaced, with the arrow's tips Hide the detail / Show the detail beside the list; the gear opens the settings panel and the window stays open; same under the other skin. | pass (owner-marked 2026-12-16) |
| SM-CT-RM95 | MIN-CT | Retail | Amended: the Race window's title bar reads Lock, Attach, Settings, Close attached and Lock, Attach, Minimize, Settings, Close detached, with their tooltips; the gear opens the Race mode page and the lock and attach marks swap their art. | pass (owner-marked 2026-12-16) |
| SM-CT-S22 | TB-CT | Both | On a profile that had Show title bar off before this build, every window (HUD, Race attached and detached, detached Combat Sequence) shows its title bar and drags by it; the Window tab has no Show title bar row, `/ct get hud.window.titleBar` finds nothing, and diagnostics reads schema 14. | pass (owner-marked 2026-12-16) |
| SM-CT-H8 | TB-CT | Both | Amended: in `/ct test` and `/ct sim newbest`, on both skins and at small heights, the amber then cyan strip sits directly under the title bar at full width with nothing covered, the title has no mode word, and the body is not clipped (the hide-title-bar step is gone). | pass (owner-marked 2026-12-16) |
| SM-CT-M11 | TB-CT | Both | Amended: the detached Combat Sequence wears the amber strip under its title bar in test mode and the cyan one in the sim, never both, each going when its mode stops (the hide-title-bar step is gone). | pass (owner-marked 2026-12-16) |
| SM-CT-RM49 | TB-CT | Retail | Amended: with Race mode on the HUD's title bar reads Results, Race (a plain flag), Lock, Settings, Close; the flag toggles the Race window only and lights only under the pointer; with Race mode off it is gone (the hide-title-bar step is gone). | pass (owner-marked 2026-12-16) |
| SM-CT-RM50 | TB-CT | Retail | Amended: an attached Race window stays level with the HUD on the right and left through resizes, the log opening and closing and the footer hidden and shown; Top, Bottom, detached and Match height off use its own height (no title-bar hide step). | pass (owner-marked 2026-12-16) |
| SM-CT-RM94 | TB-CT | Retail | Amended: the Race window's sample race (test and sim) wears its own amber or cyan strip under its title bar, attached and detached, the window growing by the strip with nothing covered, and the strip goes with the sample (the hide-title-bar step is gone). | pass (owner-marked 2026-12-16) |

### ConsumableMaster

Smoke file: `../ConsumableMaster/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| RV133CM-1 | RV133-CM | Both | After `/reload` with no Lua error, the debug console's minimize mark draws, folds the console to its title bar in place, expands back to the size the grip set, keeps the fold across a close but not a `/reload`, folds in combat; the macro bar, flyouts and copy window carry no mark. | pass (owner-marked 2026-12-16) |

### DropWatcher

Smoke file: `../DropWatcher/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| DIAG-5 | MIN-DW (RV133-DW) | Both | The debug console's title bar reads Copy, Clear, minimize, settings, close; the mark (never blank) folds it to its title bar where it stood, the bar still drags, and the expand face brings back the height it had. | pass (owner-marked 2026-12-16) |
| FEED-117 | MIN-DW | Both | The main window's minimize is the library's stock mark with its tooltip; it folds to the title bar in place (closing Offer, Edit message and an open dropdown), shows TEST MODE and the `n new` chip while folded, and expands (or a title-bar double-click) to its size, in combat too. | pass (owner-marked 2026-12-16) |
| FEED-118 | MIN-DW | Both | The folded state survives `/reload` and follows the profile; a fold never changes the saved size or position; a lock while folded keeps the grip hidden on expand; an old profile opens expanded and one saved minimized opens minimized. | pass (owner-marked 2026-12-16) |

### ItemSearch

Smoke file: `../ItemSearch/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| WINDOW-10 | MIN-IS | Forever | The title bar reads lock, minimize, settings, close; minimize folds the window to its title bar in place at the same width, and expand brings it back at its size on the same item and tab. | pass (owner-marked 2026-12-16) |
| WINDOW-11 | MIN-IS | Forever | A fold survives `/reload` (`/is diagnostics` shows `minimized=true`), a profile that never folded opens expanded, and changing a window setting while folded keeps it folded. | pass (owner-marked 2026-12-16) |
| WINDOW-12 | MIN-IS | Forever | A fold keeps the resized size and dragged spot across `/reload`, and a window dragged while folded expands hanging from where the title bar was dropped. | pass (owner-marked 2026-12-16) |
| WINDOW-13 | MIN-IS | Forever | The Item Search key over a bag item and `/is search blade` expand a folded window onto their result; folding and expanding in combat gives no error. | pass (owner-marked 2026-12-16) |
| WINDOW-14 | IS-M6REV | Forever | In test mode a fold hides the amber strip and the title reads "Item Search - Test mode"; expand restores the strip and plain title; ending test mode while folded restores the plain title and leaves it folded. | pass (owner-marked 2026-12-16) |
| DIAG-5 | RV133-IS | Forever | The debug console's title bar reads Copy, Clear, minimize, settings, close; minimize folds it to its title bar in place and expand restores its height at the same width; `/reload` reopens it expanded. | pass (owner-marked 2026-12-16) |

### KickCD

Smoke file: `../KickCD/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| DIAG-51 | RV133-KC | Both | The debug console's title bar reads Copy, Clear, minimize, gear, close, all drawn; the mark folds it to its title bar in place and turns to expand, expand restores the dragged height, a close keeps the fold and `/reload` opens expanded; works in combat; the copy window and step panel carry no mark. | pass (owner-marked 2026-12-16) |

### LibKa0sSkinTester

Smoke file: `../LibKa0sSkinTester/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| DIAG-8 | RV133-ST | Retail | `/st debug`: the title bar reads Copy, Clear, minimize, settings, close; the mark folds the console in place and expand restores the taller height; a close keeps the fold, `/reload` opens expanded; the copy window has no minimize mark. | pass (owner-marked 2026-12-16) |
| SHOW-67 | MIN-ST | Retail | Amended: the Library widgets header-mark sample now holds five marks, the minimize mark in its corner, with the badged squares, the turned chevron and the eye's hidden info mark behaving as before across every skin; the showroom's own title bar reads minimize, settings, X. | pass (owner-marked 2026-12-16) |
| SHOW-70 | MIN-ST | Retail | The showroom's minimize mark (before settings and X) folds it to its title bar in place at the same width; the folded bar drags and expands at 960 x 640; the fold survives a close and `/reload`, works in combat, follows the profile, holds through Master scale and skin switches. | pass (owner-marked 2026-12-16) |
| SHOW-71 | MIN-ST | Retail | The header-mark sample's minimize mark flips between its dash and plus faces with the matching tips, folding nothing, and draws in each skin's mark color at the strip's size. | pass (owner-marked 2026-12-16) |

### LootHistory

Smoke file: `../LootHistory/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| HIST-62 | MIN-LH | Both | The History window's title bar reads farm, lock, minimize, settings, close; minimize folds it to its title bar in place, the folded bar drags, and expand restores its size; it works in combat. | pass (owner-marked 2026-12-16) |
| HIST-63 | MIN-LH | Both | A fold survives `/reload`, keeps the saved size, expands from where a folded drag left it, follows each profile, and `/lh set settings.windowFolded false` expands it; an older profile opens expanded. | pass (owner-marked 2026-12-16) |
| HIST-64 | MIN-LH | Both | A folded History window swaps the amber test strip for a red TEST MODE title word, and the cyan sim strip for a SIM word; expand brings the strip back. | pass (owner-marked 2026-12-16) |
| FARM-55 | MIN-LH | Both | The Details window's minimize mark folds it to its title bar in place without unpressing the panel's Details button, expands on its tab at its size, works in combat; the finish summary carries no mark. | pass (owner-marked 2026-12-16) |
| FARM-56 | MIN-LH | Both | The Details fold survives `/reload` at its size and place, expands from a folded drag's spot, is per profile, and shows a SIM title word in place of the cyan strip while folded. | pass (owner-marked 2026-12-16) |
| FARM-57 | MIN-LH | Both | The farm panel keeps its own shrink mark and small view (Minimize the panel / Expand the panel) with no second "Minimize window" mark (ruling D5). | pass (owner-marked 2026-12-16) |

### MultiMeters

Smoke file: `../MultiMeters/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| PANEL-65 | TB-MM | Retail | Windows > Header > Title bar has Title bar height (px) alone with no Show title bar row, no tooltip mentions it, and `/mm set window.header.show false` is refused with the title bar staying. | pass (owner-marked 2026-12-16) |
| WIN-63 | TB-MM | Retail | A window saved with Show title bar off on an older build logs in with its full title bar (band, name, controls) at its height, folds and expands from its minimize mark, and carries the test strip under the bar. | pass (owner-marked 2026-12-16) |
| DIAG-49 | RV133-MM | Retail | The debug console's title bar reads (right to left) close, settings, minimize, Clear, Copy; the mark folds it to its title bar in place and expand restores the grip's height; a close keeps the fold and `/reload` opens expanded. | pass (owner-marked 2026-12-16) |

### OutfitterReborn

Smoke file: `../OutfitterReborn/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| OR3-32 | OR-D10 | Both | Amended: Druid: Bear Form is on in Bear Form, and on Forever also on in Dire Bear Form (9634, ruling D10). | pass (owner-marked 2026-12-16) |
| OR3-37 | OR-D10 | Both | Amended: Druid: Prowl is on while prowling, and on Forever also at Prowl rank 2 or 3 (ruling D10). | pass (owner-marked 2026-12-16) |
| OR3-39 | OR-D10 | Both | Amended: Rogue: Stealth is on while stealthed, and on Forever also at Stealth rank 2 to 4 (ruling D10). | pass (owner-marked 2026-12-16) |
| D10-1 | OR-D10 | Forever | A level 40+ druid's Druid: Bear Form outfit is on in Dire Bear Form and off in caster form, with no Lua error. | pass (owner-marked 2026-12-16) |
| D10-2 | OR-D10 | Forever | A druid's Druid: Prowl outfit is on while prowling at Prowl rank 2 or 3 and off after, with no Lua error. | pass (owner-marked 2026-12-16) |
| D10-3 | OR-D10 | Forever | A rogue's Rogue: Stealth outfit (auto loot while equipped on) is on while stealthed at rank 2+ and off after, auto loot restored, with no Lua error. | pass (owner-marked 2026-12-16) |
| D10-4 | OR-D10 | Retail | Bear Form, Prowl and Stealth outfits still go on in their form or aura and off after, as before. | pass (owner-marked 2026-12-16) |
| RV133-OR-1 | RV133-OR | Both | After `/reload`, `/or debug`'s title bar reads Copy, Clear, minimize, settings, close; the mark folds the console in place and expands it back to its height, with no Lua error. | pass (owner-marked 2026-12-16) |
| MIN-OR-1 | MIN-OR | Both | The outfit bar's band reads lock, minimize, settings, close; the minimize tip says Minimize window and hovering it holds the bar at full opacity. | pass (owner-marked 2026-12-16) |
| MIN-OR-2 | MIN-OR | Both | Minimize folds the bar to its Outfits band at the same width and place, the mark turning to Expand window; expand puts every outfit button and label back. | pass (owner-marked 2026-12-16) |
| MIN-OR-3 | MIN-OR | Both | On a bar growing up from the bottom half, folds and expands never move the band, and after a folded drag the bar expands from where the band was dropped. | pass (owner-marked 2026-12-16) |
| MIN-OR-4 | MIN-OR | Both | A folded bar stays folded across `/reload`; a profile that never folded shows it expanded, and switching back shows the first profile's bar folded in its saved place. | pass (owner-marked 2026-12-16) |
| MIN-OR-5 | MIN-OR | Both | The bar folds and expands in combat with no blocked-action message or Lua error. | pass (owner-marked 2026-12-16) |
| MIN-OR-6 | MIN-OR | Both | Folded in `/or test` the band keeps the amber test strip under it, and the bar stays folded after test mode ends. | pass (owner-marked 2026-12-16) |
| MIN-OR-7 | MIN-OR | Both | The outfit window carries no minimize mark, docked on the character sheet or in test mode's stand-alone place (ruling D2). | pass (owner-marked 2026-12-16) |

### PanelMaster

Smoke file: `../PanelMaster/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| DIAG-32 | RV133-PM | Retail | `/pm debug`: the title bar reads Copy, Clear, minimize (a dash), gear, close; the mark folds the console in place and turns to a plus, expand restores the grip's height at the same width; a close keeps the fold, `/reload` opens expanded; no blank square. | pass (owner-marked 2026-12-16) |

### PartyFrameEnhanced

Smoke file: `../PartyFrameEnhanced/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| INSTALL-4 | RV133-PFE | Retail | Reopened for v1.133.0: a clean load and `/reload` twice with no Lua error or LibKa0s module line, every page draws, and all fourteen declared icons draw where they are used, now including the console's minimize and expand marks. | pass (owner-marked 2026-12-16) |
| PANEL-9 | PFE-7b | Retail | Amended: Target Frames has five tabs (General, Size and position, Bar, Text, Marker; no Auras); Target of target position's tooltip ends "Needs Show target of target."; a change on each tab survives `/reload`. | pass (owner-marked 2026-12-16) |
| PANEL-14 | PFE-7b | Retail | Amended: the Style for picker on Cast Bars, Target Frames and Pet Frames; picking Party 2 shows only the style tabs (Target Frames: Bar, Text, Marker, no Auras) with Same as others beside it; All units restores every tab. | pass (owner-marked 2026-12-16) |
| UNIT-17 | PFE-7b | Retail | Amended: `/pfe unlock` with Show target of target ticked shows a » Name line with a sample name on every target placeholder and no aura icon; unticking removes the line. | pass (owner-marked 2026-12-16) |
| UNIT-18 | PFE-7b | Retail | On the client that ran the batch with Show harmful auras on, this build shows no target aura icon, no Auras tab or Party 2 style tab, `/pfe set target.showAuras true` is not found, the target of target still draws, and no aura key remains in SavedVariables after `/reload`. | pass (owner-marked 2026-12-16) |
| FOREVER-23 | PFE-7b | Forever | Amended: run UNIT-16 and UNIT-18 on Forever and record in forever-quirks.md whether the target of target's name reads on `partyNtargettarget` and follows the target's target. | pass (owner-marked 2026-12-16) |
| DIAG-19 | RV133-PFE | Retail | `/pfe debug`: the title bar reads Copy, Clear, minimize, gear, close; the mark folds the console in place and turns to expand, expand restores the grip's height; a close keeps the fold, `/reload` opens expanded; works in combat; Copy and the perf panel carry no mark. | pass (owner-marked 2026-12-16) |

### PremadeGroupsFilterExtension

Smoke file: `../PremadeGroupsFilterExtension/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| DIAG-5 | RV133-PGFE | Retail | `/pgfe debug`: every title-bar mark draws its glyph (none a green square); minimize folds the console to its title bar in place and turns to expand, expand restores the grip's height; a close keeps the fold, `/reload` opens expanded. | pass (owner-marked 2026-12-16) |

### PrettyChat

Smoke file: `../PrettyChat/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| RV-133 | RV133-PC | Both | A clean `/reload` on LibKa0s v1.133.0; `/pc debug`'s title bar reads Copy, Clear, minimize, gear, close with the mark drawn; it folds the console in place, expands to the grip's height, keeps the fold across hide and show, opens expanded after `/reload`, works in combat; the Copy window has no mark. | pass (owner-marked 2026-12-16) |

### QuickComms

Smoke file: `../QuickComms/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| PAD-22 | MIN-QC | Both | Amended: a pad header's right end reads padlock, minimize mark, settings gear, X at one pitch, the X in the corner, the situation text never running under them, each mark lighting under the pointer. | pass (owner-marked 2026-12-16) |
| PAD-30 | MIN-QC | Both | The pad header's minimize mark is the library's art with Minimize window / Expand window tips; it folds the pad to its header row and back exactly as it was (a header click does the same), under Obsidian and WoW Default and at Header height 14. | pass (owner-marked 2026-12-16) |
| PAD-31 | MIN-QC | Both | Folding and expanding never move the header (also on a pad growing up) or change the pad's size, and Layout's X and Y read the same throughout. | pass (owner-marked 2026-12-16) |
| PAD-32 | MIN-QC | Both | A folded pad stays folded across `/reload` while another stays expanded; a new profile's pads start expanded; Defaults keeps it folded, `/qc reset pad.collapsed` expands it, and an older pad starts expanded. | pass (owner-marked 2026-12-16) |
| PAD-33 | MIN-QC | Both | In combat a click on the minimize or expand mark changes nothing and prints one "can be minimized or expanded after combat" line; `/qc set pad.collapsed true` in combat waits until combat ends; no blocked-action error. | pass (owner-marked 2026-12-16) |
| PING-6 | QC-23b | Both | Amended: a fresh profile's Pings set (Attack, Warning, On my way, Assist) is listed last on its pad and dial, after Raid marks, shows its four buttons solo, and appears on a New pad and New dial. | pass (owner-marked 2026-12-16) |
| PING-7 | QC-23b | Both | Amended: an existing profile gains Pings once with pads and dials unchanged; a deleted set stays gone after `/reload`; Restore built-in groups brings it back at the end of every pad and dial. | pass (owner-marked 2026-12-16) |
| MARK-8 | QC-23b | Both | Amended: a fresh profile's Raid marks set (eight untinted markers plus Clear mark) is listed after In Group on its pad and dial, then Pings, shows its nine buttons solo, and appears on a New pad and New dial. | pass (owner-marked 2026-12-16) |
| MARK-9 | QC-23b | Both | Amended: an existing profile gains Raid marks once with pads and dials unchanged; a deleted set stays gone; Restore puts it at the end of every pad and dial, and a New pad lists it with Pings. | pass (owner-marked 2026-12-16) |
| MARK-12 | QC-23b | Both | On a fresh profile the dial always opens on a ring of groups ending in Raid marks and Pings (open world, dungeon, battleground), Raid marks marks the target, and with World and Emotes off it still opens; record the accepted consequences (no one-group dial, thirteen more pad buttons). | pass (owner-marked 2026-12-16) |

### RangeMaster

Smoke file: `../RangeMaster/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| DIAG-7 | RV133-RM | Both | `/rm debug`: the title bar reads Copy, Clear, minimize, settings, close, all drawn; the mark folds the console in place, the folded bar drags, expand restores the grip's height; a close keeps the fold and `/reload` opens expanded; works in combat. | pass (owner-marked 2026-12-16) |

### TradeCraft

Smoke file: `../TradeCraft/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| TREE-34 | MIN-TC | Forever | The docked Recipe tree has no minimize mark; floating, a mark between lock and gear folds it to its title bar in place, survives a drag and `/reload`, docks at full height; the details chevron reads Hide details / Show details; the fold follows the profile. | pass (owner-marked 2026-12-16) |
| DIAG-5 | MIN-TC (RV133-TC) | Forever | `/tc debug`: the title bar reads Copy, Clear, minimize (drawn, not a bare dash), gear, close; the mark folds the console in place and expand restores its height; a close keeps the fold, `/reload` opens expanded. | pass (owner-marked 2026-12-16) |
| SHOP-17 | MIN-TC, TC-M6REV | Forever | The shopping list's minimize mark sits left of gear and close with the full title clear of them; it folds to its band beside the merchant, reopens folded, stays folded on add, follows the profile, folds in combat, and a folded drag survives `/reload` with the band staying put on expand. | pass (owner-marked 2026-12-16) |
| TRACK-10 | MIN-TC | Forever | The tracker's band reads lock, minimize, settings, close with the title clear of them; it folds to its band in place, stays folded when tracking or looting and across `/reload`, expands with bands and bars back, and the lock holds. | pass (owner-marked 2026-12-16) |

### WhatGroup

Smoke file: `../WhatGroup/docs/smoke-tests.md`

| ID | Item | Client | Check | Result |
|---|---|---|---|---|
| DIAG-34 | RV133-WG | Retail | `/wg debug`: the title bar reads Copy, Clear, minimize, settings, close, all drawn; the mark folds the console in place, the folded bar drags, expand restores the grip's height; a close keeps the fold, `/reload` opens expanded; works in combat; the `/wg test` popup shows lock, settings and close only. | pass (owner-marked 2026-12-16) |
