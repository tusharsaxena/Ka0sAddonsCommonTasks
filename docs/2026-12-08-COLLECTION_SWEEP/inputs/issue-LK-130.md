# LK-130: `docs/adoption-prompt.md` stops at v1.78.0

Design note for LibKa0s#130 (enhancement, severity:medium, state:untriaged), 2026-12-08 collection
sweep, M1 discovery. Read-only analysis. No repository was modified apart from this file.

Issue text, in short: the prompt's "New since/at vX" sections stop at v1.78.0 and name none of the
majors added since. Decide the shape (one section per release, or one per major) and add them.
Acceptance: every major shipped since v1.78.0 appears in the prompt.

## Problem

`docs/adoption-prompt.md` is the brief a fresh session gets when it adopts LibKa0s in an addon.
Its "what is new" layer is written per release, and the last pass was v1.78.0. Fifty releases have
shipped since (v1.79.0 to v1.128.0), and v1.129.0 is due in this run. Four problems follow:

1. **Thirteen majors are missing.** Issue #130 lists ten: Tooltip, TooltipBlock, Toast, Feed,
   Charts, Callout, WaypointArrow, ForeverDB, Verdict and Role. Two more shipped in the same window,
   **IconBrowser** (v1.86.0) and **Recipes** (v1.127.0, after the issue was filed). v1.129.0 adds
   **Export**.
2. **Older majors are missing too.** A count of `LibKa0s-<Major>-1.0` per name in the prompt finds 0
   hits for Bus, Compat, Env, Item, Launcher, Lifecycle, Media, Pool, Schema and Widgets. Those
   predate v1.78.0, so the issue's acceptance criterion does not cover them. Any mechanical "every
   major" guard would still fail on them.
3. **The framing is stale.** The task heading says "five majors, eight files"
   (`docs/adoption-prompt.md:40-48`). `tests/majors.lua` registers **thirty**. The thinly-consumed
   block is stamped "as of v1.67.0" and "At v1.75.0, 123 of 492" (`:897`, `:905`).
4. **Step 12 now conflicts with an owner ruling.** It says to file every decision as a GitHub issue,
   with `state:will-not-do` for a decline (`:479-489`). The owner ruled mid-run (2026-12-08): **no
   GitHub issue for an adoption decline.** Declines are collated in documentation for the owner to
   review later (`00_PLAN.md`, Owner rulings, "Declines"; `DECLINES.md`). The same issue-or-CHANGELOG
   wording sits in the convergence paragraph (`:520-526`). This note is the item that rewrites the
   prompt, so it carries that change too.

The per-release shape is why the drift happened. Nothing told the person cutting the release to
write a section, nothing checks that one exists, and a release that only tunes Feed has no obvious
"new" story to tell.

## Current code (file:line)

Every path below is in `LibKa0s/` unless it says otherwise. The lines were read on branch
`feat/2026-12-08-collection-sweep`, which is level with `master` at v1.128.0 (`e61a8c7c`).

