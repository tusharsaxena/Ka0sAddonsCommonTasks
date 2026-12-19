# LibKa0s#148: SearchBox: an "x" clear icon at the right edge while the box holds text (every addon window, not settings)

## Summary

Search boxes in addon windows have no quick way to clear the text. The owner wants an **"x" clear icon on the right edge of the box, shown only while the box holds text**. Two examples are Item Search's "Item name or id" box and Loot History's "Search items..." box.

## Scope

- **Every search box in every addon's windows.** Most are built by `lib.SearchBox` (`LibKa0s/Widgets.lua`, about line 378), so the icon belongs there and arrives in each addon on re-vendor.
  - Consumers found by grep on 2026-12-18: BankLedger `modules/Browser.lua`, DropWatcher `modules/WindowFilterBar.lua`, ItemSearch `modules/ItemSearchWindow.lua`, LootHistory `modules/BrowserFilterBar.lua`, PremadeGroupsFilterExtension `modules/PanelRows.lua`, LibKa0sSkinTester `modules/ShowroomControls.lua`.
- **Search boxes built some other way.** Hand-rolled EditBoxes and Blizzard `SearchBoxTemplate` users need an audit across the roster, and should move to `lib.SearchBox` or get the same icon.
- **Not on settings pages.** The owner ruled the icon stays off settings. `lib.SearchBox` already knows a settings box through `opts.panel` (minor 17), so a panel box draws no icon.

## Wanted

- **Behaviour:**
  - The icon shows only while the text is non-empty.
  - A click clears the text, fires the normal `OnTextChanged` / `opts.onChange` path (so the host's filter resets), and keeps or returns focus to the box.
  - It has a tooltip in the house style ("Clear").
- **Look:**
  - It wears the owner's skin, like the box's other parts (`opts.owner`).
  - It is drawn from the library's icon set, declared for the prune. It must not overlap the text: the text inset grows while the icon shows.
  - Pixel-exact edges, as the other widgets have.
- **Ka0s contract:**
  - Hosts still never SetScript the constructor's scripts.
  - An opt-out such as `opts.clear = false` for a host that already draws its own clear control. Item Search has a separate "Clear" button beside its box; whether that button stays is the owner's call.
- **Tests and adoption:**
  - Tests in the library (shown/hidden by text, click clears and fires onChange once, absent with `panel = true` and with the opt-out).
  - The docs/api entry.
  - A re-vendor across the roster, with smoke rows per addon.

