# LibKa0s#147: ForeverDBCreatures: offline perf scenario for the reverse index builds

## Summary

v1.136.0 added `ForeverDBCreatures` (minor 1), which builds six reverse indexes on first use. The largest is the `drop` index, about 185,000 pairs. The NPC Search spec (CommonTasks `docs/2026-12-18-NPC_SEARCH/03_SPEC.md` §3) says each index's build cost is measured by a perf scenario. The library shipped none: the v1.136.0 release run (`docs/automated-tests/20261218-105958`) records perf as skipped ("no tests/perf.lua"). The only measurement is `IndexStatus()`'s run-time ms and KB.

Item Search does measure the build, in its `npcIndexBuild` offline perf scenario (NS-IS-06). Other consumers, such as TradeCraft adopting the creature members through LibKa0s#144, would get no warning if the build cost regressed.

## Wanted

- An offline perf scenario in LibKa0s for `PrepareIndexes` and each index build, over a synthetic large fixture (invented rows only; ForeverDB's data is GPL).
- A ceiling recorded the way the library records the others.

Found by the NS-REV independent review (minor).