| Where | What it says today |
|---|---|
| `docs/adoption-prompt.md:1-20` | Adopted/remaining roster, frozen at the 2026-08-02 eight-host state |
| `docs/adoption-prompt.md:40-48` | "five majors, eight files": Core, DebugLog, Slash, Options and Perf, plus the kit |
| `docs/adoption-prompt.md:479-489` | Step 12: record **every** decision as a GitHub issue; a decline is `state:will-not-do`, closed |
| `docs/adoption-prompt.md:520-526` | A declined convergence must be written down "as a GitHub issue on the addon's repo, or in its CHANGELOG" |
| `docs/adoption-prompt.md:724-725` | Gate bullet: every declined convergence "written down where the next reader will find it" (fine as is) |
| `docs/adoption-prompt.md:758-782` | Known library gaps; the RenderGrid gaps (`:762-769`) are the only open entries |
| `docs/adoption-prompt.md:784-803` | `### New since v1.78.0`: Skin major and `Ka0sMedia_*` pickers (v1.83.0) |
| `docs/adoption-prompt.md:805-853` | `### New at v1.75.0`: Glow, Sim, SearchBox, TestStrip, BonusIDsFromLink |
| `docs/adoption-prompt.md:855-889` | `### New at v1.24.0`: composers, ClassColor, ROW_BOX, tab strip |
| `docs/adoption-prompt.md:891-984` | Thinly-consumed surfaces, counts "as of v1.67.0" (`:897`), census figures "At v1.75.0" (`:905`) |
| `docs/releasing.md:43-50` | Step 3: a new module is a new row in `tests/majors.lua`. Does not mention the prompt |
| `docs/releasing.md:566` | Step 9: re-sweep the Consumers table |
| `docs/releasing.md:873-880` | Consumers column re-derived 2026-12-02 (v1.124.0 run); TradeCraft not yet in it |
| `docs/releasing.md:896-908` | Consumer rows for ForeverDB, Recipes ("none yet"), Verdict, Glow, Toast, Feed, Role, Callout, Charts, Tooltip, TooltipBlock, IconBrowser, WaypointArrow |
| `tests/majors.lua:18-270` | `MAJORS`: the thirty registered majors, one `major = "LibKa0s-<X>-1.0"` per row |
| `tests/test_versioning.lua:165-190` | "every major's live version has its API document on disk", the model for the new cases |
| `tests/test_prose.lua:353-356` | `AUTHORED_FILES` already includes `docs/adoption-prompt.md` (US English gate), so no change |
| `CLAUDE.md:581` | Doc map row: "what to wire, what to delete, and what must not be hand-rolled" |
| `../dev-copilot/commands/wow-revendor-libka0s.md:450`, `:466-470` | "a decline is recorded as a public GitHub issue"; *Filing the declines*. This conflicts with the owner ruling (see Dependencies) |
| `../WowAddonStandards/standards/standards/open-evolutions.md:52` | Already says adoption "spans thirty majors" |

### Majors and notable members shipped after v1.78.0, through v1.128.0

These are the release of each major and its marker in `CHANGELOG.md`. The live document is the
highest version key in `docs/api/<Major>/`. Consumers are the `docs/releasing.md` Consumers column
as of 2026-12-02 (`:896-908`). A **+repo** entry is a sibling that references the major outside
`libs/` but is not yet in that column. Most are TradeCraft, which vendored v1.127.0 after the sweep,
and some may be test-only references, so step 9's re-derivation settles them (#129).

