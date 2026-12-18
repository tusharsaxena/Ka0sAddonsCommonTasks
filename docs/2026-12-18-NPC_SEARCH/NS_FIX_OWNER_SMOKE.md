# NS-FIX: fixes from the owner's first in-game look (2026-12-18)

An addendum to the executed NPC Search bundle. The plan files stay frozen; this records what changed
after the owner's first in-game smoke.

## What the owner reported

1. Pressing Ctrl-Alt-S over a creature froze the game for 5–7 s while the window loaded.
2. The first tooltip after `/reload` stuttered for about a second.
3. A Lua error on clicking a quest in a creature's pane: `ItemSearch token Text text.title refused`.

## Commits

| ID | Repo | Commit | What |
|---|---|---|---|
| NS-FIX-1 | ItemSearch | 712e4bf | The quest view and an unknown-level creature use `text.heading` (`text.title` is no token). Red test captures the error handler. |
| NS-FIX-2 | LibKa0s | f3b977a6, e8655982, 7f940a2a | `PrepareIndexesStep(budgetMs)`: the creature indexes build a few ms per call. The drops and skins pairs are packed to one number each. Once a host steps, lookups no longer build anything. Release record re-run (bundle 20261218-173016). The local tag v1.136.0 moved to 7f940a2a and is still not pushed. CREATURES_MINOR stays 1. |
| NS-FIX-3 | ItemSearch | 485439c, ae6642f | Re-vendored from the moved tag. A stepper runs one 5 ms step per frame (`C.ITEM_SEARCH.INDEX_STEP.BUDGET`), never in a load's frame, waits out combat and is cancelled at stand-down. When it finishes it clears the caches and repaints. |
| NS-FIX-4 | ItemSearch | 016c81d | Review finding: a creature opened mid-build painted empty with no note. Its header now reads "Reading ForeverDB..." until the build ends. |

## Cause and measurements (offline, Lua 5.1, the real ForeverDB and ForeverDB_Full)

| Step | Before | After |
|---|---|---|
| ForeverDB load (client LoadAddOn) | ~0.5 s, +128 MB | unchanged |
| ForeverDB_Full load (client LoadAddOn) | ~0.85 s, +210 MB | unchanged |
| Index build over the base | ~0.2 s in one frame | 28 steps, median 5.03 ms |
| Index rebuild over Full | ~0.9 s in one frame, drops kept 112 MB | 167 steps, median 5.03 ms, drops kept 38.7 MB |
| One-go builds in production | per lookup, and in the paint | 0 |
| Final repaint when Full's rows arrive | (inside the frozen frame) | ~0.1–0.15 s |

The lead re-ran the real-data harness after NS-FIX-4: key scenario 168 frames, the largest five
146/26/6/5/5 ms. Drops for creature 299 go from 37 base rows to 77 Full rows.

## Gates (re-run by the lead)

- LibKa0s 7f940a2a: 6499 passed / 0 failed / 4 skipped; luacheck 0/0 in 510 files.
- ItemSearch 016c81d: 698 / 0 / 1, serial and `--jobs auto`; luacheck 0/0 in 131 files.
- Review notes in `refs/notes/ka0s-review` on LibKa0s 7f940a2a and ItemSearch 016c81d, pushed.

## Smoke owed (the owner's to mark)

The ItemSearch `docs/smoke-tests.md` rows NS-PERF-1..4 are new. The fixes also change NS-WIN checks,
so re-check them:

- **The key over a creature after `/reload`.** Expect only the two load hitches, then a smooth game.
- **The first hover.** Expect only ForeverDB's load hitch.
- **The Drops tab.** It switches from the base's rows to Full's after a few seconds.
- **The header note.** It reads "Reading ForeverDB..." until the build ends.
- **The quest click.** It raises no error.

## Open questions for the owner

- **The final repaint of about 0.15 s.** It reads each drop's item facts again, cold, over Full. That
  cost existed before; it now shows as one short hitch. It could be spread over frames in a follow-up.
- **The 5 ms budget.** At 60 fps, Full's rows arrive about 3 s after the window opens. A larger budget
  means a shorter wait and heavier frames.
- **Library opt-in is per ForeverDB instance.** Another addon that adopts the creature lookups later
  must step the builds as well.
