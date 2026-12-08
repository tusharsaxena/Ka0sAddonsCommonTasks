# LibKa0s#127: a note line sitting flush on the control below it

Issue: <https://github.com/tusharsaxena/LibKa0s/issues/127> (open, `state:triaged`, `severity:low`).
Analysis written 2026-12-08 for the collection sweep. Read-only: no repository was changed apart from this note.
LibKa0s was read at `e61a8c7c` (v1.128.0). Addons were read on their working trees. LootHistory vendors v1.128.0,
TradeCraft v1.127.0 and the other 19 v1.124.1.

## Problem

`O.TextRow` adds a full-width AceGUI Label to the page scroll and nothing else
(`LibKa0s/OptionsWidgets.lua:566-579`). Schema rows get a gap after every flow line. `flushRow` adds
`L.ROW_VSPACER` (8) after each line (`LibKa0s/OptionsFlow.lua:358-363`), and a schema `note` row is a line of
its own (`OptionsFlow.lua:120,126`), so it gets the gap too. A note a host draws with `TextRow` gets no gap. When the
next thing on the page is a host-drawn control (an `InlineButtonPair`, a `RenderGrid` line, an `IdList`, a
reorder list, a raw `SimpleGroup` holder), the text sits on the control with 0 px between them. Loot History
F35 (owner screenshots, 2026-11-30) fixed its three cases by adding
`O.AddSpacer(scroll, O.ROW_VSPACER)` under each note, and swapped a copied `6` for `O.ROW_VSPACER`.

There are two defects:

1. **Flush notes.** Nothing in the library adds the gap or checks for it, so each host has to remember it, and
   37 sites across the library (2) and 10 addons (35) forgot (Tier A below).
2. **Copied spacer numbers.** Hosts write `AddSpacer(scroll, 6 | 4 | 8 | 10 | 12)`. Some of these copy a
   published scalar (`8` is `O.ROW_VSPACER`). Others copy an internal one, because the library gives no way
   to get the gap that `O.Section` draws above a heading on a hand-drawn page (`10`, `SECTION_TOP_SPACER`).

## Current code (file:line)

| What | Where |
|---|---|
| `O.TextRow`: a Label and no gap | `LibKa0s/LibKa0s/OptionsWidgets.lua:566-579` |
| `O.AddSpacer` | `OptionsWidgets.lua:520-527` |
| `O.Section`: the top spacer only when `ctx.lastGroup ~= nil` | `OptionsWidgets.lua:531-549` (`:536-538`) |
| `lib.LAYOUT`: `ROW_VSPACER = 8`, `SECTION_TOP_SPACER = 10`, `SECTION_BOTTOM_SPACER = 6` | `LibKa0s/LibKa0s/Options.lua:106-112` |
| The published-vs-internal rule, enforced by `tests/test_options.lua` | `Options.lua:73-86` |
| Published scalars (`O.ROW_VSPACER`, ...) | `Options.lua:476-485` |
| Flow engine: `ROW_VSPACER` after every line | `LibKa0s/LibKa0s/OptionsFlow.lua:358-363`; `RenderGrid`'s `gridGap` `:48-52`, `:294-297` |
| Schema note maker (`NOTE_FONT`, muted color) | `OptionsFlow.lua:44-45`, `:199-211` |
| Workarounds for the Section rule: `ctx.lastGroup` set by hand | `LibKa0s/LibKa0s/OptionsAppearance.lua:486`; PGFE `settings/Panel.lua:172,189` |
| `OptionsWidgets.lua` size trigger: 1164 lines, trigger 1250 or the next maker | `LibKa0s/CLAUDE.md:79` |
| Existing TextRow cases | `tests/test_options_landing.lua` (with `tests/fixture_widgets.lua`) |

## Design

The fix is two additive options plus one kit check. No default changes, so no shipped page moves until its
addon opts in.

### 1. `O.TextRow(ctx, text, opts)` gains `opts.gapBelow`

