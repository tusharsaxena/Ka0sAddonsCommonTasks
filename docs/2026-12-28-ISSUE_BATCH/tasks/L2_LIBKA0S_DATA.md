# L2: LibKa0s data: shared indexes, saved copies, source rules, quest items, release

**Goal:** give the addons one index builder that works only when its data changed, saved indexes for Search Master, one set of ForeverDB source rules, the quest item kind, and the local LibKa0s release that carries all of M1.

Spec: `../03_SPEC.md` §4.2 to §4.4. Order: LK-19A, LK-19B, LK-19C, LK-19D, LK-21, LK-144A, LK-144B, LK-26, LK-REL.

Repo: `LibKa0s`. Line numbers were read at `564d94c5` (v1.147.0). Find by name first.

## Constraints of this lane

**Release bookkeeping ("RB").** Every item does this in its own commit:

- [ ] Raise the minor of each payload file touched, **once per release**. A minor that an earlier unreleased item raised stays.
- [ ] Add to the CHANGELOG block `## v1.148.0 — unreleased` (the first item to land opens it, shaped like v1.147.0's). It must hold the literal text `<File> minor <n>` for each file.
- [ ] Write `docs/api/<Major>/version-<key>-docs.md`, mark the old page Superseded with a "Moving to" section, add the row to `docs/api/README.md`, run `lua tools/gen-api-members.lua`. If this run already wrote an unreleased page for the major, `git mv` it to the new key and extend it.
- [ ] Add each new public member to "Members since v1.78.0" in `docs/adoption-prompt.md`.
- [ ] Update every test that pins an old minor (named per item), then `lua tests/run.lua --list > docs/test-cases.md`.

**A new payload file** also needs: its `<Script>` line in the aggregate; its name in `files` and a `{ file, minorField, probeField }` row in `paired` in `tests/majors.lua`; its minor constant in the table and step 2 of `docs/releasing.md`, and the key order in step 3; its line in README's module list and CLAUDE.md's map. A Forever file goes in `LibKa0sForever.xml` and in the list at `tests/test_forever_aggregate.lua:23-26`. Guard it as `ForeverDBSpots.lua:24-37` does.

**A new suite** must be listed in `tests/run.lua` (`suites`, near line 115), or the inventory check fails.

**Running tests.** The runner has no single-file filter. Run all and read the lines you want. A full run takes a few minutes; `--jobs auto` is faster.

```bash
lua tests/run.lua --jobs auto > /tmp/lk.txt; grep -E 'FAIL|passed' /tmp/lk.txt; grep -F '<case prefix>' /tmp/lk.txt
```

Baseline on 2026-12-28: 7223 passed, 0 failed, 4 skipped.

**The gate ("GATE")**, at the end of every item:

```bash
lua tests/run.lua                                   # 0 failed
~/.claude/dev-copilot/bin/ka0s-bounded luacheck .   # 0 warnings / 0 errors
python3 -m pytest -q tools/seeds                    # passes
bash tests/_kit/run-automated-tests.sh --suite complexity --no-bundle   # nothing above CCN 15
lua tests/perf.lua                                  # exit 0; needed for LK-19A to LK-21
```

**Files.** New files are written LF and the end-of-line test wants CRLF: after the commit, `rm` them and `git checkout -- <files>`, then run the suite again. `testkit/` is the source of `tests/_kit/`: edit `testkit/`, then copy it over as the kit sync test says. `Kit.VERSION` (82 today, `testkit/framework.lua:20`) rises once per release, with a page in `docs/api/testkit/`; LK-170 probably did it already.

**Data.** ForeverDB is GPL-3.0 and this repo is MIT. No row of it goes into the repo: not in a fixture, a comment or a doc. Fixtures are invented. Counts, sizes and times may be written down.

**Smoke rows.** LibKa0s has no smoke document. The consumers' items carry them: DIAG-8, NS-PERF-23, NS-SET-10, IS-76 and TOOLTIP-7 in lane L3, and Drop Watcher's in DW-26A.

**Commits** go on `feat/2026-12-28-issue-batch` and end with the session's attribution trailers.

**Lifetime.** ForeverDB's tables are compared by identity, as today. Nothing here reads a ForeverDB global except through `lib.__fdbKit`.

---

### LK-19A: Stepper.Index: the shared index that rebuilds only when its source changed

**Files**
- Create `LibKa0s/StepperIndex.lua` (`INDEX_MINOR = 1`), `tests/test_stepper_index.lua`
- Modify `LibKa0s/LibKa0s.xml:12` (add the line after `Stepper.lua`), `tests/majors.lua:60-63`, `tests/run.lua`, and the RB documents
- `LibKa0s/Stepper.lua` is not touched. The Stepper key goes from `3` to `3.1`.

**Interfaces**
- Consumes `lib.BUDGET_MS` (5) and `lib.Announce:Active()`, `:Begin(host, key)`, `:End(host, key, { steps = n })`, `:Drop(host, key)`.
- Produces, on `LibStub("LibKa0s-Stepper-1.0")`:

```lua
Stepper.Index:New{
  name     = string,                             -- required
  sources  = function() -> { tbl|false, ... },   -- required; ordered, false for an absent table
  build    = function(sources, tick, stepped) -> data, rows,           -- required
  same     = function(oldSources, newSources, tick) -> boolean,        -- optional
  extend   = function(data, oldSources, newSources, tick) -> data, rows | nil,  -- optional
  announce = string, host = string,              -- optional: the Announce key and host
  combat   = "pause" | "run",                    -- default "pause"
} -> index
index:Get()            -> data|nil, current      -- the last finished data; never builds
index:Step(budget)     -> done, reason           -- true,nil | false,"pending" | false,"combat"
index:Ready()          -> ready, reason          -- true,nil | false,"pending" | false,"unbuilt"
index:Finish(fresh)    -> data|nil               -- builds now in this frame
index:Status()         -> { built, current, pending, ms, kb, rows, steps, how }
index:Reset()                                    -- drops data and job
Stepper.Index.Slice(budgetMs) -> slice           -- slice:Spent() -> boolean
```

The spec's `store` field arrives with LK-19D.

**Steps**
- [ ] Write `tests/test_stepper_index.lua`, prefix `stepper index:`. Copy the `with` helper from `tests/test_stepper.lua:18-34`. Set `mocks.debugprofilestop = nil` where a case counts steps, so a budget of `0` means one tick a step. Cases:

| Case | Assertion |
|---|---|
| `StepperIndex is at minor 1 and the major's key is 3.1` | `S.MODULES.StepperIndex == 1`, `S.__indexShellMinor == S.MINOR` |
| `New refuses a descriptor without name, sources or build` | each raises, and the message names the field |
| `unchanged sources do no work` | build, then 3 more `Step()`: the build count stays 1, `sources` is called once per step |
| `a source that changes mid-build restarts the build` | the build saw table B from its first entry; the result holds none of A's rows |
| `the old index answers until the new one is complete` | after a source swap and one `Step(0)`: `Get()` answers the old table and `false`; when done, the new one and `true` |
| `no step in combat` | `Step()` answers `false, "combat"`, the job's step count does not move; with `combat = "run"` it answers `false, "pending"` |
| `same keeps the data and adopts the new sources` | the same data table by identity, `how == "kept"`, build count 1 |
| `a same that says no builds` | `how == "built"`, build count 2 |
| `extend answers the new data, and nil falls back to a build` | `how == "extended"`; then `how == "built"` |
| `with no source there is nothing to build` | all `false`: `Ready()` is `true, nil`, `Step()` is `true, nil`, `Get()` is `nil, true` |
| `Finish goes on from the steps; Finish(true) starts over` | `steps` is 4 after 3 steps and `Finish()`; `steps` is 1 after 3 steps and `Finish(true)` |
| `a build that raises clears the job and raises from the step` | the error text comes through, `Status().pending == false`, the next `Step` starts afresh |
| `one slice is shared by two indexes` | with a slice of 1 entry per step, the second index does nothing until the first is done |
| `the notice begins and ends once, and is dropped when a build raises` | record `Begin`, `End`, `Drop`; `End` gets `{ steps = n }` |

- [ ] Run the suite. Expected: the file is not found, then every case fails on `S.Index` being nil.
- [ ] Implement. Pinned:
  - `CHECK_EVERY = 64` ticks between clock reads. With no `debugprofilestop`, a budget handles `max(1, floor(ms * 200))` ticks.
  - `tick(units)`: a number adds that many units, nil adds 1, `true` reads the clock at once. Outside a slice it returns without yielding.
  - `Step(budget)`: nil means `lib.BUDGET_MS`, a number is ms, a table is a slice from `Index.Slice`.
  - A job is one coroutine. It runs `same` first when there is finished data, then `extend`, then `build`. `stepped` is true in a coroutine and false in `Finish(true)`.
  - Sources are read at the start of every `Step`, `Finish` and `Ready`, and compared entry by entry by identity. A job whose sources differ from today's is dropped with its notice.
  - `Finish` does not check combat (call): Recipes answers lookups in combat today. A caller that must not build in combat checks first.
  - `Status` answers a new table. `ms` is nil without a clock. `kb` is never negative. `how` is `"built"`, `"kept"` or `"extended"`, nil before the first.
  - Keep each method under CCN 15: split the job runner from the source check.
- [ ] Add a "Stepper.Index" section to the `version-3.1` page: the table above, the rules, and one example of 15 lines. State that an addon that indexes only its own player data need not move.
- [ ] RB, GATE. Commit `LK-19A: add Stepper.Index, an index that rebuilds only when its source changed`.

### LK-19B: Recipes: indexes on Stepper.Index

**Files**
- Modify `LibKa0s/Recipes.lua:60-364` (minor 4 to 5; key `4.2.1` to `5.2.1`)
- Test `tests/test_recipes_step.lua:63-66`, `tests/test_announce_seams.lua:168` (pins), `tests/perf_recipes.lua` (unchanged, must pass)

**Interfaces**
- Consumes `Stepper.Index:New`, `index:Step`, `:Ready`, `:Finish`.
- Produces no new public member. `IndexStep`, `IndexReady`, `StartIndexing` and every lookup keep their answers.

**Steps**
- [ ] Add to `tests/test_recipes_step.lua`:
  - `Recipes step: the build runs on Stepper.Index`: count `Stepper.Index.New` in a fresh environment; one index, named `LibKa0s-Recipes index`, `announce == "recipes"`, `combat == "run"`.
  - `Recipes step: a payload whose Stepper has no Index registers no Recipes`: load `Core`, `Compat`, `Stepper`, `Recipes` without `StepperIndex`; `LibStub("LibKa0s-Recipes-1.0", true)` is nil.
  - `Recipes step: a step in combat still advances`: `InCombatLockdown` true, `IndexStep(TINY)` answers `false, "pending"`, as today. Pausing is the Stepper's.
- [ ] Change the two pins from 4 to 5. Run: the new cases fail, the rest pass.
- [ ] Delete `slice`, `tick`, `announcer`, `NOTICE`, `noticeDrop`, `currentJob`, `jobFor`, `advance`, `newSlice`, `CHECK_EVERY` and `ENTRIES_PER_MS`. Keep `rowsOf`, `index` and `sortAll`; give them `tick` as a parameter.
  - The index's one source is `lib.__data` (false when `canBuild` says no).
  - Tests, `tests/perf_recipes.lua` and TradeCraft's suites set and read `lib.__built` and `lib.__job` directly. Keep both fields working: `built()` answers `lib.__built` when set; a finished build writes it, with `steps`; `lib.__job` is non-nil exactly while a job runs. Setting either to nil from outside must start over, so check them before each `Step` and call `index:Reset()` when `__built` was cleared.
  - `rowsOf` lets the builder go once it answered, so a finished data table must not be built twice. The identity check on `lib.__data` covers it.
- [ ] Run. Expected: every case of `tests/test_recipes.lua`, `tests/test_recipes_step.lua` and `tests/test_announce_seams.lua` passes, unedited apart from the pins.
- [ ] Rewrite the file header's part on the stepped build: it names `Stepper.Index` and drops the private machinery.
- [ ] RB (page `docs/api/Recipes/version-5.2.1-docs.md`: "no answer changed; needs a Stepper with `Index`"), GATE. Commit `LK-19B: build the recipe indexes on Stepper.Index`.

### LK-19C: ForeverDBCreatures: indexes on Stepper.Index, skins and vendors kept when equal, tighter drops loop

**Files**
- Modify `LibKa0s/ForeverDBCreatures.lua:135-690` (minor 4 to 5; key `11.4.3.1` to `11.5.3.1`)
- Create `tests/perf_foreverdb_full.lua`; modify `tests/perf.lua` (one call to it, as for `tests/perf_recipes.lua`)
- Test `tests/test_foreverdb_creatures_step.lua`, `tests/test_foreverdb_creatures.lua:80-97`, `tests/test_foreverdb.lua:88-91`, `tests/test_announce_seams.lua:228` (pins)

**Interfaces**
- Consumes `Stepper.Index` and `Stepper.Index.Slice`.
- Produces `ForeverDB.IndexStatus()[name].how` = `"built"`, `"kept"` or nil (`"saved"` with LK-19D). Every other answer is unchanged.

**Steps**
- [ ] Add cases, prefix `foreverdb step:`. The kit's Full fixture has other rows for `skin` and `vend`, so an equal Full is made by copying the base's rows into new tables in `fullData`.
  - `Full with the same skins and vendors keeps both indexes`: step to the end, `LoadFull()`, step to the end. `skins.how` and `vendors.how` are `"kept"`, `drops.how` is `"built"`; the three `origin` are `"full"`.
  - `a kept index answers origin full, as a rebuilt one does`: before Full `SkinsInto(I.gnoll)` has origin `"base"`; mid-compare it is still `"base"`; after, `"full"`. A creature with no skin rows answers `{}, "base"` both times. Compare the whole `answers()` string with that of a fresh library that built over Full in one go: equal.
  - `one changed cell rebuilds`: four sub-cases, each `how == "built"`: a chance differs, an extra pair in a row, a row only Full has, a row only the base has.
  - `the same version with other rows still rebuilds`: Full's version text equals the base's, one cell differs.
  - `the comparison is stepped`: `PrepareIndexesStep(0)` needs more than one call for `skins`.
  - `the item to quests index is built once and is not listed`: `IndexStatus()` has the seven names it has today.
- [ ] Change the pins (Creatures 5). Run: the new cases fail.
- [ ] Record the base figure first: `lua tests/perf.lua` five times; write down the median `index.drops` ms and its bytes.
- [ ] Implement:
  - Seven `Stepper.Index` objects made at file load, in `INDEX_ORDER`. An eighth, private, wraps `kit.questIndexFor(false, tick)` with source `qx`. If `Stepper.Index` is missing, return before setting any member.
  - Delete `built`, `costs`, `jobs`, `questJob`, `slice`, `tick`, `keep`, `build`, `spent`, `jobFor`, `advance`, `newSlice` and `advanceQuests`. Pass `tick` into the builders. `sortIds` sorts by runs when `stepped` is true.
  - `PrepareIndexesStep` makes **one** slice per call and passes it to each stale index in order; it stops when `slice:Spent()`, after at least one advance.
  - The cycle's notice (`creatures`, `creaturesRebuild`) stays in this file. The index objects get no `announce`.
  - `PrepareIndexes` calls `Finish(true)` on each stale index, so an overtaken build reports `steps` 1, as `tests/test_foreverdb_creatures_step.lua:241` pins. It and `indexFor` keep their combat checks.
  - `same` on `skins` and `vendors` only. It returns false at once unless the old sources were `{ base, false }` and the new ones are `{ same base, full }`. Then: each row of one side must be a table in the other with equal length and equal cells, both ways, with `tick(#row)` per row.
  - When kept, a flag on the index makes `reversedRows` and `VendorItems` answer `"full"` for a creature that has rows. That is right because every base row is then a Full row.
- [ ] The tighter drops loop, as its own hunk:

```lua
-- in reversePairs, per item list; `whole` = item is a whole number below PACK_ITEM_MAX
local head = itemID * PACK + (fromFull and 1 or 0)
if whole and type(c) == "number" and c >= 0 and c <= SCALE and c % 1 == 0 then flat[#flat + 1] = head + c * 2
else flat[#flat + 1] = packPair(itemID, num(c), fromFull) end
-- tick(64) after each 64 pairs of a list, and tick(rest) at its end
```

  A trial on the installed data during planning, with identical output: 97 to 57 ms for the base and 900 to 600 ms with Full (desktop Lua, best of three), longest step 5.7 ms. The longest list has 1,837 pairs, so the inner tick is needed.
- [ ] **Decision rule:** run `lua tests/perf.lua` five times again. Keep the hunk if the median `index.drops` ms fell by at least 10% and its bytes did not rise. Otherwise revert that hunk alone. Write both figures in the API page either way.
- [ ] `tests/perf_foreverdb_full.lua`: Full arrives over the large fixture, with `skin` and `vend` equal and `drop` twice the size. It checks `how`, that no step runs over 5 ms by more than the existing budget check allows, and sets byte ceilings at the measured figure plus 2%.
- [ ] The API page says why `drops` has no delta path: it measured no faster than a rebuild (606 to 631 ms against 600 to 671 ms).
- [ ] RB, GATE. Lower the figures in the `ForeverDBCreatures.lua` row of `docs/automated-tests/RESULTS.md` only at LK-REL. Commit `LK-19C: build the creature indexes on Stepper.Index and keep skins and vendors when Full changes nothing`.

### LK-19D: Stepper.Index store: saved base indexes with exact key and discard; format picked by a measured spike

**Files**
- Create `LibKa0s/ForeverDBStore.lua` (`STORE_MINOR = 1`, `__storeMinor`, `__storeShellMinor`), `tests/test_foreverdb_store.lua`
- Modify `LibKa0s/StepperIndex.lua` (still minor 1), `LibKa0s/ForeverDBCreatures.lua` (still 5), `LibKa0s/ForeverDB.lua` (minor 11 to 12: `lib.__fdbKit.setQuestIndex`), `LibKa0s/LibKa0sForever.xml` (after `ForeverDBSpots.lua`), `tests/majors.lua:86-92`, `tests/test_forever_aggregate.lua:23-26`, `tests/test_foreverdb.lua:87-110`, `tests/perf_foreverdb_full.lua`
- Key: `12.5.3.1.1` (ForeverDB, Creatures, Load, Spots, Store)

**Interfaces**
- Produces `ForeverDB.UseIndexStore(store)`: a table, or nil for none. Answers nothing. A value that is neither is treated as nil. One store at a time; the last call wins.
- Produces `how = "saved"` in `IndexStatus()`.
- Adds to `Stepper.Index:New`:

```lua
store = {
  load = function(tick) -> data, rows, sources | nil,   -- `sources`: what the saved data was built from
  save = function(data, rows, sources, tick),
}
index:SaveStep(budget) -> done, reason                  -- true,nil | false,"pending" | false,"combat"
```

**The store's shape.** The host owns the table and never reads inside it. The library fills it in memory; the game writes it to disk at logout or `/reload`, so a crash loses only the copy.

```lua
store = {
  format = 1,
  key    = { version = "<TOC Version>", hash = "<meta.hash>", builder = "12.5.1" },  -- shell.Creatures.Store minors
  parts  = {
    drops = { rows = n, keys = n, bytes = n, "<chunk>", "<chunk>", ... },
    skins = {...}, vendors = {...}, itemNames = {...}, npcNames = {...}, questTitles = {...},
    quests = { gives = {...}, ends = {...}, kill = {...} }, itemQuests = { byItem = {...}, bySource = {...} },
  },
}
```

**The spike, first**
- [ ] Write the script in a scratch folder outside every repo. It loads the installed ForeverDB, builds the indexes with the library, serializes each candidate as a SavedVariables file and times it in Lua 5.1, best of five. Commit no script and no row. Measure:

| Format | What it is |
|---|---|
| A | plain nested tables |
| B | packed strings, all decoded in steps |
| C | as B, but a creature's `drops` and `skins` line stays a string until that creature is asked for |

  For each: file size, login parse (one unbroken block), total decode, longest decode step, and distinct constants in the file.
- [ ] **Decision rule.** Drop a format that fails to load, has a decode step over 5 ms, or has more than 200,000 distinct constants (Lua 5.1 refuses a chunk over 262,143). Of the rest, the lowest login parse wins. Within 10%, the lower total decode wins.
- [ ] Planning ran this once on ForeverDB 2026.12.27.348: A 4.08 MB, 120 ms parse, 168,462 constants; B 3.27 MB, 15 ms parse, about 145 ms decode; C the same file, about 60 ms decode. **Expect C, and the steps below describe C.** If the rule picks another, keep the key and discard rules and change only the codec.
- [ ] Put your own figures in the API page as "Saved indexes: size and cost". SM-19B copies them into its tooltip.

**The codec (C)**
- Records are joined with `"\n"` into chunks of at most 32,000 bytes. One longer record gets its own chunk.
- `drops`, `skins`: `npc:entry,entry`, the packed numbers printed with `%.0f`. `vendors`: `npc:item,item`. `quests` and `itemQuests`: `id:quest,quest`, one chunk list per map. Names: `id:name` in index order; `lens` is `#name`.
- A part that cannot be written exactly is not saved: a packed entry that is a table, an id that is not a whole number, or a name with a newline.

**Steps**
- [ ] Write `tests/test_foreverdb_store.lua`, prefix `foreverdb store:`. Helper: build and save with one library, `lib.__reset()`, then hand a deep copy of the store to the library again, as a reload does. Cases:
  - `a second session answers from the saved copy and builds nothing`: every `how` is `"saved"`, the `answers()` string is equal, and a counting `pairs` over the fixture's `drop` sees no walk.
  - `a saved index never answers before its key is checked`: with the store handed over and ForeverDB not loaded, `DropsOf` answers `{}, nil`, `IndexReady("drops")` answers `false, "unloaded"`, and `fake.loads` is 0.
  - `another version, hash, builder or format discards the whole copy`: four sub-cases. `how == "built"`, and the store then holds the new key.
  - `no hash means no copy`: `meta.hash` nil: nothing is read or written.
  - `one bad part is dropped and the others are used`: `drops` missing, a number, a chunk replaced by a table, a chunk cut short (its `bytes` no longer match), a chunk with a letter in it, `keys` changed. `drops.how == "built"`, `skins.how == "saved"`, no error.
  - `an empty table, a string key and a store of rubbish raise nothing`.
  - `Full's drops are never saved`: load Full, step to the end. `parts.drops` still decodes to the base's rows. With Full loaded before the first build there is no `parts.drops`.
  - `Full arriving over a saved copy keeps skins and vendors`: `how` is `"kept"`, `drops` is `"built"`.
  - `nothing the shell writes on an index reaches the store`: after `SearchItems`, the store holds no `lastQuery`.
  - `saving is stepped and stops in combat`: with a store, `PrepareIndexesStep(0)` answers `false, "pending"` while it saves, `IndexReady` already answers true, and in combat it answers `false, "combat"`.
  - `with no store the steps end where they do today`: the call count equals that of a library without `UseIndexStore`.
  - `UseIndexStore(nil) stops writing`: the old table is untouched by the next build.
- [ ] Add to `tests/test_stepper_index.lua`: `load` runs before `build`; data whose sources equal today's is done with `how == "saved"`; data from other sources goes on to `same` or `build`, and answers meanwhile; a `load` that answers nil builds; `SaveStep` saves once and never saves data that was loaded.
- [ ] Implement. Order in one stepped cycle: check the key once per store and ForeverDB table; load each part; build what is missing; save the parts built from base tables alone.
  - Saving is the last phase of `PrepareIndexesStep`. `PrepareIndexes` loads parts but saves nothing; the next stepped call does.
  - Each part replaces its old value only when complete, so a logout in the middle leaves whole parts.
  - `load` for `drops` answers `{ [npc] = "<line>" }`. `reversedRows` splits a string line on first use and puts the list back in the index.
  - Validate a part before use: a table, string chunks only, total length equal to `bytes`, only `[%d:,\n]` in the number parts, `rows` a whole number, and as many records as `keys` says. `keys` is the record count, so a lazy part is checked without reading its entries.
  - A cycle that only loads begins no "Indexing done" notice (call). It begins when a builder first runs.
  - `kit.setQuestIndex({ byItem, bySource })` sets the shell's index with `src = qx`.
  - `lib.__resetCreatures` calls `lib.__resetStore` when it is there. It forgets the store and does not empty it.
- [ ] Perf: `store.save` and `store.load` over the large fixture, stepped, with byte ceilings.
- [ ] Docs: the API page's section "Saved indexes" with the shape, the key, what discards it, the figures, and that a player whose Full loads before the first build saves no `drops`.
- [ ] RB (`UseIndexStore` in the members table), GATE. Commit `LK-19D: keep the base ForeverDB indexes in a table the host saves`.

### LK-21: ForeverDB: DropsOf and ItemSources rows carry optional seen and looted

**Files**
- Modify `LibKa0s/ForeverDB.lua:462-486` (`sources`), about `:590-650` (`ItemSources` and its comment), `:1190-1201` (the kit table) (minor 12 already), `LibKa0s/ForeverDBCreatures.lua` (`reversedRows` and `DropsOf`)
- Modify `testkit/mock_foreverdb.lua`, `tests/fixture_fdb_large.lua`, `tests/perf.lua:890-960`
- Test `tests/test_foreverdb_lookups.lua`, `tests/test_foreverdb_npc_rows.lua`
- Key unchanged: `12.5.3.1.1`

**Interfaces**
- Produces, on `DropsOf` rows and on the `creatures`, `objects` and `items` rows of `ItemSources`: optional `seen` (times it dropped) and `looted` (corpses or opens). Both are there or neither is. `SkinsInto`, `VendorItems` and the vendor rows get neither.
- Source: the base's `seenq["c<id>"][item] = { seen, looted }` first, else `seen` in the same shape. Prefixes: `c` creature, `o` object, `i` container. Full has no such table.

**Steps**
- [ ] Add invented rows to the kit's fake (call: shipped in the kit, so Search Master's and TradeCraft's suites can use them):

```lua
D.seen = {
  ["c" .. I.gnoll]   = { [I.blade] = { 1, 4 }, [I.ore] = { 0, 9 } },   -- thin; 0 seen is no sample
  ["c" .. I.stalker] = { [I.fang] = { 120, 200 }, [I.tonic] = "x" },   -- well sampled; malformed
  ["o" .. I.crate]   = { [I.blade] = { 3, 3 } },
  ["i" .. I.coffer]  = { [I.blade] = { 1, 20 } },
}
D.seenq = { ["c" .. I.stalker] = { [I.fang] = { 30, 40 } } }           -- wins over `seen`
```

- [ ] Cases, prefix `foreverdb seen:`:
  - `a drop row carries its sample`: `DropsOf(I.gnoll)`'s blade has `seen == 1, looted == 4, chance == 0.25`; the ore row has neither key.
  - `seenq wins over seen`: the fang row is 30 of 40.
  - `a bad entry gives no sample`: string, `{ 1 }`, `{ 1, 0 }`, `{ "1", 4 }`, NaN.
  - `ItemSources carries it on creatures, objects and items`: 1 of 4, 3 of 3, 1 of 20. `vendorInfo` has none.
  - `Full's rows still read the base's sample`.
  - `without either table no row has the keys`: remove both; the rows equal the ones from v1.147.0 field by field.
  - `SkinsInto never has them`.
- [ ] Run: they fail. Existing suites that compare whole rows of the gnoll, stalker, crate or coffer need the two fields added; change only those.
- [ ] Implement `kit.sampleReader(prefix)` in the shell. It reads both tables once per call and answers nil when neither exists, so a client without them builds no key string. Otherwise it answers `fn(sourceID, itemID) -> seen, looted`. For `DropsOf` the source is fixed, so look its two rows up once and index by item.
- [ ] Perf: add a sample to every invented source of `SRC_ITEM`. The old fixture had none. Raise `FDB_SOURCE_CEILINGS.whole` and `.oneKind` to the measured bytes plus 10%, and write the reason in the comment above. `counts` stays at 430.
- [ ] Docs: rows' shape in the API page, with "the chance is the database's own; `seen / looted` need not equal it".
- [ ] RB (kit page: the new fixture rows), GATE. Commit `LK-21: say how many kills a drop chance rests on`.

### LK-144A: ForeverDBSources.lua: Readable, DescribeSources, MergeNamedObjects, IsTestSource, ChanceText

This item is large. Two commits: the source rules first as `LK-144A (1 of 2): ...`, then the kit check as `LK-144A: ...`. Only the plain `LK-144A: ` subject marks the item done.

**Files**
- Create `LibKa0s/ForeverDBSources.lua` (`SOURCES_MINOR = 1`, `__sourcesMinor`, `__sourcesShellMinor`), `tests/test_foreverdb_sources.lua`, `testkit/degradation.lua`, `tests/test_kit_degradation.lua`
- Modify `LibKa0s/LibKa0sForever.xml` (last ForeverDB line), `tests/majors.lua:86-92`, `tests/test_forever_aggregate.lua:23-26`, `tests/test_foreverdb.lua:87-110`, `testkit/framework.lua:245` (load the new file), `tests/test_kitsync.lua:170-190` (its file list)
- Key `12.5.3.1.1.1`
- Read first: `../SearchMaster/modules/ItemSearchModel.lua:100-112` and `:197-283`. This is a move of those rules.

**Interfaces** (all on `LibKa0s-ForeverDB-1.0`; call with a dot)

```lua
Readable() -> boolean                       -- ForeverDB is loaded and readable now; never loads it
IsTestSource(name) -> boolean
ChanceText(chance) -> string|nil
MergeNamedObjects(rows) -> rows             -- a new list of new rows
DescribeSources(itemOrSources, opts) -> rows, { unnamed = n, test = n }
-- opts: reader (default the library), mergeObjects (default false), dropTest (default false)
-- row: { kind = "npc"|"object"|"item", id, ids?, name?, named, chance?, minLevel?, maxLevel?, rank?, seen?, looted? }
```

A number means `reader.ItemSources(id)`; a table is an ItemSources answer. `reader` is a table with `NPC`, `Item`, `Object` and, for a number, `ItemSources`, called with a dot.

**Steps**
- [ ] Write `tests/test_foreverdb_sources.lua`, prefix `foreverdb sources:`:
  - `ChanceText`, as a table of cases:

| In | Out | In | Out |
|---|---|---|---|
| 1 | `100%` | 0.01 | `1%` |
| 0.333333 | `33.3%` | 0.00999 | `1%` |
| 0.25 | `25%` | 0.005 | `0.5%` |
| 0.126 | `12.6%` | 0.0025 | `0.25%` |
| 0.05 | `5%` | 0.0002 | `0.02%` |
| 0.9999 | `100%` | 0.00004 | `<0.01%` |

    nil, 0, -1, NaN and `"0.5"` answer nil.
  - `IsTestSource`: true for `Test Dummy`, `a TEST b`, `Boss (DND)`, `UNUSED Crate`, `[PH] Chest`; false for `Contest`, `Testament`, `Attest`, `unused crate`, `""`, nil.
  - `rows come most likely first, unknown last, then creature, object, container, then id`.
  - `a creature carries level and rank; an unnamed one stays with named false and no name`; the same for an item. The host supplies the words.
  - `a nameless object is dropped and counted`: the fixture's husk gives `unnamed == 1`.
  - `dropTest leaves out test creatures and objects, never a container`: `test == 2`, and a coffer named `Test Coffer` stays. Without `dropTest` all three stay and `test == 0`.
  - `same-named objects become one row`: the two Fixture Strongbox objects: one row, `ids = { I.boxB, I.boxA }` (list order, most likely first), chance 0.6. A lone object has no `ids`.
  - `a merged row keeps the sample of the part whose chance won`.
  - `MergeNamedObjects changes none of its input`: compare a deep copy.
  - `a canned reader is asked and the library is not`: every library reader raises; the answer comes from `opts.reader`.
  - `nil, a bad id and an unreadable ForeverDB answer {}, { unnamed = 0, test = 0 }`.
  - `Readable`: false when unloaded and `fake.loads` stays 0; true when loaded; false on Retail, missing and reshaped.
- [ ] Run: they fail. Implement.
  - `ChanceText`: `p = chance * 100`. If `p < 0.005`, `<0.01%`. Below 1, `%.2f`; else `%.1f`. Drop trailing zeros, then a trailing dot. `0.999` percent gives `1%`.
  - Sort in Lua with the `before` order of `ItemSearchModel.lua:197-204`. Merge only after naming.
  - `IsTestSource`: `%f[%a][Tt][Ee][Ss][Tt]%f[%A]`, or the plain texts `(DND)`, `UNUSED`, `[PH]`.
- [ ] RB, GATE. Commit `LK-144A (1 of 2): share the ForeverDB source rules`.
- [ ] **The kit check.** `Kit.assertDegradation(stub, major, label)` compares what a host's stub answers with the documented values. It skips a member the stub lacks (that is `assertSurfaceParity`'s job) and lists every difference in one message. An unknown major raises. The data, in `testkit/degradation.lua`:

