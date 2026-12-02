# Smoke checks: LibKa0s v1.124.1 hotfix

Owner-run, in game. Only the owner marks a result. Retail first; Forever where the addon ships there.

| Id | Addon | Steps | Expect | Result |
|---|---|---|---|---|
| HF-01 | AuraMaster | Make a new profile, pick a preset (the original repro), then `/am unlock`. Include a container anchored on a secret frame (in an instance, or under a parent holding auras) | No Lua error. Each container's drag strip and test strip sit on the edge its display grows away from | owed |
| HF-02 | AuraMaster | Unlocked, drag a container and drop it; `/am lock`, `/am unlock` again | The strip follows, the drop is saved, no error | owed |
| HF-03 | AbsorbTracker | `/at unlock` (and the sim) | Strip and sim strip dock on the handle, no error | owed |
| HF-04 | ConsumableMaster | Unlock the macro bar | Strip docks, no error | owed |
| HF-05 | KickCD | Unlock | Strip docks, no error | owed |
| HF-06 | RangeMaster | Unlock | Strip docks, no error | owed |
| HF-07 | QuickComms | Unlock a pad or dial | Strip docks, no error | owed |
| HF-08 | LootHistory | Trigger the toast feed (`/lh` test feed) and loot something | Rows fit and fade as before, no error | owed |
| HF-09 | LibKa0sSkinTester | Open the Feed preview row | Draws as before, no error | owed |
| HF-10 | CombatTrail | Fire a callout | Shows and sounds as before, no error | owed |
