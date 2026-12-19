# LibKa0s#152: Verdict: JudgeFacts costs ~20 ms per gear item on Forever (Pawn); cache worn-item scores and the scorer

## Problem

`v:JudgeFacts(facts)` in `LibKa0s-Verdict-1.0` (`LibKa0s/VerdictGear.lua:458`) costs about **19–22 ms per gear item** on WoW Forever. A host that judges a list of gear stutters for as long as the list lasts.

Item Search's creature window (ItemSearch#10) judges each gear drop on screen for its badge. It spreads the work across frames, at most a few badges per frame. Even so, each frame with a gear badge in it takes 20–36 ms. That is a 300 fps client dropping to 30–50 fps while you scroll the Drops tab, and Sort > Badge over a big loot table takes several seconds.

Collection verdicts (non-gear) and memo hits are cheap: `judge` reads 0.0–0.1 ms on those passes. The cost is the gear kernel path: `lib.Evaluate` with the scorer.

## Evidence (WoW Forever 1.60.1, Pawn scorer, owner's `[TIMING]` log, 2026-12-19)

Item Search's `badges in view` line splits each pass into facts, read (IVD.PeekJudge), `judge` (`JudgeFacts`) and rest:

| Creature | Badges | Frames | judge (ms) | Largest frame (ms) |
|---|---|---|---|---|
| 7443 | 25 | 82 | 551.5 | 27.0 |
| 7451 | 25 | 92 | 594.9 | 36.4 |
| 7451 | 26 | 113 | 695.5 | 33.9 |
| 7455 | 24 | 66 | 442.1 | 21.0 |
| 7455 | 27 | 72 | 457.7 | 32.1 |
| 7458 | 13 | 28 | 148.9 | 23.0 |
| 7458 | 55 | 165 | 1035.1 | 31.0 |
| 7451 | 36 | 11 | 0.1 | 7.4 (all memo/collection) |
| 7458 | 10 | 2 | 0.0 | 6.2 (all memo/collection) |

Across the gear passes, `judge` is 18–27 ms per gear badge. Facts and read together are 1–2 ms per badge.

## Where the time likely goes (to measure first, not yet proven)

From reading the code:

1. **A fresh scorer per call.** `JudgeFacts` calls `self:Scorer(cfg)` every time, and `methods:PawnScorer()` (`VerdictScore.lua:336`) builds a new `memo` and `none` table for each one. So nothing is reused across drops: the scale pick and the `pawnNone` check run again for every item.
2. **The worn items are scored again for every drop.** `scoreDelta` (`VerdictEvaluate.lua:283`) values the drop and then `average(items, value)` over what is worn in the slot (and owned, with `compareOwned`). Each value is a `PawnGetItemData` + `PawnGetItemValue` round trip. Your worn gear's scores only change when the gear snapshot or the scale moves, but they are paid on every drop.
3. **`bestOfClass` loops every class scale** (`VerdictScore.lua:271`) when no tree or custom scale applies, calling `PawnItemValue` once per scale.
4. `myCandidate` rebuilds the candidate (and its `SpecKey` lookup) per call.

The `evaluate` PerfNote already wraps `lib.Evaluate`. The first step is to split it so the cost lands on the scorer calls (drop vs worn) vs the kernel itself, and to run it against a Forever Pawn stand-in in the perf suite.

## Proposal

- Measure first: split the `evaluate` perf note into scorer (drop), scorer (worn/owned) and kernel. Add an offline perf scenario that judges ~50 gear items through the Pawn adapter with a costed `PawnGetItemValue` stand-in, with a ceiling.
- Then, depending on what it shows:
  - Cache the worn and owned items' scores per (gear snapshot, scale). Clear the cache on the gear and scale events that already bump the snapshot.
  - Reuse one scorer (and its memo) across judgments until the snapshot or config moves, instead of one per call.
  - Cache the candidate per snapshot.
- Contract unchanged: `JudgeFacts` answers the same verdicts. Existing Verdict tests stay green, plus new tests proving a second judgment over the same snapshot does not re-score worn items, and that a gear change does.

## Acceptance

- The offline scenario shows judge cost per gear item down by at least half, with a perf ceiling in `tests/perf.lua`.
- In game (Forever, Pawn), Item Search's `badges in view` `judge` part is under ~8 ms per gear badge, and the largest frame while scrolling the Drops tab is under ~16 ms.

## Consumers

- Item Search's creature-window badges (ItemSearch#10, NS-FIX-13 fill and view passes).
- Drop Watcher's group-loot judge, which judges every rolled item the same way.

Recorded in Ka0sAddonsCommonTasks `docs/2026-12-18-NPC_SEARCH/` (round 6, open owner calls).

