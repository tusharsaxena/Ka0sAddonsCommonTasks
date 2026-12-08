# LibKa0s#122: a shared export surface for every table view (`LibKa0s-Export-1.0`)

Input note for the 2026-12-08 collection sweep, M1. Issue: <https://github.com/tusharsaxena/LibKa0s/issues/122>
(enhancement, `state:triaged`, `severity:medium`; deferred 2026-11-30, now in scope).

**Owner ruling (00_PLAN.md, "#122 Export"):** design it fully, build `LibKa0s-Export-1.0` in **v1.129.0**, and
adopt it in Ka0s Loot History on all five History-window tabs: History, Insights, Timeline, Holdings and Farm,
including the Farm Details tabs and the sessions list.

Baselines read: LibKa0s `e61a8c7c` (v1.128.0), LootHistory `5cebd105` (vendors v1.128.0).

---

## Problem

1. **Only two of the five tabs export.** The filter bar's Export button routes on the active tab
   (`LootHistory/modules/BrowserViews.lua:560-574`). History gets the loot-row CSV. Insights gets the
   sectioned analytics CSV through its spec's `export` hook (`modules/Browser.lua:554-562`). Timeline,
   Holdings and Farm each declare a `filters` set with no `export` key (`modules/Timeline.lua:615`,
   `modules/HoldingsTab.lua:681`, `modules/FarmTab.lua:515`), so `B:ApplyTabFilters` grays the button there
   (`modules/BrowserViews.lua:42`). The Farm Details window (`LootHistoryFarmDetails`, six tabs) and the Farm
   tab's Insights view offer no export at all.
2. **The export machinery is hand-rolled per addon.** Loot History's `modules/Export.lua` (632 lines) carries
   an RFC-4180 field quoter (`:47-52`), a column-table serializer (`:123-136`), a second sectioned serializer
   (`:171-180`, `:343-357`), a Data Set modal (`:473-591`) and the copy-window lease (`:405-438`). Ka0s Bank
   Ledger's `modules/Export.lua` is the same file with the addon name changed: `csvField` `:22`,
   `serializeCSV` `:66`, `InsightsCSV` `:230`, `ensureCopyWindow` `:278-316`, the modal `:372-486`. Ka0s
   MultiMeters has a third quoter, the only secret-aware one (`modules/Export.lua:192-199`), and its own modal
   (`modules/Export_Modal.lua`, `COPY_NAME` `:126`). LibKa0s already promoted the copy window
   (`LibKa0s/WidgetsCopyWindow.lua:58-73`, "four copies before this member"), but stopped there. Each
   addon still owns the serializer, the modal and the format.
3. **CSV is the only format.** Pasting into a spreadsheet works best with TSV (the clipboard's native
   tabular format), and a Markdown or aligned plain-text table is what a player pastes into Discord or a
   bug report. Nobody offers either.
4. **Exported cells carry display markup if a view reuses its display text.** The farm lists' money cells
   are `FarmModel.Coins` / `GoldCoins` / `RateCoins` = `NS.Compat.CoinMarkup` (`modules/FarmModel.lua:759-766`),
   which is texture markup (`|T…|t`). The sessions list's star is `NS.IconMarkup` (`modules/FarmTab.lua:126-130`)
   and colors come from `|c…|r`. An export built naively on the views' `text` functions writes
   `12|TInterface\MoneyFrame\UI-GoldIcon:0:0:2:0|t 34|T…` into the spreadsheet.

What the issue asks for: a view declares its columns and its row source (filters applied), and the library
supplies the formats, the one button and the copy window.

## Current code (file:line)

### LibKa0s (v1.128.0)

| What | Where | Reused by the design |
|---|---|---|
| `Widgets.CopyWindow(d)`: lazy handle, `:Show(text)` with the load-bearing width→text→cursor→show→focus→highlight order, FULLSCREEN, companion header, resizable, skinned by `addonName` | `LibKa0s/WidgetsCopyWindow.lua:280-329` (descriptor `:101-133`, defaults `:75-78`) | yes, unchanged: the export window's output |
| `Widgets.Dropdown` (house dropdown, no `UIDropDownMenu`) and `Widgets.CloseMenu` | `LibKa0s/WidgetsDropdown.lua`; members `docs/api/Widgets/members-31.4.7.18.3.8.8.7.4.2.2.json` | yes: Data set and Format pickers |
| `Widgets.HeaderButtons(bar, { companion = true, … })` | `LibKa0s/WidgetsHeader.lua`; doc `docs/api/Widgets/version-31.4.7.18.3.8.8.7.4.2.2-docs.md:279` | yes: the modal's close |
| `Core.ApplySkin(f, nil, owner)`, `Core.MakeCloseButton`, `Core.MakeResizable` | `LibKa0s/Core.lua` (members-20.2) | yes |
| Skin facade `S.Header`, `S.Shell`, `S.Button` | `LibKa0s/Skin.lua:34`, `LibKa0s/SkinPaintControls.lua:227-236` | yes: modal chrome and its button |
| `Compat.CanAccess(v)` / `Compat.IsSecret(v)` | `LibKa0s/Compat.lua:191-208` | yes: the per-cell secret guard (call-time lookup) |
| Release mechanics: file minors, `tests/majors.lua` row, API doc + member manifest gates | `docs/releasing.md` steps 1-7; `tests/majors.lua:16-`; `tests/test_versioning.lua` | binding |
| Load order | `LibKa0s/LibKa0s.xml:59-69` (the Widgets block) | new files go directly after `WidgetsDragPlace.lua` |

### Loot History, the export path today

