# LibKa0s#132: the pixel watch stops at a frame the host owns

**Issue:** [LibKa0s#132](https://github.com/tusharsaxena/LibKa0s/issues/132), "Pixel watch: stop at frames
the host addon does not own" (enhancement, `state:triaged`, `severity:medium`).
**Owner ruling (2026-12-08, 00_PLAN.md):** option 1, `stopAt`, opt-in. TradeCraft adopts `Widgets.Footer`
on its docked tree and retires its deviation row.
**Read at:** LibKa0s `e61a8c7c` (v1.128.0), TradeCraft `8457237`, PremadeGroupsFilterExtension (branch head).

## Problem

`Core.__WatchPixels(frame)` walks from `frame` up through up to 32 ancestors and calls
`hooksecurefunc(f, "SetScale", ...)` on each one it has not hooked before. A per-instance
`hooksecurefunc` writes a `SetScale` key onto that frame's table. So every pixel-true Widgets surface
(the Footer's hairline, a Dropdown's or SearchBox's edge, a LineChart, a Bar's lines, and Skin's
`P.pxWatch` edges) writes a key onto every frame above it, including Blizzard frames and other
addons' frames. A host that grafts a panel onto a frame it does not own cannot use those widgets
without writing onto that frame, which its taint and ownership rules forbid.

**The ruling's premise is out of date for TradeCraft. The run should know this before M3.**
- TradeCraft v0.2.0's M3 already retired the problem another way. The Recipe tree (the old "Mats
  tree") is now **always parented to UIParent**. Docked, it is only anchored to ProfessionsFrame's
  edge, and a 1x1 follower drives it (TradeCraft `docs/taint.md:26-30`).
- The tree's Footer is **already** the library `Widgets.Footer`, built through `NS.MakeFooter`
  (`modules/TreeChrome.lua:383-385`, `core/WidgetsSetup.lua:32-34`).
- The Documented deviations row against standalone-windows' footer rule (TC-07) is **already gone**.
  `docs/ARCHITECTURE.md`'s `## Documented deviations` has no footer row. This was verified by reading
  the whole table: its rows are skinning-§1/§9, Tooltip placement, frame-layering-§1 T1 and T4,
  library-stack-§7, options-ui-§16, skinning-§6 and localization-§1.
- The test the issue names (`tests/test_tree_view.lua`, "tree panel: panel never writes to
  ProfessionsFrame") no longer exists. Three tests pin the invariant now (see Tests).
- `docs/taint.md:46` says "LibKa0s#132 stays open as a library issue and gates nothing here".

What TradeCraft's adoption still means under this design: it opts its own windows in as pixel stops.
Its Footer's walk then ends at its own window, and it stops post-hooking `UIParent:SetScale`. It
stays safe if a window is ever re-parented under a Blizzard frame. The three ProfessionsFrame tests
stay green. There is no row to retire. M6 records the row as already retired, with the v0.2.0 M3
commit.

**A live case the issue did not name:** PremadeGroupsFilterExtension. Its panel is parented to
PremadeGroupsFilter's dialog, another addon's frame and a PVEFrame child
(`modules/Panel.lua:1129`). Its flat Dropdowns sit on the panel's body (`modules/Panel.lua:500`,
`:733`, through `flatDropdown` at `:407-417` and `NS.MakeDropdown` at `core/WidgetsSetup.lua:34-36`).
Each `W.Dropdown` runs `pixelEdged` → `__PixelBackdrop` → `__WatchPixels`, and the walk goes
body → panel → PGF's dialog → PVEFrame → UIParent. So today PGFE writes a `SetScale` key onto
**another addon's frame and onto PVEFrame**. That is the exact case the issue describes, and it is
shipping.

## Current code (file:line)

LibKa0s (`LibKa0s/`):
- `CorePixel.lua:21-28`: `PIXEL_MINOR = 2`, the multi-file guard paired on the shell's minor (Core shell
  is minor 20, `Core.lua:21`).
