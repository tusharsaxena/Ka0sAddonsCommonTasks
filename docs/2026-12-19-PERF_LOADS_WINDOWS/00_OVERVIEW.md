# Perf: window open time, large data loads, search clear icon (2026-12-19)

The owner asked on 2026-12-19, right after the NPC Search run merged, to build:

| Issue | What |
|---|---|
| LibKa0s#146 (bug, high) | ForeverDB `vendorInfo` reads `vendx.s` (the purchase stack) as a stock limit |
| LibKa0s#147 | ForeverDBCreatures: an offline perf scenario for the reverse index builds |
| LibKa0s#148 | SearchBox: an "x" clear icon while the box holds text, in every addon window (never on settings) |
| LibKa0s#149 | Window open time and transitions: audit every addon, optimise, set guidelines and guardrails |
| LibKa0s#150 | Large data loads: audit and optimise every addon, an upstream standard, a LibKa0s load scheduler, an automated-tests check |
| LibKa0s#152 | Verdict `JudgeFacts` costs ~20 ms per gear item on Forever (Pawn) (added by the lead: it is the scroll stutter #149 measures) |
| ItemSearch#14 | First creature tooltip after /reload: a ~180–250 ms long frame |

Inputs: `inputs/` (the issue bodies as filed). The NPC Search record (`../2026-12-18-NPC_SEARCH/`) is the worked example of the techniques.

## Owner rulings (2026-12-19, asked up front)

1. **Budgets** for the standard and the perf guardrails:
   - any single frame an addon causes is ≤ 16 ms after the first open;
   - a window's first open is ≤ 50 ms;
   - a tab switch or view change is ≤ 16 ms;
   - stepped builds are ≤ 5 ms a step.
2. **ForeverDB base load default:** idle a few seconds after login, out of combat, once per session and shared by every addon. Using the memory is accepted.
3. **#148:** the "x" replaces Item Search's separate Clear button, and any other addon's own clear control, the same way.
4. **Lead's decisions,** taken under the owner's run guidelines:
   - #152 is in scope.
   - ItemSearch's owed window-titles follow-up (`ISP.IconSpec` title → `BRAND_SHORT`) rides along.
   - No version bumps.
   - LibKa0s gets one new minor tag (v1.137.0), local only until the owner's go-ahead.
   - The standard gets v2.136.0, untagged; the v2.135.0 tag is still owed too.

## Shape

- **M1 Audit (read-only):** one audit per roster addon, covering windows, transitions, large loads and search boxes. Consolidated in `01_AUDIT.md`. Runs alongside M2.
- **M2 LibKa0s:** #146, #147, #148, the #149 pieces (stepper, loading state, open timer), the #150 load scheduler, #152, and the kit's frame-budget helpers and load-path check. Then the v1.137.0 record.
- **M3 Standard:** the frame-budget and large-load rules as a section, mirrored in the playbooks and the context pack.
- **M4 Rollout,** per addon:
  - re-vendor v1.137.0;
  - the clear icon (own clear controls removed);
  - a perf scenario per window and transition, with ceilings;
  - fixes for every audit row over budget;
  - scheduler adoption where the addon loads ForeverDB;
  - smoke rows.
  - Item Search adds #14; TradeCraft adds the #146 check.
- **M5 Reviews and checkpoint:** independent review per repo, gates green, branches pushed.
- **M6:** owner smoke, then finalize on the go-ahead, then cleanup (branches, stashes, worktrees).

Branch in every touched repo: `feat/2026-12-19-perf-loads-windows`. Plan: `04_EXECUTION_PLAN.md`. Resume: `RESUME.md`.
