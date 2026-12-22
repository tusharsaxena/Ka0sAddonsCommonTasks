# Owner decisions: IR follow-ups (2026-12-22)

These are binding for every builder in this run. The parent run is `../2026-12-21-IS_REDESIGN_LK140/`, merged 2026-12-22 with LibKa0s v1.138.0 pushed.

## The seven calls from the parent run (`M3_ROLLOUT_RECORD.md`, "Calls for the owner")

| # | Ruling | Work |
|---|---|---|
| C1 | QuickComms' Zoom default stays 0. Glyphs and raid markers stay whole; the draw-time floor covers game icon art. | None; record the sign-off in the QC addendum and the smoke row |
| C2 | OutfitterReborn's Forever character-sheet side tab draws its icon **whole**, like the Blizzard tabs next to it. This is an exemption to the 0.08 rule. | FU-OR-TAB |
| C3 | Item Search's tab counts stay on its cached facts, not `ItemSourceCounts`. | None |
| C4 | Item Search's worth per kill **matches the Keep/Sell verdict**: the auction price after the 5% cut and the deposit, only when "Compare with Auctionator prices" is on, and only when the verdict's own rule would say Auction (its margin, a bound item and no price all mean vendor); otherwise the vendor price. | FU-IS-WORTH |
| C5 | Library exports keep running in combat. | None |
| C6 | **Rewrite now**, with option **A (pool the same rows)**: ConsumableMaster's Category, CategoryComposite, CategoryPoison and MacroBarSlots, QuickComms' two reorder lists, and CharacterLedger's BoxList move onto the library's pooled reorder list. Each addon keeps its rows as drawn today, and nothing visible changes. QuickComms' Groups, Pad and Dial pages become kept bodies (#160, ruling R17). | FU-LK-POOL, FU-LK-KEEP, FU-CM-LISTS, FU-QC-LISTS, FU-CL-BOX |
| C7 | **Grow the library export window** (LibKa0s#163) with Print to Chat, a whisper row and remembered choices; MultiMeters then moves onto it. Row order is **O1**: the addon's own rows (Metric, Lines), then Channel, with Whisper-to directly under Channel, then the two buttons. | FU-LK-163, FU-MM-EXPORT |

## New Item Search feedback (2026-12-22, screenshots in `inputs/`)

| # | Ruling | Item |
|---|---|---|
| F1 | Put a gap between each icon and its text in the creature tooltip's Top drops and Still need sections. The "for &lt;quest&gt;" subline lines up with the item name. | FU-IS-GAP |
| F2 | The verdict section takes about 40% of the left side pane's height, and search the other 60%. | FU-IS-PANE |
| F3 | The verdict section shows **only for items**. For an NPC, a quest or any other subject, and with nothing selected, the search area spans the whole height of the left pane. | FU-IS-PANE |
| F4 | Search shows results as you type again. The owner asked why it was removed. It was not removed on purpose: IR-IS-W2 kept the 0.25 s typing debounce. Find the real cause, reproduce it in a test, fix it, and explain the cause in the commit body. | FU-IS-TYPE |

## The LibKa0s bug the owner hit (2026-12-22)

`WidgetsVirtualBand.lua:272: attempt to perform arithmetic on field '?' (a nil value)` happened when the owner looted a skinned item. The trace runs from DropWatcher's `CompactGroup.Draw`, through the band's `fullPass` and `bandNow`, `scroll:GetHeight()` and the `OnSizeChanged` hook (`DropWatcher/core/WidgetsSetup.lua:466`), to `CG.RedrawBand` and `vb:Redraw`, then `paintBand` and `firstFrom`. That is a re-entrant redraw during a layout, before `ys` and `hs` exist for the new items. The owner chose **fold it into this run** rather than ship a separate hotfix. FU-LK-VB is the fix; FU-DW-BAND adds a host-side regression test.

## The lead's calls (the owner can overrule)

- **Worth (C4) uses option W1:** `ItemSearchAuction.Via` with its margin, so a drop's Verdict badge and its Value always agree. A change to the cut, duration, margin or the on/off switch re-stamps the cached worths.
- **The #163 chat send lives in a new paired file, `ExportChat.lua`**, with a headless `Export.ChatSend`. The decline row in the Compat docs ("ChatSender") is re-ruled to point at it.
- **Memory (#163) uses accessor functions** (`memory = { get, set }`). MultiMeters maps them to `NS.GetSetting` and `NS.SetByPath("export.<key>")`, so there is no SavedVariables migration.
- **MultiMeters keeps its Format row hidden** (`hideSingleFormat = true`), because it exports CSV only. The descriptor gains a `chevron` field so its dropdown art does not change.
- **Pool extensions are opt-in.** A ReorderPool or ReorderList caller that passes none of the new options behaves exactly as in v1.138.0.
- **The library releases as v1.139.0**, and all 21 addons re-vendor it, because every addon carries the band fix. The standard is not changed in this run, so addons stay on v2.137.0.
- **QuickComms Zoom (C1):** no code change.