| ForeverDB members | Answer |
|---|---|
| `Available`, `LoadFull`, `PrepareIndexes`, `PrepareIndexesStep`, `IndexReady`, `ScheduleLoad`, `RequestLoad` | `false, "missing"` |
| `IsLoaded`, `IsToy`, `Readable`, `IsTestSource` | `false` |
| `Status` | `{ present = false, loaded = false }` |
| `FullStatus` | `"missing"` |
| `VendorPrice`, `VendorPriceAt` | `nil, nil` |
| `SearchItems`, `QuestsForItem`, `QuestsSourcingItem`, `RewardFrom`, `SkinnedFrom`, `QuestsOf`, `SearchNPCs`, `SearchQuests`, `MergeNamedObjects` | `{}` |
| `DropsOf`, `SkinsInto`, `VendorItems` | `{}, nil` |
| `DescribeSources` | `{}, { unnamed = 0, test = 0 }` |
| `IndexStatus` | `{}, { pending = false, stepping = false }` |
| `LoadMoment(false)`, `LoadMoment(true)` | `"use"`, `"never"` |
| `LoadStats` | `{ requests = {}, fullRequests = {}, loaded = false, fullLoaded = false }` |
| `LoadLine` | `"ForeverDB load: nothing asked, nothing loaded"` |
| `LOAD_DELAY` | `5` |
| every other member, `UseIndexStore`, `ChanceText` and `WithdrawLoad` among them | nil |

