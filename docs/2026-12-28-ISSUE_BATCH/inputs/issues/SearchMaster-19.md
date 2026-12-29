# 19 Reindex only when the data source changed, and index only the delta (OPEN)

## Request

Reindex only when the data source has actually changed, and then index only what changed (the delta), rather than rebuilding whole tables.

Reported by the owner on 2026-12-25.

## Today

Item Search's indexes are built from ForeverDB (and LibKa0s-Recipes) in memory, so every session builds all of them again, even when no data changed since the last session. The builds themselves live in LibKa0s; Item Search schedules them.

- **Creature and quest indexes:** `drops`, `skins`, `vendors`, `quests`, `npcNames`, `questTitles` and `itemNames`. They're built by LibKa0s `ForeverDBCreatures.lua` and stepped by Item Search through `PrepareIndexesStep` (`modules/ItemSearch.lua`, the creature stepper and `NS.NPCSearch.PrepareSoon`).
  - Over ForeverDB_Full, `drops` alone is about 1.7 million pairs.
  - `IndexStatus()` and `stale()` decide staleness by which tables were read.
  - When ForeverDB_Full arrives after the base ForeverDB, every index that read the base table is rebuilt whole (the `creaturesRebuild` job), not extended with the rows the full table adds.
- **Item-name index:** built once a session in idle time (`IS.WarmNames`, `modules/ItemSearch.lua`).
- **Recipe indexes:** LibKa0s-Recipes' `StartIndexing`, about 2,494 recipes by reagent and by made item, about 3 MB resident, 6–8 ms. Built stepped at idle every session (`IS.StartRecipeIndex`, FU-IS-STUT1).

## Wanted

1. **Skip the build when nothing changed.** Find a cheap, reliable signal that the source data is the same as when an index was last built. Candidate signals: the ForeverDB and ForeverDB_Full versions from their TOCs, the LibKa0s tag, the Recipes table version, or a row count or checksum. When the signal matches, an index is not rebuilt.
2. **Index only the delta when something did change.** For example, when ForeverDB_Full comes in on top of the base table, add the rows it adds instead of rebuilding. Likewise for a ForeverDB update that changes a few rows.

## Constraints and open questions

- **Session memory:** a "skip" across sessions means persisting an index, presumably in SavedVariables keyed by the source version. Measure the cost first: SavedVariables size, load time, and the parse at login compared with rebuilding in idle time. An index persisted for the wrong data must never be served, so the version check has to be exact.
- **Upstream first:** most of this belongs in LibKa0s (`ForeverDB.lua`, `ForeverDBCreatures.lua`, `Recipes.lua`), since other addons share those indexes. Item Search adopts it once it ships. File the LibKa0s half as its own issue once the design is settled.
- **Delta feasibility:** check per index. `drops` and `skins` are packed pair lists, and the name indexes are sorted for prefix search. Whether each can be extended in place, or needs a merge step, decides the design.
- **Behaviour must stay the same:** existing behaviour must not change. That covers stepped builds within budget, nothing in combat or in a load's frame, the "Indexing..." note, and `IndexReady` answers.

## Done when

- With unchanged data, a `/reload` builds none of the indexes that can be skipped. The `[TIMING]` debug lines and `IndexStatus()` show it.
- ForeverDB_Full arriving after the base table extends the indexes instead of rebuilding them, with identical search results. Tests compare a delta-built index against a full build.
- The perf budgets in `docs/performance.md` still hold, with a capture before and after.



