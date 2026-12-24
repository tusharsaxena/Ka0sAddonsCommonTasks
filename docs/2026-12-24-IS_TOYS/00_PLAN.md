# Toys in Item Search's Still need

The follow-up to ItemSearch#16. The owner asked for it on 2026-12-24 ("Add toys") after the in-game checks
for #15, #16 and #17 passed. #16's ruling named "recipes, companion pets, mounts and toys", but toys were
left out (IS16-1): ForeverDB's item class files a toy with lockboxes and junk, so the item class alone
cannot pick out a toy.

## Findings

- ForeverDB has a `toy` table keyed by item id: 22 rows, in base and in ForeverDB_Full alike. Six of them drop
  from creatures, for example Orb of Deception (40 droppers), Pocket Lint (16) and Gift of Cenarius (8).
  Probed in the scratchpad; no data is copied into any repo.
- ItemSearch reads ForeverDB only through LibKa0s (`LibKa0s-ForeverDB-1.0`, minor 10), which has no toy
  reader. The verdict engine (`VerdictCollect.lua`) already judges toys: `R.IsToy` (`C_ToyBox.GetToyInfo`)
  says it is a toy, and `R.ToyCollected` (`PlayerHasToy`) says whether the player has it.

## Owner rulings (2026-12-24, AskUserQuestion)

1. **Re-vendor: ItemSearch only.** LibKa0s v1.141.0 goes into ItemSearch. The other 20 addons pick it up at
   the next collection-wide re-vendor.
2. **Whether you lack a toy is decided through the verdict engine,** the same path as pets and mounts:
   Still need's `collect` (the verdict's collection part says `newCollect`). If `C_ToyBox.GetToyInfo` does
   not answer on WoW Forever, no toy shows. An in-game check proves which.

## Design

- **LibKa0s:** `ForeverDB.IsToy(itemID)` returns true when ForeverDB's `toy` table lists the item, and false
  otherwise (also when ForeverDB is absent). It reads the base table and falls back to ForeverDB_Full's
  when base lacks one. It brings a minor bump of the ForeverDB major, its API document and members
  manifest, tests, CHANGELOG, and the release as v1.141.0 per `docs/releasing.md`, with no tag until the
  owner's go-ahead.
- **ItemSearch:**
  - Still need's `candidate()` also accepts a drop that `ForeverDB.IsToy` names (through the reader
    ItemSearch already uses, so test mode and fixtures can answer it).
  - The verdict engine decides whether you lack it.
  - Toys are not recipes, so the world-recipe rule does not apply: like pets and mounts, a toy is listed at
    any chance.
  - Docs to update: the Still need settings tooltip, README, ARCHITECTURE, the code comments that say "no
    toy", and the NS-SN preamble.
  - New smoke rows NS-SN-7 onward.
  - A perf check that the toy lookup adds no measurable hover cost.

## Items

| ID | Repo | What |
|---|---|---|
| TOY-PLAN | Ka0sAddonsCommonTasks | This plan |
| LK-TOY-1 | LibKa0s | `ForeverDB.IsToy`, its minor, tests, API document and manifest |
| LK-TOY-REL | LibKa0s | v1.141.0 release prep and its record, per `docs/releasing.md` (no tag) |
| IS-TOY-1 | ItemSearch | Re-vendor LibKa0s v1.141.0, with the CLAUDE.md provenance line |
| IS-TOY-2 | ItemSearch | Toys in Still need, tests, docs, smoke rows |
| TOY-REV | LibKa0s, ItemSearch | Review fixes |
| TOY-CHK | all | The lead's gate, pushes, and the record in `99_REPORT.md` |

Git is the state: an item is done when a commit whose subject starts `<ID>: ` exists in its repo. The branch
is `feat/2026-12-24-is-toys` in all three repos. Push at the checkpoint; merge and push the v1.141.0 tag only
on the owner's go-ahead.