| Recipes members | Answer |
|---|---|
| `Build`, `Get`, `GatherNode`, `GatherKind`, `StartIndexing` | nil |
| `ByReagent`, `ByMade` | `{}` |
| `Count` | 0 |
| `IndexStep`, `IndexReady` | `true, nil` |

- [ ] `tests/test_kit_degradation.lua`, prefix `kit degradation:`: a right stub passes; a stub with a wrong value, a wrong second value and an extra key fails with all three named; a missing member is not reported; an unknown major raises; every public function of the two live majors is in the data, so a new member cannot be forgotten (`GatherKind` may be listed before LK-144B lands).
- [ ] Rewrite the "Degradation" section of the ForeverDB page from the first table. Today's (`version-11.4.3.1-docs.md`, "Degradation") names none of the load scheduler's members, and gives `IndexStatus` one value. That gap is why the two addons' stubs differ.
- [ ] Kit page and `Kit.VERSION`, once per release. RB, GATE. Commit `LK-144A: check a host's stub against the documented answers`.

### LK-144B: Recipes: GatherKind(name, item)

**Files**
- Modify `LibKa0s/Recipes.lua` (after `GatherNode`, about line 287; minor 5 already), `LibKa0s/GatherNodes.lua:6-8` and `:30` (comment; `GATHER_MINOR` 1 to 2), `docs/validate-seeds.md:207`
- Test `tests/test_recipes.lua`
- Key `5.2.2`

