TITLE: Next release: leftover side findings from the 2026-12-09 addon polish run

These are the side findings the 2026-12-09 addon polish run left open, collected from Ka0sAddonsCommonTasks `docs/2026-12-09-ADDON_POLISH/SIDE_FINDINGS.md`. Each item was checked again at HEAD in an adversarial review on 2026-12-10, and only the ones that held up are listed under To address.

## To address

### Collection-wide

- [ ] **KickCD KC-G48-1** (low): The preview-mode sentence "Unlocking or re-locking during a session neither stops it nor restarts it" reads as unconditional, so an audit could flag KickCD's correct stop-on-unlock. Fix: in WowAddonStandards, scope the sentence to hosts that let a session run while unlocked, and say a refusing host stops the session (or refuses the unlock); bump version and changelog. Evidence: `standards/standards/preview-mode.md:61`
- [ ] **PanelMaster S-2** (low): The Lock frame tooltip says the unlocked view shows placeholder content, but PanelMaster shows the player's own panels, and options-ui-§15 still requires that old sentence quoted exactly. Fix: at the next standard and library release, reword the options-ui-§15 sentence and LibKa0s `LOCK_PREVIEW_TIP` to cover both cases, then update PanelMaster's PANEL-38 on re-vendor. Evidence: `libs/LibKa0s/OptionsComposeMaster.lua:49`
- [ ] **AbsorbTracker S-1** (low): Pressing Defaults on the General page resets `skin.pickerSeen`, so the first-run skin picker comes back. Fix: add `skin.pickerSeen` to `resetExempt` (settings/Schema.lua:401) and `survivesEveryReset` (settings/OptionsSetup.lua:67), and update the comment at settings/General.lua:484. Evidence: `settings/Schema.lua:401`
- [ ] **RangeMaster S-1** (low): Same gap as AbsorbTracker S-1: General Defaults clears `skin.pickerSeen` and the picker shows again at the next login. Fix: add `skin.pickerSeen` to `resetExempt` and pin it with a test in tests/test_skin_picker.lua. Evidence: `settings/Schema.lua:402`
- [ ] **MultiMeters MM-RM-2** (low): The 1.2.0 Version History row shows `/mm profile <name>`, which CurseForge strips to a bare verb. Fix: change it to `/mm profile name` and leave the rest of the row alone. Evidence: `README.md:102`
- [ ] **PartyFrameEnhanced S-3** (low): The 1.2.0 Version History row shows `/pfe profile <name>`, which CurseForge strips to a bare verb. Fix: change it to `/pfe profile name` and leave the rest of the row alone. Evidence: `README.md:140`
- [ ] **PrettyChat S-1** (low): The 1.7.0 Version History row shows `/pc profile <name>`, which CurseForge strips to a bare verb. Fix: change it to `/pc profile name` and leave the rest of the row alone. Evidence: `README.md:92`

### AbsorbTracker

- [ ] **S-3** (low): The localization-§1 deviation row claims to list the only routed keys but leaves out four, and the sim help key is missing from enUS.lua. Fix: list the sim strip, sim help, skin help and perf refusal keys in the row and the enUS.lua header comment, and add the sim help key to enUS.lua. Evidence: `docs/ARCHITECTURE.md:426`
- [ ] **S-7** (nit): Three test comments give the wrong count of appearance keys (there are 27). Fix: replace the hard-coded numbers with `#APPEARANCE_KEYS` or "every appearance key", and say "every other key" at :175. Evidence: `tests/test_units.lua:135`

### AuraMaster

- [ ] **S-3** (low): On the Filters page the builder draws three subsection headings over schema rows instead of the rows declaring them, which breaks an options-ui-§7 MUST. Fix: put `subgroup` on the situation, unit-filter and zone rows and let the flow draw the headings, as settings/Text.lua does. Evidence: `settings/Filters.lua:966`
- [ ] **S-4** (low): Spark, Glow and text-Font rows lack the "Needs <label>." tooltip tail, and Spark width does not dim when Show spark is off. Fix: pass `needs` to the ColorPair and FontGroup composers and add the tail to sparkWidth, glowIntensity, glowThickness and glowX/glowY, with locale and smoke rows. Evidence: `settings/Bars.lua:104`

### BankLedger

