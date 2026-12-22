# ConsumableMaster: the four sites still on ReorderList, and how each could move to W.ReorderPool

I only read code. Nothing was written, run or checked out. Repo: `/mnt/d/Profile/Users/Tushar/Documents/GIT/ConsumableMaster` on master at `0f33904`, LibKa0s v1.138.0 vendored.

## 0. Common ground

### The library surface
Sources: `/mnt/d/Profile/Users/Tushar/Documents/GIT/LibKa0s/LibKa0s/WidgetsReorderPool.lua` and `LibKa0s/docs/api/Widgets/version-35.4.8.19.3.8.9.9.8.2.3.1.1.1.1.1.1.1-docs.md:177-241`.

- **How it is called:** `W.ReorderPool(parent, opts)`.
  - `bind` is required: `bind(row, index, rl)`, run under pcall. It may answer the spec fields `draggable`, `dimmed`, `ghostText`, `ghostIcon`, `ghostIconColor` and `ghostTextColor`.
  - The other options are `stride` (default 30), **one** `rowHeight`, `count` (a number or a function), `create(row, rl)` (once a row), `onMove(from, to)` and `boundary` (a number or a function).
  - It also takes ReorderList's `handleIcon`, `handleTooltip`, `owner` and the other styling options.
- **What it returns:** `Refresh`, `SetCount`, `Cancel`, `IsDragging`, `RowFor`, `Height`, `Stats`, `rl.frame` and `rl.frames`.
- **Layout:** the list's frame is anchored to the parent's top edge. Row N sits at `-(N-1)*stride` (`WidgetsReorderPool.lua:111`). Every row has the same height and the same pitch. There is no gap and no heading between rows.
- **Drop arithmetic:** the drop is pure stride arithmetic from where the drag started, clamped by the boundary. In `WidgetsReorder.lua`, `dropIndex` is at :231-241, and the computation at :471 is `(startY - y) / stride`.
- **The doc's rule for staying on ReorderList** (`:241`): a site stays if its rows cannot be one height, if they must be AceGUI widgets that the page layout measures, or if they are not one contiguous stack.
- **Precedent:** `settings/StatPriority.lua:722-810` already moved.
  - The pool is built once and kept on `ctx.kcmReorder`.
  - At the top of a render, `cancelReorder` parks it: it hides the list, clears its anchors and reparents it to an attic frame (:631-646).
  - Each render then sits it on a fresh `SimpleGroup` holder whose height is `list:Height() + (ROW_STRIDE - ROW_H)`, and calls `Refresh()`.
- **Degraded arm:** without LibKa0s-Widgets, the page still draws plain rows with no handle (options-ui-§18). Every option below has to keep that arm.

### Shared host plumbing on the Macros page (`settings/Category.lua`)
- The row size is `ROW_H 28`, `ROW_GAP 4` and `ROW_STRIDE 32` (:63-65). The rows **are already one height and one pitch**, so the only blocker on the Macros page is that the rows are AceGUI widgets.
- **The per-render ReorderList lifecycle** has three parts:
  - `cancelReorder` / `trackReorder` (:712-727) keep a **list** of controllers on `ctx.kcmReorder`. A list, because a composite tab builds two.
  - Each cancel must run **before** `H.ResetScroll`, or handles ride AceGUI's pooled containers onto other widgets (comment at :241-252).
  - These helpers are published on `KCM.Settings.MacrosPage` (:1222-1240). Composite and Poison take them as locals at load.
- **One ctx for every Macros tab** (`O._macrosCtx`). A pool kept on the ctx would therefore be reused across all 16 tabs.

---

## 1. `settings/Category.lua` `makePriorityList`: the single-category priority list

### What the player sees today (`renderSingle`, :1162-1213)
Top to bottom:
1. The **Macro** section heading. Under it:
   - the `KCMMacroDragIcon` row (full width);
   - a 6 px spacer;
   - on the spec-aware tabs (FLASK, CMBT_POT, STAT_FOOD, WPN_ENCH, ELIXIR, SCROLL), the line "Spec-aware. Showing the list for X…";
   - on Battle Rez only, a **Cast on mouseover** AceGUI CheckBox (:574-611).
