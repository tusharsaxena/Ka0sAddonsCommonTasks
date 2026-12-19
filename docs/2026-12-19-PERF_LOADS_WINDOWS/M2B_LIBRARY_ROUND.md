# Addendum: M2b, a second LibKa0s round before the rollout (lead decision, 2026-12-20)

The consolidated audit (`01_AUDIT.md` §6) found library-owned costs that the M2 items did not cover. Several addons' fix lists depend on them:
- X-1: Options tab re-render.
- X-2: no debounce in `lib.SearchBox`.
- X-3: `Skin:Repaint` walks every recorded frame.
- X-5: name search sorts every hit.
- X-6: no virtual list helper.
- X-7: the font preload runs in a settings tab's frame.
- X-8: skin picker first open.
- X-9: long `DebugLog:Report` writes.
- X-10: IconBrowser's hand-rolled search box.
- X-13: `RefreshAllPanels` scope.

Building them before M4 means each addon re-vendors once.

The standard's §13/§14 (PL-STD, c7c7e78) was written before the audit's S-1 to S-6 points existed. PL-STD-2 folds them in, along with the M2b API names.

| ID | Work |
|---|---|
| PL-LK-X2 | `lib.SearchBox` `opts.debounce` (default ~150 ms; Enter and the clear mark fire at once), and the same for the Autocomplete provider. X-10 too: IconBrowser's search moves onto `lib.SearchBox`, giving one "x" and the debounce, plus a first-open perf scenario. |
| PL-LK-X1 | Options: keep each built tab's widget group per ctx and re-show it unless the schema, profile or skin moved (dirty flag), instead of `ClearScroll` and a full re-render. Documented. |
| PL-LK-X3 | `Skin:Repaint` limited to shown frames; hidden ones are marked dirty and paint on show. The Feed `PreviewRow` re-snapshots no more than once per paint. |
| PL-LK-X5 | ForeverDB / ForeverDBCreatures name search: bounded top-K, reusing the previous query's hits when the new query extends it. |
| PL-LK-X6 | A virtual list helper: a fixed pool sized to the viewport, bound on scroll, with an AceGUI-page variant if cheap. Tests, docs/api. |
| PL-LK-X7 | The LSM font preload moves to the scheduler's idle slot, so it never runs in a settings tab's frame. |
| PL-LK-X8 | Skin picker first open: cache the skin list and preview, pre-warmed when idle. |
| PL-LK-X9 | `DebugLog:Report`: long writes are appended in steps through `lib.Stepper`. |
| PL-LK-X13 | Confirm `RefreshAllPanels` marks hidden pages dirty, and document it in docs/api. Fix it if it doesn't. |
| PL-LK-REL2 | Re-run the v1.137.0 release record and move the local tag. |
| PL-STD-2 | Standard §13/§14: S-1 (settings pages and report verbs in scope), S-2 (never in the login/PEW/regen frame), S-3 (combat-gated SV timers), S-4 (test/sim starts are transitions), S-5/S-6 (kit ceilings and check scope). Names of the M2b pieces. |

X-12 (`ForeverDB.lua` and `RecipesForever.lua` parse in every addon) is low priority and is filed as a LibKa0s issue rather than built.

The checkpoint is the same as M2's: the gate, an independent review with fixes, then a push.
