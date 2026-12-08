# Collection sweep spec (2026-12-08)

This is the spec for everything the run changes. The item register is `plan-data/items.tsv`, with 483
items. Each repo's work list, with every finding's evidence, fix and ruling, is
`plan-data/work/<repo>.json`. Those lists are generated from the verified discovery output in
`inputs/findings-<repo>.json` by `plan-data/gen-items.py`. The issue designs are `inputs/issue-*.md`.

## 1. What discovery found

| Source | Count |
|---|---|
| Audit bundles: `docs/audits/2026-12-08/`, standard v2.127.0, one per repo | 22 |
| Review bundles: `docs/reviews/2026-12-08/`, whole repo, gates re-run | 22 |
| Findings that survived an independent collator who re-read every citation | **444** (6 high, 75 medium, 363 low) |
| Findings the collator refuted (listed in each `findings-<repo>.json`) | 31 |
| Routed to the addon itself | 393 |
| Routed to LibKa0s (a library change) | 13, each becoming a `LIB-<id>` item plus the addon's adoption |
| Routed to the standard | 12 |
| Owner decisions | 22 (ruled below) |
| In-game only | 4 |

Every repo's gate was green at the start: luacheck 0/0, and every suite green on every client the repo
names. There are two exceptions:

- the LootHistory Forever wall-clock flake LH-100;
- the perf ceilings over in ConsumableMaster (#50), LibKa0sSkinTester (Forever skinRepaint, LKST-9) and
  KickCD (perf.lua under Forever, exit 1).

Complexity blocks the release gate in AbsorbTracker, AuraMaster, CombatTrail, KickCD, LootHistory and
MultiMeters. It is not a commit gate, but those findings are items, so this run fixes them.

### The six high findings

| ID | Repo | Defect | Fix |
|---|---|---|---|
| BLS-1 | BankLedger | Held-baseline settle is all-or-nothing, so overlapping bank/warband moves lose rows | Advance the baseline per item id; test first in `test_ledger_settling.lua` |
| BLS-2 | BankLedger | The visibility rule reads `InCombatLockdown()` inside `PLAYER_REGEN_DISABLED` (the edge is wrong) | Thread `entering` through `Util.VisibilityAllows(inCombat)` |
| PGE-40 | PremadeGroupsFilterExtension | A trailing inline `--` in the player's expression swallows the wrapper's `)` | Refuse an inline comment with a locale message |
| PCS-2 | PrettyChat | The format write gate stores a bare `%` that `string.format` raises on | Prove the format renders under pcall with the default's sample args |
| RNG-1 | RangeMaster | The combat flag survives a stand-down taken in combat | `Visibility.StandDown/StandUp` lifecycle steps, with a test |
| WHG-1 | WhatGroup | Title-bar drag calls `StartMoving` in combat; the frame parents a secure button | Guard now (harmless either way), plus smoke row S-01 |

## 2. Rulings

The owner's rulings asked upfront are in `00_PLAN.md`. The answers given after discovery:

| Item | Ruling (owner) |
|---|---|
| CL-2, CharacterLedger taint | **Ratify** as an events-frames-taint-§10 Documented deviation. The plain fallback's broken show still becomes a print. Add a taint smoke row. |
| DW-5 / DW-17, auto-sent chat | **Require a click.** events-frames-taint-§11 says outright that an opt-in automatic send is *not* a player's act. DropWatcher's auto-ask queues a one-click prompt. |
| CombatTrail#13 | **Left untouched** this run. The report records what shipped (2026-11-25) and what is owed: the owner's seed questions and smoke rows SM-CT-R34 to R39. |

The lead's rulings on the remaining owner-decision and in-game findings are data, in
`plan-data/gen-items.py` (`RULING`) and copied into each work item's `ruling` field. In short, the lead
conforms to the standard wherever a choice is offered (CT-7, CT-9, CM-8, PM-063, PGE-50, MM-8, LKST-16,
AMS-12, CL-18 import, RNG-11 six tabs, PFE-17). The exceptions:

- a register row is re-ruled where the library cannot do the job yet (MM-7, ABT-11's fallback);
- the owner's measurement is awaited where only a client can tell: ABT-17, IS-28, LH-101 and PFE-16. The
  agent writes the smoke or probe row and nothing more.

Three findings on LibKa0s itself are closed by the record rather than by code:

- LKA-14 (tags without a bundle): `releasing.md` already rules that they are not backfilled. Record it.
- LKA-15 (old branch names): history is not rewritten. Record it.
- LKA-1 (declines filed as issues): the owner's direction applies to this run. The adoption brief gains
  an option to collate declines in a run register when the owner directs it, and keeps issues as the
  default.

Each of the three is an `exceptions.tsv` row or a doc edit, decided by the M3 agent.

## 3. LibKa0s v1.129.0 (M3)

One release, built serially on the run branch in `LibKa0s/`, following `docs/releasing.md` to the
letter: per-file minors, `tests/majors.lua`, CHANGELOG, `docs/api/`, the case list, the
version-bearing lines, the all-pass release bundle and the release-notes line. Then the
**pre-authorized** merge to master, the tag `v1.129.0` and the push.

### 3.1 Issues

| Item | Design note | Summary |
|---|---|---|
| ISS-LK122 | `inputs/issue-LK-122.md` | New major `LibKa0s-Export-1.0`: `Serialize` (CSV, TSV, Markdown, plain; secret-safe cells) and a skinned copy `Window`. A view declares its columns and a row source. LootHistory adopts it in M6 on all five tabs. BankLedger and MultiMeters are declined adopters, recorded in DECLINES.md. |
| ISS-LK127 | `inputs/issue-LK-127.md` | `O.TextRow(..., { gapBelow = true })` adds `ROW_VSPACER` under a note that sits on a host-drawn widget. The library's own `VerdictSettings` note uses it. The addon sites it lists are fixed at each addon's re-vendor (M6). |
| ISS-LK128 | `inputs/issue-LK-128.md` | **Peel both**: `IconBrowser.lua` on its named seam (a payload change, so in this release) and `tests/test_media.lua` (a suite). |
| ISS-LK130 | `inputs/issue-LK-130.md` | `docs/adoption-prompt.md` gains one section per major shipped after v1.78.0, through v1.129.0. |
| ISS-LK131 | `inputs/issue-LK-131.md` | `place = { width = n \| fn }`: the library floors `ApplyWidth` at it and sizes docked strips to it. AuraMaster drops its workaround in M6. |
| ISS-LK132 | `inputs/issue-LK-132.md` | Option 1: `__WatchPixels(frame, stopAt)` plus a widget option (`pixelStopAt`), or a `Core.PixelStop(f)` marker, as the note settles. Opt-in. TradeCraft (docked tree footer, deviation retired) and PremadeGroupsFilterExtension (Dropdowns under PVEFrame) adopt it in M6. |
| ISS-LK133 | `inputs/issue-LK-133.md` | Options row `tooltip` is `string \| fun(): string?`, evaluated on each OnEnter under pcall. TradeCraft (`list.elsewhere`) and ItemSearch (`waypoints`) adopt it in M6. |

### 3.2 Library changes born of addon findings (`LIB-*`)

| Item | Change |
|---|---|
| LIB-ABT-6 + LIB-PCS-10 | Slash-1.0: an `isPerfHeld` descriptor field (perf-hold refusal, where the disabled line wins), plus a constant for `Kit.assertLibraryConstant` |
| LIB-ABT-13 | Sim-1.0: a panel show/hide notification, so hosts stop overwriting `ShowPanel` |
| LIB-RNG-3 | Sim-1.0 / SimPanel: `panel.close` passes through; `close == false` skips the close mark and `UISpecialFrames` |
| LIB-CM-17 | DebugLog: an optional "(after N unchanged passes)" suffix on `DebugChanged` |
| LIB-DW-18 | Testkit: record `hooksecurefunc`/`HookScript` installs and add `__fireHooks()` |
| LIB-ORB-3 | Testkit: `M.__fire` walks only the fired event's registrations (allocation independent of unrelated subscribers) |
| LIB-IS-43 | TooltipBlock: `LineFont` reads each font once per refill touch, plus a library perf scenario |
| LIB-LKST-17 | Options: a public media-picker member in place of `__createLazyMedia` |
| LIB-ORB-17 | IconBrowser: a per-request `fileIdOnly` on `Open`, passed through by OptionsIconChooser |
| LIB-QCS-15 | IconBrowser: a pool-safe picker-open seam in place of `HookScript` on a pooled AceGUI widget, with the default `trackPicker` fixed too |
| LIB-PCS-25 | Options: `O.SkinNoticeArm(spec, store, { isStoodDown })`, a cancelable skin-notice combat retry. Every addon that carries the hand-rolled `NOTICE_RETRY` adopts it in M6 |
| LIB-TC-35 | Skin-1.0: `Escape(token, text, owner)` |
| LKA-21 | ForeverDB: refuse in combat with reason `"combat"`, not cached |

### 3.3 LibKa0s's own findings

These are LKA-1 to LKA-25, less LKA-18 and LKA-19, which route to the standard; LKA-17 is the issues
above. They cover:

- the band rulings (LKA-2 to LKA-5): peel or re-rule per §2;
- the CLAUDE.md log (LKA-6): move the measurement log into a record doc and keep CLAUDE.md a working
  brief;
- the `.luacheckrc` top-level ignore (LKA-7);
- doc drift and dead citations (LKA-8 to LKA-13);
- stale issue labels (LKA-16);
- Recipes' empty-answer write-through (LKA-20);
- the Feed fixes (LKA-22 to LKA-24);
- the secret-number readers (LKA-25).

The fixes are in `plan-data/work/LibKa0s.json`.

### 3.4 Release order

1. The `.luacheckrc` and doc hygiene first, so the gate is honest.
2. The testkit (one kit revision bump).
3. Core/Widgets (#132, #131).
4. Options (#127, #133, the media picker, SkinNoticeArm).
5. IconBrowser (the #128 peel, then the fileIdOnly and picker seam).
6. Slash, Sim, DebugLog, TooltipBlock, Skin, ForeverDB, Recipes, Feed.
7. Export (#122).
8. The docs: #130, the API docs, CHANGELOG.
9. The release gate, the merge, the tag, the push.

Each step is its own commit, prefixed with its item ID, and leaves luacheck 0/0 and `lua tests/run.lua`
green.

## 4. Standard v2.128.0 (M4)

This is one change in WowAddonStandards on the run branch, bumped to v2.128.0, with its changelog entry
(the v2.127.0 entry moves to `standards/CHANGELOG.md`), `bash scripts/check-standard.sh` exiting 0, and
the ripple to `EXECUTIVE_SUMMARY.md`, `NEW_ADDON_CONTEXT.md` and the playbooks where they restate the
text.

| Finding(s) | Change |
|---|---|
| ABT-23, IS-35, MM-9 | slash-commands-§7: AceDB profile callbacks, and a latch's own re-evaluation callbacks, are setup that stays registered while stood down |
| ORB-5, PCS-24 | slash-commands-§7: the cancelable-timer MUST covers feature-path timers. A settings-surface timer that only completes the player's own drag or layout pass, writing and printing nothing outside the panel, is under *What MUST survive* |
| DW-17 | events-frames-taint-§11: an opt-in automatic send is **not** a player's act; the send waits for a click (owner ruling) |
| BLS-18 | clients-§3, anti-pattern #117 and options-ui-§1 reconciled into one library-absent stub rule naming the Compat family (`core/Compat*.lua`) |
| CL-17 | standalone-windows waiver list: "Ka0s Character Ledger (formerly Ka0s Skill Master)" |
| IS-36 | AUDIT.md step 4(c) aligned with options-ui-§17 (`classColorSource` on the color row) |
| LKA-18 | library-stack-§7/§8: `media/waypoint/` named as a sanctioned typed exception for one major |
| LKA-19 | library-stack-§7's documentation-§4 row says only what does not bind, so the frozen-store list and the `docs/superpowers/` shape bind a library |
| PFE-20 | standalone-windows ("The drag strip's marks"): a hand-built unlock strip owes the same settings mark as a DragHandle strip, or a waiver row |

M4 also adds a roster note only if a finding demands it. None does.

## 5. Addon findings (M5)

There are 398 items across the 21 addons. Each repo has its own work list. They run **in parallel with
M3 and M4**: none depends on the library release, and the items that do are in M6. One executor per
repo works its list in this order: highs, then mediums, then lows. Each item lands as one commit (or
several sharing the prefix): test first where behavior moves, luacheck 0/0, the suites green on every
client the repo's CLAUDE.md names, `docs/test-cases.md` and the README badge regenerated when the case
count moves, and docs in the same commit. Then an independent reviewer per repo re-runs the gate and
checks every commit against its finding.

A finding whose fix turns out to be wrong, already done, or impossible headless gets an
`exceptions.tsv` row with the reason, never a silent skip. Smoke rows an item owes go into the repo's
`docs/smoke-tests.md`, with `Result:` left for the owner.

The addon issues in M5:

| Item | Design | Note |
|---|---|---|
| ISS-CM50 | `inputs/issue-CM-50.md` | Bring `recompute` and `dormant` under their ceilings without raising them |
| ISS-CM15 | `inputs/issue-CM-SMALL.md` | `/cm gc`: sweep the discovered set on demand |
| ISS-CM13 | `inputs/issue-CM-SMALL.md` | `_viewedSpecAuto` as a checkbox, through `O.PageBanner` acts where the note says |
| ISS-CM12 | `inputs/issue-CM-SMALL.md` | The `craftingQualityAtlas` session memo, implemented now |

## 6. Re-vendor v1.129.0 and adoptions (M6)

This milestone runs after the tag. Per addon it follows the plugin's `wow-revendor-libka0s` command:
Steps 0 to 4 copy, set the provenance, declare and prune the icons, and write `docs/revendor/2026-12-08-v1.129.0/`.
Steps 5 to 7 are the candidates, with the lead deciding. Then the addon's library-dependent items.

**Mandated adoptions** (designed in §3):

- every `LIB-*` finding's addon side;
- LootHistory: Export on all five tabs (ISS-LK122);
- AuraMaster: place width (ISS-LK131);
- TradeCraft: the docked Footer with `stopAt` and the deviation retired (ISS-LK132), and the function
  tooltip (ISS-LK133);
- PremadeGroupsFilterExtension: `stopAt`;
- ItemSearch: the function tooltip, and Recipes-1.0 (ISS-IS8 / IS-46);
- `SkinNoticeArm` in every addon with `NOTICE_RETRY`;
- the #127 `gapBelow` sites;
- CL-9.

**Other candidates**: adopt the clear wins, each with a characterization test first and a green gate.
Every decline is a row in [`DECLINES.md`](DECLINES.md), never a GitHub issue.

## 7. Close-out (M7)

1. ISS-LK129: re-run the consumer census against every addon's run-branch head once M6 is done, and
   refresh `releasing.md`'s wiring cells. This is a docs commit on a fresh LibKa0s run branch cut from
   the tagged master.
2. ISS-LK126: comment and close once every consumer vendors v1.129.0.
3. The final gate in every repo, then `06_SMOKE_TESTS.md` (every owed in-game row) and `99_REPORT.md`.
   The report covers the owner list: CT#13, PFE-16, ABT-17, IS-28, LH-101, WHG-1/S-01 and every smoke
   row, plus the DECLINES.md review.
4. Issues: the agent comments on the in-scope issues with the commit range, and closes them only after
   merge.
5. The owner's go-ahead, then `/dev-copilot:finalize` per repo and the clean-up.

## 8. Agent fences

These hold for every executor in every milestone:

- **Repo and branch.** Work only in the named repo, on `feat/2026-12-08-collection-sweep`. Start every
  Bash call with `cd <abs path> &&`.
- **Forbidden git operations.** Never push, merge, tag, reset `--hard`, `checkout .`, stash, or touch
  another repo. The single exception is LK-REL-129, which merges, tags and pushes.
- **Commits.**
  - The subject starts `<ITEM-ID>: `; several items in one commit are `<ID1> + <ID2>: `.
  - The message ends with the two trailer lines given in the prompt.
  - No version bump in any addon (owner ruling).
- **Gate:**
  - `~/.claude/dev-copilot/bin/ka0s-bounded luacheck .` reports 0/0;
  - `~/.claude/dev-copilot/bin/ka0s-bounded lua tests/run.lua` is green, plus
    `KA0S_KIT_CLIENT=forever` where the repo's CLAUDE.md names it;
  - every file stays within the 1500-line cap.
- **Line endings.** A new file takes the eol `git check-attr eol` declares. Check it with
  `git ls-files --eol`.
- **Vendored code.** Never edit `libs/` or `tests/_kit/` by hand. A defect there is a `LIB-*` item.
- **Frozen bundles.** Frozen bundles (`docs/audits`, `docs/reviews`, `docs/automated-tests/<stamp>`,
  `docs/revendor/<date>`, `docs/perf-analysis`) are never edited after the fact.
- **Smoke results.** An agent never fills a smoke `Result:`.
