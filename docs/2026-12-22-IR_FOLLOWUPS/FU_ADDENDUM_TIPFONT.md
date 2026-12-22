# Addendum: the tooltip header changes size mid-fight (2026-12-22)

## What the owner reported
In fights, the Item Search creature tooltip's header line ("Item Search", plus "Level 55-56 · Normal · 30 spawns") switches between two sizes. The owner's screenshots are `inputs/is-tipfont-small-2026-12-22.png` and `inputs/is-tipfont-large-2026-12-22.png`. In the small one, the section headings also drop to the body size.

## The cause
EllesmereUI's tooltip skin (`EllesmereUIBlizzardSkin/Frames/Unmigrated/EUI_BlizzardSkin_TooltipSkin.lua`) changes the tooltip's fonts in two places:
- **On every show,** its `OnShow` hook (`_ttOnShow` → `_ttFonts(self)`, :446, hooked at :465) points every line of the tooltip at EllesmereUI's own font family at its body size. `EllesmereUI.SetFontFamily` does this with `SetFontObject`, which **includes the lines the library block had just put in its role fonts**. The label and the headings therefore drop to EllesmereUI's body size.
- **On a data refresh,** the game refills the tooltip in place with no new show (`TOOLTIP_DATA_UPDATE`, frequent in combat). The block repaints and puts its role fonts back, and EllesmereUI's `OnShow` does not run, so Item Search's sizes win until the next show.

That is why the line switches between EllesmereUI's size and Item Search's whenever the tooltip is shown again or refreshed. The cause is not in Item Search's own code. It applies to every LibKa0s TooltipBlock host (ItemSearch, TradeCraft, CharacterLedger, DropWatcher, LootHistory) when another addon changes tooltip fonts on show.

## Ruling (the lead's call; the owner can overrule)
The block's role sizes win, because they are the owner's own Item Search settings. EllesmereUI's face carries through, because the role fonts copy the face of the line's own font object, which EllesmereUI sets.

## FU-LK-TIPFONT (LibKa0s, TooltipBlock minor 4 → 5)
- When the block watches a tooltip, it also hooks that tooltip's `OnShow`, once per tooltip.
- On show, every string the block holds on that tooltip and marked since the last clear is put back on the role font it was given, wherever someone else has since pointed it at another font object. To do this, LineFont keeps the role record per held string.
- If anything moved, the tooltip is re-laid out once, with `pcall(tip.Show)` and a re-entry guard, the way EllesmereUI does it.
- The library also re-checks once on the next frame (C_Timer.After 0), for a skin whose hook runs after the library's.
- It does nothing when no string moved, and nothing on a tooltip the block has not marked.
- It is combat-safe and allocates nothing per show.
- **Tests:**
  - a mock "other addon" OnShow hook that repoints the held strings: they come back, and Show is called once;
  - no repoint means no Show;
  - after the clear, nothing is reasserted;
  - the next-frame re-check;
  - the same for a string the host re-pointed itself, through RestoreFonts (it must not be reasserted).
- **Smoke:** with EllesmereUI's tooltip skin on, the Item Search creature header and headings keep their size across hovers, re-hovers and fights.
