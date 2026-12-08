# ConsumableMaster#50: `recompute` and `dormant` allocation over their ceilings (design note)

Issue: <https://github.com/tusharsaxena/ConsumableMaster/issues/50>, "tests/perf.lua: recompute and dormant
allocation over their ceilings" (`bug`, `severity:medium`, `state:untriaged`). Run: 2026-12-08 collection sweep,
M1 discovery. Repo read at `6bc3058` on `feat/2026-12-08-collection-sweep` (LibKa0s v1.124.1 vendored), Lua 5.1.5.
Read-only: every measurement below was taken on a `git archive` copy in a scratch directory, and nothing in
ConsumableMaster was changed.

**Headline.** Neither ceiling needs to go up. Most of both figures is the **test mock**, not the addon.
`tests/wow_mock.lua`'s frame stub builds a new closure every time a method is looked up. For a method like
`function(...)` that never reads `...`, Lua 5.1's compat `arg` table is built on every call as well. The
whole `dormant` figure comes from that, and so does about 74 KB of `recompute`. On top of that there is
one genuine addon cost: `Ranker.SortCandidates` builds one four-field table per candidate. That is about
57 KB per recompute, and 16.5 KB of it arrived with #48. Fixing the mock and the sort brings `recompute`
to **144525.1** (ceiling 252000) and `dormant` to **0.0** (ceiling 6144). Both ceilings can then be
re-pinned **lower**.

## Problem

`lua tests/perf.lua` at `6bc3058` (run through `ka0s-bounded`):

| scenario | bytes/iter | ceiling | over by |
|---|---|---|---|
| recompute | 275885.1 | 252000 (`tests/perf.lua:144`) | 23885.1 |
| cooldownRefresh / probeOverheadOff (dormant) | 6400.0 | 6144 (`tests/perf.lua:195`) | 256.0 |

Perf gates the tag, not the commit (automated-tests-§3), so this blocks the next ConsumableMaster release.

### Where the rise came from (bisected on archive copies)