**Interfaces**
- Produces `Recipes.GatherKind(name, item) -> prof, skill`, by dot or colon. `prof` is `"fishing"`, `"mining"`, `"herbalism"` or nil. `skill` is a number or nil. `item` is optional: `{ name, classID, subclassID }`.

**Steps**
- [ ] Cases, prefix `Recipes gather:`. With the kit's fake installed, whose node names are invented; take one herb and one vein from its table.

| Name | Item | Answer |
|---|---|---|
| `Invented School` | nil | `"fishing", nil` |
| `Floating Wreckage`, `Floating Debris`, `Oil Spill`, `Patch of Elemental Water` | nil | `"fishing", nil` |
| `Invented Pool` | `{ classID = 7 }` | `"fishing", nil` |
| `Invented Pool` | `{ classID = 12 }` | `nil, nil` |
| `Invented Vein`, `Invented Deposit`, `Obsidian Chunk` | nil | `"mining", nil` |
| the fake's vein | nil | `"mining"`, its skill |
| the fake's herb | nil | `"herbalism"`, its skill |
| `Invented Bloom` | `{ classID = 7, subclassID = 9, name = "Invented Bloom" }` | `"herbalism", nil` |
| `Invented Bloom` | the same with another name | `nil, nil` |
| `Invented Chest`, `""`, nil, 5 | nil | `nil, nil` |

  Also: a curated node whose name has neither "Vein" nor "Deposit" and whose `prof` is `"mining"` answers nil, as Search Master does. A colon call answers the same. With no data file, the name rules still answer and `skill` is nil.