- `CorePixel.lua:43-45`: state: `__pxScales` (weak, hooked frame → last scale), `__pxBackdrops`,
  `__pxListeners`.
- `CorePixel.lua:66`: `__OnPixelScale(key, fn)`.
- `CorePixel.lua:68-74`: `pxChanged()`, which runs every live listener under pcall into `geterrorhandler`.
- `CorePixel.lua:78-97`: `__WatchPixels(frame)`. It hooks `UIParent:HookScript("OnSizeChanged")` once
  (`:79-83`), then walks and hooks `SetScale` on every un-hooked ancestor (`:85-96`, guard 32).
- `CorePixel.lua:153-169`: `__PixelBackdrop(frame)`, which calls `__WatchPixels(frame)` at `:165`.
- `Widgets.lua:113`: `MINOR = 31`. `Widgets.lua` is **999 lines**.
- `Widgets.lua:141-145`: `pixelEdged(f)` → `core.__PixelBackdrop(f)`. Used by SearchBox (`:391`), Dropdown
  (`WidgetsDropdown.lua:805`), the shared menu (`WidgetsDropdown.lua:646`) and Autocomplete
  (`WidgetsAutocomplete.lua:227`).
- `Widgets.lua:173-184`: `pixelLine(tex, holder, horizontal, n)`, which calls `core.__WatchPixels(holder)`
  at `:179-182`. Used by Footer (`:951`), the menu rule (`WidgetsDropdown.lua:339`) and Bar
  (`WidgetsBar.lua:292`).
- `Widgets.lua:938-980`: `lib.Footer(parent, opts)`. The hairline is `pixelLine(line, foot, true)` at
  `:951`, the footer's own `OnShow` re-lay is at `:975`, and `__checkOwner` is at `:978`. That walk
  only reads `Skin.painted` and writes no key.
