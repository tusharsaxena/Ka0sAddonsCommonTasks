# LibKa0s reorder lists, VirtualBand and kept tabs (v1.138.0, master 180e53b7)

I only read code. Nothing was edited or run. Library paths are relative to `/mnt/d/Profile/Users/Tushar/Documents/GIT/LibKa0s`. The API doc is `docs/api/Widgets/version-35.4.8.19.3.8.9.9.8.2.3.1.1.1.1.1.1.1-docs.md` (called "Widgets doc" below).

**Issues.** #160, #161 and #162 are still **OPEN** on GitHub, even though v1.138.0 merged code for all three. Their bodies hold only the original asks:
- #161: KickCD's 25-row list costs about 18 ms per change and 16 ms per show; replace reads of `.dragging`.
- #162: variable-height VirtualList for Drop Watcher.
- #160: keep tabs across every switch, and draw a first visit above the fold with the rest stepped.

None of the three has comments.

---

## 1. The old ReorderList vs the new ReorderPool

### 1a. `W.ReorderList(opts)`: `LibKa0s/WidgetsReorder.lua`, minor 8, 860 lines

**Model.** One controller per *render* (`:689-693`). The host builds every row however it likes (AceGUI, raw frames) and registers each one with `list:AddRow(frame, spec)` (`:803-845`). It then names the line's container with `list:Finish(container)` (`:853`). It must call `list:Cancel()` before the next render (`:757-775`).

**API**
- `AddRow(frame, spec)` returns the handle, or nil when `spec.draggable == false`. The spec fields are:
  - `ghostText`, `ghostIcon`, `ghostIconColor`, `ghostTextColor`
  - `height`: only sizes the handle (`:833`) and the ghost (`:514`)
  - `parent`: the handle and box go on another frame (`:818`)
  - `dimmed`: a muted box
  - `draggable = false`
- `Finish(container)`, `Cancel()`, `IsDragging()` (minor 8, `:665-672`, `:779`). `list.dragging` stays as an internal alias.
- Opts: `stride` (default 30), `onMove`, `boundary`, `handleIcon`, `handleSize` (default `ROW_BOX.HANDLE_W` = 30), `handleInset`, `handleColor`, `handleHoverColor`, `handleTooltip`, `iconSize` (16), `rowBox` (default on), `rowBoxInset`, `lineColor`, `owner`, `panel`, `debug` (`:695-725`).

**Row shapes it supports**
- **Fixed height only, for dragging.** The drop target is pure arithmetic: `row.rows = floor((startY - y)/stride + 0.5)` (`:471`), clamped by `dropIndex` (`:231-241`). `spec.height` does not change that arithmetic.
  - With mixed heights, the insertion line still lands visually on a real row, because it is anchored to the target frame (`:429-435`).
  - But the *index* is wrong whenever the heights differ from `stride`.
- **Non-draggable rows.** `draggable=false` rows still count as indices and still take the line (`:794-797`). They are drop targets.
- **Section headings: not supported inside a draggable group.** A heading frame that is not registered still takes vertical space, so it shifts the arithmetic.
  - It works only when the clamp keeps drags away from it. ConsumableMaster's MacroBarSlots uses `boundary` to do this. Its 12 px AceGUI `Heading` rule sits between the shown and hidden groups, and hidden rows don't drag.
  - Otherwise the host splits the list into separate lists per section. CharacterLedger does this with `List.Begin{alongside=true}` (BoxList.lua: "a heading inside a list would break it", GAPS G-40).
- **Two groups at most.** `boundary` is one number, giving two groups (`:231-235`).
- **AceGUI widgets inside rows: yes.** That is the whole design (`:114-124`). The library parents only its own handle and box frames onto the host's frames, and takes them back on `Cancel`.

**Pooling.** Handles, boxes and insertion lines come from process-wide free lists (`handlePool`, `boxPool`, `linePool`, `:269-276`). They are reclaimed with "hide, unanchor, reparent to the attic" (`reclaim`, `:292-304`). Rows are *not* pooled: they are the host's and are rebuilt every render.