- [ ] Run: they fail. Implement in this order: fishing, mining by name, herbalism from the node, herbalism from the item. `skill` is the node's only when the node's `prof` is the answer. It is pure on names, so it answers on Retail too (call). Document it as the exception to the page's rule that every lookup is empty there.
- [ ] Fix the stale comment in `GatherNodes.lua` and `validate-seeds.md`: ForeverDB's `oskill` had 53 rows and `gnode` 152 in build 2026-12-27. The list here stays curated by hand, because those rows are GPL-3.0. Counts only.
- [ ] RB (`GatherNodes minor 2`), GATE. Commit `LK-144B: tell what gathering an object is`.

### LK-26: Verdict: opt-in questItem kind

**Files**
- Modify `LibKa0s/VerdictConstants.lua:51-62` and `:189-201` (minor 1 to 2), `LibKa0s/VerdictCollect.lua:101-125` and `:243-256` (1 to 2), `LibKa0s/VerdictFacts.lua:299-301` and `:464` (1 to 2), `LibKa0s/Verdict.lua:50-60` (4 to 5, the host field's comment)
- Test `tests/test_verdict_collect.lua`; pins at `tests/test_verdict_gear.lua:378-382` and `tests/test_verdict_instances.lua:123-126`
- Key `4.1.1.1.1.1.1.1.3.4.3` to `5.2.1.1.1.1.2.2.3.4.3`

**Interfaces**
- Produces: host field `questItems = true` in `Verdict:New`; `C.ITEM_CLASS.QUEST` (12); category `"questItem"`; `CO.Read(facts, R, opts)` with `opts.questItems`; `probe.questItems` in `CO.CategoryOf(facts, probe)`.

**Steps**
- [ ] Pure cases, prefix `verdict collect:`, on `CO.CategoryOf`:

| classID | bindType | probe | Answer |
|---|---|---|---|
| 12 | 0 | `{ questItems = true }` | `"questItem"` |
| 12 | 0 | `{}` or nil | nil |
| 12 | 1, 4, nil or `"0"` | `{ questItems = true }` | nil |
| 12 | 0 | also `toy = true` | `"toy"` |
| 7 | 0 | `{ questItems = true }` | `"reagent"` |
| 15, subclass 0 | 0 | also `opens = true` | `"lockbox"` |

- [ ] Instance cases with `FC.new` from `tests/fixture_verdict_client.lua`, on both clients. The seed adds `FC.def("", 1, 12, 0, { bindType = 0 })`.
  - Host with `questItems = true`: `Facts(link).category == "questItem"`, no `collect`, and the verdict is the kind word `questItem`, not new or collected.
  - Host without it, or with `questItems = "yes"`: every field of the facts and the verdict equals v1.147.0's. Keep the expected values written out in the case.
  - After `RereadCollections()` the category is unchanged.
  - `C.CATEGORIES` ends `reagent, questItem, other`, and `CO.IsCollectible({ category = "questItem" })` is false.
- [ ] Run: they fail. Implement:
  - `QUEST = { "Questitem", 12 }` in `ITEM_CLASS`. That spelling is the client's.
  - `{ key = "questItem", collectible = false, kind = true }` before `other`. `KIND_CATEGORY` picks it up.
  - The rung is the last line of `containerOf`'s caller: container, lockbox and reagent first.
  - `CO.Read` sets `probe.questItems = opts ~= nil and opts.questItems == true`. Both calls in `VerdictFacts.lua` pass `{ questItems = v.host.questItems == true }`. Reuse one table per instance, so `Facts` makes no garbage.
- [ ] No host in the collection walks the library's `C.CATEGORIES` (checked: Drop Watcher has its own list). Say in the page that one which does will see a new key.
- [ ] Docs: the host field in `Verdict.lua`'s header and in the page: "An item that is only a quest item by class but can be traded. Off, it has no category, as before."
- [ ] RB, GATE. Commit `LK-26: add the opt-in quest item kind`.

### LK-REL: Release record for the next minor and its LOCAL tag

Every other M1 item is in, and WS-01 is committed. Follow `docs/releasing.md`; it wins over this list where they differ. **The tag stays local. No push, no merge, no GitHub release.**

**Files**
- Modify `CHANGELOG.md`, `docs/releasing.md:7`, `:609-616` and `:702`, `docs/api/README.md`, the new API pages, `docs/adoption-prompt.md`, `docs/test-cases.md`, `README.md`, `docs/automated-tests/RESULTS.md`
- Create `docs/automated-tests/<stamp>/` (the runner writes it) and its `ANALYSIS.md`

**Interfaces**
- Consumes every M1 commit. Produces the tag `v1.148.0` that all RV-* items re-vendor from.

**Steps**
- [ ] `git fetch --tags && git tag --sort=-creatordate | head -1`. The version is the next minor after it: v1.148.0 if v1.147.0 is still the newest. If not, rename the CHANGELOG block and every "since v1.148.0".
- [ ] `git log --oneline master..HEAD`: one commit at least for each of LK-170, LK-169, LK-171A, LK-171B, LK-168, LK-167, LK-19A to D, LK-21, LK-144A, LK-144B, LK-26. Stop if one is missing.
- [ ] Check the keys this lane leaves: Stepper `3.1`, Recipes `5.2.2`, ForeverDB `12.5.3.1.1.1`, Verdict `5.2.1.1.1.1.2.2.3.4.3`. Each has one new page, status Current. No unreleased page is left at a key that never shipped.
- [ ] Replace `unreleased` with the build date. Move the two version pointers in `docs/releasing.md` (line 7 and the provenance template at line 702). Add the "The release" paragraph after v1.147.0's: files added (`StepperIndex.lua`, `ForeverDBStore.lua`, `ForeverDBSources.lua`, and lane L1's), keys moved, kit revision, and what is **not only additive**:
  - Suites that pin the minors above re-pin them.
  - A ForeverDB stub under `Kit.assertSurfaceParity` adds `UseIndexStore`, `Readable`, `DescribeSources`, `MergeNamedObjects`, `IsTestSource` and `ChanceText`. A Recipes stub adds `GatherKind`.
  - Rows from `DropsOf` and `ItemSources` can have two more fields, so a suite that compares whole rows may need them.
  - Adopters: Search Master, TradeCraft and Drop Watcher in M2.