| Major | Shipped | CHANGELOG | Live doc | Public members (manifest) | Consumers |
|---|---|---|---|---|---|
| `LibKa0s-Toast-1.0` | v1.79.0 (stack at v1.88.0) | `:3189`, `:3216` | `Toast/version-4-docs.md` | `New`, `DURATION`, `HEIGHT`, `WIDTH`, `MAX_QUEUE`, `POINT`, `PREVIEW`, `STACK_GAP`, `STRATA` | CharacterLedger, CombatTrail, DropWatcher, QuickComms; +ItemSearch, LootHistory, TradeCraft |
| `LibKa0s-Charts-1.0` | v1.84.0 | `:1722` | `Charts/version-3.2-docs.md` | `New`, `K`, `OTHER`, `RangeScale`, `StackSegments`, `StripLabels`, `StripSlots`, `fitFontSize`, `tipText`, `truncate` | CombatTrail, DropWatcher, LootHistory; +WhatGroup |
| `LibKa0s-IconBrowser-1.0` | v1.86.0 | `:1449` | `IconBrowser/version-1.3.3-docs.md` | `New`, `Lease`, `Resolve`, `Sources`, `MacroIcons`, `IsGlyph`, `Tint`, `ColorFrom`, `ValidColor`, `ValidFileId`, `BUILTIN_TABS`, `FALLBACK_ICON`, `GLYPH_LABELS`, `SKIN_TOKENS`, `STRINGS`, `WOWHEAD_ICONS` | LootHistory, OutfitterReborn, QuickComms; +ConsumableMaster, WhatGroup |
| `LibKa0s-Role-1.0` | v1.95.0 | `:1215` | `Role/version-1-docs.md` | `Resolve`, `Spec`, `SpecsForClass`, `Groups`, `SetOverride`, `TALENT_GROUP_ROLE` | DropWatcher, QuickComms; +LootHistory |
| `LibKa0s-Callout-1.0` | v1.96.0 (one tab v1.100.0, write route v1.98.0) | `:1159` | `Callout/version-7.1.1.6-docs.md` | `New`, `SETTINGS`, `DEFAULTS`, `FONT_FACES`, `PACKS`, `MigrateGlow`, `MoveToSkin`, `FollowKeys`, and the constant tables | CombatTrail; +LootHistory |
| `LibKa0s-WaypointArrow-1.0` | v1.99.0 (size, text, position, menu at v1.101.0) | `:1097` | `WaypointArrow/version-3.3-docs.md` | `New`, `SettingsRows`, `Distance`, `FormatDistance`, `PlayerWorldPos`, `MapWorldPos`, `Rotation`, `ShareText`, and the constant tables | CharacterLedger, ItemSearch; +LootHistory, TradeCraft |
| `LibKa0s-Tooltip-1.0` | v1.105.0; version 2 placement helpers at v1.123.0 | `:799` | `Tooltip/version-2-docs.md` | `PlaceBeside`, `PlaceAttached`, `PlaceLauncher`, `PlaceOr`, `FollowGrowth`, `HideFor`, `ShowLines`, `Own`, `Replace`, `GroupOf`, `SetGroup`, `AttachTitleTip`, `CloseTip`, `SetCloseTip`, `CLOSE_STRINGS`, `TIP_GAP` | 18 hosts (the widest new major) |
| `LibKa0s-ForeverDB-1.0` | v1.114.0 (2: v1.115.0, 3: v1.116.0, 4: v1.117.0, 5: v1.127.0) | `:517` | `ForeverDB/version-5-docs.md` | `Available`, `Status`, `IsLoaded`, `LoadFull`, `FullStatus`, `FullCost`, `Item`, `ItemSources`, `NPC`, `Object`, `Quest`, `QuestsForItem`, `RewardFrom`, `StartsQuest`, `SearchItems`, `SkinnedFrom`, `Spots`, `TrainerSpells`, `VendorPrice`, `VendorPriceAt`, `WorldToMap`, `Meta` | ItemSearch; +CharacterLedger, LootHistory, TradeCraft |
| `LibKa0s-Verdict-1.0` | v1.119.0 (3: v1.120.0) | `:390` | `Verdict/version-3.1.1.1.1.1.1.1.1.2.2-docs.md` | `New`, `Evaluate`, `ItemVerdict`, `ItemRead`, `Equippability`, `Score`, `Gear`, `Collect`, `Facts`, `Reads`, `Settings`, `ClassData`, `TierTokens`, `OffSpec`, `TrackDelta`, `VerdictModeFor`, `EventsFor`, `SubClassKey`, `C`, `CLIENTS` | DropWatcher, ItemSearch; +LootHistory, TradeCraft |
| `LibKa0s-Feed-1.0` | v1.121.0 (tuned at v1.122.0, v1.124.0 to v1.126.0 and v1.128.0) | `:315` | `Feed/version-5.8.7.3.3.3-docs.md` | `New`, `PreviewRow`, and the timing and geometry constants | LibKa0sSkinTester, LootHistory |
| `LibKa0s-TooltipBlock-1.0` | v1.123.0 | `:237-239` | `TooltipBlock/version-1-docs.md` | `NewBlock`, `HookType`, `UnhookType`, `Writable`, `ItemID`, `ShownItemID`, `CurrencyID`, `IsComparison`, `LeftLine`, `RightLine`, `NumLines`, `RULE_INSET`, `RULE_TEXTURE`, `RULE_TOKEN` | CharacterLedger, ItemSearch, LootHistory; +TradeCraft |
| `LibKa0s-Recipes-1.0` | v1.127.0 | `:48-50` | `Recipes/version-1.1.1-docs.md` | `Build`, `Get`, `ByReagent`, `ByMade`, `Count`, `GatherNode` | "none yet"; +LootHistory, TradeCraft |

**Notable members in majors that already existed**, grouped by major. Each is something a host
could otherwise hand-roll, so the prompt should name it.

