# LibKa0s issues #112 to #125: plan

Created 2026-11-30. Owner request: close out every open LibKa0s issue from #112 to #125, library only.
**No consumer re-vendor and no adoption in this run**: the owner re-vendors and adopts once every LibKa0s
change is done. That means `docs/releasing.md` step 8 (re-vendor every consumer) is deliberately skipped.

## Scope (owner rulings, 2026-11-30 grill)

| Issue | In scope | Ruling |
|---|---|---|
| #112 testkit TOC-comment paths | yes | A stale path **fails** the suite (not a warning). |
| #113 | - | Already closed. |
| #114 HeaderButton | yes | **Badge/active state on HeaderButton** (skin-token colors that survive a repaint), plus ink-box crop and a shown flag; host marks become ordinary extras. |
| #115 keybindThroughTab mock | yes | Optional trailing `mock` argument. |
| #116 tooltip separator | yes | Folded into #124's new major (`Separator`). |
| #117 public pixel size | yes | `Core.PixelSize()`; `__PixelSize` kept as an alias. |
| #118 Feed close callback | yes | `onClose(row, reason)`. |
| #119 releasing.md Toast consumers | yes | Re-derived from the sibling checkouts. |
| #120 unlock mode redesign | yes | **Design, then build.** Spec + HTML mockup published as an artifact, owner grilled, then the library surface built. Built last. |
| #121 live preview slot editor | **deferred** | Stays open. |
| #122 export surface | **deferred** | Stays open. |
| #123 IconBrowser chooser | yes | **`O.IconChooser`** schema row in Options, plus `IB.Lease`, `IB.Resolve`, `fileIdOnly`, API doc, tests, CONSUMERS census. |
| #124 tooltip content | yes | **Full**: new major `LibKa0s-TooltipBlock-1.0` (reads, block lifecycle, painters, hung-frame helpers) + `LibKa0s-Tooltip-1.0` minor 2 (`PlaceOr`, `FollowGrowth`, `HideFor`, `ShowLines`). |
| #125 shownWhen all | yes | `all` beside `any`, nestable. |

Release: **one tag, `v1.123.0`**, cut at the owner's merge go-ahead and pushed then. Issues close at merge.

## Repos and branch

`feat/2026-11-30-libka0s-112-125` in **LibKa0s**, **WowAddonStandards** (STD-01: a new major moves
library-stack-§7's counts, which `scripts/check-standard.sh` reads off `../LibKa0s`) and this repo
(the bundle and the execution record).

## Milestones and checkpoints

| Milestone | Items | Checkpoint |
|---|---|---|
| M1 small surfaces | LK-112, LK-115, LK-117, LK-118, LK-119, LK-125, LK-114 | green gate; push the LibKa0s branch |
| M2 tooltip + icon chooser | LK-124A, LK-124B, LK-123 | green gate (both kit profiles); independent review; push |
| M3 unlock mode | LK-120D (owner grill), LK-120 | owner signed the design; green gate; push |
| M4 standard + release prep | STD-01, REL-01 | `check-standard.sh` exit 0 against the branch's LibKa0s; push all three branches; ask for merge go-ahead |

`plan-data/items.tsv` is the manifest. **Git is the only state**: an item is done when a commit whose subject
starts `<ID>: ` exists in its repo (`plan-data/resume-state.sh`). Checkpoints are logged in
`plan-data/checkpoints.tsv`.

## Rules every item follows (from LibKa0s `CLAUDE.md` and `docs/releasing.md`)

- Green gate before every commit: `lua tests/run.lua` (Lua 5.1, 0 failed),
  `~/.claude/dev-copilot/bin/ka0s-bounded luacheck .` (0/0), and
  `python3 -m pytest -q tools/seeds` (falls back to unittest). Run the suite under `KA0S_KIT_CLIENT=forever` too.
- **Bump each changed file's minor once per release.** If a file's minor already moved on the branch since tag
  `v1.122.0`, do not bump it again. A testkit change bumps `Kit.VERSION` (once) and re-vendors `testkit/` into
  `tests/_kit/`.
- A new major is a new `tests/majors.lua` row, a `LibKa0s.xml` entry and a `docs/api/<Major>/` doc.
- `CHANGELOG.md` gets one accumulating `## v1.123.0 (unreleased)` block; REL-01 finalizes it.
- Every authored `.lua` stays under 1500 lines. US English. CRLF (the repo pins it).
- Forever and Retail: one codebase; every client read is guarded (owner ruling 2026-11-07).
- No consumer repo is edited.

## Deferred

#121 and #122 stay open (`state:triaged`), each with a comment saying they were deferred on 2026-11-30.