2. On Forever POISON only, `CategoryPoison.RenderHands`: two AceGUI Dropdowns at relative width 0.45 each, Main hand and Off hand, then an explanatory line (`CategoryPoison.lua:157-170`).
3. The **Add an item or spell** section, drawn by `CategoryAddByID.lua`: a Type dropdown, then the IdInput line, a status line and suggestions.
4. The **Priority list** section heading, then the legend line ("✓ in bags ✗ not in bags ★ picked in macro", marks 20 px).
   - On Weapon Enchant, an extra line above it: "Main hand: … | Off hand: …".
   - Then the `ROW_VSPACER` spacer (8 px).
5. **One row per candidate.** Each row is an AceGUI `SimpleGroup`, Flow layout, height 28, followed by a 4 px spacer (`renderPriorityRow`, :803-850). Left to right:
   - **Handle slot:** a `SimpleGroup` with no layout, 30 px wide (`W.ROW_BOX.HANDLE_W`), height 28 (:735-742). It only reserves the gutter. The library's handle (art "segment", tooltip "Drag to reorder") and the row box are parented to the **whole row frame** (`list:AddRow(row.frame, {ghostText, height = 28})`, :834).
   - **`KCMItemRow`:** relative width **0.76**, height 26 (`modules/KCMItemRow.lua:38-58, 346-440`). Inside it, left to right:
     - the owned ✓/✗ (20 px);
     - a 4 px gap, then the item or spell icon (22 px, cropped 0.08, with a 1 px edge frame when the panel is skinned);
     - the crafting-quality glyph (14 px, Retail, only when crafted);
     - the name (GameFontHighlight, one line, truncated);
     - on perHand tabs, the hand tag "MH", "OH" or "MH+OH" (40 px reserved);
     - the pick star (22 px), at the right edge.
     
     On perHand tabs a row that does not apply is dimmed to alpha 0.4. Hovering shows the real game tooltip: `SetItemByID` for an item, `SetSpellByID` for a spell.
   - **`KCMScoreButton`:** 32 px wide, image 22 px (the "info" mark, `btn.icon` tint). Hovering shows "Rank score: N" and the `Ranker.Explain` breakdown (:510-521, :775-783).
   - **`KCMIconButton` Remove:** 32 px wide, image 22 px (atlas `transmog-icon-remove`, "close" mark), with a tooltip. A click calls `Selector.Block` and then `afterMutation`. One shared handler reads its row from the widget's user data (:480-508, :746-773).
6. A 12 px spacer, then the **Reset category…** button (StaticPopup).

### How it is drawn, and its machinery
- Hand-drawn AceGUI. It is not an Options schema list.
- **Stepped build:** a list longer than `FIRST_ROWS = 8` goes into a nested List-layout `SimpleGroup`. It draws 8 rows in the frame of the click, then `STEP_ROWS = 3` a frame through LibKa0s-Stepper (:943-1160). The stand-down cancels the build (`O.CancelListBuild`).
- **In-place repaint:** `repaintInPlace` (:1020-1045) works from `listSignature`. When the list is unchanged, the pipeline's refresh re-dresses the drawn rows through `SetCustomData` and does not rebuild. If a name has resolved under a registered drag ghost, it rebuilds, because ReorderList cannot change a registered ghost.
- **Scroll keep and restore:** `scrollOffset` / `restoreScroll` (:1090-1114).
- **A drag:** the handle press shows the ghost (the resolved item name) and the insertion line on `parent.content`. The drop calls `onMove(from, to)`, then `Selector.MoveTo(cat, priority[from], to, specKey)`, then `afterMutation("options_move_drag")`, which runs one **structural** repaint.

### Row counts
- **Typical:** the Retail perf ceilings (`tests/perf.lua:163-186`, the `rows` column) show 2 to 9 per tab.
- **Longest:** Forever **Elixir, 48 rows** (`docs/performance.md:263`: 317 AceGUI widgets, 25 ms before the stepping).
- **Upper bound:** the `Selector.lua:751` comment says "N ≤ ~30 per category", but Elixir already exceeds that.

### Saved data
- The shape is `db.profile.categories[KEY] = { added, blocked, pins, discovered }`.
- The spec-aware tabs keep it per spec: `bySpec[specKey]` (`defaults/Profile.lua:31-49`).
- What the list shows is not stored. It is `Selector.GetEffectivePriority`: the ranker's sort with the pins applied.
- A move rewrites **every** pin: `bucket.pins = { {itemID, position}, … }` (`modules/Selector.lua:728-764`).