**Drag behaviour (shared with ReorderPool through `lib.__reorderEngine`, `:677-687`)**
- A press or drag start on the handle calls `beginDrag` (`:530-553`):
  - It records the cursor Y and fades the picked row to alpha 0.35.
  - It takes a 3 px insertion-line frame at the container's level + 20 (`:312-333`), gold `{1,.82,0,.9}` or the skin's `list.dropLine`.
  - It raises the **ghost**: one shared frame on UIParent at TOOLTIP strata, alpha 0.9, the row's width, height `row.height or stride`. It shows an 18 px icon at +8 and right-justified text, and is offset 14 px right of the cursor (`:175-213`, `:509-528`).
- The poll runs on the ghost's `OnUpdate`, never on the host's frame (`:200-204`).
- The drop fires on mouse-up or drag-stop, or on a poll that sees the button released after it was seen held (`:477-486`).
- `onMove(from,to)` fires only for a real move on a list that has not been cancelled (`:457-459`).
- There is **no autoscroll** while dragging. A drag cannot reach a row scrolled out of view.
- Skin: the `owner` palette tokens are `list.box*`, `handle.rest`, `text.accent`, `list.dropLine`, `list.ghostBg`, `list.ghostIcon` and `gtip.value`. They honour "Ignore settings panel" unless `panel=false` (`:88-105`).

**Row box.** `ROW_BOX` (`:157-164`): fill white 6% (dimmed 3%), a 1 *physical* px edge at 12% (dimmed 6%), and a 30 px handle gutter. It is drawn one frame level below the row (`:636-645`).

### 1b. `W.ReorderPool(parent, opts)`: `LibKa0s/WidgetsReorderPool.lua`, minor 1, 248 lines (#161)

**Model.** The list *owns its rows*. They are made once (`makeRow`, `:108-138`) with `CreateFrame(rowType)` on its own frame. That frame is anchored to `parent`'s TOPLEFT and TOPRIGHT (`:182-185`).
- Every repaint binds rows 1..count under pcall (`bindRow`, `:141-151`; `Refresh`, `:195-218`).
- The pool grows and never shrinks; rows past the count are hidden.
- It makes no frame on a repaint, and it repaints a box's colours only when they change (`:87-95`).

