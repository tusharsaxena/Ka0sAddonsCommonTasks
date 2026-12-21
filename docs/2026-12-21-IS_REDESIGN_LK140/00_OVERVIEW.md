# Item Search redesign, LibKa0s #140+ and the 0.08 icon crop (2026-12-21)

## What this run does

1. **LibKa0s v1.138.0**:
   - the open issues #140, #141, #142, #143, #153, #154, #155, #156, #157, #158, #159, #160, #161 and #162 (#144 and #145 are excluded by the owner);
   - a shared icon-crop API at 0.08.
2. **Standard v2.137.0**:
   - skinning-§11, "game icon art is cropped 0.08 through the library", with anti-pattern #140;
   - the opt-in `LibKa0sForever.xml` and its CLAUDE.md declaration;
   - a SHOULD that TooltipBlock tooltips use the shared line roles.
3. **dev-copilot**: `wow-revendor-libka0s` honours the `LibKa0s forever:` declaration (#153).
4. **Item Search redesign** (owner rulings R1-R9):
   - tooltip: quest marks, verb plus progress, item icons with a verdict edge, worth at the best of vendor and auction;
   - window: Items, NPCs and Quests tabs; the verdict box for every item; the Value column; 1180×680; one column grammar for every tab.
5. **Rollout to every roster addon**:
   - re-vendor and refresh the standards reference;
   - move every icon crop site onto the library, with the zoom floor at 0.08;
   - each consumer adopts #140 to #162 as `04_EXECUTION_PLAN.md` M3 lists.

## Reading order

- `inputs/OWNER_DECISIONS.md`: the request, the answers given and rulings R1-R18, plus the lead's calls.
- `inputs/recon/`: read-only recon with `file:line` citations (heads LibKa0s c0824ae7, ItemSearch 3442497).
- `03_SPEC.md`: the Item Search redesign and the icon API, in buildable detail.
- `04_EXECUTION_PLAN.md`: milestones, builder rules and checkpoints.
- `plan-data/items.tsv`: the manifest. `plan-data/resume-state.sh` computes progress from git.
- `RESUME.md`: how to pick up from any point.

## Branch

`feat/2026-12-21-is-redesign-lk140` in every repo touched: LibKa0s, WowAddonStandards, dev-copilot, the 21 roster addons and this repo.

## Owner owes

- The in-game smoke test from `06_SMOKE_TESTS.md`, written at M4.
- The finalize go-ahead.

Mockups: https://claude.ai/artifact/6tGgYCu2GxBQ96u6LUyQtB