```lua
-- opts.gapBelow:
--   nil | false  no gap (unchanged default)
--   true         O.AddSpacer(scroll, L.ROW_VSPACER)  -- the schema row gap
--   number >= 0  O.AddSpacer(scroll, n)              -- 0 draws no spacer
-- returns: label, spacer   (spacer nil when none was drawn; label nil and nothing drawn when AceGUI
--                           or the scroll is absent, exactly as today)
local w, gap = O.TextRow(ctx, L["Drag a section by its handle to move it."],
  { fontObject = "GameFontHighlightSmall", gapBelow = true })
```

- The spacer goes in after the Label, on the same scroll (`O.EnsureScroll(ctx)`), so it follows the Label
  when the page re-lays itself out.
- A negative number, a NaN or a non-number other than `true` is treated as `nil`, so no spacer is drawn and
  nothing raises. A settings page must not die on a bad option.
- About 8 lines in `OptionsWidgets.lua`, and no new maker, so the 1250 / next-maker trigger does not fire.

**Why the default stays `nil`, not "ROW_VSPACER when the next child is host-drawn" (the issue's first idea):**
`TextRow` returns before the next child exists. To decide later, the next library call would have to consume a
deferred gap, and that misses raw `scroll:AddChild` holders (ItemSearch, RangeMaster, BankLedger,
LootHistory's auction list). Changing the default to always add a gap would double the gap at every site that
already adds one by hand (LootHistory F35's 6 sites, QuickComms `Groups_When.lua:786`, PrettyChat
`Panel.lua:759`, AuraMaster `Layout.lua:665` and `Text.lua:155`), and it would split text-on-text stacks
(bullets, `Presets.lua:104`'s item lists). The guarantee comes from the kit check (part 3), not from guessing.

### 2. `O.Section(ctx, label, opts)` gains `opts.gapAbove`

```lua
-- opts.gapAbove = true  emit SECTION_TOP_SPACER above the heading even when ctx.lastGroup is nil
-- (a hand-drawn page, where no RenderRows has set it). nil: today's rule, unchanged.
O.Section(ctx, L["Spells in this category"], { gapAbove = true })
```

This removes the literal `10`, a copy of an internal scalar. AuraMaster's own comment says it copies `10`
only because `SECTION_TOP_SPACER` is out of reach (`AuraMaster/settings/GeneralSpells.lua:844-856`). It also
removes the `ctx.lastGroup = ...` lines hosts set by hand to get the gap. This is the
"demonstrated need" bar from `Options.lua:73-86`, met without publishing a scalar (anti-pattern #55).
`SECTION_TOP_SPACER` keeps its `INTERNAL:` line, with a reworded reason: "reached through
`O.Section{gapAbove}`".

### 3. A kit check: `Kit.flushNotes(container [, allow])`

Without a check, nothing makes "hosts cannot get it wrong" true. The check is a new kit helper
(`testkit/flush_notes.lua`, kit revision +1), run from each host's settings render suite:

```lua
-- Walks container.children in order. Reports every text child (AceGUI "Label" / "InteractiveLabel")
-- whose NEXT sibling is not text, not a "Heading", and not a library spacer.
-- returns: { { index = i, text = <label text>, next = <next widget type> }, ... }  (empty = clean)
-- allow: optional set of label texts a host has ruled may sit flush (a caption deliberately on its control)
local flush = Kit.flushNotes(ctx.scroll)
assertEqual(#flush, 0, "a note sits flush on the control below it")
```

To recognize a spacer, `O.AddSpacer` registers its widget in an internal weak-keyed set,
`lib.__spacers[sp] = true`, read only through `O.__isSpacer(w)`. A host holder (a `SimpleGroup` with layout
`nil` and a fixed height) looks exactly like a spacer, so a shape test cannot tell them apart. AceGUI pooling
can leave a stale entry on a reused widget. That only hides a flush note: it never fails a clean page. The
headless kit does not pool, so suites get an exact answer.

### Both clients

This is pure AceGUI layout: a Label and a `SimpleGroup` of fixed height. It calls no client API and reads no
client-gated value, so it behaves the same on Retail and WoW Forever. Nothing goes through Compat.

### Secret values and taint

- **Secret values:** the gap is a constant, `L.ROW_VSPACER` or a number the host passes. Nothing reads widget
  geometry (`GetStringHeight`, `GetWidth`), so no arithmetic touches a possibly secret value. The Label's text
  is passed through to `SetText` as today, and settings text is never combat data.
- **Taint:** the change adds insecure AceGUI frames (a `SimpleGroup`) to the settings scroll, the same as
  `O.AddSpacer` today. It touches no protected frame or secure template and makes no call during combat
  beyond what the page already does. The combat-disabled render (`ctx.__renderDisabled`) draws spacers as it
  does now. `Kit.flushNotes` is test-only and never ships in a client path.

## Files to change

### Library (LibKa0s, released as v1.129.0)

| File:line | Change |
|---|---|
| `LibKa0s/OptionsWidgets.lua:566-579` | `opts.gapBelow`, and the second return value. Doc comment above the function. |
| `LibKa0s/OptionsWidgets.lua:531-549` | `O.Section(ctx, label, opts)`, `opts.gapAbove`. |
| `LibKa0s/OptionsWidgets.lua:520-527` | `O.AddSpacer` registers in `lib.__spacers` (weak keys). Add `O.__isSpacer`. |
| `LibKa0s/OptionsWidgets.lua:67` | `WIDGETS_MINOR` 46 -> 47, with a header note. |
| `LibKa0s/Options.lua:106-109` | Reword `SECTION_TOP_SPACER`'s `INTERNAL:` reason (reached through `O.Section{gapAbove}`). |
| `LibKa0s/CalloutSettings.lua:654` | The sample line: `TextRow(..., { justify = "CENTER", gapBelow = true })`. It sits on `InlineButtonPair` `:662` in the tabbed layout (caller `:723`). |
| `LibKa0s/OptionsAppearance.lua:775-777` | The skin note (and the EUI note `:776`) sits on the radio `flowGroup`. Gap after the last note, via `TextRow{gapBelow}` when `view.parent == ctx.scroll`, else `O.AddSpacer(view.parent, O.ROW_VSPACER)`. |
| `LibKa0s/OptionsAppearance.lua:486` | `heading()`: `O.Section(view.ctx, text, { gapAbove = ... })` instead of setting `ctx.lastGroup` by hand (keep the assignment for RenderRows' benefit). |
| `LibKa0s/VerdictSettings.lua:446-449` | `note()`: `TextRow(ctx, text, { fontObject = ..., gapBelow = true })` in place of `AddSpacer(..., 6)`. 6 -> 8: owner-visible. |
| `testkit/flush_notes.lua` (new), `testkit/README.md`, kit revision | `Kit.flushNotes`. |
| `docs/api/Options/version-<new key>-docs.md`, `docs/api/Options/members-<new key>.json` | `TextRow` `gapBelow` and its second return value, `Section` `opts`. |
| `docs/api/CONSUMERS.md:1658` | The `TextRow` row is stale: it lists 9 consumers, but DropWatcher, ItemSearch, LootHistory, QuickComms, RangeMaster and TradeCraft call it too (see LK-129). |
| `CHANGELOG.md`, `docs/adoption-prompt.md` | The release entry, and an adoption line (see LK-130). |

Out of this item, recorded as a separate shape: the **`6` under a `SubTabStrip` holder** (`VerdictSettings.lua:473`,
BankLedger `Panel.lua:496`, DropWatcher `ListEditors.lua:125`, LootHistory `Panel.lua:524`) is a strip gap, not
a note gap. It equals the internal `SECTION_BOTTOM_SPACER`. It belongs to the strip (`O.SubTabStrip`,
`LibKa0s/OptionsHeader.lua:126`) if anyone takes it up. It is not part of this change.

### Adopting addons, Tier A: a note flush on a host-drawn control (the issue's shape)

Fix: add `gapBelow = true` to the `TextRow` on the line given. A raw `Label` becomes `TextRow{gapBelow}`, or
gets `AddSpacer(scroll, O.ROW_VSPACER)` after it.

| Addon | Note line | Flush on |
|---|---|---|
| AuraMaster | `settings/Filters.lua:661` | `bulkButtons` `:662` |
| AuraMaster | `settings/Filters.lua:664` | `H.ChoiceGrid` `:666` |
| AuraMaster | `settings/Filters.lua:846` | `H.IdList` `:847` |
| AuraMaster | `settings/GeneralSpells.lua:818` | `H.RenderGrid` `:819` |
| AuraMaster | `settings/GeneralSpells.lua:827` | `H.RenderGrid` `:828` |
| AuraMaster | `settings/GeneralSpells.lua:830` | `H.RenderGrid` `:833` |
| AuraMaster | `settings/GeneralUserCategories.lua:358` | `H.RenderGrid` button `:362` |
| AuraMaster | `settings/GeneralPresets.lua:182` | `H.RenderGrid` dropdowns `:183` |
| BankLedger | `settings/Panel.lua:143` (stats label) | `O.InlineButtonPair` `:173` |
| CombatTrail | `settings/Lanes.lua:552` | `H.InlineButtonPair` `:554` |
| CombatTrail | `settings/Race.lua:285` | `H.IdList` `:286` |
| CombatTrail | `settings/History.lua:264` | `H.InlineButtonPair` `:265` |
| CombatTrail | `settings/History.lua:281` | `H.IdList` `:282` |
| CombatTrail | `settings/History.lua:299` | `H.IdList` `:300` |
| CombatTrail | `settings/History.lua:356` | `H.SessionCheckbox` `:359` |
| CombatTrail | `settings/History.lua:370` | `H.InlineButtonPair` `:371` |
| DropWatcher | `settings/PageEditors.lua:429` (preview status, block `:426-430`, called `:464`) | `h.InlineButtonPair` `:465` |
| DropWatcher | `settings/PageEditors.lua:457` | `h.RenderGrid` chips `:459` |
| ItemSearch | `settings/ItemSearchPage.lua:160` | raw drag-list holder `:162` |
| LootHistory | `settings/PanelToastPresets.lua:178` (last "What it sets" line) | `O.InlineButtonPair` `:179` |
| LootHistory | `settings/PanelToastElement.lua:530` | `O.InlineButtonPair` `:531` |
| PGFE | `settings/Panel.lua:296` (state `missing`) | `addPGFSkinLink` `:297` |
| QuickComms | `settings/Dials.lua:189` | `h.InlineButtonPair` `:190` |
| QuickComms | `settings/Dials.lua:210` | `Ed.ReorderRows` `:218` |
| QuickComms | `settings/Pads.lua:180` | `h.InlineButtonPair` `:181` |
| QuickComms | `settings/Pads.lua:217` | `Ed.ReorderRows` `:225` |
| QuickComms | `settings/Groups.lua:213` | `h.InlineButtonPair` `:214` |
| QuickComms | `settings/Groups.lua:609` (active line) | `Ed.TableRows` `:617` |
| QuickComms | `settings/Groups_When.lua:776` (active line) | `h.RenderGrid` `:778` |
| RangeMaster | `settings/Presets.lua:104` (last item line of each card) | `H.InlineButtonPair` `:105` |
| RangeMaster | `settings/Containers_Display.lua:573` | reorder rows `:578` |
| RangeMaster | `settings/Containers_Display.lua:758` | tile holder `:761` |
| TradeCraft | `settings/PageMatsBar.lua:375` | `orderList` `:377` |

That is 35 addon sites plus the 2 library sites listed above (CalloutSettings `:654`, OptionsAppearance `:775`), 37
in all. VerdictSettings `:447` has a gap, but a copied `6` (Tier C).

### Adopting addons, Tier B: a note flush on schema rows (same look, same fix)

`RenderRows` puts its gap after each line, not before the first one, so a `TextRow` directly above a
`RenderRows` call is flush too. `Kit.flushNotes` reports these as well.

| Addon | Note line | Flush on |
|---|---|---|
| AuraMaster | `settings/Filters.lua:668` | `RenderRows` `:669` |
| AuraMaster | `settings/Filters.lua:968` | `RenderRows` `:969` |
| AuraMaster | `settings/GeneralSpells.lua:799` | `RenderRows` `:802` |
| AuraMaster | `settings/Layout.lua:671` (follower count; the follower branch `:663` already has the gap, `:665`) | Growth rows after `growthNote` `:769` |
| AuraMaster | `settings/Text.lua:213` (`justifyNote`, called `:377`) | `RenderRows` `:378` |
| AuraMaster | `settings/Text.lua:349` (`fitNote`, called `:374`) | `renderTemplate` `:375` (`:339-340`). Check in game, because its first row may be a subgroup heading. |
| AuraMaster | `settings/GeneralDispel.lua:66-67` (last bullet, `BULLET_GAP` 4) | `RenderRows` `:69` (4 px, not 8) |
| CombatTrail | `settings/Race.lua:260` (`beforeRace`) | Race tab rows |
| CombatTrail | `settings/History.lua:274` (`beforeRecording`) | Recording rows |
| LootHistory | `settings/PanelToastPresets.lua:169` | `O.RenderRows` `:170` |

### Adopting addons, Tier C: copied spacer numbers on settings pages

| Addon | Site | Number -> library form |
|---|---|---|
| AuraMaster | `settings/GeneralUserCategories.lua:30` `SECTION_GAP = 10` (used `:529`; aliased at `GeneralSpells.lua:116`, used `:796`, `:856`) | `O.Section(..., { gapAbove = true })`, and delete the constant |
| AuraMaster | `settings/OptionsSetup.lua:509` `WARNINGS_GAP = 10` (`:519`) | before a Section: `gapAbove`; else `gapBelow = true` on the last warning |
| BankLedger | `settings/Panel.lua:387-390` raw Label + `6` | `TextRow(ctx, desc, { gapBelow = true })` -> `IdList` |
| BankLedger | `settings/Panel.lua:427` `6` after `IdList` (which already ends with `ROW_VSPACER`, so 14 px total) | delete it, or owner rules otherwise |
| BankLedger | `settings/Panel.lua:284` `4` | `O.ROW_VSPACER` or keep (owner) |
| CharacterLedger | `settings/Layout.lua:257-258`, `settings/Rows.lua:219-220`, `settings/BrokerPins.lua:65-66`: note + `4` -> drag list | `TextRow{gapBelow = true}` (4 -> 8, the old LK F35 shape) |
| ConsumableMaster | `settings/MacroBar.lua:791`, `:796`; `settings/StatPriority.lua:741`, `:768` (`8`, i.e. `ROW_VSPACER`) | `H.ROW_VSPACER` |
| ConsumableMaster | `settings/Category.lua:940` legend + `4` -> priority list; `settings/CategoryComposite.lua:207`, `settings/CategoryPoison.lua:170`, `:247` (legend + `4`) | `ROW_VSPACER` |
| ConsumableMaster | `settings/Category.lua:514`, `:542`, `:944`; `settings/CategoryComposite.lua:196`, `:205`, `:214`; `settings/CategoryPoison.lua:168`, `:242`, `:245`, `:251`; `settings/StatPriority.lua:780` (`6`, `4`, `12`) | owner rules per number: `ROW_VSPACER`, or record as a decline |
| DropWatcher | `settings/PageEditors.lua:81-83` note + `6` | `TextRow{gapBelow = true}` |
| DropWatcher | `settings/ListEditors.lua:130-134` raw Label + `6` -> `IdList` | `TextRow{gapBelow = true}` |
| DropWatcher | `settings/PageEditors.lua:313` `4` above the situation table | `ROW_VSPACER` |
| LootHistory | `settings/Panel.lua:332-335` raw Label + `6` -> `IdList` | `TextRow{gapBelow = true}` |
| LootHistory | `settings/Panel.lua:323` `6` above Clear all | `O.ROW_VSPACER` |
| LootHistory | `settings/PanelAuction.lua:330-335` raw Label + `8` (a copy of `ROW_VSPACER`) | `TextRow{gapBelow = true}` |
| MultiMeters | `settings/Columns.lua:68` `SECTION_GAP = 10` (`:289`); `settings/General.lua:59` `NOTE_GAP = 10` (`:242`) | `:281` -> `TextRow{gapBelow = true}` (10 -> 8). `:242` gap above a note after rows: the rows' own gap is already 8, so the extra 10 becomes nothing or `ROW_VSPACER` (owner). The comment at `Columns.lua:283-287` says it copies Section's bottom spacer (6) but uses 10. |
| PGFE | `settings/Panel.lua:177-181` preview + `6`; `:191`, `:295` `12`; `ctx.lastGroup` set by hand `:172`, `:189` | `TextRow{gapBelow = true}`; `12` is owner-ruled; `Section{gapAbove}` in place of the lastGroup lines |

Correct as written, not sites: library-absent stubs (LootHistory `settings/OptionsSetup.lua:216`, BankLedger
`settings/OptionsSetup.lua:300`, PanelMaster `settings/OptionsSetup.lua:163`). List-stride constants
(ConsumableMaster `Category.lua:60` `ROW_GAP`, CharacterLedger `settings/BoxList.lua:30`). Documented
intra-paragraph gaps (AuraMaster `Filters.lua:449`, `GeneralSpells.lua:111`). Documented locals with no library
equivalent (PrettyChat `core/Constants.lua:30` `STRING_VSPACER`, QuickComms `settings/CalloutPopup.lua:84`
`BUTTONS_GAP`).

**Clean, nothing to change (8):** AbsorbTracker, KickCD, LibKa0sSkinTester, OutfitterReborn, PanelMaster,
PartyFrameEnhanced, PrettyChat, WhatGroup.

Adjacent, not this item: ConsumableMaster `settings/Panel.lua:713-726` `Helpers.Label` is a private copy of
`O.TextRow`, the guard pair TextRow was written to end. Adopting `TextRow{gapBelow}` there retires it (owner's
call, a re-vendor candidate).

## Tests

Library (`tests/test_options_landing.lua`, using `tests/fixture_widgets.lua`'s bench):

1. `TextRow gapBelow=true adds one ROW_VSPACER spacer after the label`: two children, `[Label, SimpleGroup(height 8)]`.
2. `TextRow gapBelow=<n> adds a spacer of n`: n = 12.
3. `TextRow gapBelow=0 / false / nil adds no spacer`: one child each, and the second return value is nil.
4. `TextRow gapBelow with a bad value (-1, "x", NaN) draws no spacer and does not raise`.
5. `TextRow returns label, spacer`: the second return value is the spacer widget.
6. `TextRow with no scroll returns nil and draws nothing, gapBelow or not`.
7. `Section gapAbove emits SECTION_TOP_SPACER with ctx.lastGroup nil`: `[SimpleGroup(10), Heading, SimpleGroup(6)]`.
8. `Section without opts keeps today's rule`: the first section has no top spacer, and the second gets one
   (the existing case at `:290-306` stays green).
9. `Section gapAbove with lastGroup set draws one top spacer, not two`.
10. `AddSpacer registers its widget: O.__isSpacer(sp) is true; a host SimpleGroup is false`.
11. `CalloutSettings tabbed preview: the sample line is followed by a spacer` (`tests/test_callout_layout.lua`).
12. `OptionsAppearance skin section: a spacer separates the last note from the radio group`.
13. `VerdictSettings note gap is ROW_VSPACER` (VerdictSettings suite).
14. The Options members test (`tests/test_options.lua`) still passes: every `LAYOUT` key is published or
    annotated, with `SECTION_TOP_SPACER`'s new reason.

Kit (`testkit` self-tests):

15. `flushNotes: a Label then a Button-row SimpleGroup is reported` (index, text, next type).
16. `flushNotes: Label then Label, Label then Heading, Label then spacer are clean`.
17. `flushNotes: allow set suppresses a listed text`.
18. `flushNotes: an empty container and a trailing Label are clean`.

Each adopting addon: one settings render case per fixed page, `<Page> has no flush note`
(`assertEqual(#Kit.flushNotes(ctx.scroll), 0)`), written before the fix so it fails red first (the re-vendor
skill's characterization rule). Smoke rows: one per addon, "the note sits one row gap above the control"
(Retail and Forever for dual-client addons).

## Adopters and adoption steps

Adoption happens in M5, the re-vendor of v1.129.0 into each addon (`/dev-copilot:wow-revendor-libka0s`). For
each Tier A, B or C addon:

1. Re-vendor v1.129.0. `TextRow{gapBelow}` and `Section{gapAbove}` need no new member binding, because both
   are options on members every host already binds (`AuraMaster/settings/OptionsSetup.lua:323`,
   `CombatTrail/settings/OptionsSetup.lua:141`, `MultiMeters/settings/OptionsSetup.lua:386`, and others).
2. Add a failing `<Page> has no flush note` case using `Kit.flushNotes` for each page in the tables.
3. Apply Tier A: add `gapBelow = true` at each site. Delete any hand-written `AddSpacer(scroll, O.ROW_VSPACER)`
   that the option replaces, so no gap is doubled.
4. Apply Tier B the same way.
5. Apply Tier C. Use the library form where one exists. Any number that changes pixels (6/4/10/12 -> 8) needs
   the owner's visual sign-off, listed in the smoke file.
6. Run luacheck and the headless harness until green. One commit per addon for this candidate.

**Declines are not filed as issues.** By the owner's ruling for this run, an addon that declines any part (a
Tier B site, a Tier C number kept on purpose, the kit check) gets one row in
[`../DECLINES.md`](../DECLINES.md): addon, `LibKa0s-Options-1.0 TextRow{gapBelow}` / `Section{gapAbove}` /
`Kit.flushNotes`, why, file:line, run item. No GitHub issue is opened for it.

Adopters, in descending site count: QuickComms (9 A), AuraMaster (8 A, 7 B, 2 C), CombatTrail (7 A, 2 B),
ConsumableMaster (C only, about 21 numbers), LootHistory (2 A, 1 B, 3 C), RangeMaster (3 A), DropWatcher (2 A,
3 C), BankLedger (1 A, 3 C), PGFE (1 A, 3 C), CharacterLedger (3 C), MultiMeters (2 C), ItemSearch (1 A),
TradeCraft (1 A).

## Risks

- **Pixel moves.** Tier C converts 4/6/10/12 to 8. Each one is visible and owner-ruled. The release's default
  moves nothing, so a host that skips adoption looks the same.
- **Doubled gaps.** A host that adds `gapBelow` and keeps its own `AddSpacer` gets 16 px. Adoption step 3
  deletes the old spacer, and `Kit.flushNotes` cannot catch this, so the smoke row covers it.
- **False negatives in the kit check.** Spacer recognition goes through a weak set. A pooled widget reused
  in game can carry a stale entry, but the headless kit does not pool, so suites are exact. A host Label drawn
  into a nested group other than the page scroll is not walked unless the host passes that container.
- **Fixed-stride lists.** A note above a `ReorderList` gets its gap outside the list's stride, so the drop
  arithmetic is unaffected (the gap sits before the holder, never between rows).
- **File size.** About 15 lines in `OptionsWidgets.lua` (1164 -> about 1180) and no new maker, so the 1250 /
  next-maker trigger in `LibKa0s/CLAUDE.md:79` does not fire.
- **Rejected alternative:** a separate `O.NoteRow` helper (schema note face, gap on by default). It is more
  public surface for the same effect, it forces one face on hosts that chose others, and every host would need
  a new member binding. `gapBelow` covers every site.

## Dependencies on other items in this run

- **LK-133** (function tooltip on Options rows) touches `OptionsWidgets.lua` too. Land both in one Options
  minor, or in sequence on one branch, so `WIDGETS_MINOR` and the version key change only once.
- **LK-129** (consumer census): `docs/api/CONSUMERS.md:1658` undercounts TextRow consumers (9 listed, 14
  actual). Re-run the census after this lands.
- **LK-130** (adoption prompt): add the `gapBelow` / `gapAbove` line.
- **LK-128** (size triggers): no interaction, but re-measure `OptionsWidgets.lua` at the release close.
- **LK-126 / M5** (re-vendor): adoption rides the v1.129.0 re-vendor into the 13 adopters. Declines go to
  `DECLINES.md`.
- **Kit revision:** the kit is vendored as `tests/_kit/`, so the new `flush_notes.lua` reaches addons with the
  same re-vendor.

## Effort

- Library: **S** (two options, one internal registry, one kit helper, three internal sites, 18 cases).
- Collection adoption: **M** (37 Tier A sites, 10 Tier B, about 45 Tier C numbers over 13 addons, each with
  a red-first case and a smoke row).
- Overall: **M**.
