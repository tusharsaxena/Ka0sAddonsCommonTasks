# QuickComms: the editor reorder lists and keeping the Groups, Pad and Dial tabs (read-only survey)

This is a read-only survey of QuickComms `master` (clean, even with origin) against LibKa0s v1.138.0 (`180e53b7`). I read the code and ran nothing. Row counts marked "est." come from the shipped defaults, not from a run.

## 0. What the run left, and why

The review addendum (`docs/revendor/2026-12-22-v1.138.0/06_REVIEW_ADDENDUM.md`) left two things undone, and the reasons are spelled out in the code:

- **The lists stay on ReorderList.** The reasons are at `core/WidgetsSetup.lua:165-185`, `settings/Editors.lua:23-29` and `docs/ARCHITECTURE.md:88-94`.
  - `Ed.ReorderRows` rows are AceGUI widgets drawn by the host's stepped fill.
  - `Ed.TableRows` rows vary in height, sit between headings and none of them drags.
- **Groups, Pad and Dial are not kept.** The reasons are at `settings/Editors.lua:31-38` and in the addendum table:
  - every draw cancels the reorder controller and resets `ctx.qcLive`;
  - the band's picker changes what every tab draws;
  - `Ed.Fill` is the host's own fill, not the library's.
- **Only Auto-thank and General are kept** (`settings/AutoThank.lua:122,128`, `settings/Panel.lua:137`).
- **Owner sign-off on this is owed in the addendum.** Smoke IR-7 and IR-9 (`docs/smoke-tests.md:4018,4020`) assert today's behaviour: "lists unchanged" and "Groups, Pad and Dial still draw their tabs afresh".

### The two list sites

There are two sites, not three. `Ed.ReorderRows` serves three tabs; `Ed.TableRows` serves one.

| Site | Code | Used by |
|---|---|---|
| **Ed.ReorderRows** (drag list) | `settings/Editors.lua:552-608` | Groups → Callouts (`settings/Groups.lua:587-612`); Pad → Groups (`settings/Pads.lua:203-229`); Dial → Groups (`settings/Dials.lua:200-225`) |
| **Ed.TableRows** (boxed table, never drags) | `settings/Editors.lua:686-748`, row layout `:623-677` | Groups → What it sends (`settings/Groups.lua:646-666`) |

### Machinery both sites share

