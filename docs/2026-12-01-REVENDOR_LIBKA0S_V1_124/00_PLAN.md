# LibKa0s v1.124.0 re-vendor, adoption and sync-docs run (2026-12-01)

The owner asked for four things. First, re-vendor the newest LibKa0s tag into every Ka0s addon. Second, adopt the new
surfaces wherever an addon can use them. Third, run a comprehensive sync-docs over every addon and the three upstreams.
Fourth, do all of it as a checkpointed, resumable run under ultracode.
Branch in every touched repo: `feat/2026-12-01-revendor-libka0s-v1-124`.

## Scope

Library tag **v1.124.0** (`d77d4858`, pushed, tree clean). The roster is the 20 addons in
`../WowAddonStandards/standards/ADDONS.md` (DpsRace retired, left out). All 23 repos were on clean `master` with no
stash at the start.

| Base | Addons |
|---|---|
| v1.113.0 | AbsorbTracker, AuraMaster, CombatTrail, ConsumableMaster, KickCD, LibKa0sSkinTester, MultiMeters, PanelMaster, PartyFrameEnhanced, PremadeGroupsFilterExtension, PrettyChat, QuickComms, RangeMaster, WhatGroup |
| v1.114.0 | BankLedger, OutfitterReborn |
| v1.120.0 | CharacterLedger, DropWatcher, ItemSearch |
| v1.124.0 | LootHistory (already current: verify only; it still takes adoptions) |

