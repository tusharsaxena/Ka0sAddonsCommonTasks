# LibKa0s v1.124.1 hotfix: secret-safe number readers, re-vendored into every addon (2026-12-02)

Branch in every touched repo: `fix/2026-12-02-libka0s-v1-124-1` (LibKa0s itself: `fix/2026-12-02-dragplace-secret-compare`).

## Why

During the owner's smoke run of the v1.124.0 re-vendor (`docs/2026-12-01-REVENDOR_LIBKA0S_V1_124/`), the owner made a new Aura
Master profile and picked a preset. The game raised this error, and raised it again on `/am unlock`:

```
11x AbsorbTracker/libs/LibKa0s/WidgetsDragPlace.lua:105: attempt to compare local 'v' (a secret number value,
while execution tainted by 'AbsorbTracker')
  WidgetsDragPlace.lua:105 (finite) <- :238 (measure) <- :308 (wouldClip) <- :345 (layout)
  <- AuraMaster/modules/Anchors.lua:1093 <- UpdateHandle <- Container.ApplyVisibility <- ... <- Preview.SetTestMode
  <- Presets.lua:204 <- PresetPicker.lua:411
```

**Cause.** WidgetsDragPlace minor 1 (new in v1.124.0, the place spec of LibKa0s#120) has a `finite` reader that compared
`v ~= v` and `v == math.huge` before it asked `issecretvalue`. In the client, `type()` of a secret number answers
`"number"`, and comparing one raises. An Aura Master container on a secret anchor reads secret edges, so its first
placement raised. The AbsorbTracker name in the error only shows that AbsorbTracker's copy of the library loaded first;
every addon carries the same file. The headless kit missed it because its secret simulator answers `"table"` for
`type()`, so the old reader returned before it ever compared (a limit `testkit/secrets.lua` states).

## Owner rulings (2026-12-02)

- Fix it in the library, and harden the same compare-first `finite` in the six Feed files and `Callout.lua`.
- Then tag, re-vendor and merge. The go-ahead covers the LibKa0s v1.124.1 tag and merging every repo. No addon version
  bump.

## Items (`plan-data/items.tsv`)

- **LK-1241** (LibKa0s):
  - WidgetsDragPlace 2, Feed 4 / FeedModel 6 / FeedRow 5 / FeedRowFit 2 / FeedInput 3 / FeedPreview 2, and Callout 7.
  - Each `finite` asks `issecretvalue` first.
  - New cases are red under the old code: two in `tests/test_widgets_draghandle_anchor.lua`, plus the new suite
    `tests/test_secret_first.lua`.
  - API docs, manifests and a dated v1.124.1 block.
  - It gets an independent review, then a merge, the tag `v1.124.1` and a push.
- **RV1241-<X>** (20 addons): re-vendor v1.124.1.
  - Run `/dev-copilot:wow-revendor-libka0s` Steps 0-4 and 8, non-interactive. Nothing is new to adopt: no member
    changed and the kit stays at revision 68.
  - Copy both payloads whole and roll the provenance line to v1.124.1. Re-pin any exact-minor test of Widgets, Feed or
    Callout. Write `docs/revendor/2026-12-02-v1.124.1/01_DELTA.md` and `05_SUMMARY.md`.
  - Gate per the repo's CLAUDE.md, then commit `RV1241-<X>: Re-vendor LibKa0s v1.124.1`.
  - Each item is independently reviewed, with a `refs/notes/ka0s-review` note.
- **FIN**: `/dev-copilot:finalize` on the owner's standing go-ahead.
  - Merge `--no-ff` in LibKa0s first, then the 20 addons, then this repo.
  - Push, delete the branches local and remote, no version bump.

## Agent fences

The same fences as the v1.124.0 run (its `00_PLAN.md`, "Agent fences"):

- Work in the foreground.
- Never wait on `pgrep -f` or `ps` matching a command line.
- Never push, merge or write to GitHub.
- Never edit `libs/` or `tests/_kit/` by hand.
- Fix the declared eol after writing a file.
- Work in the main checkout, never a side worktree.
- An unrelated red test stops the item.
