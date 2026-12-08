# LibKa0s#129: re-run the consumer census (`docs/api/CONSUMERS.md` is stamped v1.109.0)

Design note for the 2026-12-08 collection sweep, M1 input. It was written read-only: nothing in any repo was changed.

## Problem

`docs/api/CONSUMERS.md` is the generated per-export census. It records which hosts call each public LibKa0s export,
with a verdict for every export that has no consumer. It is stamped **v1.109.0**, measured on 2026-11-21 across
**19** addons and **25** majors (825 exports). Since that run:

- **Five majors are new and were never measured:** `LibKa0s-Feed-1.0` (v1.121.0), `LibKa0s-ForeverDB-1.0`,
  `LibKa0s-Recipes-1.0` (v1.127.0), `LibKa0s-TooltipBlock-1.0` (v1.123.0) and `LibKa0s-Verdict-1.0` (v1.119.0).
  `tests/majors.lua` now lists 30. This run adds `LibKa0s-Export-1.0` (#122), which makes 31.
- **The roster is 21 addons, not 19.** Ka0s Item Search and Ka0s TradeCraft are new. Skill Master was renamed
  Character Ledger (WowAddonStandards `b83f039`, v2.122.2), so the v1.109.0 `callHosts` cells say `SkillMaster` where
  today's say `CharacterLedger`.
- **Members up to v1.128.0 were adopted, and none of them is counted:** TooltipBlock, IconChooser, WidgetsDragPlace,
  header badges, Tooltip 2 placement, `Core.PixelSize` and others. This run's v1.129.0 re-vendor (M5) adds more.

The page cannot be edited by hand. Its own rule is at `docs/api/CONSUMERS.md:24`: "no generated row was edited by
hand". It has to be re-run with the census tool, followed by the hand verdicts, as `FU-LK-CONSUMERS` did.

A second, related drift: the *Where the wiring lives* cells in `docs/releasing.md`'s Consumers table still carry old
sweep counts, for example "all sixteen", "all eleven" and "none yet". The table's own preamble says those cells were
not re-read on 2026-12-02 (`docs/releasing.md:879-881`). Release step 9 is where they get refreshed.

## Current code (file:line)

**The census page (LibKa0s, at `e61a8c7c`):**

- `docs/api/CONSUMERS.md:3-8`: the v1.109.0 stamp and roster (19 addons, `master` via `git archive`).
- `docs/api/CONSUMERS.md:10-40`: what the v1.109.0 scan could not see, the 152 hand reads and the verdict summary
  table (825 exports, "across twenty-five majors").
- `docs/api/CONSUMERS.md:80-81`: "Re-run it ... after any release that adds a surface, and restamp the page."
- `docs/api/CONSUMERS.md:595-680`: *Method* (enumeration, search, classification, descriptor rule, hand-read rule,
  blind spots).
- `docs/api/CONSUMERS.md:681`: *The zero-consumer set*. `:992`: *Every export* (both tables are rendered).
- `docs/api/CONSUMERS.md:1827-1848`: *Re-running it*, the exact command and the v1.109.0 procedure.

**The tool (Ka0sAddonsCommonTasks; each bundle is frozen, so the tool is copied out and never run in place):**

- `docs/2026-10-31-FINDINGS_REMEDIATION/plan-data/census-v1.83.0/census.lua`. This is the copy v1.109.0 ran
  unchanged (561 lines, pure Lua 5.1, run from the LibKa0s root).
  - `:65-70`: positional args `GIT` (default `..`) and `OUT` (default `.`), with `--kit-guarded` filtered out.
  - `:74-78`: loads `tests/majors.lua`, `tests/_kit/framework.lua`, `tests/_kit/loader.lua`, `tests/wow_mock.lua` and
    `LibKa0s/LibKa0s.xml`.
  - `:80-85`: the **`INSTANCE` table**. It covers only Bus `B`, DebugLog `D`, Lifecycle `LC`, Launcher `Lb`,
    Schema `S`, Slash `Sl`, Options `O`, Perf `P` and Sim `{sim, seam}`.
  - `:107-131`: member enumeration. `lib` uses `Kit.publicMembers`. `instance` uses `function R.X(` / `R:X(` /
    `R.X =`. `descriptor` uses `d.<field>`.
  - `:136-148`: roster read from `WowAddonStandards/standards/ADDONS.md` `## In-scope addons`, Folder cell
    `` `../../X/` ``. This still matches the current file (`standards/ADDONS.md:12`, rows `:19-39`).
  - `:151-160`: `git -C <repo> ls-files '*.lua'`, excluding `libs/` and `tests/_kit/`.
  - `:266-268` and `:328-333`: receiver learning. Instances are learned only from `<recv>:New(` / `.New(`.
  - `:352-426`: the descriptor-literal rule, `:New(` / `CopyWindow(` only.
  - `:443` and `:553`: writes `hits.tsv` and `summary.tsv`.
- `.../census-v1.83.0/census-render.lua`. It is byte-identical to the v1.109.0 copy, and its modes are
  `table|zero|doclines <dir> <stamp> <roster size>`.
  - `:65-78`: a `hand_hosts` value overrides the scan's host set.
  - `:138`: an export with no verdict renders as `zero — UNREAD`.
  - `:143` and `:178`: a host-duplicate or suspect-shape verdict renders `→ <issues.tsv ref>`, or `issue pending`
    when there is none.
- `docs/2026-11-21-SYNC_FOLLOWUPS/plan-data/census-v1.109.0/`: the last run's data, carried forward. It holds
  `summary.tsv` (826 lines), `verdicts.tsv` (351), `issues.tsv` (11), `doclines.tsv` and `consumers-table.md`.
  `hits.tsv` was not kept.
- `docs/2026-11-21-SYNC_FOLLOWUPS/plan-data/items.tsv:13`: the `FU-LK-CONSUMERS` item.
  `99_EXECUTION_RECORD.md:25` records its result.

**The library constructors the tool cannot resolve (LibKa0s `LibKa0s/`):**

| Major | Constructor | Instance definitions are on |
|---|---|---|
| Callout | `Callout.lua:1094` `lib:New(d)` | `METHODS` (copied onto `inst`): `Callout.lua`, `CalloutRoute.lua`, `CalloutSettings.lua`, `CalloutSound.lua` |
| WaypointArrow | `WaypointArrow.lua:1256` `lib:New(d)` | `METHODS`: `WaypointArrow.lua` (+ `WaypointArrowSettings.lua`) |
| Toast | `Toast.lua:717` `lib:New(d)` | `METHODS`: `Toast.lua` |
| Feed | `Feed.lua:827` `lib:New(d)` | `METHODS` in `Feed.lua`; `PREVIEW_METHODS` in `FeedPreview.lua` |
| Verdict | `Verdict.lua:179` `lib:New(host)` | `methods`: `Verdict*.lua`; `R` in `VerdictReads.lua` |
| Charts | `Charts.lua:438` `lib:New(content, host)` | `Ctx`: `Charts.lua`, `ChartsRender.lua` |
| IconBrowser | `IconBrowser.lua:815` `lib:New(spec)` | `Browser`, `Lease`: `IconBrowser.lua` |
| TooltipBlock | `TooltipBlock.lua:337` `lib.NewBlock(spec)` | `B`: `TooltipBlock.lua` |
| Pool | `Pool.lua:61` `lib.New()`, `:164` `lib.NewKeyed()` | `o` (no method-table definitions) |
| Widgets | none (`Bar` handle `Methods` in `WidgetsBar.lua`; `Handle` in `WidgetsAutocomplete.lua`) | `Methods`, `Handle` |

**Release step 9 and the Consumers table (LibKa0s `docs/releasing.md`):**

- `:566-584`: step 9. The grep loop at `:572` hard-codes **15** addons, which is stale: it is missing CombatTrail,
  OutfitterReborn, RangeMaster, CharacterLedger, ItemSearch and TradeCraft. The v1.109.0 sweep paragraph is at `:582-584`.
- `:867-881`: the Consumers preamble. The Consumers column was re-derived on 2026-12-02 from 20 addons; the wiring
  cells were not re-read.
- `:884-913`: one row per major (30). Stale wiring cells include, for example:
  - `:891` Perf, "all eleven";
  - `:894` Pool, "All eight";
  - `:895` Item, "all four";
  - `:897` Recipes, Consumers "none yet", while TradeCraft looks it up at `core/RecipesSetup.lua` and nine other files;
  - `:906` TooltipBlock, "No host looks it up at the tag", while CharacterLedger, ItemSearch and LootHistory now do;
  - `:909` Compat, "all eleven";
  - `:910` Bus, "all twelve".
- `tests/test_prose.lua:353`: CONSUMERS.md and releasing.md are both in `AUTHORED_FILES`, so the US English gate
  reads the rewritten pages.

## Design

This is a documentation-and-tooling change. **Nothing ships to the WoW client.** No library file changes and no
minor moves.

### When it runs

It has to run **after M5 and M6**. By then every one of the 21 addons has re-vendored v1.129.0 and landed its
adoptions on `feat/2026-12-08-collection-sweep`. Measuring earlier would stamp v1.129.0 over v1.124 to v1.128
call sites and miss the adoptions this run makes.

The v1.129.0 tag is cut at M3, before M5. **The census therefore cannot ship inside the tag.** It lands as a
docs-only commit on LibKa0s's `feat/2026-12-08-collection-sweep` after the tag, and merges with the rest of the run
at M7 on the owner's go-ahead. That matches v1.109.0's precedent: the page says which surface it measured, not which
tag carried the page (`CONSUMERS.md:3-4`).

**What it measures:** each addon's **run-branch tip**, not `master`. The addon branches do not merge until the
owner's go-ahead, so `master` would miss every adoption. This is the same choice the 2026-12-02 Consumers
re-derivation made (`releasing.md:874-876`). The stamp line says so explicitly. If the owner merges first, read
`master` instead and say that.

### Exact steps (item `CS-LK-129`, or whatever ID M2 assigns)

Every command starts with `cd <abs path> &&`.

**1. Preconditions.** Stop and report if any of these fails:

- `git -C LibKa0s describe --tags` is `v1.129.0` or later.
- Each of the 21 roster addons is clean on `feat/2026-12-08-collection-sweep`, and its `libs/LibKa0s/` is byte-equal
  to the tag: `git -C LibKa0s archive v1.129.0 LibKa0s | tar -t` compared, or the CLAUDE.md provenance line reads
  v1.129.0.
- M5 and M6 are recorded in `checkpoints.tsv`.

**2. Make the run folder.** The tool and renderer are copied out, never run in a frozen bundle:

- `Ka0sAddonsCommonTasks/docs/2026-12-08-COLLECTION_SWEEP/plan-data/census-v1.129.0/` gets `census.lua` and
  `census-render.lua` from `.../census-v1.83.0/`.
- It also gets `verdicts.tsv` and `issues.tsv` from `.../census-v1.109.0/`.

**3. Patch the tool copy**, recording each change in its header the way the v1.75.0 copy did (`census.lua:6-12`):

- **a. `INSTANCE` additions** (exact):

  ```lua
  ["LibKa0s-Callout-1.0"] = "METHODS", ["LibKa0s-WaypointArrow-1.0"] = "METHODS",
  ["LibKa0s-Toast-1.0"] = "METHODS", ["LibKa0s-Feed-1.0"] = { "METHODS", "PREVIEW_METHODS" },
  ["LibKa0s-Verdict-1.0"] = { "methods", "R" }, ["LibKa0s-Charts-1.0"] = "Ctx",
  ["LibKa0s-IconBrowser-1.0"] = { "Browser", "Lease" }, ["LibKa0s-TooltipBlock-1.0"] = "B",
  ["LibKa0s-Widgets-1.0"] = { "Methods", "Handle" },
  ["LibKa0s-Export-1.0"] = <its instance local, read from #122's file>,
  ```

  `B` cannot collide with Bus, because the enumeration reads only that major's own `m.files` (`census.lua:113`).
- **b. Constructor names** for receiver learning (`:332-333`). Widen `[:.]New%s*%(` to
  `[:.]New[%a]*%s*%(`, so that `NewBlock`, `NewKeyed` and `NewSeam` resolve. This closes the Sim seam blind spot
  `CONSUMERS.md:637-642` describes. Apply the same widening to the descriptor-literal match at `:398`
  (`fn:match("^New")`).
- **c. Descriptor locals.** A new per-major `DESCRIPTOR` table, defaulting to `{"d"}`, sets which local names count
  as the descriptor in the enumeration at `:120`: TooltipBlock `spec`, IconBrowser `spec`, Verdict `host`,
  Charts `host`. Without it those majors enumerate no descriptor fields.
- **d. Roster:** unchanged. It already reads 21 rows. Assert on that: print the folder list and count before
  scanning.

**4. Make a scratch git root of run-branch snapshots.** This is the v1.109.0 method (`CONSUMERS.md:1838-1840`).
For each addon `A` in the roster:

```sh
mkdir -p <scratch>/git/$A
git -C ../$A archive feat/2026-12-08-collection-sweep | tar -x -C <scratch>/git/$A
git -C <scratch>/git/$A init -q && git -C <scratch>/git/$A add -A
```

Add `WowAddonStandards/standards/ADDONS.md` from the standard's run branch, or `master` if that is unchanged, at
`<scratch>/git/WowAddonStandards/standards/ADDONS.md`.

**5. Scan** from the LibKa0s root at `v1.129.0`, or at the run branch tip if that is docs-only past the tag:

```sh
/home/tushar/.claude/dev-copilot/bin/ka0s-bounded \
  lua ../Ka0sAddonsCommonTasks/docs/2026-12-08-COLLECTION_SWEEP/plan-data/census-v1.129.0/census.lua \
      <scratch>/git ../Ka0sAddonsCommonTasks/docs/2026-12-08-COLLECTION_SWEEP/plan-data/census-v1.129.0
```

Expected output: `summary.tsv` and `hits.tsv`. The v1.109.0 scan took about 8 minutes bounded, and this one has more
files. Keep `hits.tsv` this time, because v1.109.0 dropped it.

**6. Migrate the carried verdicts.**

- In `verdicts.tsv` and `issues.tsv`, rename `SkillMaster` to `CharacterLedger` in host lists.
- Drop any row whose `major|kind|member` no longer exists in `summary.tsv`. Additive-only `-1.0` majors should leave
  none; any orphan is reported.

**7. Find what needs a hand read.** Render `zero` once, then list:

- every `zero — UNREAD` row (new exports, and exports whose last caller left);
- every export whose verdict class moved against the v1.109.0 `summary.tsv`;
- every call hit inside a host degradation stub;
- the thin descriptor fields.

Expect the bulk to be in the six new or newly resolved majors.

**8. Hand-read each one** (the `CONSUMERS.md:612-628` rule). Search for the export by name in the 21 snapshots, with
`libs/` and `tests/_kit/` excluded, and in LibKa0s. Read every hit. Write one `verdicts.tsv` row per export:

- `verdict`: one of the existing values;
- `kept_because`;
- `evidence`;
- `hand_hosts`: `Host file:line;...` when the scan cannot see the host.

**9. Host duplicates are recorded as declines, not filed as issues (owner ruling, 2026-12-08).** Earlier runs filed
a GitHub issue per host-duplicate or suspect-shape verdict and recorded it in `issues.tsv` (`KickCD#36` and the
rest). This run files **no** issue. Each new one becomes:

- a row in `docs/2026-12-08-COLLECTION_SWEEP/DECLINES.md`, with addon, surface, why it was not adopted now,
  file:line and run item;
- an `issues.tsv` row whose `ref` is `DECLINES.md` (rendered as `→ DECLINES.md`), so the renderer never prints
  `issue pending`.

The `issues.tsv` refs carried forward for issues that already exist stay as they are.

**10. Render** from inside the output folder. Roster size is 21:

```sh
lua census-render.lua table    . v1.129.0 21 > consumers-table.md
lua census-render.lua zero     . v1.129.0 21 > zero-table.md
lua census-render.lua doclines . v1.129.0 21 > doclines.tsv
```

**11. Rewrite `docs/api/CONSUMERS.md`.**

- New stamp block at the top: v1.129.0, 21 addons read at `feat/2026-12-08-collection-sweep` tips, 31 majors, the
  tool changes in step 3, the hand-read counts by class and the verdict summary table.
- The v1.109.0 block moves below it as that run's record, and v1.83.0 stays below that.
- Replace *The zero-consumer set* and *Every export* with the rendered tables, untouched.
- Update *Method* for the tool changes. Update *Re-running it* so it points at the v1.129.0 copy and the branch-tip
  snapshot.
- Apply `doclines.tsv` to each live `docs/api/<Major>/version-*-docs.md` "no consumer" line, but only where a line
  moved.

**12. Re-sweep `docs/releasing.md` (step 9).**

- Run step 9's lookup grep across all 21 snapshots, with the roster read from `ADDONS.md` rather than the hard-coded
  list at `:572`.
- Make each row's Consumers column (`:884-913`) and its *Where the wiring lives* cell agree with the lookups and with
  CONSUMERS.md:
  - name hosts instead of counting them, so "all eleven" becomes the host list or "every consumer";
  - replace the Recipes `none yet` with TradeCraft and its `core/RecipesSetup.lua`;
  - replace the TooltipBlock "No host looks it up" with its three hosts' wiring files;
  - add the Export row if #122 has not.
- Rewrite the preamble (`:874-881`) to say the cells were re-read on this date from the census. Replace the
  v1.109.0 sweep paragraph (`:582-584`) with this run's result.
- Replace the hard-coded loop at `:572` with a roster-driven one:

  ```sh
  for a in $(sed -n '/^## In-scope addons/,/^## /s#^|[^|]*| `\.\./\.\./\([A-Za-z0-9_]*\)/`.*#\1#p' ../WowAddonStandards/standards/ADDONS.md); do ...
  ```

  A count kept in prose goes stale silently, and the loop is that kind of copy.

**13. Gate:** `lua tests/run.lua`, which includes `test_prose` over both pages, and
`ka0s-bounded luacheck .` at 0/0. Count CR bytes in both pages and match the LibKa0s `.gitattributes`. Commit as
`<ID>: CONSUMERS.md restamped at v1.129.0; releasing.md wiring cells re-read`.

### Behavior on both clients, and secret-value and taint safety

Not applicable at runtime. The census is offline Lua 5.1 run under the mock, and the output is Markdown. The scan
reads both clients' host code alike (Retail · Forever, Retail-only and Forever-only rows), because it searches files,
not a running client. Forever-only hosts (ItemSearch, TradeCraft, CharacterLedger) and Forever-only majors
(ForeverDB, Recipes) are counted like any other.

There is no secret-value or taint surface. One thing to watch in the hand reads: a host call that sits inside a
`Compat`/client branch is still a consumer. Record a one-client consumer in `kept_because` (for example "Forever
branch only") so a reader does not take a thin count as dead.

## Files to change

**LibKa0s** (docs only, after the v1.129.0 tag, on the run branch):

- `docs/api/CONSUMERS.md`: `:3-40` (new stamp block), `:595-680` (Method), `:681-991` and `:992-1826` (rendered
  tables replaced), `:1827-1848` (Re-running it).
- `docs/releasing.md`: `:566-584` (step 9 loop and sweep paragraph), `:874-881` (preamble), `:884-913` (rows).
- `docs/api/<Major>/version-*-docs.md`: only the live docs whose `doclines.tsv` "no consumer" line moved.
- `CHANGELOG.md`: no entry, because no file minor moves. If the owner wants one, add a line under v1.129.0's
  post-release notes. `docs/api/README.md:810` and `CLAUDE.md:577` describe the census generically and need no edit.

**Ka0sAddonsCommonTasks:**

- New: `docs/2026-12-08-COLLECTION_SWEEP/plan-data/census-v1.129.0/` holding `census.lua` (patched),
  `census-render.lua`, `summary.tsv`, `hits.tsv`, `verdicts.tsv`, `issues.tsv`, `consumers-table.md`,
  `zero-table.md` and `doclines.tsv`.
- `docs/2026-12-08-COLLECTION_SWEEP/DECLINES.md`: one row per new host-duplicate or suspect-shape verdict.

**Adopting addons:** none. The census reads the 21 addons and writes nothing into them, and an addon fix that a
verdict suggests is a DECLINES.md row, not an edit in this item.

## Tests

The tool has no suite of its own. These checks run in the item and are recorded in the execution record:

1. `census-roster-21`: the tool's printed folder list equals the 21 `ADDONS.md` rows, and the scratch root holds
   21 git repos.
2. `census-majors-31`: `summary.tsv`'s distinct `major` count equals `#dofile("tests/majors.lua")` (31 with Export).
3. `census-lib-members-match-manifests`: for each major, the `lib` rows equal the newest
   `docs/api/<Major>/members-*.json` entry count.
4. `census-instance-resolved`: every major listed in step 3a has at least one `instance` row. A major with zero rows
   means its local name is wrong.
5. `census-no-unread`: `grep -c 'zero — UNREAD' zero-table.md consumers-table.md` returns 0.
6. `census-no-issue-pending`: `grep -c 'issue pending'` returns 0. Every host duplicate has a DECLINES.md or issue
   ref.
7. `census-no-orphan-verdicts`: every `verdicts.tsv` `major|kind|member` exists in `summary.tsv`.
8. `census-no-skillmaster`: `grep -c SkillMaster` over `verdicts.tsv`, `issues.tsv` and the rendered tables returns 0.
9. `census-tables-untouched`: the two tables in CONSUMERS.md are byte-equal to `consumers-table.md` and
   `zero-table.md`.
10. `step9-lookups-named`: every file the roster-driven step-9 grep prints is named in its major's
    *Where the wiring lives* cell, and every Consumers cell equals the set of hosts that printed for that major.
11. `releasing-no-stale-counts`: `grep -nE 'all (eight|eleven|twelve|fourteen|sixteen)|none yet'` inside
    `releasing.md:884-913` returns 0.
12. Library gate: `lua tests/run.lua` passes, including `test_prose` over both pages, and luacheck is 0/0.

## Adopters and adoption steps

There are none in the code sense: no addon adopts anything from this item. The 21 roster addons are its **inputs**.
Each one must already have re-vendored v1.129.0 and committed its M5 adoptions and M6 fixes on
`feat/2026-12-08-collection-sweep`:

AbsorbTracker, AuraMaster, BankLedger, CharacterLedger, CombatTrail, ConsumableMaster, DropWatcher, ItemSearch,
KickCD, LibKa0sSkinTester, LootHistory, MultiMeters, OutfitterReborn, PanelMaster, PartyFrameEnhanced,
PremadeGroupsFilterExtension, PrettyChat, QuickComms, RangeMaster, TradeCraft, WhatGroup.

The census does produce adoption **findings**: host duplicates, meaning a host implementing what an export already
does. Under the owner's ruling these go to `DECLINES.md` for later review, never to a GitHub issue.

## Risks

- **Run too early.** If it runs before M5 or M6 completes, the census is wrong as soon as it is written. The
  precondition check in step 1 is the guard against this.
- **Branch tip versus `master`.** If the owner later amends an addon branch before merging, the census drifts. Note
  the commit SHA of each addon snapshot in the stamp, and re-run step 5 if a branch moves before M7.
- **The tool patches change what is counted.** The new `INSTANCE` locals and the `New*` widening raise counts for
  majors measured before, such as Sim's seam and Pool's `NewKeyed`. Such a jump is a method change, not adoption.
  The stamp block must say which verdicts moved because of the tool, and which because of the code.
- **Copying methods instead of defining them.** Callout and Feed copy `METHODS` onto `inst`. A `CalloutSettings.lua`
  that adds methods through `lib.__methods` under another local name would be missed. Check that the instance row
  count for each major is plausible against its live API doc's method list.
- **Hand-read volume.** Six majors are newly resolved: Callout 39 and WaypointArrow 65 were hand-read in v1.109.0,
  and Feed, Verdict, TooltipBlock and Export were never read. Expect 150 to 300 new hand verdicts.
- **Size.** CONSUMERS.md is already 1848 lines and will grow. That is acceptable: it is generated, and the frozen-data
  folder carries the evidence.
- **Ending up under `issue pending`.** The renderer prints `issue pending` when `issues.tsv` has no ref. Test 6 blocks
  that, so no decline gets filed as an issue by mistake and none is left unrecorded.

## Dependencies on other items in this run

- **M3 / v1.129.0 tag (all LibKa0s issue items):** the surface being measured. It has to be tagged first.
- **#122 (`LibKa0s-Export-1.0`):** a new major, so it needs an `INSTANCE` entry and a releasing.md row. LootHistory's
  adoption is counted.
- **#131 (Place spec width floor), #132 (`stopAt`; TradeCraft adopts `Widgets.Footer`) and #133 (function
  tooltip):** these are new members or descriptor fields, and their adoptions are counted.
- **#126 (re-vendor consumers to v1.122.0+):** superseded by M5's v1.129.0 re-vendor. The census reads the result.
- **#130 (adoption-prompt.md stops at v1.78.0):** independent, but uses the same "surface since" list. Share the
  member delta.
- **#128 (IconBrowser.lua peel):** a peel moves code between files. If it adds a file to IconBrowser's `m.files`,
  the `Browser`/`Lease` locals must still be the names used there.
- **M5 (re-vendor plus adoptions, 21 addons) and M6 (addon findings):** hard prerequisites.
- **DECLINES.md (owner ruling):** where host-duplicate verdicts go.
- **M7:** the census commit merges with the LibKa0s run branch on the owner's go-ahead. It is not covered by the
  pre-authorized tag merge.

## Effort

**M.** The tool patch is small (about 30 lines). The scan is mechanical (8 to 15 minutes bounded). The cost is in the
hand reads: roughly 150 to 300 verdicts across six newly resolved or new majors, plus every moved verdict. On top of
that come the 30-row releasing.md wiring rewrite, and rendering and assembling a page of about 2000 lines.
