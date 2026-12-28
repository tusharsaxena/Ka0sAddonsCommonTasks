# L5: Loot History, gold (LH-01 to LH-17, WS-02)

**Goal:** give Loot History a Gold tab, gold insights and a gold broker, show every amount as gold, silver and copper coins, and take gold out of the History tab and Insights: History. Gold stays in the Timeline and in Holdings (R13).

Spec: `03_SPEC.md` §7 (and §4.1 for the library parts this lane consumes). Repo: `../LootHistory`, read at `69a45685`.

## Lane constraints

- `modules/Browser.lua` is at 1500 of 1500 lines. LH-01 lands before anything else that touches it. After LH-01, LH-06, LH-07 and LH-11 it must stay at 1450 or less.
- New Lua files in this lane: `modules/BrowserChrome.lua`, `modules/BrowserHeaders.lua`, `modules/GoldStore.lua`, `modules/GoldModel.lua`, `modules/GoldTab.lua`, `modules/GoldIncome.lua`, `modules/GoldHistory.lua`, `modules/GoldInsights.lua`, `modules/GoldBroker.lua`. Each one goes in `LootHistory.toc` with a comment saying why it sits there, and in `docs/module-map.md`. The test runner reads its load list from the TOC.
- A new file written as LF fails `test_eol`. After the commit, run `rm <file> && git checkout -- <file>` and run the gate again.
- Both clients, one codebase. Warband rows and words are gated on `C.FEATURE.warbandBank`. WoW Forever has no warband bank and no realm in a name; tests build names with `T.nameKey` and `T.ME`.
- No test, smoke row or doc uses a real character name. The invented names here are Alpha and Beta.
- Player text goes through `NS.L` with the key in `locales/enUS.lua`.
- A module that listens to the bus uses its own `NS.NewBusTarget()`, and is taken down in `STAND_DOWN_STEPS` and brought up in `STAND_UP_STEPS` (`core/LifecycleSetup.lua`).

**Running one suite.** The runner has no name filter; `docs/testing.md:78` says to run the suite as its own shard. Use this helper from the repo root (`lhs test_rollup` gives `19/155` today):

```bash
lhs() { python3 -c '
import re,sys
t=open("tests/run.lua").read(); b=t.split("local SUITES = {",1)[1].split("\n}\n",1)[0]
b=re.sub(r"--[^\n]*","",b); n=re.findall(r"\"(test_\w+)\"",b)
print("%d/%d"%(n.index(sys.argv[1])+1,len(n)))' "$1"; }
one() { lua tests/run.lua --shard "$(lhs "$1")"; }
```

**The gate** (called "the gate" below; every item ends on it):

```bash
lua tests/run.lua --list > docs/test-cases.md
lua tests/run.lua
KA0S_KIT_CLIENT=forever lua tests/run.lua
lua tests/run.lua --jobs auto
KA0S_KIT_CLIENT=forever lua tests/run.lua --jobs auto
~/.claude/dev-copilot/bin/ka0s-bounded luacheck .
python3 -m pytest -q tools/seeds
```

Expected: 0 failed in all four runs, luacheck 0 warnings / 0 errors, pytest green, no authored file over 1500 lines.

**Smoke rows.** LH-02 adds a theme **Gold** to `docs/smoke-tests.md` with ids `GOLD-<n>`, client `both`, and its Index row "Gold: money as coins, the Gold tab, gold insights, the gold broker". Later items take the next number. Every `Result:` line stays blank. Highest ids today: HIST-79, INS-28, INSTALL-8, TM-6, SIM-21.

**Shared gold fixture.** `tests/gold_support.lua` (created in LH-05) is used by LH-05, 08, 09, 10, 13 and 14. Amounts below are in gold; the file multiplies by 10000. "Now" is `time{ year=2026, month=12, day=28, hour=12 }`, a Monday. `A` is Alpha, `B` is Beta, `W` is `C.WARBAND_HOLDER`.

| Day | Closes | By source (i = in, o = out) |
|---|---|---|
| 2026-10-06 | A 100, B 50 | |
| 2026-11-30 | A 200 | |
| 2026-12-20 | A 300, B 80, W 30 | |
| 2026-12-27 | A 350, W 80 | A: SELL i120, REPAIR o20, WARBAND_DEPOSIT o50. W: WARBAND_DEPOSIT i50 |
| 2026-12-28 | A 420 | A: QUEST i90, TRAVEL o5, ALT_MAIL o10. B: mail (`m`) 10, and no ALT_MAIL row yet |

Held now: A 420, B 80, W 80, in the mail to B 10. `goldSince` = `2026-12-27`. The addon writes the receiver's `ALT_MAIL` IN only when the mail is taken (`modules/Reconciler.lua`, `writePair`; `modules/Escrow.lua`, `planMailMoney`), so a mail still on its way has an OUT and no IN. Session: character A, start A 400, B 80, W 80; by source A QUEST i35, TRAVEL o5, ALT_MAIL o10. Weekly reset in 97200 seconds (Tuesday 15:00).

---

### LH-01: Peel modules/Browser.lua under the file cap; no behavior change

**Files**
- Create: `modules/BrowserChrome.lua`.
- Modify: `modules/Browser.lua` 1120-1290 (the block from the banner `-- ── Master controls: the addon-wide chrome` up to the line before `function B:Show()`), `LootHistory.toc` (after `modules\Browser.lua`), `docs/module-map.md`, `docs/ARCHITECTURE.md` (the *Files over the 1500-line cap* paragraph).
- Test: `tests/test_browser_master.lua`.

**Interfaces**
- Consumes: `B:GetWindow()` (`modules/Browser.lua`), `NS.FadeShown`, `NS.FadeHide`, `NS.FadeRest`.
- Produces, same names and behavior as today, now on `NS.Browser` from the new file: `B:MasterChrome() -> scale, alpha`, `B:IsLocked()`, `B.AllLocked()`, `B.LockAll(on)`, `B.RepaintLockAll()`, `B.RunVerb(rest)`, `B.SplitLockFrame(sv) -> n`, `B:ApplyChrome(f, windowScale)`, `B:VisibilityAllows(inCombat)`, `B:ApplyVisibility(inCombat)`. New: `B._visibilityMode() -> string`, because `B:Show()` (line 1303) logs it and stays in `Browser.lua`.

**Steps**
- [ ] Add the test `Browser: the master chrome lives in modules/BrowserChrome.lua` to `tests/test_browser_master.lua`:
  ```lua
  local chrome, browser = T.Loader.readFile("modules/BrowserChrome.lua"), T.Loader.readFile("modules/Browser.lua")
  for _, name in ipairs({ "B:MasterChrome", "B.LockAll", "B.SplitLockFrame", "B:ApplyChrome", "B:ApplyVisibility" }) do
    assertTrue(chrome:find("function " .. name, 1, true) ~= nil, name .. " is in the new file")
    assertNil(browser:find("function " .. name, 1, true), name .. " left the old one")
  end
  ```
- [ ] Run `one test_browser_master`. Expected: 1 failed (the file does not exist).
- [ ] Move the block word for word. Three edits only: the new file opens with `local _, NS = ...` and `local B = NS.Browser`; `ApplyVisibility` reads `local frame = B:GetWindow()` instead of the old upvalue; `visibilityMode` is published as `B._visibilityMode` and `B:Show()` calls that.
- [ ] TOC: put `modules\BrowserChrome.lua` right after `modules\Browser.lua` with this comment: `# The master chrome, the lock-all, the history verb and the General visibility rule, peeled off modules\Browser.lua (LH-01). Reaches the window through B:GetWindow at call time.`
- [ ] Check with `git diff --color-moved` that the move changed nothing else. `modules/Browser.lua` is about 1330 lines.
- [ ] Docs: the module-map row; in ARCHITECTURE, replace the "largest authored file" sentence with today's figures. No smoke row: nothing changes on screen.
- [ ] Run the gate. Commit: `LH-01: move the master chrome out of modules/Browser.lua`

---

### LH-02: Money: one coin formatter, gold silver copper icons on every on-screen amount

**Files**
- Modify: `core/Util.lua` 73-100 (`Util.FormatMoney`), `core/CompatFarm.lua` 150-195 (publish `Compat.CoinIcon`), `modules/FarmModel.lua` 745-772 (remove `CopperText` and `RateText`), `modules/Farm.lua` 685 and 703, `modules/ToastTemplate.lua` 23-31 and 178-208, `modules/ToastLayout.lua` 616 (read only: a value outside `MONEY_OK` is already dropped), `settings/PanelToastElement.lua` 358, `modules/Timeline.lua` 350-353 (`TL:FormatAxis`).
- Test: `tests/test_util.lua`, `tests/test_compat_farm.lua`, `tests/test_farm_model.lua` (353-367, 376, 575-608), `tests/test_toast_template.lua` (130-184), `tests/test_panel_toast_layout.lua` 954, `tests/test_glyphs.lua`.

**Interfaces**
- Consumes: `Compat.CoinMarkup(copper, { zeros, height }) -> string` as it is.
- Produces: `Compat.CoinIcon(part, height) -> string` (`part` is `"g"`, `"s"` or `"c"`: the icon alone); `Util.FormatMoney(copper, coinHeight) -> string`, which now returns `Compat.CoinMarkup(copper, { height = coinHeight })` and keeps `""` for nil, 0 and negatives.

**Decisions**
- `FormatMoney` stays as the "empty cell for nothing" wrapper, because the Vendor, Value and AH columns rely on `""` (call). Its `C_CurrencyInfo`, `GetMoneyString` and letters branches go. `Probe.lua` keeps recording those client functions by their own names.
- The toast **Money as** menu loses `12g 34s 56c`. A stored `gsc` is no longer in `MONEY_OK`, so it reads as Coins with no migration (call).
- **Gold only** and **Short** stay as choices the player makes, drawn with the gold coin instead of a letter; below one gold they show full coins (call). The default stays Coins.
- `SimDrivers` keeps writing letters: it imitates the client's own chat line. `NS.Export.Money` keeps letters.

