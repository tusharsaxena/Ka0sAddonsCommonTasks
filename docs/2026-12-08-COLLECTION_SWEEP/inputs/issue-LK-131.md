# LK-131: place spec `width`, the floor `ApplyWidth` takes and the width docked strips get

Issue: [LibKa0s#131](https://github.com/tusharsaxena/LibKa0s/issues/131), "Place spec: add a width the library
floors ApplyWidth at". Labels: enhancement, `state:untriaged`, `severity:medium`. Open, no comments.
Source: AuraMaster `docs/revendor/2026-12-01-v1.124.0/03_DECISIONS.md:47-59` (PS-AM review, findings 1 and 2).
Read at LibKa0s `e61a8c7c` (v1.128.0) and AuraMaster `cd2c50e` (vendors v1.124.1).

## Problem

A `DragHandle` built with `spec.place` gets its width from the library, and the library reads that width
from the engine in two places:

1. The handle: `h:ApplyWidth(measure(ext, "GetWidth"))`, so `max(Measure(), extent width)`.
2. A strip docked `dock = "anchor"`: `measure(h, "GetWidth") or measure(ext, "GetWidth")`.

`measure` answers nil for a secret, a refused read or a non-finite value. Under an anchor on secret geometry
(an AuraMaster container attached to an engine frame) **every** frame the host builds there reads its size
as secret: the extent, the handle and the strip. So:

- the handle falls back to the label's natural width (no floor), not the block's span;
- the docked strip reads nil twice and is never sized: it shows at zero width.

AuraMaster works around both by overriding the extent's `GetWidth` with a Lua function that returns the
span from configuration (`extentWidth`). That fixes the handle and gives the strip the extent's span. One
case is still wrong. When the handle overhangs its block (a one-icon container whose label is wider than
the icon), the handle is `Measure()` wide but the test strip is only the block's span. That is because
the library cannot read back the width it just set on the handle.

Shaping a frame's method so the library reads what the host wants is fragile. The host should be able to
state the width.

## Current code (file:line)

LibKa0s (v1.128.0, `e61a8c7c`):

- `LibKa0s/WidgetsDragPlace.lua:21-30` is the place-spec header (`extent`, `grow`, `side`, `onDrop`,
  `snap`). It has no `width`.
- `LibKa0s/WidgetsDragPlace.lua:37-40` is THE WIDTH: `max(extent width, Measure())`. An extent that does
  not read gives the natural width.
- `LibKa0s/WidgetsDragPlace.lua:84-89` holds `PLACE_MINOR = 2`, paired on the shell minor.
- `LibKa0s/WidgetsDragPlace.lua:107-111` is `finite()`, which runs the secret test first.
  `:114-118` is `read()`, where a raising getter answers nil.
- `LibKa0s/WidgetsDragPlace.lua:237-242` is `measure()`, a pcall read that answers a finite, non-secret
  number or nil.
- `LibKa0s/WidgetsDragPlace.lua:327-337` is `placeOneStrip`. Line 329 is
  `local w = measure(h, "GetWidth") or measure(ext, "GetWidth")` and line 330 is `if w then s:SetWidth(w) end`.
- `LibKa0s/WidgetsDragPlace.lua:341-358` is `layout`. Line 345 is
  `if fit and type(h.ApplyWidth) == "function" then h:ApplyWidth(measure(ext, "GetWidth")) end`.
- `LibKa0s/WidgetsDragPlace.lua:489-505` is `attach`. It stores `h.__place = spec.place`, read live on
  every layout.
- `LibKa0s/WidgetsDragHandle.lua:791-803` is `dhShadowSizing`. The instance's `SetWidth`/`SetSize` clear
  `__fitted`.
- `LibKa0s/WidgetsDragHandle.lua:847-852` is `handle:ApplyWidth(minWidth)`:
  `w = max(Measure(), dhNumber(spec, minWidth, 0))`, then `SetWidth(w)`, then `__fitted` and
  `__fitFloor`. It returns `w` but does not remember it.
- `LibKa0s/WidgetsDragHandle.lua:333-336` is `dhNumber`. It uses `spec.number`, if given, else `tonumber`.
- `LibKa0s/WidgetsDragHandle.lua:990-991` is where the build attaches the place kit.
- `LibKa0s/Widgets.lua:783-800` is `DockTestStrip`. `dock = "anchor"` routes to the place kit
  (`:724-725` re-places through it).
- `docs/api/Widgets/version-31.4.7.18.3.8.8.7.4.2.2-docs.md:50-52` documents the place spec, and `:64` and
  `:389` document the anchor dock. `:1960` is `ApplyWidth`.
- `tests/test_widgets_draghandle_anchor.lua:87` pins the minors (DragPlace 2, DragHandle 18, Widgets 31).
  `:153-210` is the width cases, including the secret-extent case at `:196`. `:253-266` covers the
  strip's width matching the handle's.

AuraMaster (vendors v1.124.1). This is the workaround:

- `modules/Anchors.lua:763-766` is the place spec: `extent = function() return container.stripExtent end`
  and `grow`.
- `modules/Anchors.lua:1027-1031` is `stripSpan(container, cfg)`: the preview block's width, else
  `Anchors.RowSpan(cfg)`. This is the configuration value.
- `modules/Anchors.lua:1033-1037` is `extentWidth(self)`, which returns `self.span or 0`.
- `modules/Anchors.lua:1047-1056` is the "ITS WIDTH IS CONFIGURATION, NEVER READ BACK" comment.
- `modules/Anchors.lua:1062` is `ext.GetWidth = extentWidth`, the override. `:1079` is `ext.span = span`.
- `modules/Anchors.lua:1210-1213` is the test-strip block comment, which repeats the workaround's reason.
- `modules/Anchors.lua:696-701` is `canPlaceStrip()`, which gates on `WidgetsDragPlace >= 1`.
- `tests/test_anchors_place.lua:270-344` holds the secret-geometry width cases (`:302`, `:317`).
- `tests/test_anchors_teststrip.lua:188-222` is the edges-read-secret case. Line 221 asserts
  `width == i.stripExtent.span`.

## Design

### API

```lua
place = {
  extent = frame | function() -> frame,
  grow   = ...,
  side   = ...,
  width  = number | function() -> number,   -- NEW, WidgetsDragPlace minor 3
  onDrop = ..., snap = ...,
}
```

- **`width`** is optional, with a default of nil, which keeps today's behavior exactly. It is a plain
  number or a getter in UI units of the handle. The library reads it with `read()` on **every**
  placement (as it reads `extent` and `grow`), so a getter follows configuration changes without a
  rebuild. Rules:
  - A getter that raises answers nil (the existing `read()` contract).
  - The value is accepted only if `finite(v) and v >= 0`. `finite` asks `issecretvalue` first, so a secret
    from a getter is rejected without being compared. A rejected value counts as "no width given".
  - **It replaces the extent read; it does not combine with it.** When `width` is valid, the library does
    not call `ext:GetWidth()` for the floor. This is the point of the field: the host states the
    width, and nothing is read back from the engine. Without `width` (or with a rejected one), the extent
    read is used as now.

### Behavior

1. **Handle width** (`layout`, `WidgetsDragPlace.lua:345`):
   `floor = validWidth(p) or measure(ext, "GetWidth")`, then `h:ApplyWidth(floor)`. ApplyWidth's max rule
   still applies, so the handle is never narrower than its label and marks. Combat behavior is unchanged:
   with `fit == false` there is no ApplyWidth call.
2. **Remembered applied width** (`WidgetsDragHandle.lua:847-852`, DragHandle minor 19). `ApplyWidth`
   records `self.__appliedWidth = w` **after** its SetWidth. It computes `w` from plain numbers: `Measure()`
   through `dhNumber`, and the floor. The shadowed `SetWidth`/`SetSize` (`:791-803`) clear
   `__appliedWidth` along with `__fitted`, so a host that sizes the strip itself is never overruled by a
   stale value. `w` is not exposed as a new public method. It stays an internal field the place kit
   reads (a `handle:AppliedWidth()` accessor is optional; see Risks).
3. **Docked strip width** (`placeOneStrip`, `WidgetsDragPlace.lua:329`). The new order is:
   1. `measure(h, "GetWidth")`, the engine read, so plain geometry behaves exactly as today;
   2. then `h.__appliedWidth` if `finite`, the width the library last gave the handle;
   3. then `validWidth(p)`;
   4. then `measure(ext, "GetWidth")`.

   On a secret anchor, step 1 answers nil and step 2 gives the handle's true width, `max(Measure(), width)`.
   That fixes the overhang case, so the test strip matches the drag strip. When the handle has never been
   fitted (hidden at build, test mode on from login), step 2 is nil and step 3 gives the host's width. That
   fixes the zero-width strip with no extent override.
4. **Locked (handle hidden)**. The strip takes the handle's slot (unchanged), and its width follows the same
   order. AuraMaster's hidden-strip path already calls `handle:Place()` after `SetLabel`
   (`Anchors.lua:1300-1306`), so `__appliedWidth` is current.

### Both clients

- **Retail**: as above. `issecretvalue` exists, and `finite` rejects a secret `width` before any
  comparison.
- **Forever**: `issecretvalue` is absent. `finite` skips the secret test (`local secret = issecretvalue;
  if secret and ...`), so `width` is a plain number check. Forever frames do not read secret, so step 1
  answers there and the change has no effect unless a host passes `width`. In that case the floor comes
  from `width` rather than the extent, which is still correct.

### Secret-value and taint safety

- The library never compares, does arithmetic on, or concatenates a value from `width` before `finite`
  accepts it. `math.max` inside ApplyWidth gets only a `finite` floor or nil, which `dhNumber` turns into 0.
- `__appliedWidth` is the return of `math.max` over two plain numbers. If a host without `spec.number`
  had a secret `Measure()`, ApplyWidth would already raise today, before the record; this change does not
  widen that. It is still guarded with `finite` at the point of use.
- Taint: the handle and docked strips are the library's own non-protected frames. The change adds no
  SetWidth call in combat that is not already made today (`placeOneStrip` already sizes the strip on every
  layout; `layout(h, false)` still skips ApplyWidth in combat). The getter runs under `pcall` in insecure
  code and touches no protected API. It adds no hook, script or global.

### Versioning

- `WidgetsDragPlace.lua`: `PLACE_MINOR` 2 to **3**. Update the header's place-spec table and THE WIDTH
  paragraph.
- `WidgetsDragHandle.lua`: minor 18 to **19** (`__appliedWidth`, cleared by the shadow).
- `Widgets.lua`: unchanged (31). The shell pairing (`__placeShellMinor == lib.MINOR`) still holds.
- Composite doc version: `docs/api/Widgets/version-31.4.7.19.3.8.8.7.4.2.3-docs.md`, unless another item
  in this run also bumps a Widgets-family file (see Dependencies). In that case the string is composed once
  at release.

## Files to change

LibKa0s:

- `LibKa0s/WidgetsDragPlace.lua:21-30` (header table, adding the `width` row), `:37-40` (THE WIDTH, with
  the order and the secret-anchor case), `:84` (minor 3), and new `local function validWidth(p)` near
  `:279`.
  - `:329` (strip-width order).
  - `:345` (the floor).
- `LibKa0s/WidgetsDragHandle.lua` minor constant (18 to 19). `:791-803` (the shadow also clears
  `__appliedWidth`). `:847-852` (ApplyWidth records it) and its doc comment `:842-846`.
- `docs/api/Widgets/version-31.4.7.19.3.8.8.7.4.2.3-docs.md` (new; copy of the current doc, with a "What
  changed" section). The place-spec paragraph (from `:50-52`) becomes `{ extent, grow, side, width,
  onDrop, snap }` and states the floor and strip-width order. The anchor-dock row (`:389`) changes "as wide
  as the handle" to the strip-width order. `members-*.json` regenerated.
- `docs/api/README.md:382` marks the old row Superseded and adds a new **Current** row.
- `tests/test_widgets_draghandle_anchor.lua:87`: the minors pin becomes DragPlace 3, DragHandle 19,
  Widgets 31. The new cases are listed under Tests.
- `docs/test-cases.md:2828`: the minors line, plus the new case names.
- `CHANGELOG.md` and `README.md` for the v1.129.0 entry. The `docs/api/CONSUMERS.md` census, if #129
  re-stamps it in this run.

AuraMaster (adopting, on the M5 re-vendor of v1.129.0):

- `modules/Anchors.lua:763-766`: add
  `width = function() local c = container:Cfg(); return c and stripSpan(container, c) or nil end`.
  Alternatively, `function() return container.stripExtent and container.stripExtent.span end`, which
  reuses the value `placeExtent` already computed. The second is cheaper and has the same source of truth,
  so it is preferred.
- `modules/Anchors.lua:1033-1037`: delete `extentWidth`. At `:1062`, delete `ext.GetWidth = extentWidth`.
  Keep `ext.span` (`:1079`), which `width` and `tests/test_anchors_teststrip.lua:221` read.
- `modules/Anchors.lua:1047-1056`: rewrite the comment so the width reaches the library as `place.width`
  from configuration, and the library sizes the docked strip to the width it gave the handle.
- `modules/Anchors.lua:1210-1213`: the test-strip block comment says the same.
- `modules/Anchors.lua:696-701`: `canPlaceStrip` gates on `WidgetsDragPlace >= 3` and its comment names
  minor 3. An older copy that wins LibStub would ignore `width` and regress secret anchors silently.
  LibStub's newest-wins rule makes this unreachable while AuraMaster vendors v1.129.0, but the gate keeps
  the comment honest.
- `tests/test_anchors_place.lua:270-344`: re-pin the header comment. In `:302`, drop the assertion
  `inst.stripExtent:GetWidth() == 300` (the extent now answers the engine's read). Add the overhang case
  (see Tests).
- `tests/test_anchors_teststrip.lua:188-222`: comment only. Line 221 stays valid, because `span` is still
  set and is the width.
- `docs/midnight-quirks.md` has no change (its rule, compute layout from configuration, is now served by
  `place.width`). `docs/ARCHITECTURE.md` changes only if a Documentation-map or deviation row names
  `extentWidth`: grep at adoption.
- Do not edit `docs/revendor/2026-12-01-v1.124.0/03_DECISIONS.md`, which is frozen. The new re-vendor
  bundle's `03_DECISIONS.md` records the adoption and closes the "one limit" it named.

## Tests

LibKa0s, `tests/test_widgets_draghandle_anchor.lua` (new cases, width section after `:210`):

1. `anchor: WidgetsDragPlace is at minor 3, WidgetsDragHandle 19, Widgets 31` (re-pin of `:87`).
2. `anchor: place.width floors the width where the extent is narrower` (width 300, extent 40 wide; the
   handle is 300).
3. `anchor: place.width never makes the handle narrower than its label (max rule)` (width 10; the handle
   is `Measure()`).
4. `anchor: place.width replaces the extent read, which is never called` (the extent's `GetWidth` raises
   if called; Place succeeds and the width is `max(width, Measure())`).
5. `anchor: place.width as a getter is read on every placement` (the getter changes from 200 to 320; two
   `Place()` calls give two widths).
6. `anchor: a place.width getter that raises falls back to the extent` (as without `width`).
7. `anchor: a secret place.width is asked about before anything inspects it` (uses `asClient` at
   `:179-194`; the first inspection is `issecretvalue`, then it falls back to the extent).
8. `anchor: a negative or non-finite place.width is ignored` (-1, NaN, `math.huge`).
9. `anchor: on a secret anchor the docked strip takes the width the handle was given` (handle and
   extent `GetWidth` answer `Kit.secret`; `width` 300; the strip is 300).
10. `anchor: on a secret anchor a handle that overhangs gives the strip its own width` (width 20, label
    wider; the strip equals `h:Measure()`, not 20). This is the "one limit" case.
11. `anchor: a strip whose handle was never fitted takes place.width, never zero` (the handle is hidden at
    build, every read is secret, the strip is shown; the strip is the `width`).
12. `anchor: a host's own SetWidth after a fit drops the remembered width` (after `ApplyWidth`, the host
    calls `SetWidth(77)`; `__appliedWidth` is nil and secret reads fall through to `place.width`).
