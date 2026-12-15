# Owner feedback round 8 (2026-12-15)

Inputs: `inputs/owner-feedback.md` (verbatim, three messages) and `inputs/images/`.
Branch in every touched repo: `feat/2026-12-15-owner-feedback-r8`, checked out in the main repo folder the game loads.
Git is the state: an item is done when a commit whose subject starts `<ID>: ` exists in its repo.
Never merge, tag or bump without the owner's go-ahead. Push feature branches at milestones.

## Items

| ID | Repo | Item | Status gate |
|---|---|---|---|
| R8-AT1 | AbsorbTracker | Issue: merge absorbs and heal absorbs onto one bar | DONE: AbsorbTracker#34 |
| R8-IS1 | ItemSearch | Issue: NPC Search (quests, top drops, brainstorm, addon name) | DONE: ItemSearch#10 |
| R8-CL1 | CharacterLedger | Family-window title runs under the title-bar marks: centred while it fits, else left, bounded at the leftmost mark, truncated | build now |
| R8-CL2 | CharacterLedger | Tooltip hierarchy and color (roles: section, group, L1, L2, note, hint) | mockup first |
| R8-CL3 | CharacterLedger | Waypoint provider setting: TomTom (default) or Character Ledger's arrow | build now |
| R8-DW1 | DropWatcher | Folded mode word drawn at the title's font, not GameFontNormalLarge | build now (reading: the look) |
| R8-BL1 | BankLedger | Same folded-word font fix, for consistency | build now |
| R8-LH1 | LootHistory | Gross/Net repaints at once; History listener skips farm-only changes | build now |
| R8-LH2 | LootHistory | Icon+text flat button: icon and label laid out as one centred group | build now |
| R8-LH3 | LootHistory | Farm and Farm Insights header repack (+ Date, Group, Min. time, Measure segments, Gross/Net on Farm) | mockup first |
| R8-QC1 | QuickComms | World markers action + "World markers" default set (Forever: runtime gate + probe) | build now |
| R8-QC2 | QuickComms | Macro-based default sets | proposal first |
| R8-QC3 | QuickComms | Random-wording (variants) default sets | proposal first |
| R8-TC1 | TradeCraft | "AH" before the auction price on gathered badges (and the item tooltip's Gathered line; Cost rows say AH) | build now |
| R8-TC2 | TradeCraft | Recipe Tree detail header: source + price line in the badge colors, held/needed in pip colors, less gap above icon and name | build now |
| R8-TC3 | TradeCraft | Waypoint provider setting (TomTom default, fallback to the arrow) + chat line on every waypoint | build now |
| R8-LK1 | LibKa0s | Issues: bound header titles against the far-side controls; shared TomTom/provider helper on WaypointArrow; several separators per tooltip | file |

## Lead calls
- C1 DW: the owner's note is read as the look (word larger than the title), not as removing the folded word, which is the standard's rule since this morning.
- C2 Waypoint chat line reuses Item Search's wording: "Waypoint set: %s (%s, %.1f, %.1f), shown by %s."
- C3 TomTom detection by folder name (CL's rule); "tomtom" without TomTom falls back to the built-in arrow.
- C4 Waypoint helpers stay in-addon this round; promotion to LibKa0s is filed (R8-LK1).
- C5 World markers bake bare `/wm N` (press, then click the ground); clear all bakes `/cwm` + localized ALL; Forever ships behind `IsRaidMarkerSystemEnabled()` with a probe smoke row.

## Owner rulings (2026-12-15, mockup canvas https://claude.ai/artifact/45etSwbBitgm8b41VL16pv)
- D1 R8-CL2: skill tooltips get Option B (target-vs-boss table, banded section); every other CL tooltip gets Option A's role colors and sizes.
- D2 R8-LH3: Option A, two rows packed from the left, new Date / Group / Min. time filters, Measure Money|Vendor|AH and Gross|Net segments on both farm tabs, Export at row 2's right; the farm tab's per-hour column follows Gross|Net.
- D4 R8-QC2: ship B1 Leader tools, B2 (Raid "Pull in 10" gains /countdown 10, unedited copies only), B3 Loot and status, B4 Focus and assist; shipped macros may use /run.
- D5 R8-QC3: ship C1 (In Group wordings), C2 (new Social set), C3 (Solo wordings).
- D3 not answered: built as the font fix (lead call C1). D6 not answered: new sets are Library-only (placed = false), the recommendation.

## Filed
- AbsorbTracker#34 (R8-AT1), ItemSearch#10 (R8-IS1, NPC Search + name), LibKa0s#140 (header title bounding), #141 (WaypointArrow TomTom/provider), #142 (TooltipBlock several rules + roles), #143 (small: markerString doc, title face without colour, mock_paint AddMaskTexture) = R8-LK1.