| Major | Member or surface | Shipped | CHANGELOG |
|---|---|---|---|
| Options | `OptionsSwitch`: `shownWhen = { any = ... }` (AND form at v1.123.0) | v1.82.0 | `:1923`, `:2204` |
| Options | `OptionsMedia`: `Ka0sMedia_*` pickers (already in the prompt, `:797-803`) | v1.83.0 | `:1846` |
| Options | `OptionsIconChooser`: `O.IconChooser`, the lease and a stored pick | v1.123.0 | `:247` |
| Options | The `clients` gate in the Options registries | v1.92.0 | `:1276` area |
| Widgets | `W.ContextMenu` cascading rows (`submenu`, `radio`, `selected`) | v1.87.0 | `:1417` |
| Widgets | `W.Footer`, strip docking | v1.103.0 | `:933` |
| Widgets | `WidgetsHeader`: one header-mark strip with a settings mark; badge, crop and shown flag at v1.123.0; rest tint at v1.126.0 | v1.105.0 | `:804` |
| Widgets | Drag strip right-click opens what its gear opens | v1.111.0 | `:606` |
| Widgets | `WidgetsDragPlace` place spec, unlock anchor | v1.123.0 (secret-safe read at v1.124.1) | `:257` |
| Core | `CorePixel`: one physical pixel, `__WatchPixels`; public `Core.PixelSize` at v1.123.0 | v1.90.0 and v1.91.0 | `:1331`, `:1299` |
| Core | Host `skin` with `skinBands` in `ApplySkin` | v1.108.0 | `:675` |
| Compat | Client profiles and client helpers | v1.92.0 | `:1276` |
| Compat | Character identity | v1.94.0 | `:1235` |
| Compat | Container groups and bank readiness | v1.110.0 | `:623` |
| Slash, Launcher, Keybinds | The `clients` gate | v1.92.0 | `:1276` |
| DebugLog | Diagnostics sections (a new section per new major) | across releases | version blocks |
| Glow | Thickness and intensity (Feed key 5.8.7.3.3.3) | v1.128.0 | `:13` |
| testkit | Revisions 50 to 71; `Kit.run` `afterSuite` at revision 71 | v1.128.0 | `:13` |

### What v1.129.0 adds (planned in this run, not yet on the branch)

These come from `00_PLAN.md` (owner rulings) and the open issues. The branch has no commits past
`master` yet, so member names are the issues' proposals and may change in M3.

| Item | Surface | Source |
|---|---|---|
| #122 | New major **`LibKa0s-Export-1.0`**: a view declares its columns and row source, and one button plus a copy window offers CSV, TSV and Markdown or plain text. LootHistory adopts it on History, Insights, Timeline, Holdings and Farm, including the Details tabs and the sessions list | `00_PLAN.md:47`, issue #122 |
| #131 | Place spec `width = n \| fn`: the library floors `ApplyWidth` at it and sizes docked strips to it on a secret anchor (`WidgetsDragPlace.lua:345` today reads `measure(ext, "GetWidth")`) | issue #131 |
| #132 | Pixel watch `stopAt`, opt-in: `__WatchPixels(frame, stopAt)` (`CorePixel.lua:78`), plus a widget option such as `Footer(parent, { pixelStopAt = root })`. TradeCraft adopts `Widgets.Footer` on its docked tree | `00_PLAN.md:48`, issue #132 |
| #133 | Options row `tooltip` takes `string \| fun(): string?`, evaluated on each hover under `pcall` (`OptionsWidgets.lua:92` `tooltipBody`, `:492` `O.AttachTooltip`) | issue #133 |
| #127 | `O.TextRow` guarantees `ROW_VSPACER` below a note that sits on a host-drawn control (a `gapBelow`-style option or default) | issue #127 |

## Design

### Decision: one entry per major, not one section per release

Organize the new material **per major**, with one index table covering every registered major.
The existing per-release sections are kept as history.

Why not one section per release:

- **Volume.** v1.79.0 to v1.129.0 is fifty-one releases. More than half only tune an existing
  surface: Feed alone moved in six of them, Callout in five, ForeverDB in four. Fifty-one sections
  would bury the thirteen majors that matter.
- **The adopter's question is per surface.** An adopting session asks "is there a library thing for
  X, and must I stop hand-rolling it?" Per-release prose answers "what happened in November", which
  is the CHANGELOG's job.
- **It matches the source of truth.** `docs/api/` is versioned per major. A per-major row points at
  one folder, and its live document moves with the minor, so the prompt does not have to.
- **It can be gated.** "Every registered major has a row" is a one-loop test over `tests/majors.lua`.
  Nothing equivalent can check that "every release has a section".

The cost: a later reader loses "which release brought this". The **Since** column restores that,
and the CHANGELOG line it cites carries the detail.

### Shape of the change to `docs/adoption-prompt.md`