The delta from v1.113.0 to v1.124.0 adds the new majors ForeverDB, Verdict, Feed and TooltipBlock. Options gains
IconChooser, the `shownWhen {all=}` form and a fourth banner act. Widgets gains WidgetsDragPlace (the place spec of
LibKa0s#120) and the badge, crop and shown state on the header mark (WidgetsHeader 3). Core gains `Core.PixelSize`,
Tooltip minor 2 adds PlaceOr, FollowGrowth, HideFor and ShowLines, the kit moves to revision 68 with the
`test_toc_paths` suite, and `Kit.keybindThroughTab` takes a mock. No `NEEDS_*` floor rises. The library's own adoption
hints are in its CHANGELOG under v1.123.0, *Re-vendor notes (REL-01)*.

Discovery was read-only: one scan per addon, then one skeptic per addon that refuted, corrected and added to the scan
(40 agents). Its output is in `inputs/discovery.json`, and per-addon file:line evidence for every candidate and blocker
is there.

## Known blockers, owed in the re-vendor commit

- The kit suite entry `{ name = "test_toc_paths", dir = "tests/_kit/" }` goes in `tests/run.lua`. Kit 68's inventory fails without it.
- `BankLedger.toc:64` and `PanelMaster.toc:77` name the retired `modules/DebugLog.lua`. Reword the comment.
- Options 39 attaches `O.IconChooser`, `O.IconChooserLease`, `O.IconChooserStandDown`, `O.IconChooserStandUp` and
  `O.IconChooserIsStoodDown` to every instance. Surface-parity tests and degraded Helpers stubs must carry or ignore
  the five names, and the discovery record names the sites.
- Hosts whose tests list library files or majors (CombatTrail `tests/run.lua`, ConsumableMaster
  `tests/test_libka0s.lua`, OutfitterReborn `tests/run.lua` EXPECTED, others in discovery) add `TooltipBlock.lua`,
  `WidgetsDragPlace.lua`, `OptionsIconChooser.lua` and any other span file in `LibKa0s.xml` order.
- Exact-minor pins re-pin. Host stubs mirroring changed members follow them.

## Owner rulings (asked upfront, 2026-12-01)

| Theme | Ruling | Items |
|---|---|---|
| DragHandle place spec (#120) | **Adopt in all six**: AbsorbTracker, AuraMaster, ConsumableMaster, KickCD, RangeMaster, QuickComms | PS-AT, PS-AM, PS-CM, PS-KC, PS-RM, PS-QC |
| PFE `W.DropRecord`, PanelMaster `W.SnapNearest` | not chosen: declined, recorded in the bundles, no issue | none |
| TooltipBlock | **Full port, ItemSearch and LootHistory only**. DropWatcher tip grid and refill hook, and the OutfitterReborn hook swap, are declined | TB-IS, TB-LH |
| Icon chooser rows | **Adopt** in QuickComms (Groups page) and LootHistory (Containers editor) | IC-QC, IC-LH |
| New icon settings | **Adopt**: ConsumableMaster "Empty macro icon", OutfitterReborn default outfit icon | IC-CM, IC-OR |
| Header mark badges | **Adopt** ItemSearch filter/sort/reset, LootHistory farm stopwatch, CharacterLedger band marks | HB-IS, HB-LH, HB-CL |
| Skin Tester samples | **Adopt** a Feed preview row and a badged HeaderButtons strip | ST-FEED, ST-HB |
| Clear-win adoptions | lead decides: every candidate both passes rated `adopt` | RV124A-* |
| Sync-docs comment citations | **Fix the unambiguous ones**: comment-only, where the correct target is provable. Ambiguous ones are listed in the report unedited. Dead exports are reported only | SD124-* |

The lead settled the details the rulings left open:

- **PS-***: pass `place = { extent = <frame>, grow = <growth> }` where the display grows, with no `onDrop` and no snap,
  so each addon's own save path keeps saving the point. The sim and test strip docks with `dock = "anchor"` on the
  handle. Every host move path (drag stop, position reset, layout pass) calls `handle:Place()`, because without
  `onDrop` the library re-places only on show, hide and resize. Keep all three strip marks (the owner ruling AF-STRIP-AT).
  Re-pin the draghandle, sim-strip and perf API-call cases that move. Check the default stacking constants
  (AbsorbTracker `HANDLE_ROOM`) against a strip that flips.
- **TB-***: write characterization tests first, on what each tooltip draws (rows, rule, fonts, refill survival). Use
  `TB.HookType`, the TB readers and `NewBlock` (Guard, Mark, Separator, LineFont, Hang). Retire the host machinery
  rather than wrap it, and re-measure perf ceilings. The suites switch to the block's `RuleOf`, `Held` and `Hung`
  diagnostics.
- **HB-IS**: use option A, the library `W.HeaderButtons` strip with its spacing (the collection's standard) and
  `SetBadge` / `SetShownState`.
- **IC-QC**: the Groups page row becomes `O.IconChooser` with the shared lease. The callout popup keeps a host row only
  if `O.IconChooser` cannot lay out its two columns, and the item records which.
- **IC-CM**: add one profile setting on the Macros page with default `KCM.EMPTY_ICON`, read only by the empty-state
  icon. Active macros keep 134400 for `#showtooltip`. **IC-OR**: add profile `outfit.defaultIcon`, read where the
  constant is read today.
- Declines are recorded in `plan-data/declined.tsv` and in each addon's `docs/revendor/2026-12-01-v1.124.0/03_DECISIONS.md`.
  No issues are filed (owner rulings of 2026-11-06 and 2026-12-01).

## Milestones

### M1, re-vendor (`RV124-<X>`, 20 items, one workflow, one agent per addon in parallel)

The skill `/dev-copilot:wow-revendor-libka0s` Steps 0-4, 8. It writes `docs/revendor/2026-12-01-v1.124.0/` in the
addon: `01_DELTA.md` before the copy, plus the 3h span bundle if one prints. It copies both payloads whole from
`git -C ../LibKa0s archive v1.124.0`, with empty content diffs, rolls the provenance line, keeps the icon declaration,
runs the tag's `prune-icons.lua` and keeps the credits in step. The blockers above go in the same commit. The gate is
`ka0s-bounded luacheck .` at 0/0, `ka0s-bounded lua tests/run.lua` green (Forever-only addons also run under
`KA0S_KIT_CLIENT=forever` where the CLAUDE.md says so), and the 1500-line cap. Commit `RV124-<X>: Re-vendor LibKa0s
v1.124.0`. LootHistory proves byte identity and the kit suite entry; if nothing is owed, it gets a row in
`exceptions.tsv` with the proof command.

### M2, adoptions (`RV124A-<X>`, `PS-*`, `TB-*`, `IC-*`, `HB-*`, `ST-*`, 32 items)

One sequential chain per repo, with repos in parallel. Every item writes a characterization test first that asserts on
what is drawn or stored, keeps the gate green and gets its own commit, `<ID>: <what>`. A new catalog icon drawn is
declared and pruned in the same commit. Each addon's `02_CANDIDATES.md`, `03_DECISIONS.md`, `04_EXECUTION_PLAN.md` and
`05_SUMMARY.md` land with the repo's first M2 commit, or with RV124 if the repo has no M2 item. Every smoke check an
item adds goes in the addon's `docs/smoke-tests.md`, and the run's list in `06_SMOKE_TESTS.md`.

### M3, sync-docs (`SD124-<X>`, 23 items)

A comprehensive `/dev-copilot:sync-docs` in every addon and in LibKa0s, WowAddonStandards and dev-copilot. It covers
README, CLAUDE.md, ARCHITECTURE, DEPENDENCIES, testing and smoke docs, and the new feature set (the surfaces adopted
in M2 and the new library majors in the upstreams). Under the citation ruling above it is non-interactive. It bumps no
versions and edits no vendored payload. Commit `SD124-<X>: Sync docs for the v1.124.0 re-vendor`.

### Checkpoints

After each milestone: every touched repo's gate is re-run, an independent review is recorded as a
`refs/notes/ka0s-review` note, the run branch and the notes are pushed, and a row goes in `checkpoints.tsv` (test totals
and pushed heads). Subagents cannot push, so the lead pushes.

### Owner smoke, then FIN on the go-ahead

The owner runs `06_SMOKE_TESTS.md`. On the go-ahead, `/dev-copilot:finalize` merges `--no-ff` in every touched repo,
pushes master, deletes the branches local and remote, and removes every stash and worktree the run made. No version
bump and no tag: the library tag already exists.

## Agent fences (lessons from earlier runs)

- Addon repos declare `eol=crlf`, and the kit's eol test reads bytes on disk. After writing a new file, run
  `git add <f>; rm <f>; git checkout -- <f>`.
- Run every long shell in the foreground and wait for it to finish.
- Workflow agents never push, merge or write to GitHub.
- The game loads `GIT/<Addon>` through a symlink, so work in the main checkout on the run branch, never in a side worktree.
- An unrelated red test stops the item, and the agent reports it rather than "fixing" around it.