| What | Where |
|---|---|
| Filter-bar Export button (word button, no mark) → `B:OpenExport()` | `modules/BrowserFilterBar.lua:531-542` |
| Tab routing: a spec's `export(title)` wins, else History loot rows (All Data = `Database:Export({})`, Current View = `BrowserTable:OrderedFilteredRecords()`) | `modules/BrowserViews.lua:560-574`; `modules/BrowserTableGroup.lua:230`; `core/Database.lua:959` |
| Insights' `export` hook (All Data / Current View over `Database:Stats`) | `modules/Browser.lua:554-562` |
| The tab registry contract (`export(title)`, `filters`) | `modules/Browser.lua:227-243`, `:357` |
| Export disabled where `filters` omits `export` | `modules/BrowserViews.lua:22-25`, `:42` |
| History CSV columns `{ header, fn }` (55-ish, incl. per-provider `auc_*`, ledger, progress) | `modules/Export.lua:69-120`; `E:CSV` `:134-136` |
| Insights CSV: `Section,Label,Count,Value`, seven emitters | `modules/Export.lua:147-357` |
| Plain money for CSV (`Ng Ns Nc`) | `modules/Export.lua:20-26` (file-local `money`) |
| The modal `LootHistoryExportWindow` (DIALOG, toplevel, 372x150, Data Set dropdown, "Export to CSV") | `modules/Export.lua:473-591`; `E:Open` `:610-627`; `E:Hide` `:593`; `E:ApplyChrome` `:630` |
| Ledger-reset "export first" re-offer on modal hide | `modules/Export.lua:575-581` |
| Copy window lease `LootHistoryExportCopyWindow` (mono face, anchored to the History window) | `modules/Export.lua:405-438`; seam `core/WidgetsSetup.lua:239-241` |
| Golden byte snapshots of both CSVs | `tests/export_golden.txt`, `tests/analytics_golden.txt`, `tests/test_export.lua` |
| Stand-down hides it | `core/LifecycleSetup.lua:227` |

### Loot History, each tab's data source

| Tab / surface | Rows on screen come from | Columns declared at |
|---|---|---|
| **History** | `BrowserTable:OrderedFilteredRecords()` (`modules/BrowserTableGroup.lua:230`), `Database:Export({})` for all | `modules/Export.lua:69-120` (export set); display set `modules/BrowserTable.lua:194` |
| **Insights** | `Database:Stats(B:CurrentFilter("Insights"))` | `modules/Export.lua:343-357` |
| **Timeline** | `TM.Build(TL:Params(f))` (`modules/TimelineModel.lua:323-352`, `modules/Timeline.lua:287-326`); visible series `TM.Visible` (`:354`), flows `TM.Flows` (`:209-224`) | none (a chart) |
| **Holdings** | `HT.BuildModel(filter, expanded, sortKey, sortAsc, groupBy, collapsed)` → lines of kind `header` / `thing` / `holder` (`modules/HoldingsTab.lua:227-272`) | `HT.COLUMNS` `modules/HoldingsTab.lua:36-53` |
| **Farm: sessions list** | `FT.Rows(NS.Farm:ActiveStore(), FT.StoreKind(), CurrentFilter("Farm"), measure)` (`modules/FarmTab.lua:111-119`), sorted inside the `FarmList` (`modules/FarmList.lua:223-238`, data private) | `FT.COLUMNS` `modules/FarmTab.lua:135-152` (FarmList shape `{ key, label, text, sort }`) |
| **Farm: Insights view** | `FV.Model()` = `FarmInsights.Build` → `{ tiles, zones, items, money, trend }` (`modules/FarmInsightsView.lua:88-93`, `modules/FarmInsights.lua:176-187`) | `ZONE_COLUMNS` / `ITEM_COLUMNS` / `MONEY_COLUMNS` `modules/FarmInsightsView.lua:43-60` |
| **Farm Details: six tabs** (Items, Money, Currencies, Costs, Activity, Log) | `ROWS[tab](s)` (`modules/FarmDetails.lua:476-479`; `FD.ItemRows` `:160`, `MoneyRows` `:171`, `CurrencyRows` `:181`, `CostRows` `:197`, `ActivityRows` `:264`); Log = `logRows(s)` newest first (`:352-357`), cells via `FD.LogEntry(s, line, measure)` (`:336`) | `SPECS.<tab>.columns` `modules/FarmDetails.lua:410-470` (FarmList shape) |

### Other addons that hand-roll an export or copy window

