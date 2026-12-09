# Addon polish 2026-12-09: owner checks

This file lists only the decisions and confirmations that need you. The in-game rows themselves are in `SMOKE.md`,
and the findings behind several of these checks are in `SIDE_FINDINGS.md`.

## Collection-wide

- [ ] **Review DECLINES.md from the 2026-12-08 collection sweep** (`docs/2026-12-08-COLLECTION_SWEEP/DECLINES.md`).
  It is still waiting from the previous run. Say when it is done, so the reminder can be dropped.
- [ ] **Give the merge go-ahead.** Nothing is merged except the pre-authorized LibKa0s v1.130.0 release. The finalize
  order is WowAddonStandards (v2.129.0), then LibKa0s (branch clean-up only), then dev-copilot (then tag and push
  `v2.14.0`), then the 20 addons, then this repo. After that, every run branch is deleted.
- [ ] **Merge standard v2.129.0 first.** All 20 addons cite v2.129.0 and restamped their quirks catalogs from the run
  branch. Until WowAddonStandards merges, master and the addons disagree.
- [ ] **Confirm or overrule the approvals made on your behalf.** Under the 00_PLAN ruling, the run lead or its
  delegate approved every settings-rework proposal (each `docs/settings-rework/2026-12-09/APPROVAL.md`), every
  test-sim fix list (`docs/test-sim/2026-12-09/04_PLAN.md`), and every re-vendor adoption interview
  (`docs/revendor/2026-12-09-v1.130.0/03_DECISIONS.md`). Each one is reversible at merge review.
- [ ] **Decide which GitHub issues to file.** This run made no GitHub writes. Normally issues would have been filed
  for: the re-vendor declines in every addon; AuraMaster S-3; RangeMaster S-1; CharacterLedger SR-SF-4 and AT-SF-1;
  PartyFrameEnhanced TS-4; and the deferred test-sim items.
- [ ] **Schedule the release-gate fixes before the next tag** in AuraMaster, BankLedger, CombatTrail, ConsumableMaster,
  DropWatcher, ItemSearch, LootHistory, MultiMeters, PanelMaster, PremadeGroupsFilterExtension, RangeMaster,
  TradeCraft and WhatGroup (details below and in `SIDE_FINDINGS.md`).
- [ ] **Decide when to run the "Needs <label>." dependent-row sweep.** It would add the tail to composed and
  hand-written rows together. AuraMaster S-4, KickCD RV130-1, MultiMeters MM-RV130-1, QuickComms RV130-1,
  RangeMaster RV130-1 and PartyFrameEnhanced S-1 (whether a page-wide Enable counts as a parent) all wait on it.
- [ ] **Decide whether released README rows may be corrected** to drop angle-bracket placeholders: MultiMeters
  MM-RM-2, PartyFrameEnhanced S-3, PrettyChat S-1.
- [ ] **Release question.** At each addon's next `/dev-copilot:bump-version`, the Step 1b preview/simulation question
  can be answered "Refreshed", with `docs/test-sim/2026-12-09/` as the evidence.

## AbsorbTracker

- [ ] Rule on S-6: should Reset all settings keep the fresh-install unlock (which starts the preview) or lock the
  bars? Two tests currently pin the unlock behavior.
- [ ] Re-run LOOK-19 and SKIN-8, and re-sign LOOK-3, after the O.PageHeader Flow change. AceGUI now aligns the
  band's boxes level with the dropdown, and only the live client shows that.
- [ ] BAR-13: the way-back wording changed and is owed. The placement clause (where the X tooltip opens, AD-92-AT /
  BAR-17) is still open from before.
- [ ] Investigate the appearancePass allocation rise (S-8) before the next tag. One more small allocation turns the
  perf suite red, and perf gates the tag.
- [ ] Fix S-1 (`skin.pickerSeen` into `resetExempt`) once across the collection, together with RangeMaster.
- [ ] Confirm D1 (the split into Size and position and Bar) and D2 (the enable boxes moved to Appearance).

## AuraMaster

