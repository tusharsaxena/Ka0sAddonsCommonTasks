# Search Master rename (ItemSearch#11): execution record

Run branch `feat/2026-12-25-search-master-rename`, pushed in 24 repos on 2026-12-25. Not merged; the
merge and the outward steps wait for the owner's go-ahead.

## Built

| Item | Repo | Commits |
|---|---|---|
| SMR-01 + SMR-02 | SearchMaster | 84ab055: TOC, logos, saved data, global names, bindings, `/sm` `/searchmaster` |
| SMR-03 | SearchMaster | 895f349: the addon's name in strings and comments; the Item Search page is Items |
| SMR-04 | SearchMaster | d153d26: README, CLAUDE.md, live docs, saved-data note, rename smoke rows |
| SMR-09 | SearchMaster | b838be8, 9c848b3: review fixes (below) |
| SMR-05 | WowAddonStandards | b72fee3: v2.140.1, roster row and live mentions |
| SMR-06 | all 21 roster addons | quirks catalogs refreshed to v2.140.1, plus a stamp fix |
| SMR-07 | LibKa0s, LootHistory | a9ca720e (docs only, no tag), 7b0480a6 (path citation) |

## Lead's calls during the run

- Chat tag `[IS]` became `[SM]` (the addon's initials, per `core/Namespace.lua`).
- Also renamed, as global or shared names: the reset popup `SEARCHMASTER_RESET_ALL`, the bus messages
  `Ka0s_SearchMaster_*`, the Auctionator caller id, and the TooltipBlock registry name `SearchMaster`.
- The independent review found: `.pkgmeta` still packaging as `ItemSearch` (fixed), the AceAddon entry
  file `core/ItemSearch.lua` (moved to `core/SearchMaster.lua`, layout-§1), keys bound to the old
  `CLICK ItemSearch*` commands (now moved to the new commands once at login, tested), blank smoke rows
  and forever-quirks lines with old names (fixed), and one over-renamed history comment (restored).
- Kept: the `ItemSearch` WaypointArrowProvider map key in LibKa0s, the ItemSearch*/NPCSearch* modules,
  the `itemSearch` page key.

## Incident

The SMR-06 script wrote the stamp as `vv2.140.1` in all 21 addons; four addons' tests caught it. A
follow-up commit in each fixed the spelling, and every gate was re-run green (SearchMaster Forever 977
passed; every addon 0 failed, lint 0/0).

## Owed

- Owner go-ahead to merge, then: `gh repo rename SearchMaster` + remote URL, CurseForge name, summary,
  description, logo and the slug by hand (`ka0s-search-master`), journal folder rename.
- Owner: Forever symlink `AddOns/SearchMaster`, smoke rows SMR-1..10, the showcase later.
- BetterWho's `tests/test_database.lua` lists `ItemSearchDB` (another session's repo; left alone).
