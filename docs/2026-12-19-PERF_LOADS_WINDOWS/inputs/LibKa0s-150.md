# LibKa0s#150: Large data loads (ForeverDB, ForeverDB_Full, addons' own DBs): audit and optimise every addon, an upstream standard, LibKa0s load scheduler, and an automated-tests check

## Summary

Large data loads cause the biggest hitches left in the collection. Measured offline over the real data (2026-12-18, NPC Search fixes, CommonTasks `docs/2026-12-18-NPC_SEARCH/NS_FIX_OWNER_SMOKE.md`):

| Load | Cost |
|---|---|
| ForeverDB (base) | ~0.5 s, +128 MB, in one frame (the client's `LoadAddOn`) |
| ForeverDB_Full | ~0.85 s, +210 MB, in one frame |

Item Search loads the base the frame after the first item hover and Full on the window's first open, so each shows as a visible hitch. Others work the same way:
- TradeCraft reads ForeverDB too.
- Addons with their own big data sets, for example Loot History's history, SkillMaster's seeds and Bank Ledger's holdings, parse or index them at login or on first use.

The owner asks for a collection-wide fix, an upstream standard, reusable LibKa0s pieces where needed, and an automated check.

## Wanted

1. **Audit every roster addon** for large loads:
   - LoadOnDemand dependencies (ForeverDB, ForeverDB_Full, ForeverDB_Locales, any other);
   - large embedded data files;
   - large SavedVariables walked or indexed at login or on first use.

   For each: its size, when it loads, what triggers it, the measured time and memory, and whether it can happen in combat.
2. **Optimise each one.** Options to weigh, not a fixed list:
   - **Load at a moment the player can't feel:** during the loading screen (before `PLAYER_ENTERING_WORLD` completes), or in idle time out of combat a few seconds after login, instead of on a hover or a key press.
   - **Make the moment a setting where memory is the trade-off:** at login, on first use, or never. Item Search's `fullDB` policy is the model.
   - **One shared load per session across addons**, through LibKa0s's ForeverDB load gate. This relates to LibKa0s#144, the shared ForeverDB interfaces. Two addons must never each pay for it.
   - **Never in combat:** defer to `PLAYER_REGEN_ENABLED`, as Item Search already does.
   - **Time-slice any index or derived-table build** over the loaded data, as `ForeverDBCreatures.PrepareIndexesStep` does. Never build in the load's own frame.
   - **Smaller data in memory:** pack entries, drop columns never read, and keep indexes lazy per member.
   - **For an addon's own data:** split hot from cold SavedVariables, prune history (Loot History's caps), and index in steps after login.
   - **Show a visible loading state** wherever a view waits on a load.
3. **An upstream standard** in WowAddonStandards, as a new section or an extension of the perf section:
   - when a large dependency may load;
   - the per-frame budget for work over it;
   - combat rules, shared loads, memory reporting in diagnostics;
   - what an addon declares, for example a `Large data` row in DEPENDENCIES.md.

   Mirror it in the playbooks (NEW_ADDON, AUDIT, AUTOMATED_TESTS) and the context pack.
4. **Reusable LibKa0s pieces, if they pay for themselves:**
   - a large-load scheduler (load at a chosen moment: loading screen, idle out of combat, on demand; shared across addons per session; reports timing);
   - the frame stepper (shared with LibKa0s#149);
   - a memory and time report line for `/x diagnostics`.
5. **An automated check, added to automated-tests:**
   - In each addon's `tests/perf.lua`, a scenario that loads its large data through the kit fakes and asserts no single frame of the addon's own work exceeds the budget, and that nothing loads in combat or in a hover's or key press's frame.
   - A static check that no `LoadAddOn` / `C_AddOns.LoadAddOn` of a large dependency sits on a hover, key or tooltip path outside the scheduler.
   - Wired into `run-automated-tests.sh` and the release gate (`/dev-copilot:wow-automated-tests`, `/dev-copilot:bump-version`), with a RESULTS column.

## Notes

- **No data rows in repos:** ForeverDB's data is GPL, so tests use invented fixtures only. Real-data timings come from local scratch harnesses that read the WoW install and write nothing into a repo.
- **Related:** LibKa0s#149 (window open time); LibKa0s#144; LibKa0s#147.