- [ ] The tag is blocked until S-6 is fixed: `Preview.SetTestMode` (23) and `Anchors.UpdateTestStrip` (16) need
  splitting before `/dev-copilot:bump-version`.
- [ ] FOREVER-16: write down the Bleed dispel-edge color on Forever. It answers the open palette question for that
  client.
- [ ] S-5: name the slash-commands section the presets design spec meant to cite.
- [ ] Accept or reject trade-off T-2: on a load without LibKa0s, the Hide Blizzard buffs and debuffs rows no longer
  draw. Their stored values still apply.
- [ ] Look over APPROVAL.md and the test-sim 04_PLAN "Claude's calls". For example, a bare /am test while the full
  set is showing keeps test mode on, and the full-mode chat line was reworded.
- [ ] G-3 from the rework (the dependent-row tail wording) is still open as S-4.

## BankLedger

- [ ] Release gate: fix BL-AT-1, BL-AT-2 and BL-AT-3 (two functions over CCN 15 and one file lizard cannot read)
  before the next `/dev-copilot:bump-version`.
- [ ] Left for a later audit or for you: the composed-row notes for testMode and simMode run past one sentence
  (settings-rework 5.2); the chat route's "Settings >" prefix is kept (5.4); the test strip tooltip's "Ended by"
  line leaves out the Master controls box, right-click and Reset all.
- [ ] Deferred test-sim rows: TS-8 (WoW Forever keyring deposit step) and TS-9 (store-to-store move, Forever alt).
  TS-12 was left as a headless test case only. Confirm or revive.
- [ ] Six re-vendor declines are logged in `docs/declines.md` with no issue filed: O.PageHeader layout, O.Section
  parent, composer needs, the kit's secret installers, and the Callout and WaypointArrow majors. Confirm you agree.

## CombatTrail

- [ ] Before tagging, bring `Preview.Start` and the tests/test_preview.lua sample-sequence case below CCN 15 (AT-1).
- [ ] Decide on retiring `general.fontScale` (S-1) and folding `general.hudInCombat` into `hud.show` (S-4). Each needs
  a savedvariables migration.
- [ ] Bump the Retail TOC interface from 120105 to the current live build (SF-1, `/dev-copilot:wow-bump-interface`).
- [ ] Name the correct section targets for the five malformed standard citations in docs/superpowers (SF-STD-1).
- [ ] Confirm the deferrals: TS-10 (call-out CANCELED/TIME_UP and race-restart scenarios) waits for the next re-look,
  and TS-15 (Retail season gear refresh) waits for the release re-look. SM-CT-M16 holds that check until then.
- [ ] Fix the filter-chips default wording in docs/settings-panel.md:538 at the next docs sync (RM-1).
- [ ] Fill in the three new feat/2026-12-09-addon-polish sign-off log rows after the smoke pass.

## ConsumableMaster

- [ ] The release gate is blocked: five functions above CCN 15 must be split before the next tag (AT-1).
- [ ] Confirm you are happy with the page-wide Macros Defaults and with unlocking showing the bar.
- [ ] Decide on RV130-1: reword the "deferred until regen" refusal messages, or make them really defer.
- [ ] Decide on SD-1: delete `P._ResetState` or add a test for it.
- [ ] TS-2 (placeholder content in the unlock preview) and re-vendor B6/B7 were declined without GitHub issues.
  Confirm you agree.

## DropWatcher

- [ ] Review `docs/settings-rework/2026-12-09/` (approve-amended on your behalf) before merge.
- [ ] Confirm the test-sim decisions made on your behalf: TS-2 pinned panel, TS-3 now, TS-1 strip text, P3 rows.
- [ ] Rule on LG-SF-1: should Reset all settings refuse while a sim session runs?
- [ ] Before the next tag, simplify `NS.PostTradeables` and the test_test_mode_data case (both CCN 16). Note that
  modules/TestData.lua is 4 lines short of its 1250-line split trigger, and modules/History.lua (1001 lines) should
  lose its purge flow before 1100.