13. `anchor: in combat a placement keeps the last applied width for the strip` (`InCombatLockdown` is
    true; no ApplyWidth; the strip uses `__appliedWidth`).
14. `anchor: without place.width plain geometry is unchanged` (the regression guard: `:153`, `:159`, `:166`
    and `:253` stay green untouched).

AuraMaster:

- `tests/test_anchors_place.lua`: `place: on a secret anchor the drag strip spans its bar through
  place.width` (replaces `:302`'s extent assertion).
- `tests/test_anchors_place.lua`: `place: on a secret anchor a one-icon container's test strip matches
  its overhanging drag strip`. This is the case 03_DECISIONS `:57-59` left open. It is red before
  adoption, where the test strip is `RowSpan`.
- `tests/test_anchors_place.lua`: `place: the strip extent carries no GetWidth override` (asserts
  `rawget(inst.stripExtent, "GetWidth") == nil`).
- `tests/test_anchors_teststrip.lua:200` keeps passing unmodified (span still set).

## Adopters and adoption steps

Current `spec.place` hosts in the collection: AuraMaster, AbsorbTracker (`modules/Bar.lua:190`),
ConsumableMaster (`modules/MacroBar.lua:309`), KickCD (`modules/Castbar_Handle.lua:190`,
`modules/IconGrid_Handle.lua:223`), QuickComms (`modules/Pad.lua:372`), RangeMaster
(`modules/Anchors_Screen.lua:192`) and TradeCraft (`modules/MatsBar.lua:411`).

- **AuraMaster: adopt.** It is the only host on secret geometry and the only one carrying an extent
  override. The steps follow the order of `/dev-copilot:wow-revendor-libka0s`:
  1. Re-vendor v1.129.0.
  2. Write the overhang characterization test (red).
  3. Add `place.width` and raise the gate to 3.
  4. Delete `extentWidth` and the override, and fix the comments.
  5. Run luacheck and the harness (green).
  6. Make one commit.
  7. Add smoke rows: CONT-33 (centered strip) and the secret-anchor rows re-run on a one-icon container
     attached to an engine frame (the test strip matches the drag strip).
- **Every other host: no adoption needed.** Their extents are ordinary UIParent-tree frames whose width
  reads plainly. None overrides `GetWidth` (grep: no `GetWidth =` in those modules). Without `width`
  their behavior is byte-for-byte unchanged. Per the owner's mid-run ruling, the re-vendor's interview
  does **not** file a GitHub issue for any decline. Each decline is recorded as one row in
  `docs/2026-12-08-COLLECTION_SWEEP/DECLINES.md` (Addon | `LibKa0s-Widgets-1.0`, `place.width` | "extent
  reads plainly; no secret anchor" | the `place = {` line cited above | M5 item).

## Risks

- **Semantics of "replace" versus "max(width, extent)".** If a host passes `width` and expects the extent
  to still widen the strip, it gets the narrower one. This is mitigated by documenting the choice, and by
  AuraMaster being the only adopter, where `width` is the extent's span by construction.
- **Stale `__appliedWidth`.** A host that calls `ApplyWidth` with another floor outside the place kit
  (AuraMaster's capped `onRefit`, `Anchors.Refit`) updates it too, which is correct: the strip follows
  the handle's real width. The shadow clears it on a host `SetWidth`, which is also correct. The residual
  risk is a host that sets the width through an engine path bypassing the instance method; none exists in
  the collection.
- **Strip width order change.** Step 1 is still the engine read, so plain geometry is unchanged. The suite
  cases `:253` and `:280` guard it.
- **Doc-version composition.** Two Widgets-family minors move. If #132 also moves a Widgets-family file,
  the composite string and the `docs/api/README.md` row must be written once (see Dependencies).
- **An internal field across files.** `__appliedWidth` couples DragPlace to DragHandle. This is acceptable
  (the kit already reads `__fitted` and `__fitFloor` by the same idiom), but a `handle:AppliedWidth()`
  accessor would make the contract public. That should be decided at implementation; it adds a public
  member to document.

## Dependencies on other items in this run

- **M3 / LibKa0s v1.129.0 release**: lands in that release. No issue blocks it.
- **#132 (pixel watch: `stopAt`)**: may touch `Widgets.lua` or a Widgets-family file. If so, compose the
  `docs/api/Widgets/version-*.md` string and `members-*.json` once, for both changes.
- **#129 (consumer census)**: if `docs/api/CONSUMERS.md` is re-stamped this run, it lists AuraMaster as
  the `place.width` consumer.
- **M5 re-vendor**: AuraMaster's adoption happens there. The other place-spec hosts' declines go to
  `DECLINES.md`, not to issues.
- No WowAddonStandards change. preview-mode's *Where the strip sits* and the quirk rule are unchanged.

## Effort

**S.** Library: about 20 lines across two files, two minor bumps, 13 new cases plus one re-pin, and one
new api doc. AuraMaster: removes about 10 lines, adds 3, changes 3 tests.