- **One controller per page.** `Ed.reorders[pageKey]` comes from `newReorder` (`Editors.lua:349-360`), with stride `Ed.ROW_H = 30`, the `segment` handle art and the tooltip "Drag to reorder".
- **Cancel before the clear.** `Ed.CancelReorder` (`:343-347`) runs at the top of every draw, before `ClearScroll` (`RegisterPage`'s `draw`, `:775-783`).
  - ReorderList's `Cancel` takes back every handle **and every row box** (`LibKa0s/WidgetsReorder.lua:762-776`).
  - That is why a kept body would come back without handles or boxes.
- **The stepped fill.** `Ed.Fill` (`:491-526`) draws `FILL_FIRST = 14` pieces in the frame that asked, then 14 more per frame on `QC:ScheduleTimer(…, 0)`, with a LibKa0s LoadingState ("Loading…") under the last row.
  - A token in `ctx.qcFill` stops the fill when the page redraws.
  - The page's OnHide runs `Ed.CutFill` (`:537-544`), which cuts the fill and forces a full redraw.

## 1. What the player sees today

### Groups page (`settings/Groups.lua`; layout described in `:1-31`)

**Band** (`:752-857`)
- One row, 44 px tall (`G.BAND_H = 44`, `:768`), built by `O.PageHeader{layout="Flow"}`.
- Group picker dropdown at 40% of the width. Nested groups are indented and a green dot marks an active group.
- New group button at 25%.
- "Preview while editing" checkbox at 35% (`G.BAND_WIDTHS`, `:769`).
- Picking a group calls `Ed.Select` then `Ed.RequestRefresh` (`:782-801`), so every built editor page gets one structural redraw on the next frame. The pick is refused in combat.
- The band is drawn again on every render, above the scroll. It is not part of a tab body.

**Tab strip:** General | Callouts | When | What it sends (`:865-876`).

**General tab** (`:488-515`)
- Schema rows with no headings: Name, "Enable this group".
- Icon chooser: an 18 px preview, Choose icon…, a clear mark and a colour swatch (`Ed.IconChooser`, live through `Ed.Live`).
- Parent group dropdown at half width; it is greyed out while the group holds groups.
- Buttons: Duplicate group, then Delete group….
- Restore built-in groups, with a gray explanation line.

**Callouts tab** (`:587-612`)
1. **Add callout** button across the row, ending 2 px short of the right edge (`G.EDGE_INSET`).
2. **Reuse callout** row: dropdown, a 6 px gap, then an Add button 120 px wide and 26 px tall, Add disabled until a pick.
3. The callout rows, one 30 px row each, no gap between rows (`RenderGrid` with `gap=false`):
   - 30 px handle gutter;
   - Label with an 18×18 icon: a game icon cropped and edged, a glyph tinted;
   - text: gold name, two spaces, the channel's short name in its chat colour, two spaces, then the text in subtle gray cut at 40 characters with "…" (`PREVIEW_CHARS = 40`, `:223`), followed by "+ ping …", "+ Mark {rt}" or "+ macro" parts (`calloutLabel`, `:327-345`);
   - an edit glyph (16 px art in a 24 px cell), then a remove glyph, then 3 px of padding (`Ed.RowColumns`, `:416-421`; constants `:367-370`).
   - Each row has the library's row box (6% white fill, 1 px 12% edge).
   - The drag ghost shows the callout's name.
   - The label is AceGUI's Label at `LABEL_W = 400`, with its text pinned to the cell's right edge (`textToCellEdge`). A long label can wrap inside a row whose height is fixed at 30 px.
4. With no callouts, the tab shows the line "No callouts in this group yet. Add one above."

**When tab** (`settings/Groups_When.lua:768-788`)
- Active-now line (live).
- Inherit when conditions checkbox.
- An optional "Uses X's conditions" line, then a hint line.
- One drawer per condition (`O.Drawer`). Which drawers are open is per group, in `State.whenOpen`.

**What it sends tab** (`:646-666`, table `Editors.lua:686-748`)
- Active-now line (live).
- Then for each block:
  - an optional section heading;
  - a gold column-header row "Callout | What it sends here", not boxed;
  - one boxed row per callout: the name cell is 220 px wide with its icon, the text cell takes the rest of the width; inner padding 8 px, 12 px between cells, 6 px above and below. The row's height is the taller cell plus 12, never under 30 (`Ed.LayoutTableRow`, `:640-656`). Text wraps, so row heights vary.
  - The text is live: a situation change re-reads each row and lays the page out again (`:735-746`).
- The boxes come from a ReorderList whose every row is `draggable=false` (`:691-697`). It uses the list only for the box.

### Pad page (`settings/Pads.lua`)

**Band:** `O.PageBanner` with a Pad picker and a New pad button (`:273-282`). A pick calls `Ed.Select` then `Ed.RequestRefresh`.

**Tab strip:** General | Groups | Layout | Window | Header | Section titles | Buttons | Icons (`:283-292`).

- **General** (`:170-201`): schema rows. While the pad is closed with its X, a hint line and a "Show this pad" button appear, so the tab's shape depends on the pad. Unlock/Lock all pads (text baked at draw) and Delete pad….
- **Groups** (`:203-229`):
  - "Show groups as" row;
  - "Add group" action dropdown at half width;
  - the line "Higher groups come first on the pad. Drag to reorder.";
  - one 30 px row per group: handle, the group's name plus the active dot, a remove glyph. No icon and no edit glyph.
- **Layout** (`:231-251`): schema rows plus `Ed.PositionRows`. The X and Y boxes and the Reset hook are closures that capture the pad id.
- **Window, Header, Section titles, Buttons, Icons** (`renderStyled`, `:253-260`): schema rows only. Each row resolves against `Ed.Selected("pad")` when written, so no closure captures the id.

### Dial page (`settings/Dials.lua`)

**Band:** `O.PageBanner` with a Dial picker and a New dial button (`:292-301`).

**Tab strip:** General | Groups | Layout and animation | Wheel | Paging | Text | Icons | Ring map (`:302-312`).

- **General:** rows, a gray keybinding line, Delete dial….
- **Groups:** the same as the Pad page's (`:200-225`).
- **Layout and animation:** rows with X and Y spliced into Position (`:242-268`); closures capture the dial id.
- **Wheel, Paging, Text, Icons:** `renderStyled`.
- **Ring map:** one multi-line TextRow, live through `Ed.Live` (`:270-279`).

### Row counts (est. from defaults)

| List | Typical | Maximum |
|---|---|---|
| Groups → Callouts | 4-11 per built-in set (Raid has 11, `defaults/BuiltIns_Raid.lua`); 5-15 for a user group | No cap in `Library.AddToGroup` or `MoveInGroup` (`modules/Library.lua:734,792`). Perf and smoke use 20+ (PL-7, perf `groupsCalloutsTab20`) |
| What it sends, largest | — | Alterac Valley: 4 own rows plus 19 objective children × 2, so 42 rows in 20 titled blocks. That is about 82 fill pieces (20 headings, 20 headers, 42 rows) (`defaults/BuiltIns_Battlegrounds.lua:303-328`). Other node battlegrounds are about 15-30 rows |
| Pad or Dial → Groups | About 20-25 on a fresh profile: 14 per-battleground sets, the generic BG set and about 12 others, less the library-only sets (`Focus`, `Lead`, and `Marks` when `placed=false`) | No cap. ReorderPool's own docs call 25 "the longest shipped" |

### Saved data

All of it lives in the profile, and Library is the only writer (`defaults/Profile.lua:36-43`):

- `groups[gid].callouts = { cid, … }`, an ordered array, moved by `Library.MoveInGroup`.
- `callouts[cid] = { name, text, channel, icon, iconColor, emote, ping, marker, worldMarker, macro, … }`.
- `pads[id].groups` and `dials[id].groups`: ordered gid arrays, moved by `Library.MoveGroupOnSurface`.
- The selection (`State.editing[kind]`) and the open drawers (`State.whenOpen`) are session state and are never saved.

A move writes once, then `LIBRARY_CHANGED` (no field) runs `Ed.RequestRefresh`: one structural redraw of every built editor page on the next frame (`Editors.lua:122-137`).

### Tests and smoke rows that pin today's behaviour

- **`tests/page_helpers.lua:222-241`** `P.reorderSpy()` wraps `W.ReorderList` and counts `AddRow` calls. `P.stepFill`, `P.glyph` and `userdata.qcGlyph` find AceGUI Icon widgets.
- **`tests/test_editors.lua`** covers glyph sizes and alignment, the `CancelReorder` counter (`:201-209`), the TableRows header and boxed rows (`:346-387`), and #161 (`.dragging` is never read; `MakeReorderList` answers `IsDragging`, `:514-540`).
- **Page tests:**
  - `tests/test_page_groups.lua`: Callouts drag, remove and reuse (`:220`), ghost text (`:1142-1156`), stepped fill and a redraw stopping it (`:1313-1346`), the hide cutting it (`:1386-1396`);
  - `tests/test_page_pads.lua:100-127`;
  - `tests/test_page_dials.lua:126-139`.
- **`tests/test_layout.lua:535-600`** has the kept-tab cases for Auto-thank and General only, with a comment that the editor pages are not kept.
- **`tests/perf.lua`** ceilings: `groupsCalloutsTab20` and `groupsCalloutsFillFrame` (`:412-413`), `groupsSendsFillFrame` (`:415`), `padPageTabGroups` and `dialPageTabGroups` (`:378,388`), all 68 widgets with the fill.
- **Smoke:**
  - EDIT-12 (remove glyphs, `:759`) and EDIT-25 (Callouts rows, `:930`);
  - PL-7, PL-8, PL-9 (stepped fill and drag while filling, `:3993-3995`);
  - IR-7, IR-8, IR-9 (`:4018-4020`);
  - the skin smoke rows that name the reorder lists' ghost and drop line (`:2356,2363`).

## 2. Library facts that decide the options

**ReorderPool** (`LibKa0s/WidgetsReorderPool.lua:153-248`; API doc `docs/api/Widgets/version-35.4.8.…1.1.1.1-docs.md:187-245`):

- `create(row)` runs once per row and `bind(row, index)` runs on every `Refresh`. There is **one `rowHeight`** for every row and one stride. Rows are library frames with no AceGUI. There is no stepping: `Refresh` binds every row in one frame. The pool never shrinks. `Cancel()` keeps the rows.
- Under AceGUI the list sits on a `SimpleGroup.content` whose height the host sets from `rl:Height()`.
- The library measured on mock frames: first build of 25 rows takes 13.6-17 ms; a repaint takes about 0.12 ms.
- The guide's rules for staying on ReorderList are rows that cannot share one height, rows that must be AceGUI widgets, or rows that are not one contiguous stack (`:247`).
- The adoption pattern to copy is ConsumableMaster's `settings/StatPriority.lua:630-800`:
  - one pool per page, kept on the ctx;
  - on each render, `cancelReorder` parks the pool's frame in an attic **before** the holder `SimpleGroup` returns to AceGUI's pool;
  - `statList` re-parents it onto the new holder and calls `Refresh`;
  - the holder's height comes from `Height()`.

**Kept bodies** (`LibKa0s/OptionsTabbed.lua`):

- Bodies are opt-in: `opts.keep`, a host tab's own `keep`, and `opts.keepKey` for the subject.
- A body's key is page, `ctx.unit`, tab, disabled state and keepKey; at most 24 bodies are kept (`:267`).
- A body is re-shown only when the width, the rows' shape and every `O.KeepProbe` match. On re-show its refreshers run once and **the scroll resets to the top** (`reshow`, `:395-415`).
- **Only widgets added while `renderHostTab` runs are recorded** (`runRecorded`, `:492-509`). Anything `Ed.Fill` adds on later frames is not part of the body.
- A tab click is a view switch (`selectTab`, `:769-783`). `ClearScroll` outside a switch lets every kept body go (`__keepOnClear`, `:332-339`).
- A released body just gets AceGUI `Release()` on its widgets (`releaseBody`). **The host gets no hook**, so anything the host parented onto those frames must be cleaned up from AceGUI's own `OnRelease`. `NS.SkinOnRelease` already chains that hook in this addon.

## 3. Problems a rewrite has to solve

1. **Handles and boxes disappear.** `Ed.CancelReorder` at the top of every draw takes back the handles and boxes of the body being kept, so a re-shown list has neither. Leaving the controller alive is worse: the handles ride AceGUI frames back into the shared pool when the library later releases the body.
2. **Live lines go stale.** `ctx.qcLive = {}` on every draw (`Editors.lua:780`) means `Ed.RefreshLive` (a situation change that leaves the active groups alone, `:152-171`) no longer reaches a re-shown body's live lines. They are in the body's `refreshers`, which re-show puts back into `ctx.refreshers`, but they are not in `qcLive`.
3. **Partial bodies.** `Ed.Fill` pieces after the first 14 are not recorded, so a kept Callouts or What it sends body would come back with only its first screen of rows.
4. **The picker and structural changes share one path.** `Ed.RequestRefresh` serves both. Today, with `Ed.keep[pageKey]`, it runs **every** structural refresh as a view switch (`:129-134`). That is right for Auto-thank, but on an editor page it would re-show a list body after a membership change unless every list tab carried a probe.
5. **Closures capture the member.** Groups' General, Callouts, When and What it sends; Pad and Dial General, Groups and Layout; and Ring map all capture the selected id (gid in `G.IconSpec`, `parentItem`, `renderCallouts`; `PD.Point(id)` in Layout; `W.Render`'s live line). Re-showing one member's body for another would act on the wrong member. Only the `renderStyled` tabs are member-agnostic.
6. **Colours are baked into text.** Labels carry skin markup baked into the string (`calloutLabel`'s `SkinMarkup("text.heading"/"gtip.subtle")`, `Ed.ActiveDot`). The library's repaint after a skin change (`PaintAceTree`) does not rewrite text, so a re-shown body would keep the old skin's colours unless a probe or refresher rebuilds them.

## 4(a). Putting the lists on W.ReorderPool

### Option A1: ReorderRows on one pool per page, rows made of plain frames

This copies ConsumableMaster's StatPriority pattern.

**What changes**
- Add `NS.MakeReorderPool(parent, spec)` beside `NS.MakeReorderList` in `core/WidgetsSetup.lua`. The surface-parity stub answers nil.
- `Ed.ReorderRows` builds a holder `SimpleGroup` and takes the page's pool (`Ed.pools[pageKey]`). It re-parents the pool's frame, sets `count` to `#entries`, calls `Refresh`, and sets the holder's height to `Height()`.
- Each row is made once in `create`:
  - a FontString, one line with "…" at the cell's edge;
  - an 18 px texture, edged through `NS.IconStyle.WindowEdge` (it already takes a raw frame and image);
  - two 24 px Buttons with 16 px art painted by `NS.Skin.Mark` (`panel=true`);
  - tooltips wired by hand in `OnEnter`.
- `bind` reads `ctx.qcRowData[row.index]` for the label, icon, tint, which glyphs are visible and the ghost text. The click handlers read `row.index` when clicked; they never capture it at build.
- Drop `CancelReorder` for this site. Instead, park the pool's frame in an attic (hide, clear points, re-parent) at the top of the draw **and** in the holder's `NS.SkinOnRelease`.
- Make `Refresh` an `Ed.Live` line, so a skin switch, a situation change or a re-show binds again and the active dot and the markup follow the skin.
- Keep the current AceGUI rows only as the no-library fallback, which is the same split ConsumableMaster has.

**What the player sees differently**
- No "Loading…" line and no rows filling in afterwards. The whole list appears in the tab's frame.
- The first time a page's pool is grown in a session, the frame that grows it takes longer. Expect about 15 ms for 25 rows on the mock, and more in game, against the 16 ms transition budget. Every later tab click, member switch or move binds only, at well under 1 ms.
- A long label is cut with "…" on one line instead of wrapping inside the 30 px box. The full text would go in the row's tooltip.
- Handle, ghost, drop line, box and skin look the same, since they are the same engine.
- Smoke rows that stop meaning anything: PL-7 "drag while the rest fill" and PL-9 "fill in stepped". IR-7 needs rewording.

**Cost**
- About 150 lines in `Editors.lua`, which goes from 857 to about 950 and stays under the 1500-line cap. Small edits in `WidgetsSetup.lua`.
- `reorderSpy` becomes a pool spy.
- About 10 cases in `test_editors.lua`, which assert on AceGUI glyph and label widgets and `userdata.qcGlyph`, need rewriting; about 8 drag, remove and ghost cases across the three page suites need adjusting.
- The fill tests (`test_page_groups.lua:1313-1396`) shrink to What it sends only.
- Perf: `groupsCalloutsTab20` and `groupsCalloutsFillFrame` move, and so do `pad/dialPageTabGroups`. The library's guide item 7 (`Stats().built` 0 and `binds == count` on a repaint) becomes a new pin.
- Docs: `ARCHITECTURE.md:88-94`, the comment above `MakeReorderList`, and `known-limitations`.

### Option A2: A1, with the pool still filling over several frames

Run A1, but grow the count over frames: `SetCount(14)` first, then `SetCount(n+14)` on each `ScheduleTimer` step, reusing the `Ed.Fill` token and the LoadingState.

**What the player sees differently:** the same as today (a first screen at once, "Loading…", the rest filling in, rows already drawn draggable while the rest arrive), but only the first time a pool grows. After that, `Refresh` binds every row in one frame. PL-7 and PL-9 keep their meaning.

**Cost:** A1 plus about 30 lines. Each step binds the whole list again, which is quadratic but negligible at this size (about 0.005 ms a row). There is one extra state: count drawn versus count wanted. A kept body (see 4(b)) must not be recorded mid-grow. That is harmless here, because the pool's rows are not AceGUI children and only the holder is recorded.

### Option A3: Keep the rows as AceGUI widgets inside the pool

In `create`, acquire the AceGUI Label and Icons once and hold them for the life of the pool, never releasing them.

**What the player sees differently:** nothing, pixel for pixel.

**Cost:** low code churn, but it goes against the library's rule ("nothing is borrowed from an AceGUI pool"). The widgets are leased out of the shared pool for good, they need `PaintAceTree` on every skin switch, and the OnRelease tint and edge restores (`Editors.lua:584-586`, `FrameEdge`) never run. A3 is not recommended; it is listed for completeness.

### Ed.TableRows (What it sends)

A pool cannot hold this table as it stands: rows have several heights, headings and header rows sit between blocks, and nothing drags. There are three ways forward.

**Option T1: one fixed-height pool per block.** Each block's heading and gold header row stay AceGUI. Below them goes one pool, `draggable=false` on every bind, row height 30. The text cell is one line with "…", and the full text goes in the row tooltip.
- Seen differently: wrapped "What it sends" text becomes one line, and the long battleground and macro lines lose their second line on screen. No fill, so Alterac Valley appears in one frame after the first build.
- Cost: about 20 pools on the AV group, which are reused across groups if they come from a free list. It is a reorder widget used for a list that never reorders, which goes against the guide's advice that such a list belongs on VirtualList. Moderate code. PL-8 loses its meaning.

**Option T2: W.VirtualBand over the page's AceGUI scroll.** VirtualBand arrived in v1.138.0 (`LibKa0s/WidgetsVirtualBand.lua`). Use kinds `heading`, `header` and `row` with `measured=true`, so wrapped heights stay. Set `top` to below the active-now line and `sizeContent=false`, with a holder `SimpleGroup` the band's height.
- Seen differently: wrapped text stays, and only the rows near the viewport are built, so a long table scrolls with no stepped fill.
- Cost: highest, and **not proven**. The band expects to own the scroll child's coordinates, and AceGUI also lays out that scroll child, so a spike is needed. VirtualBand paints no row box, so the host would have to paint the box from `W.ROW_BOX` and the skin palette (the colours are published; the pixel-exact edge is the engine's and internal).