- [ ] **BL-LG-1** (low): docs/windows.md gives the simulation panel title as "Ka0s Bank Ledger - Simulation", but the panel shows "Ka0s Bank Ledger - SIM". Fix: change the phrase to *Ka0s Bank Ledger - SIM*. Evidence: `docs/windows.md:152`

### CharacterLedger

- [ ] **SR-SF-4** (low): Rows tab labels join two subjects with "&" ("Base & Combat", "Spell & Regen", "Defense & Resists"), which an options-ui-§21 MUST forbids. Fix: use "and" in the short names and stats-title strings and the enUS keys, and check no saved path or test keys on the old string. Evidence: `modules/Blocks.lua:52`
- [ ] **RM-SF-1** (low): docs/scope.md and the settings/Trainers.lua header still describe an "unverified" trainer mark the owner ruled out on 2026-11-25. Fix: rewrite the trainer clause in scope.md and drop "the unverified-data mark" from the Trainers.lua comment. Evidence: `docs/scope.md:38`
- [ ] **AT-SF-1** (low): The simulator scenario list does not say why E4, E8 and E12 have no step, which preview-mode's coverage rule requires at release. Fix: name E4, E8 and E12 with their cost reasons in H.Timeline's doc block and file a state:triaged issue for the release ANALYSIS to cite. Evidence: `modules/Simulator.lua:231`
- [ ] **RM-SF-2** (medium): The README has no `## Screenshots` section and the repo has no screenshots, and this becomes a MUST at the first CurseForge release. Fix: before the first upload, the owner captures captioned in-game screenshots and adds the section after the description. Evidence: `README.md:22`

### CombatTrail

- [ ] **S-1** (medium): The "Global font scale" setting does nothing, though its tooltip says it scales all the addon's text. Fix: retire `general.fontScale` with a savedvariables migration and remove its row, default, locale strings, tests and doc rows. Evidence: `settings/General.lua:218`
- [ ] **RM-1** (low): docs/settings-panel.md says the Combat Sequence filter chips are on by default, but they default to off. Fix: say the chips are off by default and the eye shows them. Evidence: `docs/settings-panel.md:538`

### ConsumableMaster

- [ ] **RV130-1** (low): In combat, Force resync, Force rewrite macros and both resets print "deferred until regen", but nothing runs when combat ends. Fix: reword the line to "<act> not run." in settings/General.lua:74 and core/SlashCommands.lua:52, and update the matching comment, tests and smoke rows PANEL-11/PANEL-14. Evidence: `settings/General.lua:72`

### ItemSearch

- [ ] **IS-SD-1** (low): The Sold by ranking comment says LibKa0s has no vendor stock and points to a docs/known-limitations.md that does not exist, but ForeverDB already returns stock. Fix: say vendorsOf does not read ForeverDB's vendorInfo yet and drop the dead file pointer. Evidence: `modules/ItemSearchModel.lua:917`
- [ ] **IS-SD-2** (low): The reputation-discount comment in the price recorder points to the missing docs/known-limitations.md. Fix: add a reputation-discount line to ARCHITECTURE.md's Known Limitations and point there, or drop the parenthetical. Evidence: `modules/ItemSearchPrices.lua:19`
- [ ] **IS-SD-3** (low): Test mock comments name Drop Watcher files and a `Window.PlaceAbove` function that do not exist in ItemSearch. Fix: name the ItemSearch reader of each surface, or remove the dead path. Evidence: `tests/wow_mock_search.lua:211`

### KickCD

- [ ] **RV130-1** (low): With Enable cast bar or Show label off, every dependent row still looks live and no tooltip says it needs the parent. Fix: add localized "Needs Enable cast bar." / "Needs Show label." tails (with a location suffix on other tabs), through `needs` for composed groups. Evidence: `settings/Castbar.lua:103`
- [ ] **KC-SD-1** (low): Commit 534191f dropped the "Empowered casts" and DurationObject probe-results sections from docs/midnight-quirks.md, and the vendored catalog still cites the first as its source. Fix: restore both sections from 534191f^ outside the vendored block. Evidence: `docs/midnight-quirks.md:204`

### LootHistory