1. **Fix the framing (`:40-48`).** Retitle the task to "adopt LibKa0s: the five base majors, then
   whatever this addon needs from the other twenty-five". Keep the five-module walk as the core
   procedure, which is still correct for a first adoption. Add one sentence pointing to the index
   below for the rest. Leave the historical roster at `:1-20` alone, but add one line: "the roster
   below records the 2026-08 adoption wave; current consumers are `docs/releasing.md`'s Consumers
   table".

2. **Add a new section above `### New since v1.78.0`: `### Every major, and when to reach for it`.**
   It is one Markdown table between two HTML comment markers, so a test can parse it without
   depending on wording:

   ```markdown
   <!-- majors-index:start -->
   | Major | Since | Contract | Reach for it when | Do not hand-roll | Clients |
   |---|---|---|---|---|---|
   | `LibKa0s-Toast-1.0` | v1.79.0 | [`api/Toast/`](api/Toast/) | an alert toast or a stacked toast run | a toast frame, its queue, its slide | both |
   ...
   <!-- majors-index:end -->
   ```

   Column contract:
   - **Major**: the exact `major` string from `tests/majors.lua`, in backticks. There is exactly one
     row per registered major (thirty at v1.128.0, thirty-one with Export).
   - **Since**: the release tag that first shipped the major. For majors older than v1.24.0, use the
     first tag that registered them, or `v1.0.0` for the original five.
   - **Contract**: a relative link to the **folder** `api/<Major>/`, never to a version file. The
     live document is the highest key in that folder, which is the rule `test_prose.lua`'s
     `liveApiDocs()` already applies. A minor bump therefore never forces a prompt edit.
   - **Reach for it when**: one clause, written as the host's need.
   - **Do not hand-roll**: what a host must delete or must not write once the major is vendored.
     Write `-` where the major is opt-in with no host duplicate known.
   - **Clients**: `both`, `Retail`, or `Forever`, with the behavior on the other client in a few
     words.