**Steps**
- [ ] Tests first, with exact values (`T.coinLetters` turns icons back into letters):
  ```lua
  assertEqual(NS.Util.FormatMoney(0), ""); assertEqual(NS.Util.FormatMoney(-5), "")
  assertEqual(NS.Util.FormatMoney(12345678), NS.Compat.CoinMarkup(12345678))
  assertEqual(T.coinLetters(NS.Util.FormatMoney(12345678)), "1,234g 56s 78c")
  assertEqual(NS.Util.FormatMoney(10000, 10), NS.Compat.CoinMarkup(10000, { height = 10 }))
  assertEqual("5" .. NS.Compat.CoinIcon("g"), NS.Compat.CoinMarkup(50000))
  assertEqual(TT().Money(123456, "gsc"), NS.Compat.CoinMarkup(123456))
  assertEqual(T.coinLetters(TT().Money(12340000, "gold")), "1,234g")
  assertEqual(T.coinLetters(TT().Money(12340000, "short")), "1.2kg")
  assertEqual(T.coinLetters(TT().Money(5500, "gold")), "55s")
  ```
  In `test_panel_toast_layout.lua:954` the order becomes `coins,gold,short`.
- [ ] Add a source scan `Money: no on-screen path spells an amount in letters` to `tests/test_glyphs.lua`. It reads every `core`, `modules` and `settings` file and allows `.. "g"` and `%dg` only in `modules/Export.lua` and `modules/SimDrivers.lua`.
- [ ] Run `one test_util`, `one test_toast_template`, `one test_glyphs`. Expected: the new cases fail.
- [ ] Implement. The two farm chat lines call `FarmModel.Coins` and `FarmModel.RateCoins`. Rewrite the `CopperText` and `RateText` pins as `T.coinLetters(FM().Coins(v))`; the pinned letters stay the same. `TL:FormatAxis` for gold returns `NS.Compat.CoinMarkup(math.floor(v * 10000 + 0.5))`, and stays: the Timeline keeps gold (R13). Give the Timeline's chart the left inset LH-10 describes, for gold only.
- [ ] Menu labels: `Coins (icons)`, `Gold only`, `Short gold`.
- [ ] Docs: `docs/compat-layer.md` (CoinIcon), `docs/farm.md` (chat lines draw coins). Smoke row:
  > **GOLD-1. Money is drawn as coins everywhere.** Client: both. Loot a coin drop, look at its toast, finish a short farm session, hover an item in Holdings, open the Timeline on gold. **Expected:** every amount shows gold, silver and copper coin icons, with no "g", "s" or "c" letters, in the toast, the chat lines, the tooltip and the chart's axis. Export History: the file still has letters. Result:
- [ ] Run the gate. Commit: `LH-02: draw every on-screen amount with gold, silver and copper coins`

---

### LH-03: Data fixes: a warband reading of zero is not trusted, flights booked as Travel, faction kept per character

**Files**
- Modify: `modules/Reconciler.lua` 309-313 (`R:Scan`), 872-900 (`R.MarkLoginGenesis`), 955-966 (`R:ResetState`); `modules/AttributionOut.lua` 145-168 (hook rows); `core/Compat.lua` near 861 (`Compat.PlayerFaction`); `.luacheckrc` if `UnitFactionGroup` is not listed.
- Test: `tests/test_reconciler_rows.lua`, `tests/test_attribution_out.lua`, `tests/test_dispatch.lua` (the hook list), `tests/test_disabled.lua` (the hook count, if it names one), `tests/test_holdings.lua`.

**Interfaces**
- Produces: `R:TrustWarbandMoney(v, purseNow, me) -> boolean`; `Compat.PlayerFaction() -> "Alliance"|"Horde"|"Neutral"|nil`; `holdings[charKey].meta.faction`.

**Decisions**
- Rule for a reading of 0 when the stored warband amount is above 0, or when none is stored yet. Accept it at once if there is a stored amount above 0 and this scan's purse rose by at least that amount since the stored purse. Otherwise skip it, remember `self._warbandZeroAt = GetTime()`, and arm one re-read after 5 seconds. Accept a second 0 read 5 seconds or more after the first. Any reading above 0 clears the memory (call: 5 seconds, which outlasts the login gap where the client answers 0).
- With none stored yet, only the second read can accept a 0, so a first login cannot take 0 as the baseline and count the real balance as profit (call).
- Flights: the taxi scope closes before the purse change is read, so the row landed in Other. The fix is a `TakeTaxiNode` post-hook that stamps the reason with a 5 second life. The scope mapping stays.