**Option T3: a library box helper.** Ask LibKa0s for a public `W.RowBox(frame, {owner, dimmed})` with a matching release. The engine's `newBox`, `placeBox` and `paintBox` already exist behind `__reorderEngine`. TableRows then keeps its AceGUI rows, wrapping, headings and stepped fill, and stops using ReorderList for its box. Each box is given back in the row's `NS.SkinOnRelease`, not by a page-level `Cancel`.
- Seen differently: nothing.
- Cost: a small LibKa0s minor, a re-vendor, and about 30 host lines. This is also the change that makes the table safe to keep (see 4(b)): box lifetime follows each widget instead of the page.

## 4(b). Keeping the Groups, Pad and Dial bodies (#160)

The host work every keep option needs:

- **(i) Live lines.** Tag every `Ed.Live` function (for example a weak `Ed.liveFns[fn] = true`) and have `Ed.RefreshLive` walk `ctx.refreshers` filtered by the tag, instead of `ctx.qcLive`. Library refreshers still do not run on a situation tick.
- **(ii) Two refresh paths.** Split `Ed.RequestRefresh` into structural and view:
  - picker selection and profile change go through the view path, under `ViewSwitch`;
  - `LIBRARY_CHANGED` and the explicit structural calls (lock, Show this pad, New, Delete) go through the structural path, run with no switch, so stale bodies are forgotten;
  - in a frame where both are pending, structural wins.