3. **Under the table, add one short subsection per post-v1.78.0 major (thirteen, fourteen with
   Export).** Each runs 4 to 8 lines and follows the v1.75.0 section's "Do not hand-roll" voice: the
   setup-file seam it expects (`core/<Major>Setup.lua`, published as `NS.<X>`), the degradation-stub
   members `Kit.assertSurfaceParity` will demand, the icon declarations it draws (for the
   `LibKa0s icons:` line), and any taint, secret or client caveat. These are the contents:

   | Major | Clients | Do not hand-roll | Seam and caveats |
   |---|---|---|---|
   | Toast | both | a private toast frame, queue or stack | `New(opts)`; stacking via `STACK_GAP`; skin-owned colors |
   | Charts | both | a bar, stacked-segment or strip chart, or a chart tooltip | `New`; `RangeScale`, `StackSegments`; LineChart stays in Widgets |
   | IconBrowser | both | an icon picker window, macro-icon enumeration, glyph table | `New`, `Lease`; pairs with `O.IconChooser` (Options, v1.123.0) |
   | Role | both: spec API on Retail, talent groups on Forever | a spec-to-role map per client | pure reader with no state; `SetOverride` for a player override |
   | Callout | both | a countdown or call-out text frame, its voice packs, its settings tab | `New`; the one-tab settings section on the host's write route (v1.98.0); `MigrateGlow` for stored glows |
   | WaypointArrow | both | a waypoint arrow, its distance and facing math, its menu | `New`, `SettingsRows`; art ships in the payload under `media/waypoint/` |
   | Tooltip | both | a place-beside, place-or-attach or launcher-placement wrapper (twelve addons had one, LibKa0s#124) | `PlaceOr`, `FollowGrowth`, `HideFor`, `ShowLines`; secret-safe owner reads |
   | TooltipBlock | both | a `TooltipDataProcessor` post-call writer into Blizzard's tooltip | `HookType`, `NewBlock`, `Writable`; reads only `data.id` and `data.hyperlink`, never line text; secrets never compared (`TooltipBlock/version-1-docs.md:62-63`) |
   | ForeverDB | Forever data; `Available()` false elsewhere | a private Forever item, NPC, quest, object or vendor table | lazy; `LoadFull` is never called by a lookup; `Status().sources` says base or full |
   | Verdict | both, via `opts.client` (`"retail"` or `"forever"`) | an upgrade or equippability engine, class data, tier tokens | `New(opts)`; settings section; the off-spec pass runs on Forever only (`Verdict/...-docs.md:129-131`) |
   | Feed | both | a toast feed: queue, merge, drag, exit animation, preview row | `New`, `PreviewRow`; number readers check for a secret before comparing (v1.124.1) |
   | Recipes | Forever (`Build()` nil elsewhere) | a recipe-reagent table or gathering-node list | `Get`, `ByReagent`, `ByMade`, `GatherNode`; generated data, loaded after ForeverDB |
   | Export (v1.129.0) | both | a per-view CSV export, a copy window wired by hand | the view declares columns and a row source; the library owns formats and the window. Filled in at release from the M3 contract |

4. **Add `### Members since v1.78.0 in majors you already wired`.** This is the second table above,
   minus the CHANGELOG column, with the live-document folder in its place. Each row says what host
   code it replaces. Two rows carry required wording:
   - **Core.PixelSize**: "read the public name, not `__PixelSize`".
   - **WidgetsDragPlace**: "never compare a secret width; with v1.129.0, pass `place.width`".

5. **Release-time instruction (an addition to `docs/releasing.md` step 3, `:43`).** "A new major is
   also a row in `docs/adoption-prompt.md`'s majors index, and a subsection under it. A new public
   member a host could otherwise hand-roll is a row in its *Members since* table." The new test
   enforces the first half. The second half stays a reviewer's call.

6. **Retire "New since v1.78.0" as a heading.** Fold its two paragraphs (Skin, media pickers) into
   the Skin row's subsection and the members table, and rename the old per-release sections to
   `### History: what v1.75.0 required` and `### History: what v1.24.0 introduced`. Keep their text
   verbatim. They still state live rules ("do not hand-roll a glow mapping"), so do not delete them.
   Their rules are also linked from the index's Glow and Sim rows.

7. **Thinly-consumed block (`:891-984`).** Do not refresh its counts by hand. Re-stamp them from the
   census #129 regenerates, or replace the stamped counts with "see `api/CONSUMERS.md`" if #129 does
   not land in this run. Either way, drop the "as of v1.67.0" and "At v1.75.0" figures as live claims.

8. **Step 12 and the convergence paragraph: the owner's decline ruling.**
   - `:479-489` becomes: record each **adoption that landed** or **work accepted for later** as a
     GitHub issue (unchanged labels: `state:done`, `state:triaged`, plus `severity:`). **Do not file
     a decline as a GitHub issue.** Write it as one row in the run's declines register instead, with
     columns *Addon*, *Library surface (major, member)*, *Why declined*, *Evidence (file:line)* and
     *Run item*. That is the shape `DECLINES.md` already uses. Outside a Ka0sAddonsCommonTasks run,
     the register is the addon's own revendor bundle (`docs/revendor/<date>-v<tag>/`, a
     `DECLINES.md` beside its decisions file). The owner reviews the register later. Re-opening a
     decline means adopting the surface.
   - `:520-526`: "as a GitHub issue on the addon's repo, or in its CHANGELOG" becomes "as a row in
     the declines register (see step 12), or in its CHANGELOG".
   - Keep the historical `LIBKA0S-NN` citations in the roster and the module-order table. They are
     records of how earlier hosts recorded decisions and stay valid evidence.
   - Open question for the owner: is the ruling run-scoped or standing? The relayed request reads as
     standing ("any adoption decline"). This design writes it as standing, and M3 should confirm
     before committing.

### Behavior on both clients

Docs only, so no runtime change. The **Clients** column is the substantive part. It must say how
each major behaves on the client it was not built for:

- ForeverDB and Recipes answer nil or false on Retail, and never raise.
- Role and Verdict branch per client.
- Every other major is client-neutral, apart from the Options, Slash, Launcher and Keybinds `clients`
  gates (v1.92.0).

Read each cell from the live document, not from this note.

### Secret-value and taint safety

No code changes in this item. The prompt must still carry the contracts the new majors depend on,
because an adopting session copies whatever the prompt models:

- **TooltipBlock** reads only `data.id` and `data.hyperlink` and never compares a possibly secret
  value.
- **Tooltip** checks `issecretvalue` bare at call time (`Tooltip/version-2-docs.md:142`).
- **Feed and WidgetsDragPlace** ask whether a value is secret before any numeric comparison
  (v1.124.1, `tests/test_secret_first.lua`).
