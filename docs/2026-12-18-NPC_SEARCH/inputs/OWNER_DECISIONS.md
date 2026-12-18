# Owner decisions (verbatim, 2026-12-18)

1. "Lets build https://github.com/tusharsaxena/ItemSearch/issues/10"
2. "Add everything in v1 - but show me a ux mockup first
   dont do the rename part just yet - in fact move that to a separate github issue"
   - Done: the rename is ItemSearch#11; #10 points to it.
3. (mid-turn) "Add a github issue in libka0s - to add common interfaces for foreverdb used by multiple addons"
   - Done: LibKa0s#144 (plus a comment on the trainer table).
4. On the mockup (canvas https://claude.ai/artifact/SdeXqCBDRn7kUgSyhELR5v, page "v3 · NPC Search (#10)"):
   "Looks good. build this please"

## Calls presented with the mockup and accepted with it ("Looks good")

- Top drops sort by chance by default, with a sort toggle (Chance, Quality, Value, Quests first).
- The creature block shows on every hover, 3 rows per section (the item block's setting), with an
  optional modifier key setting.
- Pickpocket loot is left out: ForeverDB has no table for it.
- Repeatable cloth turn-ins (A Donation of Silk, ...) are grouped into one row.
- Quests for the other faction, race or class are hidden.
- Quests are in the search box now (Items, Creatures, Quests groups), with a quest view.
- The window keeps the title "Item Search" (no rename in this run).