- **(iii) List lifetime per row, not per page.** This means a pool from 4(a) or T3's per-row box, with the pool given back from the holder's `OnRelease`. Without it a kept list body comes back with no handles, or leaks them into AceGUI's pool.
- **(iv) No body recorded half-filled.** For Callouts and What it sends, either drop `Ed.Fill` (A1, T1), record nothing until the fill ends (`tab.keep=false` while a fill is under way is not expressible today), or set `tab.keep=false` on that tab.
- **(v) A skin probe.** Add `O.KeepProbe(ctx, fn)` answering the current skin key, or make list `Refresh` an `Ed.Live` line, so baked markup follows a skin change.

### Option K1: keep every tab, one body per selected member

Pass `keep=true` and `keepKey = function() return Ed.Selected(kind) end` to `Ed.Tabs`, add `hooks.keep` in `RegisterPage`, and do (i)-(v) with A1 or A2 plus T3 or T1. Add probes on Pad General (`PadClosed`, lock state), on Groups General (`IsChild`, has children) and on When (the `whenOpen` set), or send those writes down the structural path, which several already use.

**What the player sees differently**
- Clicking back to a tab already visited is instant: the same widgets, values re-read.
- Switching back to a group, pad or dial visited before is instant, for up to 24 bodies per page.
- A re-shown tab opens **at the top**. Today a member switch redraws with the scroll position carried, because `RefreshPanel(ctx, true)` keeps it.
- Any add, remove, move or rename rebuilds the page as it does today.
- Drag works on a re-shown list.