- `WidgetsLineChart.lua:380-382`: the chart's own `__WatchPixels(c)`.
- `SkinPaintExtras.lua:613-619`: `P.pxWatch(target, h, ...)` → `c.__WatchPixels(h)`. It is reached from
  `P.pxEdge` (`:621-631`), FadeNineSlice (`:669`) and IconBorder (`SkinPaintControls.lua:845`).
  `S.Divider` on a texture (the owned Footer's hairline) only colors it and does not watch
  (`SkinPaintExtras.lua:274-288`).

TradeCraft:
- `core/WidgetsSetup.lua:32-47`: `NS.MakeFooter(parent)` → `NS.Widgets.Footer(parent, { owner = addonName })`
  (`:33`), with a bare-frame fallback.
- `modules/TreeChrome.lua:22-27`: the header comment says the watch reaches only window → UIParent.
  `:383-385`: `buildBottom`, which builds the Footer of every chrome window (the Recipe tree and the
  shopping window).
- `tests/test_tree_chrome.lua:505-521`: "tree chrome: the Footer's pixel watch never reaches
  ProfessionsFrame (TC-07 retired)". `:517-518` asserts that `UIParent` **carries** the `SetScale`
  post-hook.
- `tests/test_recipe_tree.lua:116`: "recipe tree: never writes to ProfessionsFrame".
- `tests/test_tree_reopen.lua:308`: "tree reopen: never writes to ProfessionsFrame and polls nothing".
- `docs/taint.md:38-47`, `docs/test-cases.md:390`, `docs/smoke-tests.md:178-179` (TREE-20, "stops at
  UIParent").
- `CLAUDE.md:48`: vendors LibKa0s v1.127.0.

PremadeGroupsFilterExtension:
- `modules/Panel.lua:1129` (panel parented to `dialog`), `:1137` (body), `:407-417`, `:500`, `:733`.
- `core/WidgetsSetup.lua:34-36`.
- `tests/wow_mock.lua:279`. The mock writes `SetScale` as a **key on every mock frame**, so a key-diff test
  cannot see the hook until the mock moves `SetScale` onto a shared method table.
- `CLAUDE.md:52`: vendors v1.124.1.

## Design

### Core: CorePixel minor 3 (Core shell stays minor 20; doc `docs/api/Core/version-20.3-docs.md`)

1. **`lib.__WatchPixels(frame, stopAt)`**, internal, with a new second argument.
   - `stopAt == nil` and no registered stop on the chain: today's walk, byte-for-byte the same
     behavior (the default).
   - Otherwise the walk is **bounded**. Before hooking anything, it walks the parent chain read-only
     (`GetParent` only, guard 32) to find the **bound**: the first frame `f` for which
     `f == stopAt or lib.__pxStops[f]` is true.
   - If a bound is found, the walk hooks `frame` … bound, **inclusive**, and nothing above it.
   - If `stopAt` is given but is not a frame on the chain and no registered stop is found, the walk
     **fails closed** and hooks `frame` alone. The host asked for a bound, and a foreign write is
     the one outcome the option exists to prevent. Writing to an unbounded chain silently would
     undo the opt-in.
   - The screen hook (`UIParent:HookScript("OnSizeChanged", pxChanged)`, `:79-83`) is made in
     **every** case. `HookScript` writes no Lua key on UIParent. It is the documented allowance
     already in every Ka0s taint doc, and it is what keeps the UI-scale and display-size re-lay
     alive under a stop.
   - Identity comparisons only (`==` on frame tables). No scale or geometry is read off a frame
     above the bound.
2. **`lib.__pxStops`**, weak-keyed `root → true`, `lib.__pxStops = lib.__pxStops or setmetatable({}, { __mode = "k" })`.
   It is shared across copies by being on the lib table, as `__pxScales` is.
3. **`Core.PixelStop(root)`**, public and new. It records `root` as a pixel stop for the life of the
   frame and answers `root` (a non-frame answers nil and records nothing). It is colon-safe, like
   `PixelSize`: `if root == lib then root = ... end`.
   - Every later walk that passes through `root` stops there, inclusive, whoever starts it: a Widgets
     surface built without the option, Skin's `P.pxWatch` repainting an owned edge on a skin switch,
     or a LineChart.
   - This closes the per-call hole in a bare `stopAt`. Without it, one widget built without the
     option, or one skin repaint, would walk past the stop and write the key anyway.
   - **Order matters:** register the root **before** building its children. A hook already made
     cannot be unmade (`hooksecurefunc` has no inverse), and the docs say so.
4. **`Core.RefreshPixels()`**, public and new. It runs `pxChanged()`, so every live listener runs once
   under the same pcall and error handler. It is the host's re-lay for a scale change above its
   stop that no hook sees, for example a third party calling `SomeBlizzardFrame:SetScale(x)` on an
   ancestor above the bound. That is cheap: the listeners compare the cached pixel size and re-lay
   only what moved (`pxRefresh` `:131-132`, `pxLineApply`).
5. **`lib.__PixelBackdrop(frame, stopAt)`** passes `stopAt` through to `__WatchPixels` (`:165`).
   Everything else is unchanged.

### Widgets minor 32 (doc `docs/api/Widgets/version-32....-docs.md`)

1. `pixelLine(tex, holder, horizontal, n, stopAt)` and `pixelEdged(f, stopAt)` pass `stopAt` through.
   They keep their existing feature detection, so a Core older than CorePixel minor 3 ignores the
   extra argument.
2. **`Footer(parent, opts)` gains `opts.pixelStopAt`** (a frame, normally the host's window, the
   Footer's `parent` or an ancestor of it):
   - When it is set and `core.PixelStop` exists: `core.PixelStop(opts.pixelStopAt)` first, then
     `pixelLine(line, foot, true, nil, opts.pixelStopAt)`.
   - The Footer's existing `OnShow` relay (`:975`) also re-sizes its own hairline
     (`pxLineApply(line, lib.__pxLines[line])`), **only when `pixelStopAt` is set**. A scale change
     above the stop is then picked up on the next show, with no hook above the stop.
   - Without the option, nothing changes: the same walk and the same `OnShow` body.
   - Under a Core without CorePixel minor 3 (`PixelStop` absent), the option is **refused safely**.
     The Footer draws its hairline as a texture line in UI units and does not watch at all, because
     the caller asked not to write above the stop and an old Core can only write all the way up. A
     one-UI-unit hairline (1 or 2 px) is a better degradation than a foreign write.
3. No per-widget option on Dropdown, SearchBox, LineChart or Bar. A host that hosts those under a
   foreign frame calls `Core.PixelStop(root)` once, before building, and the registry covers every
   surface and every skin edge under that root. This keeps `Widgets.lua` growth to a few lines (see
   Risks). Re-check trigger: a host needs different stops for siblings under one root.
4. Not changed: `__checkOwner`'s ancestor walk (read-only, writes no key) and the shared menu and
   autocomplete list (UIParent's).

### Behavior on both clients

- The same code path on Retail (Midnight) and WoW Forever, with no client branch. `hooksecurefunc`,
  `HookScript` and `GetParent` exist on both.
- Where `PixelUtil` is absent, `PixelSize` answers `n` (`CorePixel.lua:57-60`), so the line is `n` UI
  units and the watch is harmless. The stop logic is the same either way.
- UI-scale and display-size changes re-lay through UIParent's `OnSizeChanged` on both clients. This
  is the issue's acceptance item 2.

### Secret-value and taint safety

- **Fewer foreign writes, never more.** With a stop, no `SetScale` key is written on any frame above
  the bound, UIParent included. The only Blizzard-frame touch left is UIParent's `HookScript`,
  which is not a table write and is already allowed.
- **No new reads of non-owned frames.** The bound search calls only `GetParent`, which the walk already
  calls. `GetScale` is read only on frames up to the bound, which are host-owned frames.
- **Secret values.** No secret value reaches a comparison the design adds. `f == stopAt` and
  `__pxStops[f]` are table identity and table lookup. The existing `lib.__pxScales[self] == s` in
  the hook (`:90`) is untouched. Under a stop, it only runs on host-owned frames, whose `SetScale`
  argument the host itself supplies, so the exposure shrinks.
- **Taint.** `hooksecurefunc` keeps its caller's taint on a Blizzard frame's method today. Under a stop
  there is none on a Blizzard frame. `Core.PixelStop` writes only into the library's own weak
  table, never onto `root`.
- **Forbidden frames.** A forbidden ancestor above the bound is never touched. Hardening the default
  walk to stop at an `IsForbidden()` frame is out of scope: it would change the default, and the
  ruling keeps the default.

### Defaults

- `stopAt` nil, `__pxStops` empty, and `opts.pixelStopAt` nil: today's behavior, identical.
- Existing hosts see no change unless they opt in. This is acceptance item 3.

## Files to change

LibKa0s (v1.129.0):
- `LibKa0s/CorePixel.lua`:
  - `:21-23`: `PIXEL_MINOR = 3`, plus its minor line.
  - `:43-45`: add `__pxStops`.
  - `:76-97`: `__WatchPixels(frame, stopAt)`, with the bound search and the fail-closed rule.
  - New `lib.PixelStop` and `lib.RefreshPixels` after `:74`.
  - `:153` / `:165`: `__PixelBackdrop(frame, stopAt)`.
  - Header comment `:9-10`: the public members are now `PixelSize`, `PixelStop` and `RefreshPixels`.
- `LibKa0s/Widgets.lua`:
  - `:105-112`: the minor 32 line.
  - `:113`: `MINOR = 32`.
  - `:141-145`: `pixelEdged(f, stopAt)`.
  - `:173-184`: `pixelLine(..., stopAt)`.
  - `:938-980`: Footer `opts.pixelStopAt`, its doc block `:929-937`, and the gated hairline re-size in
    `relay`.
  - Header THE FOOTER section `:46`.
- `LibKa0s/SkinPaintExtras.lua:613-619`: no code change, because the registry stops its walk. Update the
  comment to say a registered stop bounds it.
- `docs/api/Core/version-20.3-docs.md`: new. It documents `PixelStop`, `RefreshPixels`, the
  order-of-registration rule and the fail-closed rule.
- `docs/api/Widgets/version-32.<per-file minors>-docs.md`: new, for `opts.pixelStopAt` and the
  old-Core refusal.
- `CHANGELOG.md` (the v1.129.0 entry) and root `CLAUDE.md` (the module minors table, if it lists
  them).
- `docs/api/CONSUMERS.md`: see #129.
- Tests: see below.

TradeCraft (after the M5 re-vendor to v1.129.0):
- `core/WidgetsSetup.lua:32-34`: `NS.MakeFooter(parent)` → `NS.Widgets.Footer(parent, { owner = addonName, pixelStopAt = parent })`.
  `parent` is always our own window (the tree and the shopping window). The degraded fallback
  (`:35-46`) is unchanged.
- `modules/TreeChrome.lua:22-27`: the header comment. The watch now ends at our window
  (`Core.PixelStop`), and the UIParent `SetScale` post-hook sentence goes. Keep the UIParent
  `OnSizeChanged` sentence.
- `tests/test_tree_chrome.lua:505-521`: the UIParent assertion at `:517-518` inverts (see Tests). The
  ProfessionsFrame assertions `:515-516`, `:519` are unchanged.
- `docs/taint.md:38-47`: rewrite. The walk is window only (inclusive stop). The one Blizzard touch is
  UIParent's `OnSizeChanged` `HookScript`. LibKa0s#132 has shipped (v1.129.0), so drop "stays open".
- `docs/test-cases.md:390` (plus the new case), `docs/testing.md:34` (test_tree_chrome's row),
  `docs/smoke-tests.md:178-179` (TREE-20: "stops at our window").
- `docs/ARCHITECTURE.md`: **no row to retire**, because it is already gone. If Taint Notes or the
  Documentation map cite #132 as open, update them. The provenance line `CLAUDE.md:48` rolls in the
  re-vendor commit.

PremadeGroupsFilterExtension (after the M5 re-vendor; the lead decides whether to adopt, see below):
- `modules/Panel.lua:1129-1137`: after `CreateFrame(... FRAME_NAME, dialog, ...)` and **before** `body`
  and any dropdown is built, `Core.PixelStop(f)`, feature-detected
  (`local Core = LibStub("LibKa0s-Core-1.0", true); if Core and Core.PixelStop then Core.PixelStop(f) end`).
- PGFE re-parents the panel to UIParent while alone (`:1119`) and back to the dialog while docked
  (`:1121` area). The registration is per frame and survives both, and so do the hooks already
  made on `f` and below.
- When the docked scale is applied (`:1121`, `f:SetScale(dockedScale(dialog))`), the panel's own
  `SetScale` hook fires `pxChanged`, so nothing else is needed. If the dialog's scale changes while
  docked, call `Core.RefreshPixels()` where the panel already re-reads the docked scale.
- `tests/wow_mock.lua:279`: move `SetScale` onto a shared method table (or `rawset` only via the
  library), so a key-diff test can see a per-instance hook.
- `docs/taint.md` (or the Taint Notes section that lists hooks): record the stop.

## Tests

LibKa0s: new `tests/test_core_pixel_watch.lua`, written **first** as characterization for case 1. Each
case is named.
1. `core pixel watch: with no stop the walk post-hooks the frame and every ancestor (unchanged)`
2. `core pixel watch: stopAt bounds the walk, inclusive; nothing above it gains a key`
3. `core pixel watch: stopAt == frame hooks the frame alone`
4. `core pixel watch: a stopAt not on the chain fails closed: only the watched frame is hooked`
5. `core pixel watch: PixelStop(root) bounds a later walk made with no stopAt (a widget, a skin repaint)`
6. `core pixel watch: PixelStop answers the root, refuses a non-frame, and takes a colon call`
7. `core pixel watch: a stop registered after a walk does not undo hooks already made`
8. `core pixel watch: the screen hook is made under a stop too, and writes no key on UIParent`
9. `core pixel watch: a UI scale change (UIParent OnSizeChanged) still reaches the listeners under a stop`
10. `core pixel watch: RefreshPixels runs every listener once and routes a listener's error to geterrorhandler`

LibKa0s: `tests/test_widgets_footer.lua`, new cases. A kit `fakePF` is a named Blizzard-shaped frame under
UIParent, and the host window is its child. This is acceptance item 1.
11. `Footer: without pixelStopAt the watch walks every ancestor, as before` (characterization, first)
12. `Footer: opts.pixelStopAt under a non-owned parent leaves that parent's keys unchanged`
13. `Footer: with pixelStopAt the hairline still re-sizes on a UI scale change` (acceptance item 2)
14. `Footer: with pixelStopAt the hairline re-sizes on the footer's show after a scale change above the stop`
15. `Footer: an owned footer with pixelStopAt writes nothing above the stop through a paint and a skin switch`
16. `Footer: pixelStopAt under a Core without PixelStop draws the hairline and watches nothing`

LibKa0s: `tests/test_widgets_pixel_edges.lua`, new cases.
17. `pixel edges: a Dropdown and a SearchBox under a registered stop write no key above it`
18. `pixel edges: under a non-flat skin an owned dropdown's holder edge stops at a registered stop`

TradeCraft:
- **Stay green, unchanged:** `recipe tree: never writes to ProfessionsFrame`
  (`tests/test_recipe_tree.lua:116`) and `tree reopen: never writes to ProfessionsFrame and polls
  nothing` (`tests/test_tree_reopen.lua:308`).
- **Stays green, one assertion rewritten:** `tree chrome: the Footer's pixel watch never reaches
  ProfessionsFrame (TC-07 retired)` (`tests/test_tree_chrome.lua:505`). `:515-516` and `:519` are
  unchanged. `:517-518` now asserts that our window is a registered stop (`Core.__pxStops[RT.Frame()]`)
  instead of asserting that UIParent carries the post-hook. Other watchers in that environment may
  or may not hook UIParent, so the test must not depend on it either way.
- **New:** `tree chrome: the Footer's pixel watch stops at our window (LibKa0s#132)`. It opens both
  placements and asserts that `rawget(UIParent, "SetScale")` is not written by the Footer's walk:
  snapshot UIParent's keys before building the chrome, then compare.
- **New:** `shopping window: the Footer's pixel watch stops at our window`.

PremadeGroupsFilterExtension (if adopted):
- `panel: no key is written on the PGF dialog or PVEFrame by the flat dropdowns' pixel watch`, after
  the mock fix.
- `panel: a docked scale change re-lays the dropdown edge`.

## Adopters and adoption steps

| Addon | Pixel-watched surface under a non-owned frame today | Adoption | Steps |
|---|---|---|---|
| TradeCraft | None. The windows are UIParent's (`docs/taint.md:26-30`). The Footer post-hooks `UIParent:SetScale` | **Adopt (owner ruling)**, hardening only | Re-vendor v1.129.0. `pixelStopAt = parent` in `NS.MakeFooter`. Rewrite the test line and add the two tests. Docs: taint, test-cases, testing, smoke TREE-20, TreeChrome header. Record in the bundle that the deviation row was already retired at v0.2.0 M3 |
| PremadeGroupsFilterExtension | **Yes.** Its Dropdowns post-hook `SetScale` on PremadeGroupsFilter's dialog (another addon's) and on PVEFrame (`modules/Panel.lua:1129`, `:500`, `:733`) | **Recommend adopt**, a clear-value candidate under the "lead decides" ruling | Re-vendor. `Core.PixelStop(f)` before the body is built. Fix the mock. Two tests. Taint doc |
| Every other roster addon | No evidence in this pass. Their pixel-watched widgets sit in UIParent-parented windows. OutfitterReborn's `OutfitterRebornSheetHolder` is PaperDollFrame's (`modules/Dock.lua:784`), but no pixel widget under it was found | None owed | Nothing to do. These are **not declines**: no frame above them is non-owned apart from UIParent |
| LibKa0s itself (DebugLogWindow, IconBrowser) | UIParent's windows | None | Nothing to do |

If a candidate adoption is declined (for example PGFE), it goes into `../DECLINES.md` as a row,
**not** a GitHub issue (owner ruling).

## Risks

1. **The ruling's premise is stale (high, process).** The tree footer is already `Widgets.Footer`, the
   row is already retired, and the named test was renamed. If M6 executes the ruling literally, it
   will look for a row that does not exist. M6 must treat TradeCraft as an opt-in hardening, and the
   lead should confirm with the owner that this is acceptable.
2. **`Widgets.lua` is 999 lines.** About 6 to 10 net lines (the minor line, the option, the gated
   re-size, the doc block) take it into the 1000-1500 band. That is on notice, not a breach, and
   only the watch list records it (layout-§1). It interacts with #128's peel work. Mitigation: keep
   the doc block terse, and put the gated re-size inside the existing `relay` closure.
3. **The order of registration.** A host that calls `PixelStop` after building children has already
   written the keys. Docs and test 7 pin this. PGFE must register at `:1130`, before `:1137`.
4. **Fail-closed surprise.** A host that passes a `stopAt` off the chain gets a watch on the frame
   alone. Its edge then misses an intermediate owned ancestor's `SetScale`, until the next show or
   `RefreshPixels`. That is the safe direction, and the doc says so.
5. **Missed re-lay above the stop.** A third party's `SetScale` on a non-owned ancestor is not seen
   until the next show, a UI-scale change or `RefreshPixels()`. That is acceptable: 1 px versus 2 px
   for a moment, never a write.
6. **Multi-copy skew.** An older Core copy loaded first, with CorePixel minor 2, wins nothing,
   because the guard re-runs a newer file. A newer Widgets on an older Core refuses the option and
   draws in UI units (Design, Widgets 2). That is covered by test 16.
7. **Mock blind spots.** PGFE's mock (`tests/wow_mock.lua:279`) puts `SetScale` on every instance, so a
   key-diff test passes vacuously until it is fixed. TradeCraft is not affected: its kit mock puts
   `SetScale` on the shared `COMMON` method table (`tests/_kit/mock_paint.lua:143`), so a
   per-instance hook shows up as a key.

## Dependencies on other items in this run

- **M3 LibKa0s v1.129.0 release.** This item ships in it (CorePixel minor 3, Widgets minor 32). The
  release gate (four suites, zero CCN > 15) covers it.
- **M5 re-vendor of v1.129.0 into all 21 addons.** TradeCraft (from v1.127.0) and PGFE (from v1.124.1)
  adopt after it, one commit per adoption, characterization test first.
- **#128 (peel IconBrowser.lua, test_media.lua):** the same layout-§1 watch-list concern. If #128's
  work touches the band disposition, add `Widgets.lua` to it.
- **#129 (consumer census) and #130 (adoption prompt):** list `Core.PixelStop`, `Core.RefreshPixels` and
  `Footer opts.pixelStopAt` with their adopters (TradeCraft, PGFE if adopted).
- **`DECLINES.md`:** the home for any declined adoption (PGFE if the lead declines it).
- No dependency on #122, #126, #127, #131 or #133.

## Effort

**M.** The library change is small: about 30 lines in `CorePixel.lua` and about 8 in `Widgets.lua`. The
work is in the 18 library tests, two API docs, the changelog, and two adopters with their test,
mock and doc ripple.