### Tests that pin it
- `tests/test_macros_list.lua`: 12 cases.
  - In-place resync, rebuild on change, a structural refresh, Remove, the stepped first screenful and its steps, a tab switch mid-build.
  - The case at :336-367 builds a fake `KCMItemRow` label through `AceGUI.Create` and reads `list.rows[1].ghostText`.
- `tests/test_settingsui_optionsui.lua:334-365`: every list takes the library's handle gutter. It exercises FOOD and counts "five call sites".
- `tests/test_skin.lua:172`: the owner-site table expects exactly one `W.ReorderList({` in Category.lua.
- `tests/test_skin_surfaces.lua:367-390, 457+`: `spyAddRow`, and "a reorder row's carried mark matches the row".
- `tests/test_itemrow_quality.lua`: the quality glyph of `KCMItemRow`.
- `tests/perf.lua`: the `macros*` ceilings (:163-186 Retail, :219+ Forever), and a `__prioBuild` read at :641.
- `tests/skin_switch_facts.lua`: `Page.ScoreTooltipDesc`.

### Smoke rows that cover it (`docs/smoke-tests.md`)
- **Drag, pin and score:** PRIO-8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 25, 26, 34.
- **Frame budgets:** PLR-1, 2, 3, 4, 10, 11 (resolved name in the ghost), 12.
- **Panel:** PANEL-26.
- **Icons and skin:** IRRCM-1, IRRCM-5, SKIN-6, SKIN-7.
- **Forever poison list:** POISON-2, POISON-3.

### Ways onto ReorderPool

**1A. Native fixed-height rows with the same inline controls. The look stays the same.**
- Move the frame-building and `refreshDisplay` of `KCMItemRow` into a plain helper, for example `Build(parent)` / `Set(cell, data)`. Keep `KCMItemRow` as a thin AceGUI wrapper over it, or retire it.
- `create(row)` anchors the cell from the handle gutter to the left edge of two native 32×24 Buttons anchored RIGHT: score, then Remove.
  - Skin them with `KCM.Skin.Mark` and `SkinPanelColor`, porting the disabled and hover logic from `KCMIconButton.lua` and `KCMScoreButton.lua`.
  - Attach the tooltips once with `H.AttachTooltip(frame, label, fn)`. `O.AttachTooltip` hooks raw frames (`libs/LibKa0s/OptionsWidgets.lua:566-592`) and takes a function body, so the body can read `row.index` at hover.
  - Remove's OnClick reads `row.index` against the ctx's current priority array.
- `bind(row, i)` calls `Set(cell, rowData(...))` and answers `{ghostText = cell.label:GetText()}`.
- Use **one pool on the Macros ctx, shared by every single tab.** It grows to the longest tab and is parked or placed the way Stat Priority does it.
- **What the player sees differently:**
  - Almost nothing. The cell becomes "fill between the handle and the buttons" instead of 0.76 of the row width, so long names get a little more room.
  - A drag or Remove can repaint without the whole page rebuilding.
  - PLR-11's ghost fix becomes automatic, because `bind` re-answers the ghost on every Refresh.
- **Cost: large.**
  - It is a new native row and its port of the skin logic.
  - `repaintInPlace` collapses to a signature check plus `list:Refresh()`.
  - The Stepper either goes, or is kept as a first-visit-only `SetCount` that grows the pool 8 rows, then 3 a frame. The first visit builds every row, about 6 frames plus textures a row. The library measured 25 simple rows at 13.6-17 ms offline. 48 richer rows could approach the 50 ms first-open budget, which is why the stepped growth may be needed.
  - The degraded arm must draw the same cell without a pool.
  - Tests to rewrite: most of `test_macros_list.lua`, the `macros*` ceilings in `perf.lua`, the site table in `test_skin.lua`, `test_skin_surfaces.lua`, `test_itemrow_quality.lua` (to target the helper), and the controller-count logic in `test_settingsui_optionsui.lua`.
  - Smoke: PRIO-8 to 15, 25, 26 and PLR-1 to 4, 10, 11 need re-running. IRRCM-5 must be replaced.

**1B. Lean pooled rows, with the per-row actions moved off the row.**
- Each row is only handle | owned | icon | name | star (all textures). The score and Remove go elsewhere, one of two ways:
  - **(B1)** Hovering the row shows the game tooltip, then the "Rank score: N" breakdown appended under it. Remove becomes a right-click on the row, through `W.ContextMenu` (`libs/LibKa0s/Widgets.lua:95`): "Remove from this category" and "Move to top/bottom".
  - **(B2)** Clicking a row selects it (highlighted box). A detail strip pinned between the legend and the list shows the selected item's score breakdown as text, plus Remove.