**Cost:** highest. More AceGUI widgets are held out of the pool: Pad Icons and Header are about 60+ widgets each, times members visited. With pools, one pool per kept list body, taken from a free list. Perf byte ceilings move, as Auto-thank's did (`tests/perf.lua:336-340`). About 8-10 new tests in the `test_layout.lua:535-600` style:
- a tab click back re-shows the body;
- switching member and back;
- a structural change rebuilds;
- dragging a re-shown list;
- `RefreshLive` reaching a re-shown line;
- a skin switch repainting the labels;
- a released kept body parking its pool frame.

IR-9 and PL-6 to PL-9 get rewritten. The addendum's owed sign-off is resolved by doing this. The addendum is frozen, so record the change in a new bundle or the execution record.

### Option K2: keep bodies per tab only; a member switch rebuilds

Pass `keep=true` with no `keepKey`. Picker selection goes down the **structural** path, which forgets every kept body. Needs (i), (iii) and (iv); (ii) shrinks to "profile change goes through the view path".

**What the player sees differently:** clicking through tabs on one group, pad or dial is instant. Changing member draws afresh, as today, keeping the scroll. Nothing can be re-shown against the wrong member, so most probes are unnecessary.

**Cost:** moderate. At most 8 bodies per page and one pool per list tab. Fewer tests: tab back, structural forget, live line, drag after re-show, skin.