- [ ] **RV130-SF-1** (medium): Sample toasts carry no TEST or SIM tag in their own text, and the Test feed button pushes samples with no marker at all, which breaks preview-mode's v2.129.0 MUST. Fix: draw the localized TEST (or SIM) tag in every sample payload's title line, drop the feed strip, and confirm the look in game. Evidence: `modules/ToastFeed.lua:202`
- [ ] **RM-1** (low): The sim-verb scenario list in docs/slash-dispatch.md leaves out `craft`. Fix: add `craft` and note that `key` is not offered on WoW Forever. Evidence: `docs/slash-dispatch.md:97`
- [ ] **SD-3** (low): docs/combat-path-sweep.md says in the present tense that the addon has no OnUpdate handler, while the same page counts two. Fix: put the criterion (a) section in the past tense, or cut it. Evidence: `docs/combat-path-sweep.md:17`
- [ ] **SD-4** (low): `NS.HasWidgets` has no caller, and its comment gives a reason that is no longer true. Fix: delete it and its comment, and drop its three mentions in docs/module-map.md. Evidence: `core/WidgetsSetup.lua:165`

### MultiMeters

- [ ] **MM-SD-1** (low): The TOC comment says the simulator has four scenarios, but it has five. Fix: change "four" to "five". Evidence: `MultiMeters.toc:189`
- [ ] **MM-RV130-1** (low): Header > Title bar, Text and Controls rows do nothing while Show title bar is off, and no tooltip says so. Fix: in one Header-page wording pass, add "Needs Show title bar (Header > Title bar)." to the hand-written rows, pass `needs` to the composed FontGroup, and add tests and a smoke row. Evidence: `settings/Schema.lua:498`

### OutfitterReborn

- [ ] **SD-SF-1** (nit): Open Forever probe P25 has no `-- PROBE P25` marker at its site, though two docs say every probe is marked. Fix: add the `-- PROBE P25` comment above `rimTextures`. Evidence: `modules/QuickSlots.lua:566`

### PremadeGroupsFilterExtension

- [ ] **PGFE-RM-1** (low): The Clear button's tooltip says the dungeon checkboxes stay as they are, but Clear restores them to their pre-Apply state. Fix: reword `L.CLEAR_TOOLTIP` to say Clear removes the addon's block, keeps your text, and restores the checkboxes. Evidence: `locales/enUS.lua:192`

### TradeCraft

- [ ] **S-2** (medium): The Mats bar's backdrop and border color swatches have no Use class color companion, which breaks an options-ui-§17 MUST. Fix: add `bar.backdropColorClassColor` and `bar.borderColorClassColor` resolved through `lib.FollowColor`, with tooltip, test, docs and smoke updates, or the owner ratifies a deviation row. Evidence: `settings/PageMatsBar.lua:172`
- [ ] **G-31-follow-up** (low): Three feature pages name their only tab General though it holds no basics, and three docs cite options-ui-§13 for a rule it no longer states. Fix: rename the tabs for what they hold or record a deviation against options-ui-§13, and correct the three stale citations either way. Evidence: `settings/Pages.lua:36`
- [ ] **SD-1** (low): Four exported functions have no callers, and `TC.SetMarkEnabled`'s comment and module-map entry describe retired marks. Fix: delete the four functions and their doc mentions, keep `Compat.ItemUseText`, then rerun luacheck and the harness. Evidence: `modules/TreeChrome.lua:179`

### WhatGroup

- [ ] **TS-SF-1** (low): Long popup values (group title, instance path) run past the popup's right edge at narrow widths instead of truncating. Fix: anchor each value's RIGHT to the content frame and call `SetWordWrap(false)`, check at width 320, then unblock TS-3. Evidence: `modules/FrameLayout.lua:224`
- [ ] **RV130-SF-1** (low): Reset all settings re-offers the skin picker, then the session sweep ends its test-mode preview at once ("Test mode on" then "Test mode off"). Fix: run the session sweep before the picker re-offer, or defer the re-offer one frame, and add a headless ordering case. Evidence: `settings/Schema.lua:717`

## Reviewed, not needed

### Collection-wide

- **CombatTrail SF-1**: The Retail interface (120105) is behind live Retail 12.1.7. Why not: every addon carries the same number, so this is the routine collection-wide `/dev-copilot:wow-bump-interface` run before release, not a per-addon fix.
- **PanelMaster S-1**: The test kit's mocks define no `geterrorhandler`, so library error reports are silent in the headless gate. Why not: the fix belongs to the LibKa0s kit, the only report caught was a mock gap, and it is already tracked as an upstream item.
- **DropWatcher LG-SF-1**: Reset all settings does not refuse while a simulation is running. Why not: the standard's simulator contract has no such refusal (only the LibKa0s Sim doc's H5 sentence does), and no player harm results; reconcile the library doc and the standard upstream if wanted.
- **PartyFrameEnhanced S-1**: Composed rows have no "Needs Enable ..." tail for the page-wide Enable switch. Why not: options-ui-§21 is a SHOULD and already treats a tab's leading switch as the master switch; at most a one-line standard clarification.