- **What the player sees differently:**
  - The ⓘ and × buttons are gone from every row.
  - Remove is less discoverable in B1 and takes two steps in B2.
  - The score is visible without hunting for the button.
- **Cost: medium code, plus a UX ruling.**
  - The rows are the cheapest of the three options (no buttons), so the first open is fastest.
  - PRIO-10 ("press the item name, the info button or the ×"), PRIO-14 and PRIO-15 must be rewritten, and new smoke rows are needed.
  - Per the memory note, the owner wants UX mockups for visual choices.

**1C. A host-side hybrid: keep the AceGUI widgets, held inside pooled rows.**
- `create(row)` acquires a Flow `SimpleGroup` plus `KCMItemRow`, the score button and the remove button once. It reparents the group's frame to the row and **never releases them**. A width hook on the row calls `DoLayout`.
- `bind` calls `SetCustomData` and re-attaches the tooltip.
- **What the player sees differently:** nothing.
- **Cost: small to medium.**
  - It argues against the doc's own reason for staying: the widgets are no longer measured by the page, so the argument changes.
  - Risks:
    - AceGUI widgets live outside any container tree. `SkinAcquire` tracking expects a release.
    - Flow needs a valid width before its first layout.
    - Any `ReleaseChildren` that reaches the hold group would break the row.
  - The perf gain is smaller than 1A's: about 4 widgets a row stay alive, but nothing is re-acquired.

**1D (library extension, not recommended).** A LibKa0s AceGUI container type that pools AceGUI rows for ReorderPool.
- It would serve other AceGUI-row consumers too: QuickComms' two lists and CharacterLedger's BoxList, per the coordinator background.
- WidgetsReorderPool is deliberately free of any addon framework, so this needs a new library file, a tag and re-vendors.

---

## 2. `settings/CategoryComposite.lua` `renderCompositeSection`: the AIO tabs

### What the player sees today (`renderComposite`, :184-226)
1. The **Macro** heading, the drag icon, a 6 px spacer, the "Composite macro. Toggle and order…" line, a 6 px spacer, then the legend "✓ in bags ✗ not in bags" (no star, :63-67). Then the 8 px `ROW_VSPACER`.
2. For each of the **In combat** and **Out of combat** sections (`AIO_SECTIONS`, :133-136):
   - an `H.Section` heading;
   - "(no sub-categories)" when the section is empty;
   - otherwise one row per ref (`renderCompositeRow`, :81-127). Each is an AceGUI Flow `SimpleGroup`, height 28, followed by a 4 px spacer. Left to right:
     - the handle slot (30 px);
     - `KCMItemRow` at relative width **0.72**: the itemID is the sub-category's current pick, `isPick=false`, and `fallbackName` is the sub-category's display name when there is no pick;
     - an AceGUI **CheckBox** "In macro", width **78**, with the tooltip "Include X in the macro body."
   - The rows carry no score button and no Remove.
3. A 12 px spacer, then **Reset category…**.

**Drag:** each section has its own flat ReorderList controller, so a drag cannot cross sections. `onMove` calls `Selector.MoveCompositeRef(catKey, orderField, from, to)` (`Selector.lua:806-830`). That is a splice, written through `KCM.Schema:Set("categories.<KEY>.<orderField>")`, followed by `afterMutation("options_aio_move_drag")`.

- **Rows:** fixed membership, locked to the section. HP_AIO has In combat HS, HP_POT and Out of combat FOOD. MP_AIO has MP_POT and DRINK. That is **1-2 rows a section, 3 a tab at most**.
- **Not stepped, and no in-place repaint:** `repaintInPlace` refuses composites (:1025).
- **Saved data:** `categories.HP_AIO = { enabled = {HS=true, HP_POT=true, FOOD=true}, orderInCombat = {"HS","HP_POT"}, orderOutOfCombat = {"FOOD"} }` (`defaults/Profile.lua:77-86`). The checkbox writes the whole `enabled` map through `categories.<KEY>.enabled`.
- **Tests:**
  - `test_settingsui_optionsui.lua:287-321`: two flat controllers, and both are canceled on re-render.
  - The same file, :250-277: the legend has no star.
  - The same file, :334+: the handle gutter.
  - `test_settingsui_category.lua:44-64, 436-456, 458-495`: reset, the Enabled checkbox stores a real boolean, and the writes go through the schema.
  - `test_skin.lua:173`.
  - `perf.lua`: `macrosTabHPAIO` and `macrosTabMPAIO`.
  - `test_selector.lua:602-660`: MoveCompositeRef.