- [ ] Check the curated item-kind sample ids in the client (COLL-8, C-1). They ship empty until then.
- [ ] Confirm or overturn the four declined library features (needs, PageHeader layout, Section parent, the kit's
  secret installers).

## ItemSearch

- [ ] Item currency: Tough Jerky (117), Ruined Pelt (4865), Broken Fang (7073) and Ornate Bronze Lockbox (4632) could
  not be checked offline. A blank icon or name in WINDOW-7 or WINDOW-8 means a P1 fix.
- [ ] Before tagging, fix Diagnostics `search` (CCN 21, IS-SD-5) and decide on the tooltip-hover allocation rise
  (IS-SD-6).
- [ ] Decide on IS-SD-1 (adopt the ForeverDB vendor-stock tier, or reword the comment) and IS-SD-2 (where the
  reputation-discount limitation lives).
- [ ] Capture screenshots before the first CurseForge release (IS-SD-4).
- [ ] TS-8 (test-mode stand-ins for the gear and collectible verdict parts) stays deferred. Confirm.

## KickCD

- [ ] Settings Q1: the lead kept the Icons tab name "Annotations", ratified by a new register row citing your
  2026-10-24 KIC-L15 decline, instead of the proposal's "Text and tooltip". You can still switch it at merge. That
  means a one-word group change plus PANEL-33 and two GRID step paths.
- [ ] Confirm or revive the deferred test-sim items: TS-5 (empowered-cast step, Retail), TS-6 (friendly caster step),
  TS-7 ("off cooldown but unusable" step) and TS-9 (moving seven Retail cases onto Kit.secret).
- [ ] G-13: the next release's automated-tests ANALYSIS.md must record the TS-2 choice under
  "## Preview and simulation data".
- [ ] KC-AT-1: decide where the perf column fix goes (the addon or the LibKa0s runner), and bisect the spellPoll
  allocation rise.
- [ ] KC-SD-1: run `/dev-copilot:wow-revendor-standards` to restore the deleted Empowered casts section in
  docs/midnight-quirks.md.
- [ ] Note: no artifact identifies the Forever run's 11 skips (10 more than Retail).

## LootHistory