### AbsorbTracker

- **S-6**: Reset all settings unlocks the bars and starts the preview. Why not: unlocked is the shipped default, so the reset matches options-ui-§12, and tests pin the behavior.
- **S-4**: Standing down during a sim prints "the bars were released". Why not: rare path, the line is not false, and threading a reason through ClearPreview costs more than it buys.
- **S-2**: MultiMeters' performance row has no heading above Simulator. Why not: it is in another repo, and G-46 later found MultiMeters compliant.
- **S-5**: G-06's resolution note cannot go in the frozen settings-rework bundle. Why not: already recorded in the v1.130.0 re-vendor bundle.

### AuraMaster

- **S-5**: A design spec cites a malformed "slash-commands-§ parity". Why not: `docs/superpowers/` is a frozen store that documentation-§6 keeps out of the sweep.

### CombatTrail

- **S-4**: "Show DPS HUD in combat" overlaps with one of the "Show the HUD" choices. Why not: the row works, its tooltip is accurate, and folding it in costs a migration the owner already kept out of scope.
- **SF-STD-1**: Five citations with no section number in old superpowers docs. Why not: `docs/superpowers/` is a frozen store, and documentation-§6 forbids sweeping it.

### ConsumableMaster

- **SD-1**: Poison's test seam `P._ResetState` has no caller. Why not: a one-line test seam no player sees, and no standard rule covers it.

### DropWatcher

- **DW-SR-1**: The upgrade glow's per-knob tooltips lack the "Needs ... glow." tail. Why not: a SHOULD, the knobs already gray out and name their column and style, and the settings-rework deferral still holds.

### ItemSearch

- **IS-SD-4**: The README Screenshots section is a placeholder. Why not: the addon is unpublished, so it is a SHOULD until the first CurseForge upload and needs owner captures.

### MultiMeters

- **MM-RM-1**: The Header > Controls Show rows are ordered differently from the title-bar buttons. Why not: no rule ties panel order to strip order, and the rows are clearly labeled.
- **MM-G27-1**: General Defaults and Reset all settings unlock every window. Why not: deliberate, documented in a deviation row and the tooltip, and pinned by tests.

### OutfitterReborn

- **TS-SF-2**: The outfit bar crops every icon 8% per edge. Why not: smoke TSM-OR-5 passed on 2026-12-10, so no visible damage is on record.
- **TS-SF-3**: The bar's and window's test-mode strips word the mode differently. Why not: both meet the marker MUST, and the standard does not ask for identical wording.

### PartyFrameEnhanced

- **S-2**: modules/TargetFrames.lua resolves LibKa0s-Sim-1.0 directly. Why not: a nil-guarded, documented data read; a setup seam changes nothing.

### QuickComms

- **RV130-1**: Most dependent rows lack the "Needs <label>." tail. Why not: a SHOULD, the rows already gray out, and the owner deferred it to one later sweep.

### RangeMaster

- **GT-1**: The simulator still refuses in an instance or group. Why not: the G-03 waiver is a MAY, and the refusals behave correctly.
- **RV130-1**: Rows under a Show switch on Containers > Display lack the "Needs <label>." tail. Why not: a SHOULD, the parent is on screen, and the sweep was deferred at the v1.130.0 re-vendor.
- **RD-1**: The README Screenshots section is a placeholder. Why not: never released, so still a SHOULD, and it needs owner captures.

### TradeCraft

- **S-3**: The Mats bar's When the bar shows values do not match General visibility's. Why not: a SHOULD, disclosed in the tooltip and known-limitations, and aligning needs a migration.
- **S-6**: The Never show editor stays live under Only my Always show list. Why not: no rule covers host-drawn editors, the labels are accurate, and no data is lost.
- **TS-side-1**: The tracker's and waypoint arrow's test strips have no end-test-mode mark. Why not: `onEnd` is optional, and test mode ends from several other places.
- **RM-1**: The README has a screenshots placeholder and an Unreleased row. Why not: unpublished, so a SHOULD, and the Unreleased row is normal pre-release state.

---

37 to address, 27 reviewed and dropped (64 findings in all).