- **Pixel watch** hooks `SetScale` on ancestors, including frames the host does not own. Until
  v1.129.0's `stopAt`, a host grafting onto a Blizzard frame keeps a host-built edge (issue #132).

Each of these belongs as a single caveat line in its subsection. No new rule is invented here.

## Files to change

**LibKa0s** (all docs plus one test file, on `feat/2026-12-08-collection-sweep`):

| File | Change |
|---|---|
| `docs/adoption-prompt.md:1-20` | One pointer line to the Consumers table |
| `docs/adoption-prompt.md:40-48` | Retitle; "five base majors, then the index" |
| `docs/adoption-prompt.md:479-489` | Step 12: declines go to the declines register, not issues |
| `docs/adoption-prompt.md:520-526` | Convergence decline: register or CHANGELOG |
| `docs/adoption-prompt.md` before `:784` | New `### Every major, and when to reach for it` (marked table, 31 rows) plus 14 subsections |
| `docs/adoption-prompt.md` new | `### Members since v1.78.0 in majors you already wired` |
| `docs/adoption-prompt.md:784-889` | Fold "New since v1.78.0" in; rename the v1.75.0 and v1.24.0 sections to History |
| `docs/adoption-prompt.md:891-910` | Re-stamp or de-stamp counts per #129 |
| `docs/releasing.md:43` | Step 3: a new major adds an index row and a subsection |
| `tests/test_versioning.lua` after `:190` | Three new cases (see Tests) |
| `CHANGELOG.md` | v1.129.0 entry: Documentation line for LK-130 |
| `docs/test-cases.md` | Regenerated (`lua tests/run.lua --list`, release step 6) |
| `CLAUDE.md:581` | Doc-map row: add "the index of every major" |

**Adopting addons: none.** Nothing an addon vendors changes. The prompt is read from the LibKa0s
checkout at adoption time and never copied into `libs/`. No addon file needs an edit for this item.