- [ ] Split the two functions at CCN 16 and 17 (AT-1) before the next `/dev-copilot:bump-version`.
- [ ] TM-5: the Retail farm subzones (Fairbreeze Village, Falconwing Square, Sun's Reach, Brill) and the Forever
  ones (Sentinel Hill, Moonbrook, Goldshire, Darkshire) were picked without reading them in game. Check each name on
  its own client before signing TM-5.
- [ ] RV130-SF-1: rule whether sample toasts must carry the TEST or SIM tag in their own text, and whether the feed
  strip stays. Check in game first.
- [ ] Confirm the deferrals: TS-10 (Retail season currency, renown and dungeon ids, which must be read in game first)
  and TS-11 (the farm panel's paused state in test mode).
- [ ] Note, left alone: the simulated world has no PlayerInCombat provider, so a simulated reputation loss can never
  read as a kill.
- [ ] Upstream gap rows still open: LibKa0s OptionsFlow draws a trailing unheaded row under the previous heading
  without a report (S4), and the made-up-ids question (now G-15 under v2.129.0).

## MultiMeters

- [ ] Before tagging, split the three functions over CCN 15 (MM-AT-1).
- [ ] Decide whether page Defaults and Reset all should keep window locks (MM-G27-1). Today they unlock every window,
  on purpose.
- [ ] Decide on MM-RM-2 (`/mm profile <name>` in the released 1.2.0 README row).
- [ ] Decide when to do the Header-page `needs` wording pass (MM-RV130-1) and the Controls row reorder (MM-RM-1).
- [ ] Note: the 2026-12-09 settings-rework APPROVAL lists a `KA0S_KIT_CLIENT=forever` gate, but the addon is
  Retail-only and every gate ran Retail only.

## OutfitterReborn

- [ ] Open every settings page once in game, so LibKa0s OptionsFlow 4 can report stray rows.
- [ ] TSM-OR-5: decide whether the bar's 8% crop on glyph icons (TS-SF-2) is a real problem.
- [ ] Confirm the deferrals and declines in `docs/test-sim/2026-12-09/03_FIX_LIST.md`: TS-4 (scroll overflow), TS-5
  (item sections) and TS-8 (long name) deferred, and TS-9 (empty view) and TS-10 (real tooltip) declined.
- [ ] Note: the Forever headless run left no bundle, so the claim that its 54 skips mirror the Retail skips is
  unverified.
- [ ] SD-SF-1: add the `-- PROBE P25` comment at the rimTextures site in modules/QuickSlots.lua.
- [ ] Gap S2 (the standard says nothing about a button placed after subsections) is still in the run's gap ledger.

## PanelMaster

- [ ] Before tagging, bring `U.SetUnlocked` (CCN 20) down to 15 or below (S-3).
- [ ] G-45: at the next release, the automated-test ANALYSIS.md needs a Current or Refreshed answer under Preview
  and simulation data. The standard gap on what a player-authored-content addon owes for its empty state is still
  open in the run's gaps file.
- [ ] Upstream library items for a later LibKa0s release: the kit's missing `geterrorhandler` (S-1), the
  `lockIsPreview` tooltip wording (S-2), and a kit helper for the client `type()` of secrets.

## PartyFrameEnhanced

- [ ] File the GitHub issue for deferred TS-4 ("Solo attached preview shows party1 only: stand-ins for party2 to
  party4 and the player per frame system").
- [ ] Decide whether to file issues for the six declined v1.130.0 candidates (B4 needs, B5 PageHeader layout, B6
  Section parent, B7 Sim close=session, C1 Callout tag, C2 WaypointArrow sampleStrip).
- [ ] Settings-rework S4: "Match party frame width" is dimmed rather than hidden under ruling D-4, and that is not
  recorded against options-ui-§22. Needs a new ruling.
- [ ] Settings-rework S6: the Width and Height tooltips say "before Master scale" instead of the exact multiplier
  tail. This waits on the standard.
- [ ] Rule on S-1 (needs vs a page-wide Enable switch), S-2 (the Sim lookup in TargetFrames) and S-3 (correcting the
  released 1.2.0 README row).
- [ ] The empowered-cast events are still registered on Forever. A probe and a Compat.ForClient decision are owed.
- [ ] Comment-only leftovers: modules/RangeFade.lua:8 still says "Master alpha", and modules/StandIn.lua's header
  names a "test mode" that no longer exists.

## PremadeGroupsFilterExtension

- [ ] Release blocker: the perf suite fails (combatEvents is 71 bytes/iter over its ceiling). Fix it, or re-measure
  and justify it, before tagging (PGFE-SD-1).
- [ ] SKIN-28: re-check the PGF skin line at its new place, the end of the Skin tab.
- [ ] Ratify the settings-rework approval (approve-amended, four amendments) and the test-sim plan, or say
  otherwise.
- [ ] Later re-vendor: once LibKa0s ships an `AppearanceTab{ after }` seam, replace the wrapped Skin-tab render
  (`withPGFSkinAdvice` in settings/Panel.lua) with that field.
- [ ] Fix the stale Clear tooltip wording (PGFE-RM-1).

## PrettyChat

- [ ] Decide whether to fix S-1 (`/pc profile <name>` in the 1.7.0 Version History row).
- [ ] Standard gap awaiting a ruling: is a type-class `%s` placeholder in a person slot a "sample person" under
  preview-mode Sample characters rules 1 and 6? It is recorded in `plan-data/gaps/PrettyChat.md`. TS-1 keeps the
  bare word Sample either way.
- [ ] Settings-rework S1 (a confirming Defaults button with no ellipsis) appears settled by G-41. Confirm.
- [ ] PrettyChat#19 to #22 (item 020 leftovers: list-state marks, conditional footnote, gray tab label for an off
  category, Test this category) are still open.
- [ ] The preview and simulation data re-look in the release ANALYSIS.md is owed at the next version bump, because
  this was not a release run.

## QuickComms

- [ ] Confirm the settings-rework calls: Dial option (a), the name Wheel, the name Layout and animation, and the
  Casters and buffs heading.
- [ ] The simulator (test-sim D1) is deferred. Revisit it if you want the lockdown lift to be watchable.
- [ ] Settings-rework side finding S4 ("Unlock all pads" on an instance page) stays under your earlier ruling
  QUI-L15. S1 to S3 were closed as compliant under v2.129.0.
- [ ] Watch modules/Library.lua (1,458 of 1,500 lines) and the padRebuild12 perf ceiling (within 1 KiB) before the
  next release.

## RangeMaster

- [ ] BANDS-18: the re-vendor moved the Band sets header to the library's Flow group, but the row text and its
  2026-11-25 pass were left unchanged. Re-check the header, then update the row.
- [ ] Decide GT-1: keep the Sim instance and group refusals, or take the preview-mode G-03 waiver (which needs a named
  code comment and a spec line).
- [ ] File S-1 (the skin picker memory reset by General Defaults) as a GitHub issue, or fix it with AbsorbTracker's.
- [ ] Before the next tag, split `OnSlash` and the test_label_tab body below CCN 15 (AT-1).
- [ ] Take README screenshots before the first CurseForge release (RD-1).

## CharacterLedger

- [ ] Review the settings layout through `docs/settings-rework/2026-12-09/` and the SM-SR rows before merging. Q1
  partly undoes owner feedback round 4 by putting the tooltip widths and font sizes back with their bars. You can
  still veto it at merge.
- [ ] Confirm or overrule test-sim decisions D1 to D12 in `docs/test-sim/2026-12-09/04_PLAN.md`. They include the
  `/cl test empty` spelling, Skinning +5 from Enchant Gloves as the permanent bonus, the reputation picks, and
  deferring E4, E8 and E12.
- [ ] In-game reads: the Honor Points icon id 1455894 has no offline source (SM-TS-4). The Darkmoon Faire and
  Bloodsail placement and the statistics categories need checking on Forever (SM-TS-5, which answers probe P12 in
  docs/forever-probes.md).
- [ ] Before the first CurseForge release: take screenshots and add a README Screenshots section (RM-SF-2), and fix
  the stale "unverified" trainer mentions (RM-SF-1).
- [ ] Release-gate margin: 13 functions sit exactly at CCN 15, so any added branch in one of them fails the tag gate.

## TradeCraft

- [ ] Decide G-31-follow-up: rename the Recipe list, Recipe tree and Shopping and tracker "General" tabs for what
  they hold, or ratify a Documented deviations row against options-ui-§13.
- [ ] Open each settings page once in game after the re-vendor, as the OptionsFlow 4 stray-row report asks.
- [ ] In-game probes: LOC-1 checks the classic-era uiMapIDs 1429, 1426 and 1433 on Forever. C_Item.GetItemQualityByID
  and GetItemQualityColor on Forever are still unverified (BAR-18 to BAR-22 pending note).
- [ ] Before the first release, split the three functions above CCN 15 (AT-1), and upload and link the README
  screenshots (RM-1).
- [ ] Decide whether to delete the SD-1 dead exports. Decide on S-2 (class-color companion, new schema paths) and S-3
  (bar.show values migration).

## WhatGroup

- [ ] The next tag is blocked until AT-SF-1 (the combatGateFlipping perf regression from TS-1's strip) and AT-SF-2
  (runTest CCN 17) are fixed.
- [ ] TS-SF-1: confirm in game whether long values overflow the popup's right edge at width 320, then rule on it.
  TS-3 (`/wg test long`) waits on that ruling.
- [ ] RV130-SF-1: confirm in game that Reset all settings re-offers the skin picker and then kills its preview, before
  choosing the fix order.
- [ ] TEST-16: confirm Windrunner Spire is in the current Mythic+ rotation. If not, the sample's dungeon needs a
  follow-up change.
- [ ] The re-vendor ran non-interactively, and its declines are recorded in `docs/adoption-declines.md`, not filed as
  issues. Confirm you agree.