- **Smoke:** PRIO-12, 13, 19, 20, 21, 22, 23, 24, 25, 33, 34; IRRCM-1; IRRCM-5; SLASH-7.

---

## 3. `settings/CategoryPoison.lua` `renderSpellSection`: Retail Poison tab

### What the player sees today (`renderSpells`, :234-259; Retail only, `MODEL.kind == "spells"`)
1. The **Macro** heading, the drag icon, the sentence on what the macro casts, then the key "✓ known ✗ not known". Then the 8 px spacer.
2. A **Lethal** section with Deadly, Amplifying, Instant and Wound, then **Non-lethal** with Atrophic, Numbing and Crippling.
   - The row shape is identical to the composite rows (`renderSpellRow`, :181-205): handle slot | `KCMItemRow` at **0.72** (the spell's id and icon, with the family label as fallback) | CheckBox "In macro" at **78**.
   - Each section has its own controller. `onMove` calls `MoveCompositeRef("POISON", "lethal"|"nonLethal", …)`.
3. **Reset category…**

- **Rows:** fixed membership, **4 and 3**.
- **Saved data:** `categories.POISON = { lethal = {...tokens}, nonLethal = {...}, enabled = {TOKEN = bool}, added/blocked/pins/discovered unused }` (`defaults/Profile.lua:55-61`). These are schema rows of type `order` and `map` (:118-128).
- **Tests:** only `tests/test_poison.lua:390-401` ("the tab draws on both clients"), which checks that it renders with no error, and :383 (order normalization).
- **Coverage gap:** this call site is in neither `test_skin.lua:170-175`'s owner-site table nor the gutter test in `test_settingsui_optionsui.lua`, which only exercises FOOD, HP_AIO, Stat Priority and the macro bar.
- **Smoke:** POISON-7 and POISON-9 (drag Instant above Deadly, untick In macro, reset); IRRCM-1. IRRCM-5 does not name Poison.
- **Forever's Poison tab is site 1:** the single list plus `RenderHands`.

### Ways onto ReorderPool, for sites 2 and 3 together
The two sites share one row shape, so one design covers four sections (HP_AIO ×2, MP_AIO ×2, Retail Poison ×2). The perf gain is nil at 1-4 rows. The reason to move is the owner's call 6 ruling ("Rewrite them now") and having one gesture implementation.

**2/3A. A native "toggle row" pool. Two pools on the Macros ctx, one for each section slot, reused by every composite tab and the Retail Poison tab. Each pool sits on its own holder under its section heading.**
- The row is handle | item cell (the 1A helper) | the "In macro" control at the right. The skin has no painter for a raw CheckButton (no hit in `libs/LibKa0s/SkinPaint*.lua`). The control can be:
  - **(i)** A hand-skinned native `CheckButton` with the label "In macro". It looks like today, but it is new skin code.
  - **(ii)** The house glyph toggle (`KCM.SkinPanelGlyph`, as on Buttons and Stat Priority). An unticked row would also be `dimmed = true` but still `draggable`, which the spec allows. **Clash:** the item cell already shows ✓/✗ for "in bags / known". A second ✓/✗ would mean two things on one row, so it needs a different mark, or the owned state moves to icon desaturation.
- **What the player sees differently:**
  - Under (i), nothing.
  - Under (ii), the checkbox becomes a glyph, and an unticked row is visibly dimmed, the way a hidden bar slot is.
- **Cost: medium.** It reuses 1A's cell helper, so it is cheap only if done together with 1A.
  - Tests to rewrite: the two-controller test in `test_settingsui_optionsui.lua` (it becomes two pools, kept across renders rather than canceled), the composite-checkbox tests in `test_settingsui_category.lua`, and the `test_skin.lua` site table. Add Poison to both pin tables.
  - Smoke: PRIO-19 to 23, PRIO-33, POISON-7 and POISON-9 re-run.

**2/3B. One pool a tab across both sections, using the library extension in 4C (the boundary gap).**
- Set `boundary` = the first section's count. The gap after the boundary holds a host-drawn heading line ("Out of combat" / "Non-lethal"), about 40 px to match the gap `H.Section` gives.
- **What the player sees differently:** the second heading is a font string inside the list instead of an AceGUI Heading, which can differ slightly in spacing and skin replay.
- **Cost:** a library minor and a tag. It is more fragile than 2/3A, because the heading styling must match `H.Section`.

**2/3C. The hybrid from 1C.** Keep `KCMItemRow` and an AceGUI CheckBox held forever inside the pooled rows.
- **What the player sees differently:** nothing.
- **Cost:** small to medium. It carries 1C's risks, and AceGUI CheckBox callbacks would need rebinding in `bind` (closures over `cfg` and `ref` → read `row.index`).

---

## 4. `settings/MacroBarSlots.lua` `newSlotList`: Macro Bar → Buttons tab

### What the player sees today (`renderSlotList`, :404-421)
- Above the list there is a one-line hint, and below it **Reset slot order**. Both are drawn by `settings/MacroBar.lua`, as BAR-2 describes.
- **The shown slots**, in bar order. Each slot is an AceGUI `SimpleGroup` with no layout, full width, height **32** (the stride). Inside it a **raw** row frame, 28 tall, is anchored to the top, which leaves a 4 px gap (:331-360). The rows come from a host free list: `slotPool` plus an attic, `buildSlotRow` and `applySlotRow`, at :206-300. Each row is:
  - the library handle (30 px gutter, art "segment");
  - a **glyph Button 18×18** at gutter + 12 px: ReadyCheck ✓ (`sem.good`) or ✗ (`sem.bad`). A click toggles it, and the tooltip says what the click will do;
  - the slot's display name, GameFontNormal, right-justified 12 px from the right edge, in `accent` when shown and `disabled` when hidden.
- **A rule:** an AceGUI `Heading`, empty text, **12 px** tall, only when both groups are non-empty (:362-368).
- **The hidden slots:** the same rows, registered with `draggable=false` and `dimmed=true`, so they have no handle and a muted box.
- One ReorderList with `boundary = #shown` and `stride 32`. `onMove` → `moveSlot` → `movedOrder` (a splice) → `commitSlots`, which is refused in combat. Otherwise it makes one `Schema:SetMany`, structural.
- **A tick:** `toggledSlot` writes `macroBar.shown` and `macroBar.order` in one batch. Unticking sends the slot to the top of the hidden group, and ticking sends it to the end of the shown group.

- **Rows:** 16 on both clients (16 categories each: `tests/test_forever.lua:18-25`, BAR-2). From 0 to 16 shown.
- **Saved data:** `macroBar.order` (an array of 16 keys) and `macroBar.shown` (a map, `false` means hidden) (`defaults/Profile.lua:393-396`). These are whole-value schema rows (`settings/MacroBar.lua:648-654`).
- **Tests:** `tests/test_macrobar_buttons.lua`, 14 cases.
  - Shown first, hidden dimmed with no handle, `boundary == 14`, and `#rec.specs == 16` (:100-123).
  - The splice, and a drop in place writes nothing.
  - Tick and untick placement; every slot can be hidden.
  - The cancel happens before the scroll is cleared.
  - Refused in combat.
  - One bar re-apply.
  - "The rule sits between the groups, and only when both have a slot" (:360-373, which checks the sequence `S…SHSS`).
  - The options test (:375-389).
  - The debug sink.
  - Without the library, rows draw with no controller.
  - Also `test_skin.lua:174`, `test_skin_surfaces.lua` (`openPage … "Buttons"` and its carried-mark checks), `perf.lua` `macroBarPageTabButtons` (22 widgets, 66 frames), and the gutter test.
- **Smoke:** BAR-2, BAR-16 ("Drag past the rule → the line stops at the rule and the row lands last among shown"), BAR-18 (untick all → sixteen dimmed rows and no rule), BAR-24, BAR-37, PRIO-25, 26, 27, IRRCM-5, PROFILE-3.

**Note:** the drop arithmetic does not actually depend on the rule. Hidden rows cannot be dragged, and the boundary clamps every drop to the shown group, so the extra 12 px under the rule never enters a drop computation. The blocker is only that ReorderPool's layout cannot draw a gap or a heading at one place.

### Ways onto ReorderPool

**4A. Two pools with the rule between them. The look stays the same.**
- A "shown" pool: `count = #on`, no boundary, `onMove = moveSlot`.
- An AceGUI Heading rule.
- A "hidden" pool: `count = #off`, every row `draggable=false` and `dimmed=true`, no `onMove`.
- `create` is the existing `buildSlotRow` body (glyph plus label). `bind` is `applySlotRow` plus the ghost spec. Each pool sits on its own holder, with height `Height() + 4`.
- **What the player sees differently:** nothing.
  - BAR-16's "line stops at the rule, lands last among shown" holds, because the pool clamps to its count.
  - The hidden pool is a pool used as a plain list. That is a slight misuse, but it keeps the library's dimmed box.
- **Cost: small.** The host's own `slotPool` and attic go away.
  - Tests: `#rec.specs` becomes 14 + 2 across two lists, and the boundary assertion becomes a count. The rule test stays.
  - Smoke: re-run BAR-16, 18, 37 and PRIO-25 to 27.

**4B. One pool, with the rule drawn inside the row gap.**
- `count = 16`, `boundary = #on`. `create` adds a 1 px rule texture to each row. `bind` shows it only on row `#on + 1`, anchored about 2 px above the row's top, inside the 4 px gap. It is coloured from the skin's rule token through the host facade.
- **What the player sees differently:** the 12 px rule band is gone. The hidden group sits one normal 4 px gap below the shown group, with a thin line in it. A variant drops the rule entirely, as Stat Priority does: it has no rule between included and excluded and relies on dimming alone.
- **Cost: smallest.** Tests: the rule-sequence test is rewritten. Smoke: the BAR-16, 18, 37 wording is amended.

**4C. Library extension: ReorderPool minor 2 gains `boundaryGap = px`, plus an optional `boundaryRule` painted from the owner's skin.**
- Rows after the boundary are offset by the gap, and `Height()` adds it. The engine is untouched: drops never cross the boundary, and both groups shift together.
- **What the player sees differently:** nothing on Buttons.
- **Side benefits:**
  - Stat Priority could gain the same rule.
  - It would serve MultiMeters' Columns list, which also has a divide (PRIO-13 mentions it), and 2/3B.
- **Cost:** a LibKa0s minor, its docs and test, a tag and re-vendors. Tags need the owner's go-ahead, and the change touches the shared engine's layout contract.

---

## 5. Cross-cutting notes for the decision

- **Where the payoff is:** almost all of it is site 1, on Forever's long tabs (Elixir 48, Stat Food, Scroll, Poison). Every drag or Remove there is a structural rebuild of about 6.6 AceGUI widgets a row. Sites 2 and 3 have at most 4 rows, and site 4's rows are already raw pooled frames; it only saves 16 `SimpleGroup`s and a Heading a render. For those three the reason to move is the owner's ruling and having one gesture implementation, not frame time.
- **Sharing the work:** a native item-cell helper extracted from `KCMItemRow` is the shared piece that makes 1A and 2/3A affordable together. If all three Macros sites move, `KCMItemRow`, `KCMIconButton` and `KCMScoreButton` could be retired. `MakeCheckbox` stays, because the Battle Rez mouseover toggle uses it.
- **Lifecycle change for every option:** move from cancel-and-rebuild to the Stat Priority park-and-place pattern. Keep `cancelReorder`'s position before `H.ResetScroll` for the parking step. With pools on the ctx, the composite "list of controllers" seam (`ctx.kcmReorder` as an array) becomes named pools.
- **Doc and record changes:**
  - `docs/ARCHITECTURE.md:283-296` ("Reorder lists" table) and the STAYS comments at `Category.lua:894`, `CategoryComposite.lua:143`, `CategoryPoison.lua:210` and `MacroBarSlots.lua:379`.
  - `docs/performance.md`: the item 2 deviation (:304) and the stepped-list row (:263).
  - Smoke row IRRCM-5 ("the other reorder lists are unchanged") must be replaced by new rows.
- **Pinning gap to close whichever option is chosen:** the Retail Poison ReorderList call is not pinned by the owner-site or gutter tests.
- **Options that need an owner ruling or mockups:** 1B (row actions moved off the row), the glyph variant of 2/3A(ii) (a ✓/✗ clash with the owned mark), 4B (the rule tightened or dropped), and any library extension (4C, 2/3B, 1D), because it needs a tag.