**API.**
- List members: `Refresh()`, `SetCount(n)`, `Cancel()` (keeps the rows), `IsDragging()`, `RowFor(i)`, `Height()`, `Stats()`, plus the fields `rl.frame` and `rl.frames` (`:161-162`).
- Opts: `bind` (required; it may answer AddRow's spec fields except `height` and `parent`), `stride` (30), `rowHeight` (default `stride`), `count` (number or function), `create`, `onMove`, `boundary` (number or function), `rowType`, plus every ReorderList option (`:154-160`).
- Its own frame's `OnHide` cancels a drag (`:243`).

**Row shapes it supports**
- **One height.** Rows sit at `y = -(slot-1)*stride` (`:112`). `Height() = (count-1)*stride + rowHeight` (`:188-191`). The drop arithmetic is the engine's stride arithmetic.
- `stride > rowHeight` gives a uniform gap (ConsumableMaster's 28 + 4 fits).
- **Headings: none.** There is no kind of row other than the data row. `draggable=false` only hides the handle (`:149`), so the row is still an index and a drop target. Groups: `boundary` only (two).
- **AceGUI widgets: not supported or documented.** The rows are plain library frames, and the host dresses them in `create` with raw fonts, textures and scripts. The library has no `release` or `destroy` hook and no way to hand back AceGUI widgets a host acquired in `create`.
  - The doc says it outright: "The rows are the library's, not the host framework's", and "No AceGUI widget type" (Widgets doc `:217-221`).
  - The migration guide (`:241`) lists the three reasons a site may stay on ReorderList: a row that cannot be one height; a row that must be an AceGUI widget the page's layout measures; a list that is not one contiguous stack in one frame.
- **Not virtual.** Every data row gets a frame, because the insertion line needs a frame to anchor to (`:26-27`).

**On a settings page.**
- The list sits on a fixed-height AceGUI `SimpleGroup.content`, and the host sets the group's height from `rl:Height()` (Widgets doc `:221`, migration step 5).
- AceGUI's `ReleaseChildren` hands that holder back to AceGUI's shared pool. So the host has to park the pool's frame off the holder before every render.
  - ConsumableMaster's StatPriority does this by hand (`settings/StatPriority.lua:518-551`, `:635-644`, `:733-766`: `ctx.kcmReorder`, `SetParent(attic())`).
  - The library has no `Park` or `Attach` method.

### 1c. Measured offline (`tests/perf_widgets.lua:73-150`; Widgets doc `:225`; mock frames, one machine)

| Scenario | Frames made | Binds | ms | Bytes |
|---|---|---|---|---|
| ReorderList render as consumers do it (Cancel, new controller, 25 bare host frames, AddRow each), **before any host widget** | 25 host frames | 0 | 4.6-6.2 | 1,124,679 |
| `reorderPool.open` (25 rows; create makes a label and a mark) | 76 (list frame + 25 × row, handle, box) | 25 | 13.6-17.0 | 2,416,472 |
| `reorderPool.repaint` | 0 | 25 | 0.12-0.13 | 3,848 |
| `reorderPool.move` (drop plus the host's onMove Refresh) | 0 | 25 | 0.15-0.16 | 5,032 |

- Ceilings: `RP_CEILINGS = { open = 2660000, repaint = 4250, move = 5550 }` (`:99`). The counts are held exact (`:144-150`).
- The pool's win is on the **repaint**: 0.13 ms against a full host rebuild. KickCD's real case measured about 18 ms per change on ReorderList, nearly all of it the host rebuilding about 9 AceGUI widgets per row (`WidgetsReorderPool.lua:7-10`).
- The pool's **open** is *not* cheaper on the mock. Most of its bytes are the pixel-exact box edges.

---

## 2. `W.VirtualBand(scroll, opts)`: `LibKa0s/WidgetsVirtualBand.lua`, minor 1, 496 lines (#162)

**What it is.** A band over the host's *own* `ScrollFrame` and its scroll child (`:19-45`), promoted from Drop Watcher's `WindowSpan`. Entries have **kinds**:
- `height` as a number or a function, or `measured = true` (the height is read after painting, from `bind`'s answer or the frame's height), or `spacer` (a height and no frame) (`:20-23`, `checkKind` `:326-338`).
- Per-kind hooks: `make` or `frameType`+`create`, `bind(frame,item,index,vb,y)`, `release`, `place`, `indent`. Plus a band-wide `hostOf(item)` that sends an entry to another anchor frame, used for Character Ledger's columns (`:176-186`).

**How it works**
- **Layout** (`layOut`, `:228-264`): one arithmetic pass that records `ys[i]` and `hs[i]` from `top`. A measured entry with no kept height is painted where it sits. Its height is kept under `keyOf(item)` until `SetItems`, `Refresh` or `Remeasure`. The content height is set unless `sizeContent=false`.
- **Draw** (`paintBand`, `:279-297`): only the entries crossing viewport ± overscan, where overscan is `VIRTUAL_BAND.OVERSCAN` = 120 or `opts.overscan`. The first one is found by binary search (`firstFrom`, `:267-275`). If a measured height changed, it does one more full pass (`fullPass`, `:300-311`).
- **Pools per kind** (`acquire`/`release`, `:130-160`). Every full pass releases every frame back to its pool and re-acquires. A given entry may therefore land on a different frame after a `Refresh`, so frame identity is not stable across passes.
- **Scroll watch.** `OnVerticalScroll` and `OnSizeChanged` are hooked. Scrolling inside the band draws nothing (`:490-494`).
- **No viewport height means paint everything** (`bandNow` returns nil,nil, `:114-119`). This is a non-virtual, pooled, mixed-height layout mode.
- **API:** `SetItems`, `Refresh`, `Redraw(force)`, `Remeasure(item)`, `Release`, `Place(i)` (gives top and height), `IndexAt(y)` (gives the entry at a content Y; this is exactly a mixed-height hit test), `FrameFor(i)`, `Band`, `Height`, `Count`, `ScrollTo(i)`, `Pool(kind)`, `Stats()` (`:386-488`).
- **Requirements:** `scroll` must have `GetVerticalScroll` (`checkArgs`, `:341-353`), and the content is the scroll child or `opts.content`. It paints nothing of its own: no skin, bar or box.

**Perf** (`tests/perf_widgets.lua:159-231`): 5,000 entries (a 24 px header every tenth, 18 px rows, one measured 140 px card) in a 400 px viewport.

| Scenario | Frames | Binds | ms | Bytes |
|---|---|---|---|---|
| open | 22 | 22 | 4.5-5.8 | 513,328 |
| scroll (20 periods) | 0 | 36 | 0.8-1.2 | 11,264 |
| refresh | 0 | 22 | 2.9-3.4 | 6,552 |
| every entry painted whole | 5,001 | 5,023 | 35.3-38.6 | 26 MB |

### Can ReorderPool sit on VirtualBand?

**What fits**
- `kinds` solves mixed heights.
- A heading kind solves headings: no `bind` handle, and it can be a spacer or a framed kind.
- `IndexAt(y)` and `Place(i)` give exactly the mixed-height drop target and line position that the stride arithmetic can't.
- `measured` covers wrapped-text rows like QuickComms' table.

**What doesn't fit as-is**
1. **Virtualization vs the drag.** The engine anchors the line to the target row's *frame* (`WidgetsReorder.lua:420-437`), and nothing autoscrolls during a drag. A virtual band has no frame for rows outside the band. Used *virtually*, the line would have to be placed by `Place()` arithmetic, and dragging past the viewport would need autoscroll. Both are new engine work.
2. **The settings-page host.** The band assumes it owns the whole scroll child from `top` and sets the content's height. On an AceGUI page the list is one widget among many inside AceGUI's scroll child, whose height AceGUI's layout owns. So in practice it would run in "no viewport" (paint-all) mode on a holder frame. That needs `viewport = function() return nil end`, `sizeContent = false` and `watch = false`, plus a fake object with `GetVerticalScroll`, because `checkArgs` insists on a ScrollFrame.
3. **Frame churn on Refresh.** `fullPass` releases and re-acquires every frame (`:300-311`). ReorderPool's per-slot drag record (`rec`, set once in `makeRow`, `WidgetsReorderPool.lua:132-134`) would have to be re-bound to the handle on every bind.

**Conclusion.** It is *possible* to build ReorderPool's mixed-height mode on the band's layout in paint-all mode. The cleaner path is to peel the band's layout core (kinds, per-kind pools, the `ys`/`hs` arrays, `firstFrom`, measured heights) into an internal helper that both files call. The alternative is to copy the roughly 60 lines of tops-and-heights arithmetic into ReorderPool. A fully virtual reorder list is a bigger job: line-by-arithmetic plus drag autoscroll.

---

## 3. Kept tabs: `opts.keep`, `O.KeepProbe`, `O.ViewSwitch` (`LibKa0s/OptionsTabbed.lua`, minor 5, #160)

**How keeping works**
- **Opt-in.** Keeping is on only with `opts.keep == true`, or a host tab's own `keep` (`keepable`, `:419-422`; contract at `:190-200`).
- **When a body is kept.** Under `O.ViewSwitch(ctx, fn)` or `O.ViewSwitch(nil, fn)` (`:745-760`), a `ClearScroll` detaches the on-screen body instead of releasing it (`O.__keepOnClear`, `:332-339`, called from `Options.lua:906`). It moves the body's widgets off `scroll.children` and hides their frames (`detach`, `:307-327`). Any `ClearScroll` *outside* a switch releases every kept body (`forget`).
- **The key** is page, `ctx.unit`, tab, disabled state and `opts.keepKey` (`bodyKey`, `:232-235`). A page keeps at most `KEPT_MAX` = 24 bodies, then evicts the oldest (`:264-267`, `:319-326`).
- **Re-show conditions** (`takeKept`, `:487-499`): the same scroll width; the same row shape (each row's path, type, label and skipRender; host tabs not keyed by a group get `rows = nil`, so this check is empty for them); no skin change if the body read skin tokens itself; and every `O.KeepProbe(ctx, fn)` answers what it did when drawn (`:345-348`; the IdList probe is built in, `:353-375`).
- **The re-show itself** (`reshow`, `:396-415`): the widgets are pushed back, the frames shown, AceGUI rows repainted after a skin change, **the body's recorded refreshers re-added and run once**, and one `DoLayout`. **The tab's `render` is not called.** `renderBody` returns at once (`:727-728`).
- **The record** (`runRecorded`, `:478-494`): only the `scroll.children` and `ctx.refreshers` added *synchronously while the tab's draw runs* belong to the body. `finishRecord` (`:508-522`) runs as soon as a host tab's `render` returns (`:731-733`).
  - A body that drew a secondary strip, or nothing, is not kept.
  - The library's own stepped first visit is held open until its last step (`finishJob`, `:612-620`). This applies only to *schema* tabs (`:524-551`). A host tab draws itself and gets no stepping.

### What blocks a page with a ReorderList controller and a host stepped fill (QuickComms' Groups, Pad and Dial pages)

Host code: `/mnt/d/Profile/Users/Tushar/Documents/GIT/QuickComms/settings/Editors.lua`. The recorded reasons are in its header (`:31-38`), at `core/WidgetsSetup.lua:165-178`, and in `docs/revendor/2026-12-22-v1.138.0/06_REVIEW_ADDENDUM.md:17`.

1. **Not opted in.** `Ed.Tabs` passes `{ tabs, rerender }` with no `keep` (`Editors.lua:754`). `Ed.RequestRefresh` runs `RefreshPanel` under `ViewSwitch` only for `Ed.keep[pageKey]` (`:130-131`). This is a one-line host change, but it is unsafe because of items 2 to 5.
2. **The ReorderList controller does not survive a switch.**
   - A tab click runs `rerender = Ed.redraw` inside `ViewSwitch` (`OptionsTabbed.lua:770-776`).
   - The host's `draw` calls `Ed.CancelReorder(pageKey)` **before** `ClearScroll` (`Editors.lua:776-779`). `Cancel` sets `dead = true` and reclaims *every handle and every row box* off the AceGUI row frames (`WidgetsReorder.lua:762-775`).
   - The detached body is therefore kept with no handles and no boxes. On re-show the host tab's `render` (`Ed.ReorderRows`) is not called, so no new controller is built. The player would see the rows with no box, no handle and no drag.
   - If the host *didn't* cancel, the next render would overwrite `Ed.reorders[pageKey]` and leave the old controller's handles and boxes on the kept AceGUI frames.
   - When OptionsTabbed later releases that body (eviction past 24, `forget` on a structural refresh, or a `takeKept` mismatch, `:212-213`, `:250-253`), `releaseBody` hands those frames to AceGUI's shared pool with library handles still on them. That is exactly the bug ReorderList's `Cancel` exists to prevent (`WidgetsReorder.lua:253-265`).
   - **The library has no hook that tells a host when a kept body is detached, re-shown or released.** `KeepProbe` only answers "still valid?".
3. **The host fill (`Ed.Fill`) escapes the record.**
   - `Ed.Fill` draws `FILL_FIRST` = 14 pieces synchronously, then 14 per frame through `QC:ScheduleTimer` (`Editors.lua:491-526`, `:517`, `:524`).
   - `finishRecord` runs as soon as `render` returns, so the kept body holds only the first 14 rows plus whatever chrome the tab drew synchronously.
   - Rows the timer appends later are outside `body.widgets`. On detach, `findRun` removes only the recorded run (`:298-303`, `:310-313`), and `ReleaseChildren` releases the late rows.
   - A re-shown Callouts list longer than 14 rows would be **truncated**, and its `LoadingState` would be left behind.
   - The library has no API for appending a later part to a recorded body, or for holding a record open until a host says "done".
4. **Live lines are not refreshers.** `Ed.Live` lines (`Editors.lua:146-154`) live in `ctx.qcLive`, which `draw` resets (`:780`). Examples are the What-it-sends texts, the active-now dots and the icon chooser's edge. A re-show runs only `body.refreshers`, so those lines would go stale. This is host-fixable: register them as refreshers as well.
5. **The band picker changes every tab.** The selected member is session state (`Ed.Selected`), not `ctx.unit`. Keeping would need:
   - `keepKey = function() return Ed.Selected(kind) end`;
   - `O.KeepProbe` over each tab's member list (callouts, groups, order), because host tabs get `rows = nil` and the shape check proves nothing.

   The library already supports this; only the host is missing it.

Blockers 2 and 3 are **library gaps**: there is no body lifecycle hook and no deferred-part recording. Blockers 1, 4 and 5 are host work against the API that already exists.

**What the player sees today on those pages.** Every tab click is a full rebuild: band, strip, then the tab.
- **Callouts** (Groups page), and the **Groups** tab on Pad and Dial: one row per entry, `ROW_H` 30 px, no gap (`RenderGrid gap=false`).
  - AceGUI Table columns: a 30 px handle gutter (the library handle is 30×30 with a 16 px `segment` art); the label (an 18 px framed icon, then the name, filling the width); a 24 px edit glyph cell (16 px art); a 24 px remove glyph cell; a 3 px pad (`Editors.lua:46-47`, `:359-363`, `:398-403`, `:552-608`).
  - Each row wears the row box: a 6% white fill and a 1 px 12% edge.
  - The first 14 rows land in the click's frame and the rest 14 per frame, with a LibKa0s "loading" line under the last row drawn.
- **What it sends** table (Groups page): for each block, an AceGUI section heading; then a gold column-header line (name cell 220 px, the text cell takes the rest, 8 px side pads, 12 px gap, not boxed); then one boxed row per callout. The row is at least 30 px tall, growing with the wrapped text plus 6 px above and below. These rows have no handles: `draggable=false` rows on a ReorderList used only for its boxes (`:614-626`, `:686-748`).

### The other sites that stayed on ReorderList, as the player sees them
- **ConsumableMaster Category priority** (`settings/Category.lua:59-67`, `:805-843`, `:894-908`, `:942-948`): each row is a 28 px box with a 4 px spacer (stride 32).
  - Contents: the 30 px handle slot, the KCMItemRow (an AceGUI widget with the item icon, name and live item tooltip), the info "score" button, and a 22 px remove button.
  - 8 rows are drawn in the click's frame, then 3 per frame through LibKa0s-Stepper.
  - **CategoryComposite**: the same row plus an "In macro" checkbox, in two separate combat-section lists.
  - **CategoryPoison**: the same row plus the checkbox.
- **ConsumableMaster MacroBarSlots** (Buttons tab, `settings/MacroBarSlots.lua:27-66`, `:71-72`, `:329-356`): shown slots are 28 px rows with a 4 px gap and a handle. Then a 12 px AceGUI `Heading` rule. Then the hidden slots, dimmed with no handle, with `boundary` = the shown count. Its rows are *already raw pooled frames*.
- **CharacterLedger BoxList** (`settings/BoxList.lua:1-33`, `:37-41`, `:170-190`): 28 px boxes with a 4 px gap.
  - Contents: a 30 px handle gutter, or an 8 px lead when the list doesn't reorder; then the custom `CharacterLedgerListLabel` AceGUI widget (18 px icon and centred name); then 32 px AceGUI Icon action marks (16 px art, skin-tinted).
  - The Rows page has unboxed `List.Header` lines (a section heading or column captions) between rows of one list.
  - Only Block order drags.

---

## 4. Minimal library extensions

Three things are needed: (a) mixed-height rows, (b) headings that can't be dragged, and (c) rows holding real widgets, all pooled and draggable.

### E1. The drag engine accepts a list's own drop geometry: `WidgetsReorder.lua` 8 → 9 (about 30-40 lines)
- In `trackDrag` (`:462-487`): when `list.__dropAt` exists, compute the target from the cursor's offset in the list (`to = list:__dropAt(row, dyPx)`, a hit test by tops) instead of `floor(dy/stride + .5)`.
- In `dropIndex` (`:231-241`): when `list.__clamp(from, to)` exists, use it instead of the single `boundary`. This allows N sections, and skipping a non-droppable row by snapping to the nearest droppable row in the same section.
- The ghost already uses `row.height` (`:514`). No change for ReorderList consumers, because both hooks are absent there.
- Optional, in the same minor: publish a public `W.RowBox(parent, opts)` and `W.ReleaseRowBox(box)` built on the existing `newBox`, `placeBox` and `paintRowBox`. QuickComms' TableRows and CharacterLedger's non-reordering lists could then drop the "a ReorderList only for its boxes" controller. About 20 lines.

### E2. ReorderPool kinds, variable heights, headings and a release path: `WidgetsReorderPool.lua` 1 → 2 (about 180-230 lines, file to about 450-480 lines, under the 1500 cap)
- **(a) Mixed heights.**
  - `opts.height = number|fn(index, rl)` per row, or a kind's height, or `measured` (bind answers the height).
  - `Refresh` binds first, then lays out cumulative tops and anchors each row at `-top[i]`.
  - `Height()` becomes the sum of the heights.
  - `__dropAt` becomes a binary search over the tops (VirtualBand's `firstFrom`). Reuse the band's layout core through a shared internal helper rather than copying it.
- **(b) Headings.**
  - `opts.kinds` and `kindOf(index)`, each kind with its own `create`, `bind`, height and pool, following VirtualBand's kind model.
  - A kind flagged `fixed = true` (heading or rule) gets no handle, optionally no box, is **not a drop target**, and **splits sections**: `__clamp` keeps a drag inside its section, which makes `boundary` the one-heading case.
  - `onMove(from, to)` reports data indices, with headings excluded. An `rl:DataIndex(i)` method maps between the two.
- **(c) Real widgets.**
  - `opts.release(row, rl)` and `rl:Release()` / `rl:Destroy()` let a host hand back widgets it acquired in `create`, including AceGUI widgets held for the life of the row and parented by frame only, so they are not children of the page's scroll and `ReleaseChildren` never touches them.
  - `rl:Attach(parent)` and `rl:Park()` move the list frame between a page's holder and the attic. This promotes ConsumableMaster StatPriority's hand-rolled `SetParent(attic())` dance.
  - `opts.restyle(row, rl)` runs when the owner's skin changes, so host widgets repaint. `restyle()` already re-reads the palette on every Refresh (`:78-83`).
  - Under this option the page's Flow layout no longer measures the row; the row's height comes from its kind. That is the real trade (see options below).
- **Optional (d): stepped first build.** `opts.firstRows` and `opts.step` build K rows now and the rest through LibKa0s-Stepper (5 ms per step), with drops clamped to the rows built so far. This removes QuickComms' "a pool builds every row in one Refresh" objection (`core/WidgetsSetup.lua:173-175`) and ConsumableMaster's Stepper.

### E3. Keep lifecycle for host-owned objects: `OptionsTabbed.lua` 5 → 6 (about 50-70 lines; file 855 → about 920)
- **Release, re-show and detach hooks.** Add `O.KeepOwn(ctx, { onDetach, onReshow, onRelease })`, recorded into the body like probes (`runRecorded`, `:478-494`):
  - `releaseBody` (`:237-241`) and the off-scroll release paths call `onRelease`;
  - `detach` calls `onDetach`;
  - `reshow` calls `onReshow`.
  - Effect: a ReorderList controller (or a pool's Attach/Park) can live with its body and be cancelled only when the body is really released. This closes blocker 2 with no row rewrite.
- **Deferred parts.** `O.KeepDefer(ctx)` returns `part(fn)` and `done()`:
  - `part` records the widgets and refreshers a host fill adds later into the open body;
  - the record is finished (and therefore keepable) only at `done()`;
  - a `ClearScroll` before `done()` releases it, as the library's own stepped job does (`:541-545`).
  - This closes blocker 3 for `Ed.Fill`, and for ConsumableMaster's Stepper if those pages are ever kept.

### Which files and minors move, and the cost
- **Widgets:** `WidgetsReorder` 8→9 and `WidgetsReorderPool` 1→2. The Widgets version key goes from `35.4.8.19.3.8.9.9.8.2.3.1.1.1.1.1.1.1` to `35.4.9.19.3.8.9.9.8.2.3.1.1.1.1.1.2.1`, with a new `docs/api/Widgets/version-…-docs.md`.
- **Options:** `OptionsTabbed` 5→6, so a new Options docs file.
- **Other:** `docs/api/CONSUMERS.md`, the CHANGELOG, and the library at v1.139.0.
- **Tests:** about 25-35 new cases across `tests/test_widgets_reorder_pool.lua` (currently 18 cases), the engine tests and the OptionsTabbed keep tests. 2-3 new perf scenarios: a mixed-height pool open and repaint, a heading-split drag, and a deferred keep.
- **Effort:** E1+E2 is about 250-300 lines of library code; E3 about 60. Both are one-milestone sized.

### Which extension each stayed site needs

| Site | Height | Headings | Widgets | Needs |
|---|---|---|---|---|
| ConsumableMaster Category, Composite, Poison | uniform 28 + 4 (pool can do this today) | Composite and Poison sections are separate lists already | KCMItemRow, score, remove, checkbox (AceGUI) | E2(c), plus (d) for its Stepper; or E3 alone to keep the current rows |
| ConsumableMaster MacroBarSlots | uniform | one 12 px rule plus a boundary | already raw pooled frames | **Possibly none:** two pools (shown and draggable, hidden and dimmed) with the AceGUI rule between them. Or E2(b) |
| CharacterLedger BoxList | uniform 28 + 4 | Rows page headers between rows (only Block order drags) | label widget plus AceGUI Icon marks | E2(b)+(c), or split per section (the existing `alongside` pattern) plus E2(c); E1's RowBox for the non-drag lists |
| QuickComms ReorderRows (Callouts, Groups) | uniform 30 | none | AceGUI Label and Icons, but nothing that is really a form control (could be raw textures, fontstrings and buttons in `create`) | E2(d) for the stepped first build; E3 to keep |
| QuickComms TableRows (What it sends) | mixed (wrapped text, at least 30 + 2×6) | section headings and column headers | labels only, no drag | E2(a)+(b) with a measured kind; or just E1's RowBox, plus E3 to keep |

### Options for (c), with trade-offs
1. **Host AceGUI widgets held by pool rows** (E2(c) hooks).
   - For: the smallest library change, and the existing custom widgets (KCMItemRow, CharacterLedger's label) are reused.
   - Against: the rows leave the page's Flow layout, so row height must be fixed per kind and the host anchors cells itself. The widgets live for the whole life of the page context. Skin repaint goes through `restyle` and `PaintAceTree`.
2. **Library-owned row controls.** A new file, for example `WidgetsRowControls.lua`: icon button, checkbox, label-with-icon and action mark, skinned by owner tokens and panel-scope aware. About 300-500 lines.
   - For: one look across the collection and no AceGUI pool hazard.
   - Against: the biggest job, and it changes how these rows look. CharacterLedger's recorded objection is "a new look, not the same one pooled".
3. **Don't pool; keep instead** (E3 only).
   - For: tab switches and refreshes re-show the existing AceGUI rows and controller, with no row rewrite.
   - Against: a first visit and every structural change (adding, removing or reordering, which is a structural refresh outside a switch) still rebuild at today's cost, and the 16 ms repaint after a drag isn't helped.
4. **A virtual reorder list on VirtualBand.** E2 plus placing the line by `Place()` arithmetic and drag autoscroll.
   - Only worth it for long lists. The longest shipped reorder list is 25 rows.