| Addon | Where | Shape |
|---|---|---|
| Ka0s Bank Ledger | `modules/Export.lua:22-486` | LH's twin: row CSV + Insights CSV + Data Set modal + `Widgets.CopyWindow` |
| Ka0s MultiMeters | `modules/Export.lua:192-199` (secret-aware `CsvField`), `:377` (`Export.CSV`), `:544-948` (chat send); `modules/Export_Modal.lua:126` | CSV + **send to chat**; own modal |
| Every DebugLog host | `core/DebugLogSetup.lua` (via `LibKa0s-DebugLog-1.0`'s copy window) | diagnostics text, not a table: out of scope |

## Design

### Shape of the major

`LibKa0s-Export-1.0`, a new major, two files, paired on the shell like Callout and WaypointArrow:

| File | Minor constant | Content | Needs a client |
|---|---|---|---|
| `LibKa0s/Export.lua` (primary) | `MINOR = 1` | the pure serializer: `Serialize`, `Cell`, `Plain`, `FORMATS`, `IsBook` | no (headless-testable) |
| `LibKa0s/ExportWindow.lua` | `WINDOW_MINOR = 1`, guarded by `lib.__windowMinor` / `lib.__windowShellMinor` | the export modal handle, `lib.Window(d)` | yes |

Version key **1.1**. `Confirm in-game`: `LibStub("LibKa0s-Export-1.0").MODULES` → `{ Export = 1, ExportWindow = 1 }`.

Why a major of its own and not more Widgets: the serializer is pure data and has no Widgets dependency. A
host such as MultiMeters could want `Serialize` without the modal. The window is a composition of Widgets,
Core, Skin and Compat members, all looked up **at call time**, each optional except `Widgets.CopyWindow` and
`Widgets.Dropdown`. No `NEEDS_*` floor. Promotion test (library-stack-§7, *What earns promotion*): LH and
Bank Ledger carry the same serializer and modal, and MultiMeters a third quoter, so the bar is met.

### Data shapes

```lua
-- A COLUMN. FarmList's column spec is a valid Export column as-is (key, label, text).
column = {
  key    = "qty",                 -- required; unique within its table
  label  = "Qty",                 -- header cell; default = key
  export = function(row) end,     -- optional: the export cell (plain). First choice.
  text   = function(row) end,     -- optional: the display cell; escape-stripped by Plain. Second choice.
                                  -- Neither: row[key].
  raw    = function(row) end,     -- optional: a machine sibling (copper, seconds, epoch), emitted as a
                                  -- second column right after this one when opts.raw is on
  rawLabel = "QtyRaw",            -- optional; default label .. "Raw" (LH's existing *Raw convention)
}

-- A TABLE.
tbl = { title = "Items", columns = { column, ... }, rows = { row, ... } }  -- rows: any values, in display order

-- A BOOK: several tables in one export (Farm Insights' four tables, Farm Details' "all tabs", Timeline's
-- series + flows).
book = { title = "Farm session", tables = { tbl, ... } }
```

A row is opaque to the library. It is only ever passed to the column's functions or indexed by `key`, so
a view hands over its own row objects (records, FarmList entries, packed log lines) with no copy.

### `Export.lua`: the pure serializer

```lua
local Export = LibStub("LibKa0s-Export-1.0")

Export.FORMATS            -- { "csv", "tsv", "markdown", "text" } (order = menu order)
Export.FORMAT_LABEL       -- { csv = "CSV", tsv = "TSV", markdown = "Markdown", text = "Plain text" }
Export.IsBook(data)       -- true for { tables = {...} }

Export.Serialize(data, format, opts) -> text, info
--   data    a table or a book
--   format  one of FORMATS (an unknown format is an error raised at the call: a host bug)
--   opts    { raw = bool        -- default true for csv/tsv, false for markdown/text
--           , eol = string      -- default "\r\n" for csv (RFC 4180, LH's existing bytes), "\n" otherwise
--           , header = bool     -- default true
--           , layout = "blocks" | "sections"   -- a book's layout, default "blocks" (below)
--           , sectionLabel = "Section"         -- the column "sections" prepends
--           , maxWidth = 60 }   -- text format: a column is padded to its widest cell, capped here
--   info    { tables = n, rows = n, cells = n, secrets = n }   -- for the host's one debug line
--           (debug-logging-§8: the size, never the text)

Export.Cell(v) -> string, wasSecret     -- one cell normalized (below), before format escaping
Export.Plain(s) -> string               -- UI escapes stripped (below)
```

**Cell normalization, in this order** (`Export.Cell`):

1. `nil` → `""`.
2. **Secret guard first**, before any `tostring`, comparison or pattern call: `Compat.CanAccess(v)`,
   resolved at call time (`LibStub("LibKa0s-Compat-1.0", true)`, else the global `canaccessvalue`, else
   `issecretvalue`, else accessible). Not accessible → `""` and `info.secrets + 1`. The reason it comes
   first is MultiMeters' finding (`modules/Export.lua:183-188`): `tostring` on a secret answers a secret
   string rather than raising, and that string poisons the `find`/`gsub` that follow.
3. `number`: NaN or ±inf → `""`; otherwise `tostring(v)`. That keeps LH's bytes, because `csvField` also
   uses `tostring`.
4. `boolean` → `tostring(v)`.
5. `string` → `Export.Plain(v)`.
6. Anything else (table, function) → `""`. A column that returns a table is a host bug, and an empty cell
   is better than `table: 0x…` in a spreadsheet.

**`Export.Plain(s)`** strips the client's UI escapes in one pass. `|cAARRGGBB` → `` and `|r` → ``.
`|T…|t` → `` and `|A…|a` → ``. `|H…|h[text]|h` → `[text]`, so a link keeps its visible name.
`|K…|k` → `` (a protected BattleTag string is never written out). `|n` → a space, and `||` → `|`.
Coin texture markup stripped this way leaves `12 34 56`, which is meaningless. That is why money
columns must declare `export` (plain `Ng Ns Nc`) and `raw` (copper), and not rely on `text`. The
adopter rules below cover it.

**Format escaping** (after `Cell`):

| Format | Header | Field rule | Row join | Line end |
|---|---|---|---|---|
| `csv` | labels | RFC 4180: quote when the cell matches `[,"\r\n]`, double embedded `"` (byte-identical to LH `modules/Export.lua:47-52`) | `,` | `\r\n`, plus a trailing one |
| `tsv` | labels | `\t`, `\r`, `\n` → one space; no quoting | `\t` | `\n` |
| `markdown` | `\| a \| b \|` + `\| --- \| ---: \|` (a column with `align = "RIGHT"` gets `---:`) | `\|` → `\\|`, newlines → space | `\| ` … ` \|` | `\n` |
| `text` | labels, then a `-` rule | newlines → space; padded to the column's widest cell (UTF-8 character count, computed in Lua as `#s:gsub("[\128-\191]", "")`, so there is no `strlenutf8` dependency), capped at `maxWidth` with a trailing `…`; `RIGHT` columns right-padded on the left | two spaces | `\n` |

**A book.** `layout = "blocks"` (the default): each table is written in turn, separated by one empty line,
and headed by its title: a one-cell title row in csv/tsv, `### Title` in markdown, and `Title` underlined
with `=` in text. `layout = "sections"`: valid only when every table has the same column keys (otherwise an
error at the call). It writes **one** table with a leading `Section` column holding each table's title.
That is the layout a spreadsheet pivots on.

**The raw sibling.** With `opts.raw` on, a column that has `raw` is followed by `rawLabel`, whose cell is
`Cell(raw(row))`. History's export set already spells its Raw columns out as columns of their own
(`vendorPrice`, `vendorPriceRaw`, …), declares no `raw`, and so is unaffected.

### `ExportWindow.lua`: the modal

```lua
local win = Export.Window(descriptor)   -- a lazy HANDLE (no frame until the first Open), or nil with no
                                        -- client or no descriptor.addonName (as CopyWindow)
descriptor = {
  addonName  = "LootHistory",                  -- required: skin owner, close art, settings opener
  name       = addonName .. "ExportWindow",    -- the modal's GLOBAL name (UISpecialFrames)
  copyName   = addonName .. "ExportCopyWindow",-- the copy window's global name
  copyTitle  = "Export \226\128\148 Ctrl+C, then Esc",
  font, fontSize = 10,                         -- the copy window's face (a PATH; mono for csv/text)
  anchorTo   = function() return frame end,    -- consulted on every Open and every copy Show
  isLocked   = function() return bool end,     -- gates the title-bar drag
  strata     = "DIALOG",                       -- above a HIGH window, below the FULLSCREEN copy window
  makeButton = function(parent, text, w, h, onClick, icon) end,   -- optional host flat button;
                                               -- default UIPanelButtonTemplate + S.Button(owner)
  onShow     = function(frame) end,            -- host chrome (LH: Browser:ApplyChrome, scale/opacity)
  onHide     = function(frame) end,            -- host after-hook (LH: the ledger-reset re-offer)
  onExport   = function(info) end,             -- after each export; info = Serialize's info +
                                               -- { format, dataset, chars }. Never the text.
  formats    = { "csv", "tsv", "markdown", "text" },   -- the handle's default set and order
  strings    = { dataSet = "Data set: ", format = "Format: ", button = "Export to %s" },
}

win:Open(view) -> true | false, reason
view = {
  title    = "Export Holdings",                -- the modal's title
  datasets = {                                 -- 1..n; with one, the Data set row is not drawn
    { key = "currentView", label = "Current View", get = function() return tblOrBook end },
    { key = "allData",     label = "All Data",     get = function() ... end },
  },
  default  = "currentView",                    -- else datasets[1]
  formats  = { "csv", "tsv" },                 -- optional subset/order for this view
  opts     = { layout = "sections" },          -- optional Serialize opts for this view
  anchorTo = function() return frame end,      -- optional per-view override (the Details window)
}
win:Hide()
win:GetFrame()          -- nil before the first successful Open (test seam, as LH's E:Window)
win:GetCopyWindow()     -- the Widgets.CopyWindow handle (test seam, as LH's E.__copyWindow)
win:Export(key, format) -- the button's body, callable headless: get → Serialize → copy:Show; answers text
```

**Behavior.**

- **Built once, by name**, on the first `Open`. A frame carrying a global name is never rebuilt, and a
  refused build creates nothing. Before creating anything, `Open` checks `Widgets.Dropdown` and
  `Widgets.CopyWindow` and answers `false, "widgets"` without them. The host prints its own degraded line,
  as LH does today (`modules/Export.lua:612-618`).
- **Layout** (372 wide): title band 30, then Data set dropdown, Format dropdown and the button, each 24 high
  at 8 px gaps. The height is 182, or 150 when the Data set row is hidden. The button reads
  `Export to CSV` / `Export to TSV` / `Export to Markdown` / `Export to Plain text`. The word stays,
  matching LH's "NO MARK ON EXPORT" ruling (`modules/BrowserFilterBar.lua:531`), and the mark is
  `spreadsheet` for csv/tsv, none otherwise.
- **Memory**: within the session the handle remembers the last format and, per view title, the last
  dataset key. A remembered key the new view lacks falls back to `view.default`. Nothing is persisted, so
  no schema row and no settings-panel row are needed in any adopter.
- **Chrome**: a companion window. `HeaderButtons(… companion = true)` draws the close alone.
  `Core.ApplySkin(f, nil, addonName)` paints the Shell, and `S.Header` the band. Toplevel, clamped,
  movable unless `isLocked()`. Registered in `UISpecialFrames` by name, with the type check.
- **Every close path closes the menu**: `OnHide` → `Widgets.CloseMenu()` (LH's `:571`, promoted), then
  `descriptor.onHide`.
- **The copy window**: one `Widgets.CopyWindow` per handle, built lazily with `copyName`, `font`,
  `copyTitle`, and `anchorTo` = the view's, else the descriptor's. Text goes in through `:Show(text)`, so
  the selection-order contract stays in one place.
- **Combat**: allowed. Nothing here is protected, and see taint below. The serializer is synchronous. LH's
  largest set, All Data History, is the same O(rows × columns) concat it is today.

**Both clients.** Retail (Midnight) and WoW Forever run the same code. Only frame, EditBox, Backdrop and
UIPanel templates are used, the ones `WidgetsCopyWindow.lua` already relies on in both. On Forever there is
no `issecretvalue` or `canaccessvalue`, so the guard answers "accessible" through `Compat.CanAccess`'s
fallback (`LibKa0s/Compat.lua:204-207`). UTF-8 width counting is done in pure Lua. No `C_*` namespace is
touched.

**Secret-value safety.** Every cell passes `Cell`, and `Cell` asks `CanAccess` before any other operation
on the value. A secret becomes an empty cell and is counted in `info.secrets`. The host's debug line can
say "3 cells withheld" without the values. Column functions run in the host's code, and the host remains
responsible for not doing arithmetic on a secret before returning it. The adopter rules say so: return the
raw value and let the library guard it. LH's exported data is SavedVariables, ledger rollups and its own
computed models, none of them secret. The guard costs one call per cell.

**Taint safety.** No secure template, no protected call, no hook on a Blizzard frame or function. The
pickers are Widgets' own dropdown, never `UIDropDownMenu`, whose shared state is the classic taint vector.
The only Blizzard global written is `UISpecialFrames` (a `table.insert` of a name), which the copy window
already does. Opening, exporting and closing in combat touches nothing restricted.

### Rules for an adopting view (go in the API doc)

1. Columns describe **what the player sees, in display order**. Rows are the **rows currently shown**:
   filters, sort and group applied, with collapsed or virtualized rows included. Export the data, not the
   viewport.
2. A money column declares `export` (plain `Ng Ns Nc`) and `raw` (copper). A duration declares `export`
   (`1h 23m`) and `raw` (seconds). A timestamp declares `export` (`YYYY-MM-DD HH:MM`) and `raw` (epoch).
3. A rate's `raw` is rounded to an integer (`math.floor(x + 0.5)`), so the spreadsheet does not get
   `1234.5678901234`.
4. A column that is only decoration (an icon, a star) declares an `export` with a word (`best`) or is left
   out of the export set.

## Files to change

### LibKa0s (v1.129.0)

| File | Change |
|---|---|
| `LibKa0s/Export.lua` (new) | the serializer, `MINOR = 1`, `lib.MODULES.Export = 1` |
| `LibKa0s/ExportWindow.lua` (new) | the modal handle, `WINDOW_MINOR = 1`, paired guard `__windowMinor` / `__windowShellMinor` |
| `LibKa0s/LibKa0s.xml:69` | two `<Script>` lines after `WidgetsDragPlace.lua` |
| `tests/majors.lua` | new row `{ major = "LibKa0s-Export-1.0", files = { "Export", "ExportWindow" }, primary = "Export", paired = { { file = "ExportWindow", minorField = "__windowMinor", probeField = "__windowShellMinor" } } }` |
| `tests/test_export.lua`, `tests/test_export_window.lua`, `tests/fixture_export.lua` (new) | see Tests |
| `docs/api/Export/version-1.1-docs.md` + `members-1.1.json` (generated by `lua tools/gen-api-members.lua`) | the contract above, including the adopter rules and a `Supersedes —` header in the TooltipBlock v1 doc's shape (`docs/api/TooltipBlock/version-1-docs.md:1-17`) |
| `docs/api/README.md` | a row in the majors table (`:81` shape) and the version table |
| `docs/releasing.md` | the minor-constant list (`MINOR` in `Export.lua`, `WINDOW_MINOR` in `ExportWindow.lua`), "one hundred and seven" → one hundred and nine, "thirty" majors → thirty-one, and the major's `paired` row in step 3's prose |
| `CHANGELOG.md` | the v1.129.0 block: `Export.lua` 1, `ExportWindow.lua` 1 (`tests/test_versioning.lua` cross-checks `lib.MODULES`) |
| `README.md`, `CLAUDE.md` | the majors list / count where they state it (read both, since the counts there are hand-kept) |
| `docs/api/CONSUMERS.md` | an Export row (LootHistory). Coordinate with #129 (below) |
| `docs/test-cases.md` | regenerated, `lua tests/run.lua --list`, CRLF kept (releasing step 6) |
| `docs/api/Widgets/version-31…-docs.md` | **no edit**: Widgets moves no minor. The copy-window section's "every export surface ends here" stays true |

### Loot History (on `feat/2026-12-08-collection-sweep`, after the M5 re-vendor of v1.129.0; no addon version bump, per owner ruling)

| File | Change |
|---|---|
| `core/WidgetsSetup.lua:239-241` (or a new `core/ExportSetup.lua`, listed in the TOC after `WidgetsSetup.lua`) | the seam `NS.ExportLib()` → `LibStub("LibKa0s-Export-1.0", true)`, and `NS.ExportWindow()`, the **one** handle: `addonName`, `name = "LootHistoryExportWindow"`, `copyName = "LootHistoryExportCopyWindow"` (both names kept, since `tests/test_layers.lua` and the strata table at `core/Constants.lua:729-736` name them), `font = NS.Constants.FONT_MONO`, `anchorTo` = the History window, `isLocked` = `NS.Browser:IsLocked`, `makeButton` = `NS.Browser.MakeFlatButton`, `onShow` = `NS.Browser:ApplyChrome(frame)`, `onHide` = the ledger-reset re-offer (moved from `modules/Export.lua:575-581`), `onExport` = the debug line (`:557-561`) |
| `modules/Export.lua` | **shrinks to the column sets and view builders.** `COLUMNS` `:69-118` become Export columns (`{ key = h, label = h, export = fn }`); `E:CSV(records)` = `Export.Serialize({ columns = …, rows = records }, "csv")` (kept for the goldens and for `Database` callers). The Insights emitters `:171-341` write **rows** `{ section, label, count, value }` in place of CSV lines; `E:InsightsTable(stats)` answers `{ columns = { Section, Label, Count, Value(export = money, raw = copper off by default) }, rows }`, and `E:InsightsCSV(stats)` = its csv serialization. `money` is published as `E.Money`. The modal `:359-627` is **deleted**. `E:Open(cfg)` becomes `NS.ExportWindow():Open(view)` with the degraded print kept; `E:Hide`, `E:Window` (= `:GetFrame()`) and `E:ApplyChrome` stay as thin wrappers; `E.__copyWindow` / `E.__showCopy` are re-pointed at the handle's copy window for `tests/test_export.lua` |
| `modules/BrowserViews.lua:560-574` | `B:OpenExport()`: every tab now has a spec `export(title)`. The History default moves into History's spec (`modules/Browser.lua:549-553`) and the fallback is deleted |
| `modules/Browser.lua:549-562` | History spec `export` → view `{ datasets = { allData, currentView }, formats = { "csv", "tsv" } }` (55 columns are unreadable as Markdown); Insights spec → `formats` all four, `get` = `E:InsightsTable(Stats(...))` |
| `modules/Timeline.lua:612-626` | `filters` gains `export = true`; spec `export(title)` → one dataset, Current View, `get = TL:ExportBook()` |
| `modules/Timeline.lua` (new `TL:ExportBook()`) + `modules/TimelineModel.lua` (new pure `TM.ExportBook(m, hidden)`) | Table "Holdings over time": rows = the union of the visible series' x values, ascending; columns `Date` (`export` `%Y-%m-%d`, or `%Y-%m-%d %H:%M` when `m.mode == "intraday"`; `raw` epoch), then one column per visible series in legend order (label = `TM.Label(holder)`, `export` = `TM.FormatHolding(m.kind, TM.ValueAt(points, x))` made plain, `raw` = the value (copper for gold, count otherwise)), Total last. Table "Flows": `Date`, `In`, `Out` from `m.flows` (`modules/TimelineModel.lua:209-224`). When the ledger is off (`TL.model == nil`, `modules/Timeline.lua:299-309`) the button stays grayed |
| `modules/HoldingsTab.lua:676-690` | `filters` gains `export = true`; spec `export` → datasets `currentView` ("Current View", one row per thing) and `byHolder` ("Current View, per character", one row per thing × holder) |
| `modules/HoldingsTab.lua` (new pure `HT.ExportTable(filter, sortKey, sortAsc, groupBy, perHolder)`) | walks `HT.BuildModel` with `expanded` = all open (a `__index → true` set) and `collapsed = nil`, so collapsed groups and closed things are exported. Columns: `Group` (only when `HT.GroupMode(groupBy) ~= "none"`, from the header line's label), `Name`, `iLvl`, `Quality` (`qualityLabel`), `Type`, `SubType`, `AH price` (`export` money, `raw` copper), `Total`, `Value` (`export` money, `raw` copper); per-holder adds `Holder`, `Count`, `Containers` (`HT.FormatContainers`), `Scanned` (`raw` epoch) |
| `modules/FarmList.lua:233-238` | a read accessor `List:Data()` → `self.data` (the sorted rows, not just the visible slice that `List:Visible()` answers) |
| `modules/FarmTab.lua:512-523` | `filters` gains `export = true`; spec `export(title)` routes on `FT.View()`: **sessions** → datasets `currentView` (`FT.list:Data()`) and `allData` (`FT.Rows(store, kind, {}, measure)` sorted the same); **insights** → one dataset, a book from `FV.ExportBook()` |
| `modules/FarmTab.lua:135-152` | `FT.COLUMNS` gains export fields: `date.export` (`%Y-%m-%d %H:%M`, `raw` `startedAt`), `char.export` (full `Name-Realm`), `active.export` + `raw` (`activeSec`), `total.export` (plain money) + `raw`, `rate.export` + `raw` (rounded), `star.export` (`"best"`/`""`, label `Best`); an export-only `name` column (the session name `FT.Matches` already searches) |
| `modules/FarmInsightsView.lua` (new `FV.ExportBook()`) | from `FV.Model()`: "Summary" (tiles as Label/Value: sessions, time, value, rate, best), "By zone" (`ZONE_COLUMNS` with `raw`s from `m.zones`), "Top items" (`m.items`), "Money" (`FV.MoneyRows` labels with copper `raw`); `layout = "blocks"` |
| `modules/FarmDetails.lua:410-470` | each `SPECS.<tab>.columns` money/share/quantity column gains `export` (plain) and `raw` (copper or number); the Log's columns read `FD.LogEntry(s, line, measure)` directly in `export` rather than the shared `logCtx` cache (`:343-350`), so an export does not disturb the bound list's memo |
| `modules/FarmDetails.lua:632-650` (`buildTabs`) | an **Export** word button at the tab strip's right end (`TAB_W` 90; the strip's six tabs take 560 of the 740 px the 760 minimum leaves), via `NS.Browser.MakeFlatButton`, `NS.Skin.Tab`-height. Click → `NS.ExportWindow():Open{ title = "Export " .. L[tab], anchorTo = details, datasets = { thisTab ("This tab": `{ title = L[tab], columns = SPECS[tab] localized, rows = rows }`), allTabs ("All tabs": a book of the six) } }`. Refused while the window shows no session |
| `core/Constants.lua:729-736` | the strata comment: the modal is the library's now (same names, same tiers) |
| `tests/export_golden.txt`, `tests/analytics_golden.txt` | **unchanged**: the byte gate that the move is behavior-neutral for CSV |
| `tests/test_export.lua` | re-pointed seams; new cases (Tests) |
| `tests/test_export_views.lua` (new) | per-tab view builders (Tests) |
| `docs/ARCHITECTURE.md` (Export path, deviation register untouched), `docs/schema.md` (export contract: History CSV unchanged, new per-view column sets), `docs/smoke-tests.md` (rows below), `docs/test-cases.md` (regen), `docs/common-tasks.md` ("add a column to an export"), `docs/module-map.md`, `README.md` (feature line: every tab exports CSV/TSV/Markdown/plain text) | doc sync |
| `CLAUDE.md` | provenance line moves with the M5 re-vendor, not here |

## Tests

### LibKa0s `tests/test_export.lua` (serializer, headless)

1. `export: csv quotes comma, quote, CR and LF and doubles embedded quotes`
2. `export: csv is byte-identical to the RFC-4180 reference (LootHistory csvField corpus)`: a fixture of LH's tricky cells
3. `export: csv ends every line, the last included, with CRLF`
4. `export: tsv replaces tab, CR and LF in a cell with one space`
5. `export: markdown escapes pipe and right-aligns RIGHT columns with ---:`
6. `export: text pads to the widest cell by UTF-8 character, not byte`
7. `export: text caps a column at maxWidth with an ellipsis`
8. `export: nil is an empty cell; NaN and infinity are empty cells`
9. `export: numbers and booleans print as tostring`
10. `export: a table or function cell is empty, never table: 0x`
11. `export: Plain strips |c|r, |T|t, |A|a and keeps a link's [name]`
12. `export: Plain drops |K protected strings and turns || into |`
13. `export: a secret cell is empty and counted in info.secrets` (with `Kit` secret stubs: `issecretvalue`/`canaccessvalue`)
14. `export: the secret guard runs before tostring` (a stub whose `__tostring` errors if reached)
15. `export: with no canaccessvalue or issecretvalue every value is accessible` (the Forever shape)
16. `export: column precedence is export, then text (stripped), then row[key]`
17. `export: raw sibling follows its column in csv/tsv and is absent in markdown/text by default`
18. `export: rawLabel defaults to label..Raw`
19. `export: a book in blocks layout heads each table and separates with one empty line, per format`
20. `export: a book in sections layout prepends Section; mismatched column keys raise`
21. `export: header = false omits the header row`
22. `export: an unknown format raises at the call`
23. `export: info counts tables, rows and cells`
24. `export: a FarmList-shaped column table serializes unchanged` (reuse of `{ key, label, text }`)

### LibKa0s `tests/test_export_window.lua` (fixture client)

25. `exportwindow: Window answers nil without addonName or without CreateFrame`
26. `exportwindow: Open builds nothing and answers false,"widgets" without Dropdown or CopyWindow`
27. `exportwindow: the frame is built once under its global name and registered in UISpecialFrames`
28. `exportwindow: one dataset hides the Data set row and shortens the frame`
29. `exportwindow: the button label follows the chosen format`
30. `exportwindow: Export(key, format) serializes the dataset and shows it in the copy window`
31. `exportwindow: the last format is remembered across opens; a missing dataset key falls back to default`
32. `exportwindow: view.formats restricts and orders the Format menu`
33. `exportwindow: OnHide closes the shared menu, then calls descriptor.onHide`
34. `exportwindow: onExport receives format, dataset, chars and counts but never the text`
35. `exportwindow: isLocked() true blocks the title-bar drag`
36. `exportwindow: view.anchorTo overrides descriptor.anchorTo for the copy window`
37. `exportwindow: the header is a companion (close alone)` (as `tests/test_header_buttons.lua`)
38. `exportwindow: a skinned owner paints the shell and the button; an unregistered owner uses Core's skin`
39. Versioning, automatic: `tests/test_versioning.lua` (majors row, `lib.MODULES` vs CHANGELOG, API doc present, member manifest regenerated and equal), and the pairing assertion for `ExportWindow`

### Loot History

40. `export: History CSV still matches export_golden.txt` (existing, kept green through the move)
41. `export: Insights CSV still matches analytics_golden.txt` (existing)
42. `export: History view offers csv and tsv, All Data and Current View`
43. `export: History TSV has the same header as the CSV, tab-joined`
44. `export: Insights table rows equal the old emitters' rows`
45. `export views: Timeline book has one column per visible series plus Total, in legend order`
46. `export views: Timeline gold raw is copper and export is plain money; a hidden series is not exported`
47. `export views: Timeline intraday mode stamps date and time`
48. `export views: Timeline flows table lists each day with in and out`
49. `export views: Holdings exports collapsed groups and closed things, with a Group column only when grouped`
50. `export views: Holdings per-character dataset has one row per thing x holder`
51. `export views: Farm sessions Current View equals the list's sorted data; All Data ignores the filter`
52. `export views: Farm sessions money and rate cells carry no texture markup; raw is integer copper`
53. `export views: Farm insights book has Summary, By zone, Top items, Money`
54. `farm details: the Export button opens the modal titled for the shown tab`
55. `farm details: This tab exports the six tabs' rows in display order; All tabs is a six-table book`
56. `farm details: Log export reads FD.LogEntry and leaves the list's logCtx untouched`
57. `export: Timeline, Holdings and Farm no longer gray the Export button` (`B:ApplyTabFilters`)
58. `export: the ledger-reset re-offer still fires when the export modal hides` (`tests/test_resetprompt.lua`)
59. `export: a degraded install (no Export major) prints the LibKa0s-missing line and builds nothing` (`tests/test_slash_degraded.lua` / `degraded_env.lua`)
60. `layers: LootHistoryExportWindow is DIALOG and LootHistoryExportCopyWindow FULLSCREEN` (existing `tests/test_layers.lua`, kept)
61. `skin tools: the copy window still passes no applySkin` (existing `tests/test_skin_tools.lua`, kept)

### Smoke rows (LH `docs/smoke-tests.md`, in-game, both clients)

- S-EXP-1 each of the five tabs and the Details window opens the modal with the expected datasets and formats.
- S-EXP-2 paste CSV and TSV into a spreadsheet: columns line up and money raw columns are numbers.
- S-EXP-3 paste Markdown into Discord: the table renders. **Verify the `|` separators survive the EditBox
  and the clipboard as single pipes** (see Risks).
- S-EXP-4 paste TSV: tabs survive the EditBox (see Risks).
- S-EXP-5 export in combat: no error, no taint report (`/console taintLog 1`).
- S-EXP-6 the ledger-reset "Export first" flow still re-asks after the modal closes.

## Adopters and adoption steps

| Adopter | This run | Steps |
|---|---|---|
| **Ka0s Loot History** | **yes**, owner ruling | 1. M5 re-vendor v1.129.0 (whole `libs/LibKa0s/` + `tests/_kit/`). 2. Characterization first: confirm `export_golden.txt` / `analytics_golden.txt` green on the vendored tag. 3. Seam (`NS.ExportWindow`), then replace the modal; goldens green. 4. History + Insights views. 5. Timeline. 6. Holdings. 7. Farm sessions + Farm insights (+ `FarmList:Data()`). 8. Farm Details button + six tabs. 9. Docs sync, smoke rows. One commit per step, `luacheck` 0/0 and the harness green at each step |
| Ka0s Bank Ledger | **no**: not in the owner's ruling | Record in `DECLINES.md` (below). Its `modules/Export.lua:22-486` is the clearest second adopter: drop-in like LH steps 3-4 |
| Ka0s MultiMeters | **no**: not in the owner's ruling | Record in `DECLINES.md`. `Serialize` could replace `Export.CSV` (`modules/Export.lua:377`) and its secret-aware quoter (`:192`); its chat-send path (`:544-948`) has no library counterpart, so the modal would stay its own |

**Declines go to `DECLINES.md`, never to GitHub issues** (owner ruling, mid-run; see the relayed request).
Rows for the M5 lead to add to `Ka0sAddonsCommonTasks/docs/2026-12-08-COLLECTION_SWEEP/DECLINES.md`:

| Addon | Library surface (major, member) | Why declined | Evidence (file:line) | Run item |
|---|---|---|---|---|
| BankLedger | `LibKa0s-Export-1.0`, `Serialize` + `Window` | Not in the owner's #122 adoption scope (LootHistory only); same shape as LH's modal | `BankLedger/modules/Export.lua:22`, `:66`, `:230`, `:278-316`, `:372-486` | #122 |
| MultiMeters | `LibKa0s-Export-1.0`, `Serialize` (`Cell` secret guard) | Not in the owner's #122 scope; chat-send export has no library counterpart | `MultiMeters/modules/Export.lua:192-199`, `:377`; `MultiMeters/modules/Export_Modal.lua:126` | #122 |

## Risks

1. **CSV byte drift breaks players' spreadsheets.** History's column order and bytes are a published contract
   (`core/Constants.lua:77-87`, "export contract"). Mitigation: the two golden files must stay green, and
   `Cell` uses `tostring` for numbers exactly as `csvField` did. `Plain` is the one new transformation. A
   stored string carrying `|` escapes would now export stripped. No such field is in the History export
   set today (`itemLink` and `sourceDetail` are excluded, `modules/Export.lua:68`), but the golden test is
   the proof.
2. **Pipes and tabs in a WoW EditBox.** The EditBox renders `|` escapes. A Markdown separator is `| `
   (pipe-space), which is not an escape, so it should display and copy as typed. A cell pipe left after
   `Plain`'s `||` → `|` could pair with a following code letter. Mitigation: the markdown escaper writes
   `\|`. This still needs **in-game verification** of copy fidelity for `|` and `\t` on both clients
   (S-EXP-3, S-EXP-4) before the release notes promise Markdown/TSV. If tabs do not survive, TSV is
   dropped from `Export.FORMATS` in a later minor, not worked around.
3. **Large exports hitch.** All Data History is already serialized synchronously today, and the new
   formats cost the same. The text format makes two passes (width, then write), roughly 2× for that format
   only. Watch for this in LH's perf scenarios. No chunking in v1.
4. **Scope creep in one release.** Two new library files plus nine LH files is the run's largest single item.
   Mitigation: library first with its own green gate and tag (pre-authorized release). LH adoption follows
   per step, each independently revertible.
5. **Display/export drift.** Columns are declared once with `text` and `export` side by side (FarmList
   specs), but History keeps a separate export column set from its display set, as it does today. A new
   History display column will not appear in the export unless added. That is documented in
   `docs/common-tasks.md`.
6. **Log tab memo.** The Details Log list memoizes cells in `logCtx` (`modules/FarmDetails.lua:343-350`). An
   export walking 2000 lines through `logCells` would thrash it. The design calls `FD.LogEntry` directly
   (test 56).
7. **Re-vendor skew.** A host on an older copy simply lacks the major. LibStub picks the highest
   `Export` minor across installed addons, and `ExportWindow` is paired on the shell, so a mixed copy
   refuses rather than mis-pairs (the multi-file idiom, `LibKa0s/WidgetsCopyWindow.lua:43-46`).

## Dependencies on other items in this run

- **#129 (consumer census, `docs/api/CONSUMERS.md`)**: the census should run **after** the Export major lands,
  or include LootHistory's planned Export row. Otherwise the census is stale on arrival.
- **#130 (`docs/adoption-prompt.md` stops at v1.78.0)**: when it is brought forward, it gains the Export
  major. Order: #122 before #130, or #130 leaves a placeholder for v1.129.0.
- **#126 (re-vendor the other consumers)** and **M5**: every addon receives `Export.lua` + `ExportWindow.lua` via
  the XML, unused and harmless. LH's adoption **requires** M5's LH re-vendor first.
- **#128 (IconBrowser peel)**, **#131 (Place width floor)**, **#132 (pixel watch `stopAt`)**, **#133 (Options
  function tooltip)**: no code dependency. Each edits the same release bookkeeping (`docs/releasing.md`
  constant list and counts, `CHANGELOG.md` v1.129.0 block, `docs/api/README.md`, `tests/majors.lua` only for
  #128 if it adds a file). Land them serially on the branch and recount "one hundred and N" once, at the
  end.
- **Standard (M4)**: no rule change is required. If WowAddonStandards wants "every table view exports" as a
  collection rule, that is an open-evolution proposal for a later harvest, not this run.

## Effort

**L.** Library: about 350 lines across two files, about 40 test cases, the API doc and the bookkeeping. LH:
the modal deleted, about 9 files touched, about 20 new cases, and docs. The Timeline and Holdings
flatteners and the Details button are the non-mechanical parts.