**Outside LibKa0s (not this item's edit, listed so the run can route them):**
`../dev-copilot/commands/wow-revendor-libka0s.md:450`, `:466-504` still files declines as GitHub
issues. It is the path this run's M5 re-vendor actually uses, so the owner ruling has to reach it,
or the run lead overrides it in the M5 workflow prompt (see Dependencies).

## Tests

All three go in `tests/test_versioning.lua`, which already owns "every major" iteration over
`T.majors` (`:35`) and has `readFile` (`:19`).

1. **`versioning: the adoption prompt's majors index names every registered major`**
   - Read `docs/adoption-prompt.md` and slice it between the `majors-index` markers. Fail if a marker
     is missing.
   - Collect each backticked `LibKa0s-*-1.0` in the first column.
   - Assert that the set equals `{ m.major for m in majors }`. Collect every miss before failing,
     in both directions: a registered major with no row, and a row for no registered major.
   - The failure message names `docs/releasing.md` step 3.
2. **`versioning: every adoption-prompt index row links its major's api folder`**
   - For each row, assert the Contract cell's link is `api/<Folder>/`, using the suite's existing
     `apiFolder(m.major)`, and that the directory exists.
   - This catches a link to a superseded version file, which is the drift a per-file link would
     reintroduce.
3. **`versioning: every adoption-prompt index row's Since is a released tag`**
   - The Since cell matches `^v%d+%.%d+%.%d+$`.
   - It appears as a `## <tag>` heading in `CHANGELOG.md`, or is the release being cut, read from the
     same version source the version-stamp case uses.
   - This catches a typo, and a row added for a major that has not shipped.

Unchanged and still covering the file:
- `prose: US English over the text this repo writes and does not ship` (`tests/test_prose.lua`,
  `AUTHORED_FILES` at `:353-356`).
- The relative-link check, if the repo's doc-link case reads `docs/adoption-prompt.md`. M3 should
  confirm that and add the file if not.

Negative check, run by hand at M3 rather than gated:
`grep -n 'will-not-do' docs/adoption-prompt.md` returns only historical citations, and no
instruction to file a decline.

## Adopters and adoption steps

There is no code adopter. The "adopters" are the sessions that read the prompt:

1. **Future first-time adopters** (a new addon from `/dev-copilot:wow-new-addon`, or a roster addon
   not yet on a major). They read the index first and pick majors by "Reach for it when".
2. **This run's M5 re-vendor sessions** for the 21 roster addons. They read `docs/api/` through
   `/dev-copilot:wow-revendor-libka0s` rather than this prompt. Two things still apply to them:
   - The index gives them a single list of what each addon could be adopting, with "Do not
     hand-roll" as the candidate test.
   - The step 12 decline rule must match `DECLINES.md`.
3. **The release cutter.** Release step 3 now includes the index row. The new test 1 fails the gate
   if they forget.

Steps, in order, inside M3:

1. Land #129 (census) first, or decide to de-stamp the counts.
2. Write the index table and the thirteen post-v1.78.0 subsections against v1.128.0's live documents.
3. Add the three tests. They are red until the Export row exists, if Export registers in
   `tests/majors.lua` first. The table is written in the same commit as the Export major's
   registration, or immediately after.
4. When #122, #131, #132, #133 and #127 land, fill the Export row and subsection, and add the
   members rows (place `width`, `stopAt`, function `tooltip`, `TextRow` gap) from their final
   contracts.
5. Rewrite step 12 and `:520-526` per the owner ruling.
6. Run the gate: `lua tests/run.lua` and bounded `luacheck .` must both pass with zero warnings.
   **`docs/adoption-prompt.md` is CRLF** in LibKa0s: `git check-attr eol` answers `crlf`, and
   the file has 984 CR bytes over 984 lines. Every edit must keep CRLF, so the CR count after the
   edit equals the line count. Do not convert it to LF. `docs/test-cases.md` is CRLF too.

## Risks

- **Sequencing with the v1.129.0 majors.** Test 1 makes registering `LibKa0s-Export-1.0` without an
  index row a red gate. That is intended, but whoever builds #122 must know it. Mitigation: land
  LK-130 last among the v1.129.0 library items, or have the Export item add its own row.
- **Prose drift inside rows.** The test checks presence, links and Since, not the truth of "Do not
  hand-roll". A row can go stale the way the old sections did. Each row is one clause and points at
  the folder, which keeps the stale surface small.
- **Over-reach into history.** Rewriting the v1.75.0 and v1.24.0 sections could lose recorded
  lessons. Mitigation: rename only, with the text kept verbatim.
- **Decline-policy scope.** If the owner meant the ruling for this run only, a standing rewrite of
  step 12 overreaches. Mitigation: confirm before committing (open question above). The register
  shape works in both cases.
- **Consumer figures.** The Consumers column predates TradeCraft and the v1.124 to v1.128 adoptions.
  The index deliberately carries no consumer counts so it cannot repeat the stamped-count drift.
- **Line-number churn.** The prompt is 984 lines. Every `file:line` above is as of `e61a8c7c` and
  moves as soon as the first edit lands. Re-read before each edit.

## Dependencies on other items in this run

| Item | Relationship |
|---|---|
| **#122 Export** | Supplies the Export row and subsection; test 1 couples them (see Risks) |
| **#131 place width**, **#132 pixel `stopAt`**, **#133 function tooltip**, **#127 `TextRow` gap** | Supply rows in *Members since*; write after their contracts are final |
| **#129 consumer census** | Decides whether `:891-910` is re-stamped or de-stamped. The index avoids consumer counts either way |
| **#128 IconBrowser peel** | None, unless a peel changes the IconBrowser folder or major name (it should not) |
| **Owner decline ruling / `DECLINES.md`** | Step 12 rewrite must match `DECLINES.md`'s columns. Not filing an issue for this design's own declines follows the same rule |
| **dev-copilot `wow-revendor-libka0s`** (`commands/wow-revendor-libka0s.md:450`, `:466-504`) | Still files declines as GitHub issues. Out of scope here and in a repo this run does not list as edited. M5's workflow prompt must override it explicitly, and a follow-up change to the plugin should be raised with the owner. Recording the follow-up is itself a note, not a GitHub issue, under the ruling |
| **M5 re-vendor** | Consumes the index as its candidate list. Land LK-130 before the v1.129.0 tag so the tag carries it |
| **WowAddonStandards v2.128.0 (M4)** | None required. `open-evolutions.md:52` already says thirty majors |

## Effort

**M.** About 150 to 200 new lines of prose: a 31-row table, fourteen subsections and a members table.
Add three small test cases, a two-sentence release-step edit and the step 12 rewrite. Writing it
means reading thirteen live API documents. No runtime code changes. The Export row waits on #122's
contract.