| commit | recompute | dormant | step |
|---|---|---|---|
| pin, 2026-10-31 (`tests/perf.lua:134-136`) | 247385.5 | 6000.0 | |
| `bd7a053` (BATCH-00, before the 2026-11-27 batch) | 253722.8 | 6000.0 | +6337 pre-batch drift; recompute was **already over** before the batch |
| `81a3805` STAT-RV-01 (#48 review) | 270282.8 | 6000.0 | +16560: `sortRow` rows went from `{id,score}` to `{id,score,base,spell}` |
| `8d3faf0` POISON-01 (#47) | 259325.2 | 6400.0 | +5602 / +400: a 16th category, so a 16th bar slot |
| `8d63fe2` batch merge, then `0d4464b` and HEAD | 275885.1 | 6400.0 | the sum; v1.124.x re-vendors moved nothing |

The issue's own line, "byte-identical on every commit of the v1.124.0 run", is right. The rise came from
the 2026-11-27 issue batch (#47, #48) and from earlier drift, not from the re-vendor.

### What actually allocates

Measured with a probe script on the archive copy (collector stopped, 200 iterations, per pass):

**Dormant (the cooldown walk), 6400 = 16 slots x 400 bytes.** Every bar slot is inactive under the mock, so
no duration object is ever built. `core/MacroDisplay.lua:124` creates one only when `active`, and
`MD.PickID` is nil for every slot here. The pinned comment at `tests/perf.lua:183-186` ("fifteen slots, one
duration object each") gets this wrong. Per slot, `BB.ApplyCooldown` does three method lookups on the
mock Cooldown frame: `cd.SetDrawBling` (the guard), `cd:SetDrawBling(...)` and `cd:Clear()`. Each lookup
reaches `tests/wow_mock.lua:337`, `return function(...) return t end`, and so builds a fresh closure
(48 bytes). Each call of that vararg function builds the 5.1 compat `arg` table (120 to 136 bytes), because
the body never reads `...`. 48 + (48 + 136) + (48 + 120) = 400. With the mock fixed the figure is
**0.0**. In the client those are C methods, and the addon's real per-slot cost on this path is zero.

**Recompute, 275885.1:**

- About 74240 bytes is the same mock closure and `arg` cost, spread over every frame-method call the
  recompute makes (the macro writes, the bar refresh). With the mock alone fixed, recompute is 201645.1.
- About 57120 bytes is `Ranker.SortCandidates` (`modules/Ranker.lua:526-554`). For every candidate in every
  category it builds a row table `{ id, score, base, spell }`. Four hash fields make a four-node part,
  versus two nodes before #48. A `table.insert` builds the `rows` array as well. With the sort fixed too,
  recompute is 144525.1. With the sort fixed and the mock left alone, it is 218765.1, which is under the
  ceiling but still leaves dormant at 6400.
- What is left (about 144.5 KB) is the per-pass `scoreCache` memo rows. CM-06 spent those on purpose
  (`tests/perf.lua:138-141`), and they are out of scope here.

## Current code (file:line)

- `tests/wow_mock.lua:287-342` `makeStub`. The `mt.__index` at `:317-338` returns a **new function per
  lookup**: `:323` for numeric getters (`function() return num end`), `:325` for the name getters, and `:337`
  for every capitalized method (`function(...) return t end`, a vararg function that never reads `...`).
  `_G.CreateFrame` (`:767`) hands out these stubs, so every frame the addon makes under the harness is one.
- `modules/Ranker.lua:513-525`: the doc comment ("parallel array of { id, score } rows, handy for debug
  dumps"). `:526-534` `sortRow`, `:536-541` `sortRowBefore`, `:543-554` `R.SortCandidates`.
- Callers of `SortCandidates`. `modules/Selector.lua:249` (`S.GetEffectivePriority`, the recompute path) and
  `core/Diagnostics.lua:223` use **only the first return**. Only `tests/test_ranker.lua:218-223` and
  `:239-241` read `rows`.
- `modules/MacroBarButton.lua:355-400` `BB.ApplyCooldown`: the three lookups per slot (`:376-377`, `:381`).
  This needs no production change.
- `tests/perf.lua:134-147` (the recompute pin and ceiling) and `:180-199` (the dormant pin and ceiling,
  including the wrong "duration object" attribution).

## Design

Three changes. (1) and (2) are each needed: (1) is the only fix for dormant, and (2) is the only fix for
the addon's own regression. (3) follows from them.

### 1. The mock stops allocating per method lookup (`tests/wow_mock.lua`)

`makeStub` creates its callables **once per stub** and `__index` hands back the same function every time:

```lua
-- module level, next to NUMERIC_GETTERS: one getter per distinct value
local NUMERIC_FNS = {}
for _, v in pairs(NUMERIC_GETTERS) do
    if not NUMERIC_FNS[v] then NUMERIC_FNS[v] = function() return v end end
end

-- inside makeStub, before mt.__index
local function chain() return t end            -- not vararg: no 5.1 compat `arg` table per call
local function nameGetter(self) return (self and self._name) or t._name or "MockFrame" end

mt.__index = function(_, key)
    local need = TEMPLATE_METHODS[key]
    if need and not template:find(need, 1, true) then return nil end
    local num = NUMERIC_GETTERS[key]
    if num then return NUMERIC_FNS[num] end
    if STRING_GETTERS[key] then return nameGetter end
    if not (type(key) == "string" and key:match("^%u")) then return nil end
    return chain
end
```

The behavior does not change. Template-gated methods still answer nil, numeric getters still return
numbers, name getters still return strings, data fields still answer nil, and every other method still
chains back to the stub. One thing does change: two lookups of the same method now return the same
function (`f.Clear == f.Clear`), which is what a real frame does. The full harness was run with this change
on the archive copy. Its 16 failing cases are exactly the 16 git-dependent cases a pristine archive also
fails (no `.git`), so the change adds **no** new failure.

This corrects the **instrument**. It does not touch the addon. The dormant ceiling exists to catch addon
allocation on the cooldown path, and until now 100% of the figure it watched was the mock. The gain is
sensitivity: a regression of one table per slot (16 x 64 = 1024 bytes) is now 1024 bytes over zero,
where before it was 1024 bytes on top of 6400 noise.

### 2. `Ranker.SortCandidates` sorts an index permutation over reused scratch arrays (`modules/Ranker.lua`)

The per-candidate row tables are replaced by five module-level **arrays** indexed by input position, which
are reused across calls. A comparator at module level reads them, so no closure is built per call:

```lua
-- Scratch for SortCandidates, reused across calls (it is not reentrant: nothing R.Score reaches sorts).
-- ARRAYS indexed by input position, never maps keyed by id: overwriting an array slot inside its size
-- allocates nothing in 5.1, while a map that keeps meeting new keys rehashes, and a rehash reallocates.
local sId, sScore, sBase, sSpell, sOrder = {}, {}, {}, {}, {}

local function orderBefore(i, j)            -- the same four keys, in the same order, as sortRowBefore
    local si, sj = sSpell[i], sSpell[j]
    if si ~= sj then return si end
    local a, b = sScore[i], sScore[j]
    if a ~= b then return a > b end
    a, b = sBase[i], sBase[j]
    if a ~= b then return a > b end
    return sId[i] < sId[j]
end

--- Returns `ids` (a fresh array, best first) and, only when `wantRows` is true, a parallel array of
--- `{ id, score, base, spell }` rows for a debug view. No production caller asks for rows.
function R.SortCandidates(catKey, itemIDs, ctx, scoreCache, wantRows)
    ctx = R.BuildContext(catKey, itemIDs, ctx, scoreCache)
    local ranked = ctx and ctx.specPriority and ctx.specPriority.ranked ~= nil
    local isSpell = KCM.ID and KCM.ID.IsSpell
    local n = 0
    for _, id in ipairs(itemIDs or {}) do
        n = n + 1
        local spell = isSpell and isSpell(id) or false
        local base = 0
        if ranked and not spell then
            local quality, ilvl = itemFields(id, scoreCache)
            base = ilvl + quality * QUALITY_WEIGHT
        end
        sId[n], sScore[n], sBase[n], sSpell[n], sOrder[n] =
            id, R.Score(catKey, id, ctx, scoreCache), base, spell, n
    end
    for i = n + 1, #sOrder do sOrder[i] = nil end   -- a shorter call leaves no stale tail for table.sort
    table.sort(sOrder, orderBefore)
    local ids, rows = {}, (wantRows and {} or nil)
    for k = 1, n do
        local i = sOrder[k]
        ids[k] = sId[i]
        if rows then rows[k] = { id = sId[i], score = sScore[i], base = sBase[i], spell = sSpell[i] } end
    end
    return ids, rows
end
```

- **API.** The signature gains an optional fifth parameter, `wantRows` (default nil, so no rows). The first
  return is unchanged: a fresh array, so `mergePins` and `Diagnostics` may keep it. The second return is
  `nil` unless asked for. When it is asked for, its rows carry `base` and `spell` beside `id` and `score`.
  No production caller changes. `R.Explain` and `R.Score` are untouched.
- **Order.** `orderBefore` uses exactly `sortRowBefore`'s keys (spell first, then score descending, then
  `base` descending, then id ascending). Every ranking test in `test_ranker`, `test_statpriority`,
  `test_forever` and `test_poison` passed on the prototype. Only the two cases that read `rows` without
  asking for them failed, as expected (see Tests).
- **Both clients.** The code path is the same on Retail and Forever. `ranked` is nil on Retail, so `base` is
  0 for every candidate and the order stays score, then id, as it was before #48. Forever's ranked
  tie-break on ilvl + quality is preserved.
- **Memory.** The scratch arrays grow to the largest candidate set seen (one array slot per candidate, five
  arrays) and are kept for the session. That is a few KB at most, against ~57 KB of garbage per recompute.
  `sId` keeps the last call's ids alive until the next call overwrites them. They are numbers, so this
  costs nothing.
- **Reentrancy.** `R.Score`, `itemFields` and `KCM.ID.IsSpell` never call `SortCandidates`, and the WoW Lua
  VM is single-threaded, so one shared scratch set is safe. The comment says this so that a future change
  which sorts from inside a scorer knows to stop.

### 3. Re-pin both ceilings downward (`tests/perf.lua`)

Re-pin after (1) and (2) land and after the run's LibKa0s v1.129.0 re-vendor (see Dependencies), from three
consecutive runs, filling in the file's own three lines (measured, ceiling, margin):

- **recompute.** Prototype figure: 144525.1, identical across runs. Suggested ceiling **147300** (measured
  plus 1.9%, the file's existing rule). Margin, derived from the last real step: POISON-01's 16th category
  added 5602 bytes, and this line trips at under half a step that size.
- **dormant.** Prototype figure: 0.0. Suggested ceiling **128**. One empty table costs 64 bytes under this
  interpreter (`tests/perf.lua:188-190`), so the line admits two tables and trips on the third. A
  per-slot regression (16 tables) trips it at once. The `off <= on + 1` relation (`:200-202`) stays.
- Fix the dormant comment: the figure was the mock's method-lookup closures and `arg` tables, never a
  duration object.

**Secret-value and taint safety.** Nothing here touches a client API, a frame or a secret. (1) is test-only
code. (2) is pure Lua over numbers the addon already computes out of combat. Recompute is skipped in combat
(`tests/perf.lua:128-129`), and the inputs are tooltip-parsed amounts and item ilvl/quality, none of which
are secret. `BB.ApplyCooldown` and the duration-object path (`core/MacroDisplay.lua:118-143`) are not
changed, so the Midnight secret-cooldown handling stays exactly as it is. No hooks and no secure frames
are involved.

**Rejected alternative.** Memoize the bling and clear state per Cooldown frame in `BB.ApplyCooldown`, to skip
the repeat `SetDrawBling` / `Clear` calls. It would lower dormant even with the old mock, but it adds a
staleness hazard to the one in-combat path, the load-bearing comments at
`modules/MacroBarButton.lua:363-375` and `:391-398` exist to prevent exactly that kind of hazard, and the
saving in the client is two cheap C calls per slot. Do not do it.

## Files to change

ConsumableMaster only. None of this is a library change. The kit's `stubFrame` has the same pattern, which
is noted under Adopters as an optional follow-up.

- `tests/wow_mock.lua:271-275` (add `NUMERIC_FNS` after `NUMERIC_GETTERS`), and `:317-338` (`chain` and
  `nameGetter` per stub, `__index` returns them).
- `modules/Ranker.lua:513-554`: replace `sortRow` / `sortRowBefore` / `SortCandidates` with the scratch
  arrays, `orderBefore`, and the `wantRows` parameter. Update the doc comment at `:513-525`: rows only when
  asked, and the reentrancy note.
- `tests/test_ranker.lua:218` and `:239`: pass `wantRows = true` (`R.SortCandidates("FOOD", ids, nil, nil, true)`).
- `tests/perf.lua:134-144` and `:180-195`: the re-pinned figures, ceilings and margins, and the corrected
  dormant attribution.
- Docs: `docs/performance.md:138-141` (the 252000 and 6144 figures and their measured values), and
  bring them into line with the re-pin. `docs/module-map.md` (Ranker row) if it describes `SortCandidates`'s second return. Then
  `docs/test-cases.md` and the README Tests badge for the new cases.

## Tests

New and changed cases. Each is red before the change and green after it, where that applies:

1. `tests/test_ranker.lua`, **"Ranker: SortCandidates orders by score desc, ties by id asc"** (changed): asks
   for rows with `wantRows = true`. Its assertions are unchanged.
2. `tests/test_ranker.lua`, **"Ranker: spell sentinel sorts first and empty input is safe"** (changed): the
   empty-input call asks for rows and still asserts `#eRows == 0`.
3. `tests/test_ranker.lua`, **"Ranker: SortCandidates returns no rows unless asked"** (new): without the fifth
   argument the second return is nil and the ids are unchanged.
4. `tests/test_ranker.lua`, **"Ranker: rows carry base and spell when asked"** (new): on a ranked ctx with one
   spell and two tied items, `rows[1].spell == true` and the tied items' `base` values order them.
5. `tests/test_ranker.lua`, **"Ranker: a shorter sort after a longer one leaves no stale tail"** (new): sort 5
   ids, then 2 different ids. The second result has exactly 2 entries and holds none of the first call's ids.
6. `tests/test_ranker.lua`, **"Ranker: SortCandidates allocates no per-candidate table"** (new, the
   characterization case): with the collector stopped, sorting a 40-item set twice allocates under one
   table per candidate. Bound it at `40 * 64` bytes over the warm-up call, so that a return of a row table
   per candidate (40 x 120 bytes or more) fails it.
7. `tests/test_harness.lua`, **"mock: a frame stub returns the same method function on every lookup"**
   (new): `f.Clear == f.Clear`, `f.Clear == f.SetDrawBling`, `f:GetWidth() == 0`, `f:GetName()` is a
   string, `f.SetBackdrop == nil` on a frame without the Backdrop template, and `f.someField == nil`.
8. `tests/perf.lua`: the re-pinned `recompute` and `dormant` ceilings. Gate: `lua tests/perf.lua` exits 0.
   The existing ranking cases in `test_statpriority.lua` (`:209-315`), `test_forever.lua` and
   `test_poison.lua:131` must stay green unchanged, because they pin the order across both clients.

Gate before commit: luacheck and `lua tests/run.lua` green (testing-§4). Run `lua tests/perf.lua` three
times for the re-pin.

## Adopters and adoption steps

- **ConsumableMaster** is the only adopter needed to close #50. Steps, one commit each: (a) mock fix plus case
  7; (b) Ranker scratch sort plus cases 1-6; (c) the perf re-pin plus the docs. (a) and (b) are independent,
  but (c) comes last.
- **Optional collection follow-up, not part of #50.** The same per-lookup-closure stub is in the LibKa0s kit,
  `LibKa0s/tests/_kit/mock_base.lua:253-258` (`return function() return f end`). It is non-vararg, so it
  costs 48 bytes per lookup, with no `arg` table. The kit is vendored into all 21 addons, and 19 of them
  carry a `tests/perf.lua`. It also appears in the addons' own mocks: `BankLedger/tests/wow_mock.lua`,
  `KickCD/tests/wow_mock_frames.lua`, `MultiMeters/tests/mock_frame.lua` and `PanelMaster/tests/wow_mock.lua`.
  Caching `chain` per stub in the kit would only ever **lower** byte figures. No ceiling would trip, but
  each addon's ceilings would lose sensitivity until re-pinned. If the lead wants it, it is a one-line kit
  change plus a kit revision note in LibKa0s. Otherwise record it as a later item. It is not an adoption
  decline (no library surface is declined), so it does **not** go in `DECLINES.md`.

## Risks

- **The re-pinned ceilings move with the kit.** If the v1.129.0 re-vendor replaces `tests/_kit/` and the kit's
  `stubFrame` is reached by any recompute path, the figure can move again (down only, if the kit is fixed).
  Mitigation: re-pin after the re-vendor (Dependencies).
- **Shared scratch state in the Ranker.** A future reentrant call, such as a scorer that sorts, would corrupt
  the order silently. Mitigation: the comment, and case 5. A cheap `assert(not sorting)` guard flag is an
  option, but it costs nothing to leave out today.
- **`rows` contract change.** Any out-of-tree caller that relied on the second return would now get nil. There
  is none in the repo: grep shows only the two test sites.
- **Mock identity change.** A test that expected distinct functions per lookup would break. The prototype run
  showed none.
- **Lowering a ceiling is a tighter gate.** A later legitimate cost (a new category) now trips sooner. That is
  the intended effect, and the file's "a rise IS the finding" protocol covers it.

## Dependencies on other items in this run

- **The LibKa0s v1.129.0 re-vendor into ConsumableMaster (M3).** Not a blocker for (1) and (2), but the
  re-pin (3) has to be measured **after** it, because the re-vendor replaces `tests/_kit/` (the loader and
  `mock_base`), and that can shift byte figures. `tests/wow_mock.lua` is the addon's own file and the
  re-vendor does not overwrite it.
- **`issue-CM-SMALL.md` (#15, #13, #12).** No overlap. They touch `settings/Slash.lua`,
  `settings/StatPriority.lua` and `modules/KCMItemRow.lua`, and none of them is on the `recompute` or
  `dormant` path (that note says so as well). Land them in any order, in separate commits.
- **Optional kit follow-up (Adopters).** If it lands in v1.129.0 it becomes part of the re-vendor, and the
  re-pin covers it. It is not required.

## Effort

**S.** Two small code changes (about 20 lines in the mock and about 40 in the Ranker), five test-case edits
or additions, and a perf re-pin with docs. Both changes were prototyped and measured on an archive copy:
recompute 275885.1 -> 144525.1, dormant 6400.0 -> 0.0, and no new harness failure apart from the two rows
cases that case 1 and case 2 update.
