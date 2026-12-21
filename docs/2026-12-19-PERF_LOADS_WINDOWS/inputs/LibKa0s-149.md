# LibKa0s#149: Window open time and transitions (tab switches, view changes): audit every addon, optimise, and set perf guidelines and guardrails

## Summary

In-game smoke of Item Search's NPC Search (ItemSearch#10, 2026-12-18) found a **5–7 s freeze** on opening the window, and a ~1 s stutter on the first tooltip after `/reload`. The cause was work done in one frame: a 0.9 s, 112 MB index build over ForeverDB_Full, plus GC, stacked on the Full load.

It was fixed by:
- **Building the indexes in ~5 ms steps, one per frame** (LibKa0s `ForeverDBCreatures.PrepareIndexesStep`, Item Search's stepper).
- **Never stepping in a load's frame.**
- **Packing the index entries** to one number each, which cut memory to a third.
- **Showing what's known at once** (the base data) and repainting when the rest arrives, with a visible "Reading ForeverDB..." note meanwhile.

The record is in CommonTasks `docs/2026-12-18-NPC_SEARCH/NS_FIX_OWNER_SMOKE.md`. Nothing in the collection prevents the same pattern elsewhere. The owner asks for a collection-wide audit and fix.

## Wanted

1. **Audit every roster addon's window open time.** For each window, a measured cost of:
   - first open after `/reload`, and later opens;
   - the first paint, and a full repaint;
   - what the open builds, loads or scans (lookup tables, sorted lists, item info, SavedVariables walks, frame pools created on open, font and texture loads);
   - with a ranked list of the frames over budget.

   **Window transitions are in scope too** (owner, 2026-12-18): switching a window's top tabs (for example Loot History's top tabs), side tabs and sub-views, folding and unfolding, changing a filter or sort that repaints a list, and back and forward in a window's history. Each transition gets the same measurement: first time per session, later times, and the largest single frame.

   Measure offline through each addon's `tests/perf.lua` where possible, with the in-game perf run (`/<slash> perf`) for what only the client shows.
2. **Optimise every window found over budget.** Use the Item Search ideas, and don't stop at them:
   - **Time-slice** builds across frames (a cancelable `C_Timer.NewTimer` chain cancelled at stand-down, paused in combat).
   - **Never stack work** in the frame of a large load.
   - **Show partial data first** and repaint once, with a visible "loading" state rather than an empty view.
   - **Pack** index entries.
   - **Build lazily and cache**, with explicit invalidation.
   - **Paint only the visible rows first** (virtualised lists, row pools made once).
   - **Pre-warm in idle time** after login, behind a setting where it costs memory.
   - **Avoid GC spikes:** reuse tables, avoid per-row closures.
   - **Debounce search input.**
3. **Guidelines and guardrails** for window open time:
   - A per-frame budget for any single frame the addon causes. Suggested starting points for the owner to rule on: no frame over ~16 ms after the first open, a first-open budget stated per window, and a transition budget (a tab switch or a view change) stated per window.
   - The rules as a section of the Ka0s WoW Addon Standard (WowAddonStandards), mirrored in the playbooks.
   - Enforced by an offline perf scenario per window in each addon's `tests/perf.lua`: time and memory ceilings for the first open, a repaint and each tab switch or view change, plus a largest-single-frame check for any stepped work.
   - A release check through `/dev-copilot:bump-version` / `wow-automated-tests`.
4. **Reusable pieces in LibKa0s where they repeat:**
   - a generic frame stepper (budgeted, cancelable, combat-aware, stand-down hooked);
   - a "loading" state for panes and lists;
   - a measured `OpenTimer` for diagnostics.

## Notes

- Related: LibKa0s#147, the creature index perf scenario.
- Smoke rows go in each addon's `docs/smoke-tests.md`, with results left blank for the owner.