**Steps**
- [ ] Tests:
  ```lua
  -- Retail only (T.RETAIL_ONLY)
  stored(W, 500000); m.__warbandMoney = 0; flushMoney()
  assertEqual(NS.Holdings:Get(W).money, 500000, "one zero is not believed")
  assertEqual(#S.H(), 0, "and writes no row")
  m.__now = m.__now + 5; flushMoney()
  assertEqual(NS.Holdings:Get(W).money, 0, "a second read agrees")
  -- a withdrawal explains it at once
  stored(W, 500000); stored(S.me(), 100); m.__warbandMoney, m.__money = 0, 500100; flushMoney()
  assertEqual(NS.Holdings:Get(W).money, 0)
  -- the flight
  hook("TakeTaxiNode"); NS.Attribution:SetScope("taxi", false)
  assertEqual(NS.Ledger.PickReason("GOLD", "OUT", NS.Attribution:ReasonContext(GetTime())), "TRAVEL")
  assertEqual(NS.Ledger.PickReason("ITEM", "OUT", NS.Attribution:ReasonContext(GetTime())), "OTHER")
  ```
  `stored`, `flushMoney` and `hook` are small locals in the suite (set the holding; mark `money` and `warbandMoney` dirty and call `R:Flush()`; run the row's `fn` out of `NS.HOOK_ROWS`). Add: `LoginScan stores the faction` expects `meta.faction == "Horde"` with the mock's `UnitFactionGroup` answering that, and nil when the function is missing.
- [ ] Run `one test_reconciler_rows` and `one test_attribution_out`. Expected: the new cases fail.
- [ ] Implement. The hook row: `hookRow("TakeTaxiNode", function() Attribution:StampOut("TRAVEL", { kinds = { GOLD = true }, dirs = { OUT = true }, ttl = 5 }, "TakeTaxiNode") end)`. The re-read uses its own handle `self._warbandCheck = NS.After(5, …)`, which marks `warbandMoney` dirty and calls `R:Flush()`. `ResetState` cancels it and clears `_warbandZeroAt`.
- [ ] In `tests/test_dispatch.lua` (356-363) the hook count goes from 18 to 19, thirteen outbound to fourteen; the comment above the rows in `modules/AttributionOut.lua` too.
- [ ] Docs: `docs/data-flow.md` (the zero rule, the flight hook), `docs/schema.md` (`meta.faction`). Smoke rows:
  > **GOLD-2. The warband's gold does not drop to zero by itself.** Client: Retail. With gold in the warband bank, log in, wait ten seconds, open Holdings, then `/reload` twice. **Expected:** the Warband keeps its real amount each time and the History list gains no Warband gold row. Withdraw all of it at a banker: it reads 0 at once. Result:

  > **GOLD-3. A flight is Travel.** Client: both. Take a flight that costs money, then `/lh holdings gold` and export History (All Data). **Expected:** the newest gold row's source is Travel, not Other. Result:
- [ ] Run the gate. Commit: `LH-03: distrust a lone zero warband reading, book flights as Travel, keep each character's faction`

---

### LH-04: Store: gold by source per day, session record, migration and backfill

**Files**
- Create: `modules/GoldStore.lua` (TOC: after `modules\Rollup.lua`), `tests/test_gold_store.lua` (in `SUITES` after `test_rollup`).
- Modify: `core/Ledger.lua` (after the rollup functions), `defaults/Global.lua` 27-28, `core/DatabaseMigrations.lua` 567 (step 26), `core/State.lua` 25-39, `core/LootHistory.lua` 168-192, `core/LifecycleSetup.lua` (both step lists), `modules/Reconciler.lua` (end of `LoginScan`; `ForgetHolder` 997-1006), `modules/Escrow.lua` 204-212, `modules/Sim.lua` 278-279 and 418-422, `modules/Diagnostics.lua` 419.
- Test also: `tests/test_database.lua` (schema 25 becomes 26 at 480, 489, 494, 506, 518, 524, 545 and the later pins), `tests/test_sim_store.lua`, `tests/test_escrow.lua`.

**Store shape**
```lua
db.global.goldDaily[day][holder] = {        -- day "YYYY-MM-DD" (Ledger.DayKey), sparse
  r = { [reason] = { i = copper, o = copper } },   -- reason = the row's source string; i / o absent when 0
  m = copper,                                      -- gold in the mail to this holder from own characters, at day end
}
db.global.goldSince = "YYYY-MM-DD"          -- first day wholly covered; NOT declared in the defaults
db.global.goldSession = {                   -- one record, the logged-in character's; NOT declared
  char = charKey, at = epoch,
  start = { [holder] = copper },            -- held gold, mail left out, every holder, at login
  r = { [holder] = { [reason] = { i, o } } },
}
```
`defaults/Global.lua` declares only `goldDaily = {}`.

**Interfaces**
- Produces, pure, in `core/Ledger.lua`: `Ledger.GoldFlow(store, day, holder, reason, dir, qty)`, `Ledger.GoldMail(store, day, holder, copper)`, `Ledger.PruneGold(store, cutoffDay) -> removedDays` (carries each holder's last `m` onto the cutoff day, as `PruneDaily` carries closes), `Ledger.ForgetHolderGold(store, holder) -> cells`, `Ledger.BackfillGold(rows, since) -> store, rowsUsed`.
- Produces, `NS.GoldStore` (`GS`): `GS:Store()`, `GS:ActiveStore()` (`NS.State.testGold.daily`, else `Store()`), `GS:Since() -> day|nil`, `GS:Session() -> record|nil`, `GS:OnWrite(row, delta, isNew)`, `GS:NoteMail(holder, copper, ts)`, `GS:NoteEntry(isReload)`, `GS:BeginSession(now)`, `GS:ForgetHolder(holder) -> cells`, `GS:Prune(now) -> days`, `GS:Rev() -> number`, `GS:Enable()`, `GS:Disable()`, `GS.Migrate(g) -> rowsUsed`.
- Consumes: `NS.Database:OnWrite(fn)`, `Ledger.HOLDER_MOVE_REASON`, `Ledger.DayKey(ts)`.

**Decisions**
- Only `kind == "GOLD"` rows with direction IN or OUT are tallied. MOVE rows are not. A new row counts on its own day, an amended one on today, as `Rollup:OnWrite` does.
- **Migration step 26** calls `NS.GoldStore.Migrate(g)`. It clears and rebuilds `goldDaily`, so running it twice gives the same result. It reads `g.history` only, never `daily`.
- `goldSince`: with no `g.ledgerSince` or no gold row, today. Otherwise the later of the ledger's first day and the oldest stored row's day; when the oldest row is the later one, history was pruned and that day may be cut, so take the day after it (call). Rows before `goldSince` are not tallied.
- Warband rows are backfilled only when their reason is a holder move. The rest are the bad zero readings (call).
- The migration writes `m` for today from `holdings[*].escrow.mailMoneyAlt`. Earlier days have no `m`, so the balance line may step up by that amount on the upgrade day; profit does not, because it never reads `m` (LH-05).
- `BeginSession` runs at the end of a `LoginScan` that finished, so gold that changed while the character was offline is not session profit. It keeps the stored record only when `char` matches and the entry was a reload. `LoginScan` also runs again after a stand-down ends (`R:Enable`): the saved record begins once per load, and a later call leaves it alone. A simulated record begins at each simulation start. `addon:OnEnterWorld(_, isLogin, isReload)` calls `GS:NoteEntry(isReload == true)` right after the `cleanupDone` guard.
- Prune follows `global.rollupRetentionDays` and runs beside `Rollup:Prune`. If it cuts `goldSince`, `goldSince` moves to the cutoff day.
- The simulator swaps `S.goldDaily, S.goldSession = {}, nil` in and puts nil back at stop. `GS:BeginSession` writes to the simulated record while one runs. Without this a simulation would write into saved data.

**Steps**
- [ ] Tests in `tests/test_gold_store.lua`:
  ```lua
  GS:OnWrite({ kind="GOLD", dir="IN", quantity=500, source="QUEST", holder=ME, ts=now }, 500, true)
  GS:OnWrite({ kind="GOLD", dir="IN", quantity=700, source="QUEST", holder=ME, ts=now }, 200, false)
  assertEqual(store()[today][ME].r.QUEST.i, 700); assertNil(store()[today][ME].r.QUEST.o)
  GS:OnWrite({ kind="ITEM", dir="IN", quantity=1, source="KILL", holder=ME, ts=now }, 1, true)
  assertNil(store()[today][ME].r.KILL)
  ```
  Backfill, `ledgerSince` on 2026-12-01 and four gold rows: A `SELL` in 100 on 12-05, then on 12-06 W `OTHER` out 999, W `WARBAND_DEPOSIT` in 50 and A `REPAIR` out 20. The oldest row is later than the ledger's start, so `goldSince == "2026-12-06"`. `Migrate` returns 2, `["2026-12-06"][W].r` holds `WARBAND_DEPOSIT.i == 50` and no `OTHER`, `["2026-12-06"][A].r.REPAIR.o == 20`, and 12-05 has no entry. Running it again gives an equal table. A second case with the A row on 2026-12-01 keeps that day: `goldSince == "2026-12-01"` and three rows used.
  Session: login starts a record; `NoteEntry(true)` + `BeginSession` keeps `at`; another character replaces it; a login replaces it; a second `BeginSession` in the same load (disable, then enable) keeps `at` and `start`.
  Prune: retention 30, a cell 40 days old with `m = 7` goes and `m = 7` sits on the cutoff day. Forget removes the holder on every day. Disabled: a row written while stood down adds nothing.
- [ ] `tests/test_escrow.lua`: after sending 500 copper to an own alt, `goldDaily[today][ALT].m == 500`; after the alt takes it, 0.
- [ ] `tests/test_sim_store.lua`: add `goldDaily` and `goldSession` to the stores that must be unchanged after every scenario.
- [ ] Run `one test_gold_store`. Expected: fails to load the module. Implement. Change the schema pins to 26.
- [ ] `/lh purge` and Delete history empty the rows only. `goldDaily` stays, as the daily closes do (call). Test: after `Database:Purge()`, `GS:Store()` is unchanged. Say so in `docs/schema.md`.
- [ ] Docs: `docs/schema.md` (the block above and step 26), `docs/data-flow.md`, `docs/disabled-state.md`, `docs/simulator.md`. Smoke row:
  > **INSTALL-9. The gold record is filled once on upgrade.** Client: both. Log in with a profile from 2.2.0 that has history. **Expected:** no Lua error; `/lh debug on` then `/reload` shows one `[Migrate]` line `v25 -> v26`; a second `/reload` shows none; the History list and Holdings are as before. Result:
- [ ] Run the gate. Commit: `LH-04: record gold by source per day and per session, with a one-time backfill`

---

### LH-05: GoldModel: balances and every period, This year included

**Files**
- Create: `modules/GoldModel.lua` (TOC: after `modules\GoldStore.lua`), `tests/gold_support.lua`, `tests/test_gold_model.lua` (after `test_gold_store`).
- Modify: `core/Compat.lua` (`Compat.SecondsUntilWeeklyReset`).

**Interfaces**
- Consumes: `Ledger.DayKey`, `NS.Rollup:ActiveStore()`, `NS.Holdings:ActiveStore()`, LH-04's `GS`.
- Produces: `Compat.SecondsUntilWeeklyReset() -> seconds|nil` (`C_DateAndTime.GetSecondsUntilWeeklyReset`, presence-gated), and on `NS.GoldModel` (`GM`):
  - `GM.PERIODS = { "session", "today", "yesterday", "week", "lastweek", "month", "lastmonth", "year" }`; `GM.LONG_PERIODS` = those plus `"30d"`, `"all"`.
  - `GM.New(src) -> model`, `src = { daily, gold, since, holdings, session, now, reset, weekStart }`; `GM.Live() -> model`, over the test sample or the simulated store while one is up, cached until `GS:Rev()`, a holding, the day or that store changes; `GM.Real() -> model`, always over the saved stores, cached apart (the broker reads it).
  - `model:Range(period) -> { key, from, to, since }`: day keys, inclusive; `since` is the first recorded day when the period began before it, else nil.
  - `model:Holders() -> { holder, … }`, by balance, the warband last.
  - `model:Balance(holder|nil) -> copper`: one holder's held gold, or with nil everyone's held gold plus the mail on its way; `model:Mail(holder|nil) -> copper`.
  - `model:Change(period, holder|nil) -> { delta, profit, own = { i, o }, ownKnown, since }`, or nil with no session record.
  - `model:Sources(period, holder|nil) -> { rows = { { key, label, i, o, net }, … }, own = { { reason, i, o }, … }, i, o, net, sourceSince }`.
  - `model:Days(period, holder|nil) -> { { day, close, profit }, … }`, one entry per calendar day from the later of the period's start and the first recorded day. `close` counts mail as `Balance` does.
  - `model:Label(period, long) -> string`; `GM.PERIOD_LABEL`.

**Rules**
- A holder's value = its held gold; at the end of a past day, the last close on or before that day. Mail on its way (`m`) counts only in everyone's balance and closes, never in one holder's.
- `delta` = value at the end minus value before the start. With no close before the start, the first close is the start. A holder has no change and no own moves or by-source amounts counted up to and including its first day, else Unexplained would show the opposite of that day's income. In a session, a holder missing from `start` counts the same way.
- `profit` = `delta` minus (own in minus own out), using holder-move reasons from `goldSince` on. The mail change is never added: the sender's OUT is booked at the send and the receiver's IN when it is taken, so each side is 0 on its own day. Everyone's profit is the sum over holders, which, first-day baselines aside, equals the change in held gold plus the change in mail on its way. `delta` with nil includes that mail change. `ownKnown` is false when the range starts before `goldSince`.
- A warband close of 0 dated before `goldSince` is ignored: it is one of the bad readings LH-03 stopped (call).
- Week start: `now + reset - 7 days`, as a day key; Monday when the setting says so or the client gives no reset time.
- `30d` is today and the 29 days before it.
- Source groups (call for Trade, which the spec does not list and which goes to Other):

| Key, label | Reasons |
|---|---|
| `loot` Loot | KILL, CONTAINER, MPLUS, ROLL, BONUS_ROLL, GATHERING, FISHING |
| `quests` Quests | QUEST |
| `vendor` Vendor | SELL, BUY, VENDOR, REFUND |
| `ah` Auction house | AH, AH_SOLD, AH_BUY, AH_POST_FEE |
| `mail` Mail | MAIL, MAIL_SEND |
| `repairs` / `training` / `travel` | REPAIR / TRAINING / TRAVEL |
| `guild` Guild bank | GUILD_DEPOSIT, GUILD_WITHDRAW |
| `untracked` Untracked | UNTRACKED |
| `other` Other | every other reason that is not a holder move |
| `unexplained` Unexplained | `profit` minus the net of the rows above; in when positive, out when negative |

**Steps**
- [ ] `tests/gold_support.lua` returns `{ src = function(over) … end, A, B, W, G = 10000 }` from the fixture table at the top of this file.
- [ ] Tests, profit in gold (`model:Change(p, h).profit / 10000`):

| Period | Everyone | Alpha | Range |
|---|---|---|---|
| session | 30 | 30 | |
| today | 80 | 80 | 12-28 to 12-28 |
| yesterday | 100 | 100 | 12-27 |
| week (reset) | 180 | 180 | 12-22 to 12-28 |
| week (Monday) | 80 | 80 | 12-28 |
| lastweek (reset) | 130 | 100 | 12-15 to 12-21 |
| month | 310 | 280 | 12-01 to 12-28 |
| lastmonth | 100 | 100 | 11-01 to 11-30 |
| year | 410 | 380 | 01-01, `since` 2026-10-06 |
| 30d | 410 | 380 | 11-29 to 12-28 |
| all | 410 | 380 | |

  ```lua
  assertEqual(m:Balance(), 590 * G); assertEqual(m:Mail(), 10 * G); assertEqual(m:Balance(A), 420 * G)
  assertEqual(m:Label("year", true), "this year, since 6 Oct")
  local s = m:Sources("today")     -- quests i90, travel o5, unexplained o5; net 80; own ALT_MAIL o10
  local y = m:Sources("year")      -- vendor i120, quests i90, repairs o20, travel o5, unexplained i225; net 410
  assertEqual(m:Change("month", A).own.o, 60 * G); assertFalse(m:Change("month", A).ownKnown)
  ```
  Mail, worked through: at the send A's held gold falls 10 with own out 10 (profit 0), B's does not move, `Mail(B)` is 10. A second source where the clock is 12-29, B closes at 90 with ALT_MAIL i10 and `m = 0`: `today` is 0 for B and for everyone, and `Balance()` is still 590.
  A holder whose first close is today with QUEST i5 on the same day: profit 0, no `quests` row and no `unexplained` row.
  Also: the source rows' net always equals `Change().profit`, for every period and holder; a warband close of 0 on 12-21 changes nothing; no session record gives nil for `session`; an empty source gives balance 0 and no error.
- [ ] Run `one test_gold_model`; expected fail; implement as pure code over `src`; run again.
- [ ] Docs: `docs/data-flow.md` gains *How gold figures are worked out* (the rules above). `docs/known-limitations.md`: *Gold mailed to your own character and returned unopened counts as profit when it comes back, and stays in the mail line until that character next opens a mailbox.* (call; confirm the second half against `modules/Escrow.lua` while writing it.) No smoke row: nothing on screen yet.
- [ ] Run the gate. Commit: `LH-05: work out gold balances, periods and sources, this year included`

---

### LH-06: Browser: sub headers (child tabs sharing one header tab)

**Files**
- Create: `modules/BrowserHeaders.lua` (TOC: before `modules\Browser.lua`, which reads it at load), `tests/test_browser_headers.lua` (after `test_browser`).
- Modify: `modules/Browser.lua` 243-425 (registry, `anchorPane`, `relayBody`, `SelectTab`, `LayoutTabButtons`, `RegisterTab`, `_UnregisterTabForTest`), 790-805 (`buildFold` body list), 994-1005 (`EnsureFrame`: panes and filter host); `modules/BrowserViews.lua` 628-660 (messages use `B:TabLabel`).

**The mechanism**
- `B:RegisterHeader{ name, label, order }` declares a header button that owns no pane. `RegisterTab{ name, parent, label, order, … }` with `parent` naming a header makes a child. A tab without `parent` is its own header, as today.
- `NS.BrowserHeaders` (`BH`) is pure: `BH.New() -> set`; `set:AddHeader(spec)`; `set:AddTab(name, parent, order)`; `set:Remove(name)`; `set:Order() -> { headerKey, … }` (headers and tabs without a parent by `order`; a header with no children is left out); `set:Children(header) -> { name, … }`; `set:Parent(name) -> headerKey|nil`; `set:Resolve(key) -> tabName|nil`; `set:Used(name)`.
- `Resolve`: a tab answers itself. A header answers the child used last, else its first child. The last used child is kept for the session only, like `lastTab` (call).
- `B:SelectTab(key)` resolves first. `lastTab` is always a real tab, never a header, so `B:ActiveTab()`, saved views, `CurrentFilter`, parked states and `B.FARM_TABS[lastTab]` work unchanged. `B:Tabs()` still lists every real tab in header order, then child order.
- `frame.tabs` holds header buttons by header key. `frame.subTabs[header][child]` holds the sub header buttons. The header's button is selected while any of its children is active.
- `frame.subHost` is one row, 20 px high, at the left of the bar under the tabs. Buttons are 20 px high, as wide as their label plus 24 px, at least 90 px, 4 px apart, drawn with `NS.Skin.Tab` and `NS.Skin.SetTabSelection`.
- Two layouts. **Own row** (default for a child): `subHost` sits where the filter bar was, and the filter bar and the pane move down 26 px (20 plus 6). **Shared row** (`subInline = true`): the filter bar is hidden, `subHost` takes its place, and the pane starts 28 px below the row's top (20 plus `FILTER_GAP`).
- A `subInline` tab puts its own controls on the right part of that row through `spec.bar = { key, build(host), refresh() }`. Tabs with the same `key` share one built host, `frame.subBars[key]`; `SelectTab` shows the active one and calls `refresh`.
- `bodyTop()` is the one function that adds these heights to `bodyOffset()`; `anchorPane` and `relayBody` use it, and `SelectTab` calls `relayBody` when the layout kind changes. The mode strip keeps moving everything down as today.
- Fold: `subHost` joins `body`, and `onFold` shows it again only when the active tab has a parent.
- `B:MinWidth()` also covers the widest shared row: `set` of sub header widths plus `spec.bar.minWidth`.

**Interfaces**
- Produces: `B:RegisterHeader(spec)`, `B:RegisterTab(spec)` with `parent`, `subInline`, `bar`; `B:SelectTab(key)`; `B:HeaderOf(name) -> headerKey|nil`; `B:SubHeaderKind(name) -> nil|"row"|"inline"`.

**Steps**
- [ ] Pure tests on `BH`: headers `H1`(10), `H2`(20) with children `a`(2), `b`(1), and a tab `solo`(15): `Order()` is `H1`-less when it has no child; with `a`, `b` under `H2` it is `solo,H2`; `Resolve("H2") == "b"`; after `Used("a")`, `"a"`; after `Remove("a")`, `"b"`; `Resolve("nope")` is nil.
- [ ] Window tests with two test children under a test header `ZHead`: `SelectTab("ZHead")` makes `ActiveTab()` the first child; selecting the second child, then History, then `ZHead` comes back to the second; `frame.tabs.ZHead` is drawn selected and `frame.tabs.ZOne` is nil; the pane's top offset is 26 px lower than History's for a row child, and `46 + 8 - 28 = 26` px higher for an inline child; with the test strip shown both move by the same `BodyOffset()`; folded, `subHost` is hidden and unfolding shows it; History never shows it; a saved view stored under a child's key is still read by `_savedViewOrStock(child)`.
- [ ] Run `one test_browser_headers`; expected fail; implement; run it, then `one test_browser`, `one test_browser_filterbar`, `one test_browser_fold`, `one test_teststrip`.
- [ ] Docs: `docs/browser.md` (*Headers and sub headers*), `docs/skins.md` (the row wears the Tab look). No smoke row: no tab uses it until LH-07, whose HIST-80 covers it.
- [ ] Run the gate. Commit: `LH-06: let tabs share one header through sub headers`

---

### LH-07: One Insights tab: History and Farm as sub headers

**Files**
- Modify: `modules/Browser.lua` 655-667 (the `Insights` registration and its comment), `modules/FarmInsightsView.lua` 12-38 and 484, `modules/FarmTab.lua` (order 50 becomes 60), `tests/perf_budget_scenarios.lua` 270.
- Test: `tests/test_browser.lua` 760-815, `tests/test_farm_insights_view.lua` 90-95, `tests/test_skin_chrome.lua` 259-265, `tests/test_browser_headers.lua`.

**Interfaces**
- Consumes: LH-06's `RegisterHeader`, `parent`.
- Produces: header key `InsightsGroup` (label `Insights`, order 20). Children: `Insights` (label `History`, order 10), `Farm Insights` (label `Farm`, order 20). LH-13 adds `Gold Insights` (order 30).

**Decisions**
- The header key is `InsightsGroup`, not `Insights`, because `Insights` is already the key of saved views and of `CurrentFilter("Insights")` (call).
- Both children use the own-row layout. The mockup `InsightsOthers.png` draws one row with a shorter filter bar; the spec's text asks for a row of its own, and the text wins.
- Export titles and the Save and Reset lines name the header too, so "History" is not ambiguous: new `B:TabTitle(name)` returns `"Insights: History"`, or the plain label when there is no parent (call).
- Farm keeps its key and moves to order 60. Header order: History 10, Insights 20, Timeline 30, Holdings 40, Gold 50 (LH-08), Farm 60.

**Steps**
- [ ] Tests: header labels are `History,Insights,Timeline,Holdings,Farm`; `B:Tabs()` is `History,Insights,Farm Insights,Timeline,Holdings,Farm`; `B:TabLabel("Insights") == "History"`; `B:TabTitle("Farm Insights") == "Insights: Farm"`; `B:SelectTab("InsightsGroup")` opens `Insights`, and `Farm Insights` after that was used; a saved view under `Insights` and one under `Farm Insights` both load as before; a farm sample shows the test strip on `Farm Insights` and not on `Insights`; the strip width for five headers fits the window's minimum width.
- [ ] Run `one test_browser`; expected fail; implement; rerun with the farm and skin suites.
- [ ] Rename the words "History Insights" and "Farm Insights" in `docs/browser.md`, `docs/farm.md`, `docs/scope.md`, `docs/ARCHITECTURE.md` and the Index of `docs/smoke-tests.md` to "Insights: History" and "Insights: Farm". The README is LH-17's. Smoke row:
  > **HIST-80. One Insights tab with sub headers.** Client: both. `/lh show`, click **Insights**, then **Farm** under it, then the History tab, then **Insights** again. **Expected:** the tabs read History, Insights, Timeline, Holdings, Farm; under Insights two smaller buttons, History and Farm, sit on their own row above the filters; coming back opens Farm. A view saved before the update on either page is still there. Fold and unfold the window: the row goes and comes back. Test mode: the strip pushes the whole row down. Result:
- [ ] Run the gate. Commit: `LH-07: put the history and farm insights under one Insights tab`

---

### LH-08: Gold tab: Summary

**Files**
- Create: `modules/GoldTab.lua` (TOC: after `modules\HoldingsTab.lua`), `tests/test_gold_tab.lua` (after `test_holdingstab`).
- Modify: `modules/Browser.lua` 455-485 (`UpdateFooter`, `UpdateDbSize`: ask the tab first), `core/LifecycleSetup.lua` (`GoldTab` Enable and Disable), `modules/BrowserViews.lua` (new `B:ShowGold`), `core/Constants.lua` (none if the labels stay in the module).

**Interfaces**
- Consumes: LH-05 `GM.Live()`, LH-06 `subInline` and `bar`, LH-02 `Compat.CoinMarkup`, `BrowserTable:ShowMenu(row, items)`, `BrowserTable.DangerLabel(text)`, popup `KA0S_LOOTHISTORY_FORGET_HOLDER`.
- Produces: header `GoldGroup` (label `Gold`, order 50); child `Gold Summary` (label `Summary`, order 10); `NS.GoldTab` (`GT`):
  - `GT.state = { period = "month", char = nil }` for the Gold children (session only; Insights: Gold makes its own).
  - `GT.MakeBar(state, opts) -> bar spec`, `opts = { key, period = bool, periods, onChange, export }`.
  - `GT.Off() -> text|nil`; `GT.Unavailable(pane, text|nil)`; `GT.Card(...)`; `GT.FooterRight() -> string`.
  - `GT.SummaryRows(model) -> rows`; `GT.ColumnLayout(width, widths) -> { { key, x, w }, … }`; `GT.RowActions(row) -> items`.
  - `B:ShowGold(child, holder) -> boolean`: `child` is `"summary"`, `"income"`, `"history"` or `"insights"`; sets the character when given; opens the window; false when it was refused.
- A tab spec may carry `footer = function() -> left, right`; the shared footer uses it, else today's count and database size.

**Decisions**
- Gold opens on **This month**, all characters (call). Period and character last for the session and are shared by Summary, Income & Expenses and History.
- Summary has no Period control, as the mockup shows. Its Character control moves the four change cards to that character and marks its row; the table always lists everyone, and the first card is always the account (call).
- Row values: Character, Gold, Session, Today, This week, This month, This year, Last seen. A change of 0 is a dash. Changes are profit, so an own deposit is not a loss. Gold in a character's row is held gold; mail on its way is in the Total row and the first card, whose hover says so.
- Order: characters by gold, then Warband bank (`C.FEATURE.warbandBank` only), then Total. No sorting by header click (call).
- Column widths: the widest text in the column plus 12 px, measured after each refresh. When the table does not fit, columns go in this order: Session, Last seen, This week, Today, This month. Character (at least 140 px), Gold and This year stay.
- Words when recording is off, in place of cards and table: `Track holdings and losses is off, so there are no gold figures. Turn it on under General > Capture.` and `Record gold is off, so there are no gold figures. Turn it on under General > Capture.`
- Footer left: `Session since login, 19:42`. Right: `Account total <coins>`.

**Steps**
- [ ] Tests over `tests/gold_support.lua`:
  ```lua
  local rows = GT.SummaryRows(GM.New(F.src()))
  assertEqual(rows[1].holder, A); assertEqual(rows[1].gold, 420 * G); assertEqual(rows[1].year, 380 * G)
  assertEqual(rows[#rows].kind, "total"); assertEqual(rows[#rows].gold, 590 * G); assertEqual(rows[#rows].year, 410 * G)
  -- layout: 1000 px shows eight columns; each step narrower drops the next in order
  assertEqual(keys(GT.ColumnLayout(1000, W8)), "char,gold,session,today,week,month,year,seen")
  assertEqual(keys(GT.ColumnLayout(400, W8)), "char,gold,year")
  ```
  with `W8` = 100 px for each money column and 80 for Last seen. The five cards read 590, 30, 80, 310 and 410 gold. The fixture's warband row is there on Retail and absent on Forever. `RowActions`: Alpha as the current character has `Show gold history` on and `Forget this character` off; Beta has both; the warband has the first only; in test mode Forget is off. Ledger off and Record gold off each show their sentence and no card. The largest money value (`T.FULL_MONEY`) fits its column by `T.textWidth`.
- [ ] Run `one test_gold_tab`; expected fail; implement. Rows are pooled as in `HoldingsTab`. The tab repaints on `HOLDINGS_CHANGED`, `HISTORY_CHANGED` and `SETTINGS_CHANGED` through one `NS.Coalesce`, only while it is on screen.
- [ ] `Show gold history` calls `B:ShowGold("history", holder)`. Until LH-10 registers it, the menu row is disabled when `B._tabSpec("Gold History")` is nil.
- [ ] Export: one table, `title = "Gold summary"`, columns Character, Gold, Session, Today, This week, This month, This year, Last seen, with `NS.Export.Money` text and copper as `raw`.
- [ ] Docs: `docs/browser.md` (*The Gold tab*), `docs/module-map.md`, `docs/message-bus.md` (new receiver), `docs/disabled-state.md`. Smoke rows:
  > **GOLD-4. Gold: Summary.** Client: both. Click **Gold**. **Expected:** Summary, Income & Expenses and History buttons at the left, Character and Export at the right on the same row (only the pages built so far); five cards with coins; one row per character, a Warband bank row on Retail only, and a Total that matches the footer's account total. Loot or spend money: Session, Today and the totals follow within a second. Result:

  > **GOLD-5. Narrow window and menu.** Client: both. Shrink the window to its minimum. **Expected:** columns leave whole, Session first and then Last seen; no amount is cut off. Right-click another character: **Show gold history** and **Forget this character**, which asks first; on your own character and the Warband bank, forgetting is grayed or missing. Result:

  > **GOLD-6. Recording off.** Client: both. Turn off **Record gold**, then **Track holdings and losses**. **Expected:** the Gold pages say which setting is off and show no zeros. Turn both on again: the figures are back. Result:
- [ ] Run the gate. Commit: `LH-08: add the Gold tab with its Summary page`

---

### LH-09: Gold tab: Income & Expenses

**Files**
- Create: `modules/GoldIncome.lua` (TOC: after `modules\GoldTab.lua`), `tests/test_gold_income.lua`.
- Modify: `modules/AnalyticsLedger.lua` 100-160 (publish the bar maker).

**Interfaces**
- Consumes: `model:Sources(period, holder)`, `GT.MakeBar`, `GT.state`, `GT.Off`.
- Produces: child `Gold Income` (label `Income & Expenses`, order 20); `AL.MakeBar(parent)`, `AL.PlaceBar(bar, content, pad, y, w, row, labelW, valueW)` (today's local `makeBar` and `placeBar`; the two widths are new and optional, defaulting to the file's `LABEL_W` and `VALUE_W`. This page passes 0 and 0 and draws its own text columns, because Expenses sits between the source and the bar); `NS.GoldIncome` with `GI.Rows(sources) -> rows`, where a row is `{ key, label, o, i, net, leftFrac, rightFrac }`.

**Decisions**
- Columns: Source, Expenses, bar (losses left, gains right, one scale for the page), Income, Net. Order: the spec's own (Loot, Quests, Vendor, Auction house, Mail, Repairs, Training, Travel, Guild bank, Untracked, Other, Unexplained), as in the approved mockup; sources with neither are left out (call). A Total row closes the list.
- Below: heading **Between your characters (not counted)**, one line per reason, with the addon's own source words. Hidden with no moves.
- When the period starts before `goldSince`, a line under the table says `Details by source since <date>; what came before is in Unexplained.` For one character it adds `Moves to your other characters before then cannot be told apart.`
- Hovers: Unexplained says `Gold that changed without a record: before details were kept, or while the addon was off.` Untracked says `Gold that changed while this character was not being watched.`

**Steps**
- [ ] Tests: `GI.Rows(m:Sources("year"))` gives the keys `quests,vendor,repairs,travel,unexplained`; `vendor.rightFrac == 120/225` and `unexplained.rightFrac == 1`; the total row is income 435, expenses 25, net 410 gold; `Sources("today")` puts `unexplained` with expenses 5. The page for Alpha and `month` lists the own moves `WARBAND_DEPOSIT` 50 and `ALT_MAIL` 10 out. The note shows for `year` and not for `today`. Changing the period on this page changes `GT.state.period` for History too.
- [ ] Run `one test_gold_income`; expected fail; implement; also run `one test_analytics_layout` (the golden snapshot must not move).
- [ ] Footer left: the note's first half, or the shown days (`28 days shown`). Export: title `Gold income and expenses`, columns Source, Expenses, Income, Net, own moves as rows named `Moved: <label>`.
- [ ] Smoke row:
  > **GOLD-7. Gold: Income & Expenses.** Client: both. Sell something, repair, take a flight, then open **Gold > Income & Expenses** on Today. **Expected:** Vendor, Repairs and Travel show those amounts with a red bar to the left and a green bar to the right; Net adds up to Summary's Today. Mail gold to your own alt: it appears only below, as not counted. Pick All time: a line says from which date details are kept. Result:
- [ ] Run the gate. Commit: `LH-09: add Income & Expenses to the Gold tab`

---

### LH-10: Gold tab: History (line and daily bars)

**Files**
- Create: `modules/GoldHistory.lua` (TOC: after `modules\GoldIncome.lua`), `tests/test_gold_history.lua`.

**Interfaces**
- Consumes: `model:Days(period, holder) -> { { day, close, profit } }`, `NS.MakeLineChart(pane, { onHover, formatY, pxPerPoint })` with `:SetData`, `:Render`, `:GetPlotRect`, `:XToPixel`, `:ClearHover`.
- Produces: child `Gold History` (label `History`, order 30); `NS.GoldHistory` with `GH.Series(days) -> points`, `GH.Buckets(days) -> { { key, label, profit, from, to } }, unit`.

**Decisions**
- One line: the picked character, or everyone. The closing value of each day, today live. A period of one day has two points: the value before it and now (call). Session reads as Today here, because the daily record has no finer steps, and the Period menu on this page leaves Session out; a shared Session pick shows Today (call).
- Bars under the line, on the same x axis: profit per day, green up and red down in `sem.good` and `sem.bad`. When the shown days, counted from the first recorded day, are more than 92, one bar per calendar month.
- Values go to the chart in copper. `formatY` is `Compat.CoinMarkup`, so ticks read as coins. The library's chart leaves a fixed 52 px for these labels (`PAD_LEFT`, `libs/LibKa0s/WidgetsLineChart.lua:92`) and draws them right-aligned, so a total in the hundreds of thousands runs past the pane's left edge. Inset the chart frame by what the widest label needs beyond that, measured after each render; test it with `T.textWidth` at 1,250,000 gold.
- Hover: the date, `Change`, `Balance`. A month bar: `November 2026`, `Change`, `Balance at the end`.
- Bars show profit (own moves left out) and the line shows the balance, so for one character they can differ on a day with a move; the hover then adds `Moved to or from your characters` (call).

**Steps**
- [ ] Tests: `m:Days("lastweek")` has 7 entries; everyone's close on 12-20 is 410 gold and its profit 130; `m:Days("30d")` has 30 entries; `GH.Buckets` on 92 days returns `"day"` and 92 buckets, on 93 days (2026-09-27 to 2026-12-28) `"month"` with keys `2026-09,2026-10,2026-11,2026-12`; month profit equals the sum of its days; the hover text for 12-20 has Change 130 and Balance 410 as coins; `formatY(2500000) == Compat.CoinMarkup(2500000)`; no chart library shows `NS.LIBKA0S_MISSING`'s text.
- [ ] Run `one test_gold_history`; expected fail; implement. Bars are pooled textures placed from `GetPlotRect` and `XToPixel`, the way `TL:RenderStrip` does it.
- [ ] Footer left `<n> days shown`. Export: title `Gold history`, columns Date, Change, Balance.
- [ ] Turn on `Show gold history` in LH-08's menu (its test now expects it enabled).
- [ ] Smoke row:
  > **GOLD-8. Gold: History.** Client: both. Open **Gold > History** on Last 30 days, then This year, then one character. **Expected:** a line of your gold over time with a bar per day under it, green for a gain and red for a loss; the axis shows coins, not letters; hovering a day shows its change and balance. With more than 92 days recorded, This year shows a bar per month. Result:
- [ ] Run the gate. Commit: `LH-10: chart gold over time on the Gold tab`

---

### LH-11: Gold leaves the History list and History insights; a money toast opens the Gold tab; Timeline and Holdings keep gold

**Files**
- Modify: `core/Database.lua` 294-400 and 764 (filter field `noGold`), `modules/BrowserTableGroup.lua` 287, 384, 463 and 505 (the table's four reads), `modules/BrowserWidgets.lua` 50-160 (`noteRow`, gold count, the source, zone, type and character options), `modules/BrowserViews.lua` 336 (`CurrentFilter`), 380-395 (`ShowGain`), 513-540 (`applyDropdowns`, `resolveInto`), `modules/Browser.lua` 455-470 (`UpdateFooter`), 486-505 (`RefreshFilterOptions`) and 660-664 (the Insights export).
- Not touched: `modules/Timeline.lua`, `modules/TimelineModel.lua`, `modules/HoldingsTab.lua`, `B:ShowTimeline`.
- Test: `tests/test_database.lua`, `tests/test_views.lua`, `tests/test_browser_footer.lua`, `tests/test_browser_perf.lua`, `tests/test_toast_feed.lua` 1052-1078, `tests/test_autocomplete.lua`, `tests/test_timelinetab.lua` and `tests/test_holdingstab.lua` (new pins that gold stays).

**Interfaces**
- Produces: filter field `noGold = true` on every `Database` reader that takes a filter; `B._goldRows() -> n`.

**Decisions**
- Rows are still written, pruned, deleted, purged and sized as before. Only the History and Insights: History reads pass `noGold`. Export All Data on the History tab still passes `{}`, so it has the gold rows. Insights: History exports both data sets without gold, so the file matches the page (call).
- `B:CurrentFilter("History")` and `("Insights")` carry `noGold`; the other tabs' do not. The table's four reads pass a copy of its filter with `noGold`, on every tab, because the shared footer always counts History rows. The table never writes `noGold` into `B.activeFilter`, which other tabs share.
- The footer's total leaves gold rows out too. The Launcher tooltip's record count stays the stored count (call).
- On History and Insights: History the filter options skip values that only gold rows carry. On Holdings the options stay as today, the Gold type included; the Timeline shows no such options.
- A saved History or Insights: History view whose Source pick is Repair, Training, Travel or AH Deposit, or whose Type pick is Gold, drops that pick when it loads, since it could only match gold; a view left with no pick shows everything (call). A Holdings view keeps its Gold pick.
- In Insights: History, the *Gold* rows of the ledger section vanish with the data; a section with nothing left hides its heading.
- `ShowGain` of a money toast opens `B:ShowGold("summary")`.
- **The Timeline and Holdings keep gold exactly as today (R13):** the default, saved picks of `g`, the picker, the chart, the gold row and its **Show in Timeline**.

**Steps**
- [ ] Tests:
  ```lua
  assertEqual(#DB:QueryList(rows, { noGold = true }), 2)      -- rows = item, currency, gold
  assertEqual(#DB:QueryList(rows, {}), 3)
  assertEqual(DB:Stats({ noGold = true }).totals.goldIn or 0, 0)
  assertEqual(B:ShowGain({ kind = "GOLD", qty = 5 }), true); assertEqual(B:ActiveTab(), "Gold Summary")
  assertEqual(HT.RowActions({ kind = "thing", key = "g" })[1].label, "Show in Timeline")
  ```
  The footer reads `Showing 2 of 2`, on History and on Timeline. Source options have no `REPAIR` when only a gold row carries it, and have it when an item row does too. Type options have `Gold` on Holdings and not on History. A live burst of one item and one gold row adds one line to the list. `OpenExport` on History: All Data has 3 rows, Current View 2. Characterization, green before and after: `TL:Thing()` with nothing stored is `g`; a stored `g` stays; the picker offers gold for the text `gold`.
- [ ] Run the named suites; expected fail (but not the characterization cases); implement. `compileFilter` gets `noGold` as part of `anyLedger`, so a filter without it costs nothing. `test_toast_feed.lua`'s "money searches for Gold" case becomes the Gold tab case.
- [ ] Update the older pins that expected gold in History or Insights.
- [ ] Docs: `docs/browser.md`, `docs/data-flow.md`, `docs/known-limitations.md` (*Single gold gains are not listed row by row on screen; All Data export has them*). Reword the smoke rows that open gold in History (search `gold` in the LED and TOAST themes, and GOLD-3's export step if needed) and clear their Results; the TL rows stay. Smoke rows:
  > **GOLD-9. No gold in History or Insights: History.** Client: both. Loot money, open History, group by Source, then open Insights: History. **Expected:** no money rows, no Gold type, no Repair, Training or Travel source unless an item has it; the footer's two numbers match with no filter set. Export History, All Data: the money rows are in the file. Result:

  > **GOLD-10. Where gold still shows, and the toast.** Client: both. Click a money toast. Open Timeline and type `gold`. In Holdings right-click Gold. **Expected:** the toast opens Gold: Summary; Timeline offers gold and charts it with coins; Holdings lists gold and its menu still says **Show in Timeline**, which opens the chart. Result:
- [ ] Run the gate. Commit: `LH-11: take gold out of the History list and its insights, and open the Gold tab from a money toast`

---

### LH-12: Heatmap in Insights: History

**Files**
- Modify: `core/Database.lua` 465-475 and 620-632 (`accumulateTime`), `modules/Analytics.lua` 308 (`CHART_POOLS`), 588-600, 742-745 (`LOOT_SECTIONS`), `modules/AnalyticsCharts.lua` (the shared grid), `modules/Export.lua` (`emitCharactersAndTime`).
- Test: `tests/test_database.lua`, `tests/test_analytics_layout.lua`, `tests/analytics_golden.txt`, `tests/export_golden.txt`.

**Interfaces**
- Consumes (LK-169, arrives with RV-LH): `Ctx:renderHeatmap(pool, header, grid, y, w, pad) -> y, cells`, `grid = { rows, cols, colLabel(c), count(r, c), max, info(r, c, n), rowTip(r), colTip(c), ramp, rowColor, legend = { few, many, tip } }`, `pool` a pool name.
- Produces: `stats.byWeekdayHour[wday][hour] = n` (0 = Sunday, hour 0-23, sparse); `Analytics._weekGrid(spec) -> grid` with `spec = { cells, max, what, format, few, many, tip }`, reused by LH-13.

**Decisions**
- Heading **When you loot**, right after Loot by weekday. It follows the tab's filters. Existing by-hour and by-weekday charts stay.
- Rows run Monday to Sunday (call); columns are 24 hours, labeled 00, 06, 12, 18. Hover: `Monday 18:00 to 18:59`, `Gains: 12`. Legend: `Fewer`, `More`.
- With a library that has no `renderHeatmap`, the section hides.

**Steps**
- [ ] Tests: three rows on Monday 18:05, Monday 18:50 and Sunday 00:10 give `byWeekdayHour[1][18] == 2`, `byWeekdayHour[0][0] == 1`; `_weekGrid` with those cells has `rows[1] == "Mon"`, `count(1, 19) == 2`, `count(7, 1) == 1`, `max == 2`, `colLabel(7) == "06"`, `colLabel(8) == nil`; an empty dataset draws no heading. The memo in `timeBucket` still gives one `date()` call per 900 seconds.
- [ ] Run `one test_database` and `one test_analytics_layout`; expected fail; implement; regenerate the golden files and check in the diff that only the new section moved.
- [ ] Export: rows `Loot by weekday and hour`, label `Mon 18:00`, count.
- [ ] Smoke row:
  > **INS-29. When you loot.** Client: both. **Insights > History**, scroll to **When you loot**. **Expected:** seven rows, Monday to Sunday, and 24 columns; empty hours look like an empty bar, busy ones go from green through yellow to red; hovering a square, a day or an hour gives its count; changing the Character filter changes the map. Result:
- [ ] Run the gate. Commit: `LH-12: add the When you loot heatmap to Insights: History`

---

### LH-13: Insights: Gold

**Files**
- Create: `modules/GoldInsights.lua` (TOC: after `modules\GoldHistory.lua` and `modules\AnalyticsLedger.lua`), `tests/test_gold_insights.lua`.
- Modify: `modules/GoldModel.lua` (`model:Insights`, `GM.EarnGrid`).

**Interfaces**
- Consumes: LH-05's model, LH-08's `GT.MakeBar` and `GT.Off`, LH-12's `Analytics._weekGrid`, the Charts context's `sectionHeader`, `renderBarSection(pool, header, rows, y, w, pad)`, `renderHeatmap`.
- Produces: child `Gold Insights` (parent `InsightsGroup`, label `Gold`, order 30, `subInline = true`);
  - `model:Insights(period, holder) -> { profit, perDay, days, best = { day, profit }|nil, earned = { label, copper }|nil, spent, from = rows, to = rows, byChar = rows, weekdays = { [0..6] = copper }|nil, since }`, a row being `{ key, label, copper, share }`;
  - `GM.EarnGrid(history, fromTs, toTs, holder) -> { cells, max, firstTs }`.

**Decisions**
- It has its own period (This month) and character, apart from the Gold tab's, for the session (call).
- `perDay` = profit divided by the calendar days from the later of the period's start and the first recorded day, whole copper, rounded down. `best` needs a day above zero.
- "Where gold comes from" and "goes" rank the income and expense sides of `Sources`, Unexplained included and last; shares are of that side's total. "Most earned" and "most spent" skip Unexplained, Untracked and Other unless nothing else is there (call).
- Average profit by weekday divides by how often that weekday falls in the counted days. Hidden under 7 days.
- Profit by character is hidden when one character is picked.
- The heatmap sums copper earned per hour from gold rows, holder moves left out. Under the heading: `Single gold gains go back to <date>, as far as "Keep history for" allows.` It reads through `Database:ActiveHistory()` and is kept until `Database:Rev()` changes.

**Steps**
- [ ] Tests on the fixture, `month`, everyone: profit 310; `days == 28`; `perDay == 110714` copper; best is 2026-12-20 with 130; most earned Vendor 120, most spent Repairs 20; `from` is `vendor 120, quests 90, unexplained 125` with shares of 335; `to` is `repairs 20, travel 5`; `byChar` is Alpha 280, Beta 30, warband absent at 0; Sunday's average is `(130 + 100) / 4` gold = 575000 copper (Sundays 6, 13, 20, 27). `week` on Monday start has 1 day: `weekdays` is nil. `EarnGrid` over rows QUEST in 90 at Monday 11:00 and ALT_MAIL in 10 gives one cell, 900000. Totals: `from` minus `to` equals profit for every period.
- [ ] Run `one test_gold_insights`; expected fail; implement. Cards use the same five-card row as Summary (`GT.Card`).
- [ ] Export: title `Gold insights`, columns Section, Label, Amount, Share.
- [ ] Smoke row:
  > **INS-30. Insights: Gold.** Client: both. **Insights > Gold**. **Expected:** Period, Character and Export share the row with the three buttons; five cards, then where gold comes from and goes, profit by character, average by weekday and **When you earn gold**, all with coin icons; Today hides the weekday chart; moving gold to an alt changes nothing. The Gold tab's own period does not change. Result:
- [ ] Run the gate. Commit: `LH-13: add gold insights under the Insights tab`

---

### LH-14: Gold broker and its tooltip

**Files**
- Create: `modules/GoldBroker.lua` (TOC: after `modules\GoldInsights.lua`), `tests/test_gold_broker.lua` (after `test_launcher`).
- Modify: `core/LifecycleSetup.lua` (both step lists), `docs/ARCHITECTURE.md` (deviations table).

**Interfaces**
- Consumes: `GM.Real()` (never the sample or a simulation), `B:ShowGold("summary")`, `NS.RefusalLine()`, `O.OpenOptionsPanel("General")` then `O.SelectTab("General", "Interface")`, `NS.LedgerFormat.HolderLabel(holder)`, `NS.SkinColor`.
- Produces: `NS.GoldBroker` with `NAME = "LootHistoryGold"`, `GB.Create(ldb) -> object|nil`, `GB.Text(mode, model) -> string`, `GB.Lines(model) -> lines`, `GB:Refresh()`, `GB:Enable()`, `GB:Disable()`. A line is `{ left, right }`, `{ head = text }` or `{ note = text }`.

**Decisions**
- The object is made when the file loads, with `LibStub("LibDataBroker-1.1", true)`: `type = "data source"`, `label = "Loot History: Gold"`, icon `Interface\Icons\INV_Misc_Coin_01`, text `Off`. So a display shows it even when the addon starts disabled. It is never given to LibDBIcon.
- Text by `settings.gold.text`, read as `"account"` when the row does not exist yet (LH-15 adds it): `account` the account total; `char` this character's gold; `charSession` `<gold>  +<session>`, two spaces between, the session in `sem.good` or `sem.bad` (as the mockup; a session of 0 shows the gold alone). `Refresh` writes `object.text` only when it differs.
- It listens to `HOLDINGS_CHANGED` and `SETTINGS_CHANGED` on its own bus target, coalesced. With recording off, the text is `Off` and the tooltip says `GT.Off()`.
- The tooltip in order: title `Loot History: Gold`; characters by gold, 15 at most, then `+4 more`; Warband bank (Retail); `Mail on its way to your characters` when above 0; Total; this character's name and its eight periods; `Not counted: <coins> moved to your other characters` when This year has any; `All characters` and its eight periods; `Left-click: open the Gold tab`; `Right-click: gold settings`. A period that began before the record reads `This year, since 6 Oct`.
- Stood down: the tooltip is the title and the refusal line; both clicks print the refusal line.
- The launcher-§1 row lands here, not in LH-15, because the second object exists from this commit on: *A second LibDataBroker object, `LootHistoryGold` (type `data source`, `modules/GoldBroker.lua`), shows gold in broker displays; the launcher object is unchanged and the second is never put on the minimap.* Why: owner ruling 2026-12-28, issue #60, R12; precedent Outfitter Reborn. Trigger: the standard allows a feature data source next to the launcher.

**Steps**
- [ ] Tests with a fake LDB (`NewDataObject(name, obj)` records and returns it):
  ```lua
  assertEqual(obj.type, "data source"); assertEqual(name, "LootHistoryGold")
  assertEqual(GB.Text("account", m), Compat.CoinMarkup(590 * G))
  assertEqual(GB.Text("char", m), Compat.CoinMarkup(420 * G))
  assertEqual(plain(GB.Text("charSession", m)), Compat.CoinMarkup(420 * G) .. "  +" .. Compat.CoinMarkup(30 * G))   -- plain drops |c and |r
  ```
  A second `Refresh` with the same figures writes nothing (count writes through `__newindex`). 17 characters give 15 lines and `+2 more`. The lines for the fixture hold Mail 10 and Total 590, and Alpha's Year line reads `This year, since 6 Oct` with 380. Left-click calls `ShowGold("summary")` once; right-click opens General > Interface. After the stand-down the text is `Off`, clicks print one line and no message handler is left. A missing LDB library gives nil and no error. LibDBIcon's `Register` is never called with this name.
- [ ] Run `one test_gold_broker`; expected fail; implement; run `one test_disabled` and `one test_launcher`.
- [ ] Docs: `docs/ARCHITECTURE.md` (row and module list), `docs/disabled-state.md`, `docs/message-bus.md`. Smoke rows:
  > **GOLD-11. The gold broker.** Client: both, with a broker display installed. Add **Loot History: Gold** to it. **Expected:** a coin and the account total, which follows a loot or a repair; no second minimap button. Left-click opens Gold: Summary, right-click opens the General page on Interface. Disable the addon: it reads Off and a click says how to enable it. Result:

  > **GOLD-12. Its tooltip.** Client: both. Hover it. **Expected:** characters by gold, the Warband bank on Retail only, the total, then eight periods for this character and eight for all, with coin icons. Mail gold to an alt: a line for mail on its way appears and the total does not drop. Hovering does not stutter. Result:
- [ ] Run the gate. Commit: `LH-14: add a gold data source for broker displays`

---

### LH-15: Gold settings, /lh gold, launcher menu entry, key binding; roster and deviation rows

**Files**
- Modify: `defaults/Profile.lua` (`settings.gold`), `settings/SchemaGeneral.lua` 234-262 (Interface tab, new subgroup `Gold`), `settings/Schema.lua` 985-1140 (`gold` verb, after `history`), `modules/GoldTab.lua` (`GT.RunVerb`), `core/LauncherSetup.lua` 91-116, 184-205 and 349-357, `Bindings.xml`, `locales/enUS.lua`.
- Test: `tests/test_schema_seam.lua` (row pins and the Interface order at 528), `tests/test_slash_verbs.lua`, `tests/test_launcher.lua`, `tests/test_keybinding.lua` (four becomes five at 79, 97), `tests/test_disabled.lua` (refused verbs).

**Interfaces**
- Produces: `settings.gold.text` (`"account"` default, `"char"`, `"charSession"`), `settings.gold.weekStart` (`"reset"` default, `"monday"`); verb `gold`; button `LootHistoryToggleGold`; `GT.RunVerb(rest)`; `GT.Toggle()`.

**Decisions**
- Two settings do not fill a page, so they are a **Gold** group on General > Interface (call).

| Path | Label | Choices | Tooltip |
|---|---|---|---|
| `settings.gold.text` | Gold broker text | Account total · This character · This character and session | What the gold display for broker bars shows. Default: Account total. |
| `settings.gold.weekStart` | Week starts on | Weekly reset · Monday | Where This week and Last week begin on the Gold pages and in the gold tooltip. Default: Weekly reset. |

- If RV-LH brings LK-168's automatic default sentence for these rows, drop the typed `Default:` part.
- `/lh gold` opens Gold: Summary, or closes the window when a Gold page is already up, so the key works both ways (call). `/lh gold summary | income | history | insights` opens that page. Any other word prints `Usage: /lh gold [summary|income|history|insights]`.
- Launcher menu: `Gold`, the second extra entry, ticked while a Gold page shows; its click runs the verb.
- Binding: label `Toggle gold`, tooltip `Shows or hides the Gold tab.`, no default key. The button name is permanent.

**Steps**
- [ ] Tests: the two rows exist with those defaults and choices; setting `weekStart` to `monday` changes `GM.Live():Range("week").from` at once; setting `text` rewrites the broker text; `/lh gold` twice opens then closes; `/lh gold income` lands on `Gold Income`; `/lh gold x` prints the usage; disabled, it prints the refusal; `#NS.BINDINGS == 5` and the fifth has no `default` in `Bindings.xml`; the launcher has exactly two extra entries, `Farm session` and `Gold`.
- [ ] Run `one test_schema_seam`, `one test_slash_verbs`, `one test_keybinding`, `one test_launcher`; expected fail; implement. `text` sends `SETTINGS_CHANGED "gold"`; `B:OnSettingsChanged` returns early for it as it does for `farm`.
- [ ] Docs: `docs/settings-panel.md`, `docs/slash-dispatch.md`, `docs/schema.md`, `docs/ARCHITECTURE.md` (*Key bindings*, five). The roster row is WS-02. Smoke row:
  > **GOLD-13. Gold settings, verb, menu and key.** Client: both. Change both settings under General > Interface > Gold; type `/lh gold`, `/lh gold` again, `/lh gold history`; right-click the minimap button; bind **Toggle gold** under Options > Keybindings. **Expected:** the broker text and This week follow the settings at once; the verb opens, closes and opens on History; the menu has **Gold** after **Farm session**, ticked while a Gold page shows; the key had no default and works. Result:
- [ ] Run the gate. Commit: `LH-15: add gold settings, /lh gold, the menu entry and a key binding`

---

### LH-16: Export marker wired; export window scale combines with Master scale

**Files**
- Modify: `core/WidgetsSetup.lua` 256-320 (`NS.ExportWindow` descriptor), `modules/Export.lua` 499-506 (`E:ApplyChrome`), `modules/BrowserTable.lua` and `modules/SimPanel.lua` (the places that already call `B:UpdateTestStrip` on a mode change), `modules/Browser.lua` 520-560 (publish the words).
- Test: `tests/test_export.lua`, `tests/test_browser_master.lua`, `tests/test_teststrip.lua`.

**Interfaces**
- Consumes, from RV-LH: LK-171's descriptor field `marker = function() return kind, text end` and `win:Refresh()`; LK-167's stored `settings.windowFade.toolScale` (0.5 to 2, default 1; the addon's fade base is `settings.windowFade`, `settings/SchemaGeneral.lua:399`), its descriptor field `scale = function() return number end`, which the library multiplies by the tool scale and applies after `onShow`, and `W.RefreshToolScale(addonName)`, which re-applies both on open windows.
- Produces: `B.ModeMark() -> kind|nil, text|nil` (`"test"` or `"sim"`, with the strip's own sentence).

**Decisions**
- The export dialog's size on screen is Master scale times Tool window scale. The copy window is a tool window and gets Tool window scale only. The History window's own scale still does not touch the dialog.
- The descriptor passes `scale = function() return (B:MasterChrome()) end`. `onShow` keeps setting opacity but no longer sets the scale: with two writers, a live change of either slider would drop the other. `E:ApplyChrome` sets the opacity and calls `W.RefreshToolScale(addonName)` when the library has it; `B:OnSettingsChanged` already calls `E:ApplyChrome` on a Master scale change and on a profile switch.
- The export text and the file get no mark.

**Steps**
- [ ] Tests: `d.marker()` returns nil live, `"test"` with the test sentence in test mode, `"sim"` with the sim sentence while a simulation runs; ending test mode with the dialog open calls `Refresh` once and the strip goes; Master 1.2 and Tool 1.5 give an export frame scale of 1.8; changing Master to 1.0 gives 1.5 and changing Tool to 1.0 then gives 1.0; the copy window reads 1.5 in the first case; on a farm page with only the farm sample up, the marker is `"test"`.
- [ ] Run `one test_export`; expected fail; implement; run `one test_browser_master` and `one test_teststrip`.
- [ ] Docs: `docs/browser.md` (export), `docs/settings-panel.md` (what each scale moves). Smoke rows:
  > **HIST-81. Export says when the data is a sample.** Client: both. `/lh test`, open Export on any page, press an export button. **Expected:** the amber test strip sits under the title bar of the export dialog and the copy window; the copied text has no mark. End test mode with the dialog open: its strip goes. In a simulation the strip is cyan. Result:

  > **HIST-82. Export size.** Client: both. Set Master scale to 1.2 and Tool window scale to 1.5, open Export. **Expected:** the dialog is larger by both, keeps its center while you move either slider, and the copy window follows Tool window scale only. Result:
- [ ] Run the gate. Commit: `LH-16: mark sample data on the export windows and combine their scale with Master scale`

---

### LH-17: Gold in test and sim mode, perf budgets, docs, README

**Files**
- Modify: `modules/TestData.lua` 294-322 (`TD.Build`, `TD.Publish`), `core/State.lua` 25-26 (`State.testGold`), `modules/GoldStore.lua` and `modules/GoldModel.lua` (read the sample), `modules/SimScenario.lua` (a flight step; the existing repair, mail and warband steps already move gold), `modules/SimDrivers.lua` (`D.Taxi(cost)`), `tests/perf_budget_scenarios.lua`, `tests/perf.lua` (the money path), `docs/performance.md`, `README.md`, `CLAUDE.md` if it names the tabs.
- Test: `tests/test_testdata.lua`, `tests/test_sim_e2e.lua`, `tests/test_sim_panel.lua`.

**Interfaces**
- Produces: `NS.State.testGold = { daily, since, session }`; `TD.Build(records, now) -> holdings, daily, gold`; `D.Taxi(cost)`.

**Decisions**
- The sample's by-source record is built from the sample's own daily gains and losses, so every page adds up: each day's in and out for gold is split over fixed shares (in: Loot 40, Quests 25, Vendor 20, Auction house 15; out: Auction house 50, Repairs 25, Travel 15, Training 10, the last taking the remainder), and the sample's holder-move rows go under their own reasons. `since` is the sample's tenth day, so the "Details by source since" note and Unexplained both show. The session starts 90 minutes before now at the sample character's balance less a fixed 12 gold 34 silver 56 copper.
- Test mode never writes to `goldDaily` or `goldSession`. The broker shows the real figures in test mode, because a broker bar has no place for a test marker (call).
- Sample characters are the library's, as for the other pages.

**Steps**
- [ ] Tests: two builds for one `now` are equal; for every sample holder and every period, the source rows' net equals the profit; the sample shows at least one row in each of the four income and four expense sources, Unexplained and an own move; Summary, Income & Expenses, History and Insights: Gold all draw in test mode with the strip up; after test mode the live stores are byte-identical and the broker text never changed. Sim: `D.Taxi(1200)` writes one gold OUT row with source `TRAVEL`; the run leaves `goldDaily` and `goldSession` unchanged.
- [ ] Run `one test_testdata` and `one test_sim_e2e`; expected fail; implement.
- [ ] Perf scenarios, on the existing 20,000-row store plus 400 days of closes for 20 characters: `tabGoldSummary`, `tabGoldIncome`, `tabGoldHistory`, `tabGoldInsights` and their `tabAgain…` partners (transition budget), `goldTooltip` (frame, 16 ms), `goldBrokerRefresh` (frame, 16 ms), `goldMoneyFlush` (the write path with the tally on, against today's figure). Run `lua tests/perf.lua`, set each ceiling from the measured count as the file's header says, and record the numbers in `docs/performance.md`. If the first model build goes over 16 ms, build it in the idle warm-up (`B._WarmStep`) and test that.
- [ ] README, Usage: replace *History Insights and Timeline* with **Insights and Timeline** and add **Gold**: the three pages, the eight periods with This year, that moves between own characters are not counted, `/lh gold`, the broker. Say that single money gains are only in the All Data export. Keep Usage at 1250 words or fewer (`dev-copilot:wow-readme` counts them).
- [ ] Docs: `docs/simulator.md`, `docs/scope.md`, `docs/ARCHITECTURE.md` (overview, data model, module map). Refresh its file-size paragraph. Smoke rows:
  > **TM-7. Gold in test mode.** Client: both. `/lh test`, open the three Gold pages and Insights: Gold. **Expected:** sample characters only, every card, bar, line and map filled, a few Unexplained and moved amounts, the test strip up. End it: your own figures are back. The broker showed your real gold all along. Result:

  > **SIM-22. A simulated flight and repair.** Client: both. Run the scenario with the flight step, look at Gold: Income & Expenses on Today. **Expected:** Travel and Repairs show the simulated amounts under the cyan strip; after the stop your own figures are unchanged, also after `/reload`. Result:
- [ ] Run the gate and `lua tests/perf.lua`. Commit: `LH-17: cover gold in test mode, the simulator, the perf budgets and the docs`

---

### WS-02: Roster: Loot History launcher entry gains Gold

**Repo:** `../WowAddonStandards` (on the run's feature branch). Depends on LH-15, which adds the menu entry.

**Files**
- Modify: `standards/ADDONS.md` line 28, the Ka0s Loot History row's launcher cell.

**Interfaces**
- Consumes: LH-15's `extraEntries` label, `Gold`.
- Produces: the roster text other tools read. No rule changes, so no version bump and no change log entry of its own; it rides on the standard's next version (WS-01 or the release step decides that).

**Decisions**
- The cell becomes `Enabled · Locked · Test mode · Sim mode · Show window (the History browser) · Farm session · Gold`. The other cells stay as they are.
- `Farm session` and `Gold` fill the two extra slots launcher-§2 allows. Loot History has none left.
- The gold data source is not a launcher entry, so it is not in the roster. Its record is the launcher-§1 row in `LootHistory/docs/ARCHITECTURE.md` (LH-14).

**Steps**
- [ ] Check first: `grep -n 'Farm session' standards/ADDONS.md`. Expected: one row, without `Gold`.
- [ ] Check that the menu really has it: `grep -n 'NS.L\["Gold"\]' ../LootHistory/core/LauncherSetup.lua`. Expected: one line inside `extraEntries`.
- [ ] Edit the cell. Another session may have moved the file, so fetch and look at the row again just before editing.
- [ ] Run the check again. Expected: the row reads `… · Farm session · Gold`. `git diff --stat` shows one file, one line.
- [ ] Run `bash scripts/check-standard.sh`. Expected: exit 0. No smoke row: this is a document.
- [ ] Commit: `WS-02: list Gold in Loot History's launcher menu`