- [ ] Check README's standard version against `head -1 ../WowAddonStandards/standards/STANDARDS.md`.
- [ ] The preview and simulation re-look (step 5 of releasing): this lane touches none of `Sim.lua`, `SimTimeline.lua`, `SimPanel.lua` or `Widgets.lua`. Lane L1's test and sim marker does; list the hosts it affects.
- [ ] GATE. Commit 1: `LK-REL (1 of 2): v1.148.0 release record`. `git status --porcelain` must be empty.
- [ ] `bash tests/_kit/run-automated-tests.sh --release 1.148.0`. All four suites pass, `complexity.warnings` is 0, `dirty` is false.
- [ ] Update the Disposition rows in `docs/automated-tests/RESULTS.md`: `ForeverDBCreatures.lua` should have shrunk below its last figure; `ForeverDB.lua` and `tests/perf.lua` must be under their re-check triggers, or get a new dated ruling. Write `ANALYSIS.md`. Add the "Release gate" and "Preview and simulation re-look" lines to the CHANGELOG block.
- [ ] Commit 2: `LK-REL: v1.148.0 release evidence`. Run the `jq` checks of `docs/releasing.md` on the bundle's manifest.
- [ ] `git tag v1.148.0`, then `git tag --points-at HEAD` prints it. `git ls-remote --tags origin v1.148.0` prints nothing.
- [ ] If a later fix lands before the owner's smoke run, move the local tag, then re-vendor every repo that already took it. Once pushed, a tag never moves.