### Option K3: keep only the tabs made of schema rows

Doable now, without 4(a). Set `keep=true` on the render and `keep=false` on the Groups page's four host tabs, on Pad and Dial General and Groups, on Layout (its closures capture the id), and on Ring map. That keeps Pad's Window, Header, Section titles, Buttons and Icons and Dial's Wheel, Paging, Text and Icons. Their rows resolve against the selection, so one body serves every member, and **a picker switch can itself be a view switch**.

**What the player sees differently:** the heaviest tabs (the Icons glow knobs, Header and Buttons font and border blocks) come back instantly, even across a pad or dial switch. Lists, General, Layout and every Groups page tab draw afresh as today.

**Cost:** lowest: about 15 host lines (`tab.keep` flags, `hooks.keep`, and (i) and (ii) for profile and picker), with no list work. It does **not** meet "every page, every tab" in full, so the owner would need to accept a partial result.

## 5. Ways to combine them

| Combination | What the player gets | Relative cost |
|---|---|---|
| A2 + T3 + K1 | No visible change, except that tabs and members come back instantly and re-shown tabs start at the top | Highest. Needs a LibKa0s minor (RowBox) |
| A1 + T1 + K2 | One-line rows with "…", no "Loading…", instant tab clicks | Medium. Library untouched |
| K3 alone, then A and T later | Styled tabs instant; lists unchanged | Lowest, but partial |

Whichever path is taken, `docs/ARCHITECTURE.md:88-94`, `core/WidgetsSetup.lua:165-185`, `settings/Editors.lua:23-38` and smoke IR-7 and IR-9 need updating. The 06 addendum is frozen, so record the change in a new bundle or the execution record.
