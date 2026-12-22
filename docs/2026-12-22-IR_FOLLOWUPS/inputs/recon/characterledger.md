# CharacterLedger BoxList and W.ReorderPool: read-only report

**Scope:** CharacterLedger `master` @ cdbe243. Forever-only (CLAUDE.md:35; TOC `## Interface: 16001`). I changed nothing, ran nothing that writes, and didn't run the suite.

## 1. What "BoxList" is

`settings/BoxList.lua` (312 lines) is `NS.OptionsList`. It is a thin layer over LibKa0s `W.ReorderList` (BoxList.lua:171-187). It has four calls:
- `Begin(ctx, opts)`: one ReorderList controller. Every controller is kept on `ctx.clLists`. `alongside` keeps the earlier ones (:171-187).
- `Row(scroll, list, spec)`: one boxed row built from AceGUI widgets (:239-265).
- `Header(scroll, list, spec)`: one unboxed AceGUI line. It is **never** added to the list (:278-307).
- `Finish` / `Cancel` (:159-163, :310-312). `Cancel` is wired as each page's `beforeRender`.

Constants (:41-44):

| Constant | Value |
|---|---|
| `ROW_H` | 28 |
| `ROW_GAP` | 4 |
| `STRIDE` | 32 |
| `ACTION_W` | 32 |
| `LEAD_W` | 8 |
| `HANDLE_W_FALLBACK` | 30 (the library's `ROW_BOX.HANDLE_W` is also 30, WidgetsReorder.lua:163) |
| `ICON` | 18 |

It registers three custom AceGUI types:
- **`CharacterLedgerListLabel`** (:67-121): a 28 px frame with an 18 px icon at LEFT+4 and a no-wrap `GameFontHighlight` name 6 px to the icon's right. The text is the skin's `body` colour, or muted with the icon desaturated.
- **`CharacterLedgerListHeading`** (:152): `GameFontNormal`, left-aligned, skin `heading` colour.
- **`CharacterLedgerListCaption`** (:153): `GameFontNormalSmall`, centred, skin `muted` colour.

**How one row is built** (`Row`, :239-265), all inside the page's AceGUI scroll:
1. A `SimpleGroup` with Flow layout, full width, 28 px tall.
2. A fixed slot: the 30 px handle gutter if the list reorders, otherwise an 8 px lead (:196-202).
3. The label, at a relative width from `LabelWidth` (:269-273):
   - 0.9 with no actions;
   - otherwise the list's `labelWidth`;
   - otherwise 0.78 if the list reorders, 0.84 if not.
4. One AceGUI `Icon` per action: a 16×16 image in a cell `actionWidth` wide (default 32) and 28 tall. Each mark gets:
   - the skin tint through `NS.Skin.Mark` with `panel = true`;
   - alpha 0.35 when dimmed, set back to 1 on AceGUI release (:212-221);
   - an `OnClick`;
   - a tooltip through `H.AttachTooltip` (:223-234).
5. `list:AddRow(row.frame, { ghostText, height = 28, dimmed, draggable = reorders })` (:260). The library draws the box and the handle.
6. A 4 px spacer (`H.AddSpacer`, :263).

`Header` (:278-307) is laid out the same way: slot, then text at the label's width, then one cell per column. A cell is either an `Icon` mark or a `Caption`. A 4 px spacer follows. So a header is also exactly 28 + 4 = 32 px: **the same stride as a row**.

**The recorded reason it stayed on ReorderList** (BoxList.lua:27-34; docs/settings-panel.md:169-172; smoke-tests.md:2438): the rows are AceGUI widgets inside the page's Flow layout, with "List.Header lines … between rows of the same list on the Rows page."

That reason does not quite match the code:
- On the Rows page, both header lines are drawn **above** every row (Rows.lua:223-237). None sits between rows.
- On Pins, each heading sits above its **own** list (BrokerPins.lua:74-81).
- Headers are never `AddRow`'d.

So no list has a heading inside its index range. Each list is "headers on top, then N uniform rows".

## 2. The three sites: what the player sees

### a) Settings > Rows: one tab per block (Rows.lua:162-171, :215-239)

- **No drag:** `Begin` is called without `onMove` (:221). ReorderList is used here only for its row box. There is no handle and the reorder engine is never used.
- **Tabs:** only blocks that have rows get a tab. The three tree blocks (currencies, reputations, statistics) have none.

Rows per tab, from the Forever catalogs (`defaults/SkillCatalog_Forever.lua`, `defaults/Stats_Forever.lua:43-106`):

| Tab | Rows |
|---|---|
| Primary | 9 |
| Secondary | 3 |
| Weapons | 16 (the most) |
| Other | 3 |
| Base and Combat | 11 |
| Spell and Regen | 5 |
| Defense and Resists | 10 |
| Utility | 4 |

Columns: `actionWidth = 84`, `labelWidth = 0.62` (Rows.lua:30).

Top to bottom:
1. **Note:** `H.TextRow`, wrapped text, then the library's 8 px gap (`gapBelow`).
2. **Caption line:** 8 px lead, an empty name cell (0.62), then the captions "Window" and "LDB tooltip", each centred in 84 px. 28 px tall, then a 4 px gap.
3. **Heading line:** 8 px lead, the block title in the heading colour (for example "Weapon Skills"), then two 16 px eye marks in 84 px cells. Clicking an eye shows that group's hidden rows again in one `SetMany`. The eye is dimmed with a "Nothing … hidden" tooltip when there is nothing to show. 28 + 4 px.
4. **One boxed row per skill or stat:** 8 px lead, 18 px icon, the name, then two eyes (Window, LDB tooltip). An eye is dimmed when that column hides the row. When both columns hide it, the box is dimmed (library `FILL_DIM`/`EDGE_DIM`) and the name is muted with the icon desaturated. Box 28 px, gap 4.

On the Weapons tab, the list part is about 2×32 + 16×32 = 576 px, plus the note.

**Cost per render:**
- About 6 AceGUI widgets per row: group, slot, label, 2 Icons, spacer.
- About 6 per header line.
- Weapons: about 110 widgets, plus 18 library boxes.

Every eye click calls `stale()` → `H.RefreshPanel`, which re-renders the whole tab (Rows.lua:41-53). No page in the addon sets `keep` (#160); `grep "keep *="` in settings/ finds only a local in Bars.lua:485.

### b) Settings > Layout > All windows > Block order (Layout.lua:301-340, file lines)

- One drag list with 11 rows, one per block in `NS.BLOCKS` (modules/Blocks.lua:34). It has no headings.
- Each row: 30 px handle gutter with the `segment` handle, the title at 0.78, one 32 px eye ("Hide/Show this block").
- A hidden block's box and name are dimmed but it keeps its place.
- A drop calls `B:Move(from, to)` and then `RefreshPanel`.
- About 55 AceGUI widgets per render.

### c) Settings > Broker > Pins (BrokerPins.lua:61-83)

- Six feeds, in `NS.FAMILY_ORDER` order (defaults/Families.lua:35). Each feed draws its own flat list with `alongside`: a heading `Header` line, then its pins.
- Up to `Pins.MAX = 5` pins per feed (modules/Pins.lua:27).
- **Pin row:** handle, then "N. label" at 0.78, then a 32 px "clear" (Unpin) mark.
- **Feed with no pins:** a list without `onMove`, holding one dimmed, boxed "Nothing pinned." row: 8 px lead, label at 0.9, no marks.
- The flat list per feed is what keeps a drag inside its feed (SF-2, smoke SM-PIN-5).
- **Widget count:** worst case 6×(4 + 5×5) ≈ 174 widgets. With every feed empty, about 6×8 = 48.

## 3. Saved-data shape

No option below changes the saved data.

| Site | Saved data |
|---|---|
| Rows | `profile.skills.hidden[key]`, `profile.stats.hidden[key]`, `profile.broker.tooltip.hiddenSkills[key]` / `hiddenStats[key]`. Each is `true` or absent; false clears the entry. Plus four undrawn `type="set"` rows for Defaults (Rows.lua:79-98, :156-161). |
| Block order | `profile.layout.blocks[id].order` (a number) and `.shown`. Defaults through the Layout page. |
| Pins | `char.pins[familyId] = { key, … }`, ordered, at most 5, per character. No schema row, no Defaults (BrokerPins.lua:11-12). |

## 4. Tests and smoke rows that depend on the current build

**Tests:**
- `test_round2_layout.lua:156` counts created `CharacterLedgerListLabel` widgets.
- `test_round5_followups.lua:592,595,659,776-777` reads widget creation order and label text and counts labels per tab.
- `test_settings_rework.lua:88` counts labels.
- `test_skin_defaults.lua:99-106` calls `NS.OptionsList.Row` directly and checks a mark's tint and its 0.35 dim.
- `test_pins.lua:249-274` reads `ctx.clLists` and `OptionsList.Cancel`.
- `test_icon_crop.lua:102-111` uses `PaintImage`.
- `test_note_gaps.lua:49-51` covers the note gaps on Rows and Pins.
- `test_pending_timers.lua:58`.
- `perf_budgets.lua:285-307`: `page_rows` / `tab_rows`, `page_layout`, `page_broker` (first show plus 4 tab switches).

**Smoke rows:** SM-OPT-14 (:472), SM-DISP-59 (:392), SM-OPT-3 (:650), SM-OPT-4, SM-SKIN-8 (:1047, passed 2026-11-24), SM-PIN-5 (:1190), SM-DISP-33 (:455), SM-RV132-2 (:1862), IR-CL-1 (:2440-2443, crop on Rows and Pins label icons).

## 5. How other addons already host ReorderPool

**Pool behaviour** (WidgetsReorderPool.lua):
- Plain row frames one stride apart. `create` runs once per row; `bind` runs on every `Refresh`.
- `bind` may return `{draggable, dimmed, ghostText…}` (:141-151). `draggable=false` hides the handle (:149).
- The box is drawn on **every** pooled row: `rowBox` is a per-list option, and no per-row "no box" exists (:116-121, :148).
- The list's frame height is `Height()`, so the host puts it in a fixed-height holder.
- One `boundary` at most: two groups (WidgetsReorder.lua:231-235).

**Pattern K: AceGUI widgets kept inside pooled rows.** Used by KickCD `settings/Spells.lua:722-800` and `Spells_Rows.lua:531-556`.
- On a row's first bind, the existing AceGUI row group is built and reparented onto the pooled frame. Later binds rebind in place.
- Click handlers read the row's current entry at click time.
- The pool's frame is parked before `ClearScroll` (`cancelReorder`, Spells.lua:602-609) and re-adopted under a new `RenderGrid` holder sized to `reorder:Height()`.

**Pattern P: plain frames.** Used by ConsumableMaster `settings/StatPriority.lua:580-700`.
- `create` makes a FontString and a glyph Button.
- `bind` re-points them and tints through the skin helpers. Tooltips are read at hover.
- The pool is parked in an "attic" frame before the scroll is reset.

So "rows are AceGUI widgets" does not by itself rule out the pool (Pattern K). Headings above a list don't either: they stay normal AceGUI widgets placed before the holder.

## 6. Three ways onto W.ReorderPool

### Option 1: pool the rows and keep their AceGUI widgets inside (Pattern K); headers stay as they are

**Structure:**
- `NS.OptionsList` keeps its API. `Header` is unchanged.
- `Begin` returns a pooled list: one kept per site, per session.
  - Rows page: **one** pool shared by all 8 tabs. Only one tab shows at a time; it grows to 16 rows and is reused.
  - Block order: one pool of 11 rows.
  - Pins: **six** pools, keyed by family, so the "drag stays in its feed" rule holds with no `boundary`.
- `Row` stops building widgets per render. It appends a spec to the list's model.
- `Finish` puts one holder in the scroll (`SetAutoAdjustHeight(false)`, height `pool:Height()`) and calls `Refresh`.
- `bind` builds the existing slot + `CharacterLedgerListLabel` + Icon marks once per pooled row, then rebinds text, image, colour, mark image, dim and tint on later binds.
- Click and tooltip handlers read the row's current spec at click or hover time. Today `AttachTooltip` captures `a.title` when the row is built.
- `Cancel` (already every page's `beforeRender`) parks each pool's frame outside the AceGUI tree, as both reference addons do.

**What the player sees differently:** essentially nothing. Boxes, handles, 28/4 px spacing, label widths, eye tints and dims all stay the same. The pooled rows' stride is 32 with `rowHeight` 28, exactly today's.

One subtle point: today `paintMark` resets alpha through the Skin's AceGUI release hook (`Skin:OnRelease`, :218-220). Kept widgets are never released, so the dim must be set on every bind. That is harmless.

**Gain:**
- No AceGUI acquire per row on a re-render. Weapons goes from about 110 widgets to about 14 (headers and note); Pins worst case from about 174 to about 24.
- An eye click still re-renders the headers through `RefreshPanel`, unless a rows-only path is added. A rows-only path would also need to repaint the heading's group eyes (their dim and count tooltip).

**Cost:** medium.
- BoxList.lua gets roughly 120-180 changed lines. The three page files barely change.
- Tests need rewriting wherever they count *created* `CharacterLedgerListLabel` widgets (five sites, section 4). Labels are now created once per pooled row and rebound. `test_pins` changes from `clLists` of ReorderLists to pools.
- Perf budgets need re-measuring.
- Risk: an AceGUI widget kept outside AceGUI's tree must never be released by `ClearScroll`. Parking at `beforeRender` is the existing seam that prevents this.

### Option 2: plain-frame rows (Pattern P); headers stay AceGUI

`create` builds per pooled row:
- an 18 px icon texture at the lead;
- a no-wrap FontString for the name;
- up to two mark Buttons. Each is a 16 px texture centred in an `actionWidth` cell anchored from the right, with its own highlight.

Then:
- `bind` sets text and icon (`PaintImage`), the muted colour with desaturation, each mark's image, its tint (`NS.Skin.Mark`) and dim, and the click and tooltip, all read at click or hover time.
- The name's width is anchored: lead (8 or 30) to right minus n × actionWidth. This replaces Flow's relative 0.62/0.78/0.84/0.9.
- `CharacterLedgerListLabel` is retired. `Heading` and `Caption` remain for the header lines.

**What the player sees differently:**
- The name column ends at a fixed pixel offset rather than a fraction of the row. On a wide panel the name can be longer before truncation, and the Rows-page captions in their AceGUI header must still line up over the eyes, so the header cell widths need the same anchoring.
- The marks lose AceGUI Icon's stock hover highlight unless one is drawn. The tooltip owner changes from the AceGUI widget to the button.

Otherwise it looks the same: same boxes, handles, spacing and tints.

**Gain:** the largest. About zero AceGUI widgets per row, and a rebind sets only what moved.

**Cost:** highest.
- A new row renderer of about 150-220 lines.
- The skin tint and release semantics are redone by hand. SM-SKIN-8 must be re-smoked, including Ignore settings panel toggled live.
- All label-counting tests are rewritten, plus `test_skin_defaults` (it calls `Row` with an AceGUI scroll).
- Re-smoke SM-OPT-14, SM-DISP-59, SM-PIN-5, SM-OPT-3 and IR-CL-1.

### Option 3: headings as pooled rows (one pool per page section); needs a library minor

Headers are already exactly one stride (28 + 4), so on the Rows page the caption and heading lines could be pool rows 1-2, followed by the data rows. The tab becomes one pool, with nothing in AceGUI except the note.

**What blocks it today:** the pool boxes every row (:116-121, :148). A heading row would get a box. Hiding `row.box` from `bind` touches the library's own frame, and the pool never re-shows it (`box:Show()` runs only in `makeRow`), so the next data row bound to that slot would have no box.

**Clean form:** a LibKa0s Widgets minor adding a per-row `box = false` (or `kind`) to the bind spec. The pool's `paintBox` then shows or hides the box, and the drop arithmetic treats such rows as inert.

Where it fits:
- **Rows page (no drag):** fine.
- **Block order:** has no headings, so it is the same as Options 1/2.
- **Pins:** don't merge the six feeds into one pool. `boundary` supports only two groups (WidgetsReorder.lua:231-235). Without a clamp, the drop line would appear in another feed and on heading rows, which breaks SM-PIN-5's "stops at that broker's end". Pins would keep one pool per feed, with its heading as that pool's row 1 (count = 1 + pins).

**What the player sees differently:** nothing, if the heading row is rendered the same way: lead, text, caption cells or group eyes. Heading eyes become pooled marks, as in Option 2.

**Cost:** Option 2's cost, plus a LibKa0s change (minor, CHANGELOG, kit pairing, re-vendor). It removes the last per-render AceGUI work on these pages. It also gives QuickComms and CharacterLedger a shared "inert heading row" primitive, which was the reason these lists stayed behind in the #161 run.

## 7. Smaller notes

- **Cheapest first step:** Block order (11 rows, one drag list, no headings) moves with Option 1 or 2 with no design question. The Rows page doesn't use the reorder engine at all, only the box.
- **The recorded reason should be corrected whichever option is chosen.** "Headings between rows of the same list" (BoxList.lua:30-31; settings-panel.md:171-172) is not what Rows.lua:223-237 or BrokerPins.lua:74-81 draw.
- **Related #160 point:** none of these pages is `keep`. Option 1 or 2 pays off most if an eye click refreshes the pool (and the heading marks) instead of `RefreshPanel` re-rendering the page (Rows.lua:41-53; Layout `toggleShown`; Pins `redraw`).
- **Client:** Forever only. Row counts come from the Forever catalogs, so there is no second client to test.
