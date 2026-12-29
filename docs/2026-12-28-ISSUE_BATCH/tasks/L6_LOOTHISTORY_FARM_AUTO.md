# L6: LootHistory, automatic farm sessions (LH-20 to LH-27)

**Goal:** farm sessions can start, split, pause and end by themselves, quietly and only when the player turns it on (spec §8, LH#61).

All paths are in `../LootHistory` unless they start with `../`. Line numbers were read on master `69a45685`, before the gold lane. The gold lane moves many of them: find the function by name first, and use the number as a hint.

## Lane rules (beyond the spec)

- **Off means nothing registered.** With `settings.farm.auto.enabled` false there is no event, message, timer, toast frame or link callback from this lane. Every item keeps the test that proves it.
- **One writer.** After LH-22 only `Farm:Reconcile` calls `GainFeed:SetFarm`. `Farm:Disable` goes through it.
- **Money** in new text goes through `FarmModel.Coins`, which the gold lane (LH-02) points at the coin formatter. Build no money string here. If LH-02 renamed it, use the new name.
- **Colors** come from `NS.SkinColor(token)`; never a literal.
- **Time** is `time()` (server epoch, seconds), as in all of Farm. A new test sets it through `clock.t` in `world(body)` (copy `tests/test_farm.lua:44-68`). `T0 = 1795000000`.
- **Automatic** below means `s.auto ~= nil and not s.owned`. A session the player paused or resumed by hand keeps `s.auto` (so its mark stays) and gets `s.owned = true`. From then on every rule treats it as the player's.
- New files: `modules/FarmAutoRules.lua`, `modules/FarmAuto.lua`, `core/ToastSetup.lua`, `modules/FarmAutoNotice.lua`. Each gets a TOC line in the item that creates it. New files land with LF; after the commit run `rm <file> && git checkout -- <file>` or the line-ending test fails.
- New suites go in `SUITES` in `tests/run.lua` after `"test_farm_offer"`, with a comment, plus a row in `docs/testing.md` and `docs/test-cases.md`.
- `modules/FarmDetails.lua` is at 1,497 of 1,500 lines. No item may add a net line to it.
- Smoke ids: the highest FARM row at writing is FARM-73. If the gold lane took FARM-74 or later, shift this lane's ids up together and keep their order. Update the index row at `docs/smoke-tests.md:59` each time.

**Run one suite:** `lua tests/run.lua --shard I/N`, N = length of `SUITES`, I = the suite's place in it (`docs/testing.md:78`). Below this is "run suite X".

**The gate** (every item, before its commit):

```
lua tests/run.lua
KA0S_KIT_CLIENT=forever lua tests/run.lua
lua tests/run.lua --jobs auto
KA0S_KIT_CLIENT=forever lua tests/run.lua --jobs auto
~/.claude/dev-copilot/bin/ka0s-bounded luacheck .
python3 -m pytest -q tools/seeds
```

Expected: 0 failed in each run; luacheck 0 warnings / 0 errors.

## Session fields this lane adds (all additive, `v` stays 1, no migration)

| Field | Values | Kept after finish |
|---|---|---|
| `auto` | `"loot"`, `"instance"` | yes |
| `autoN`, `autoSec` | loots that started it, seconds from the first to the last | yes |
| `autoFrom` | `"zone"` when a split started it | yes |
| `owned` | `true` once the player paused or resumed it | yes |
| `endMin` | the idle setting that ended it, for the words | yes |
| `endReason` | gains `"idle"`, `"left"`, `"zone"`, `"instance"` | yes |
| `pausedAt` | epoch of the open pause | no (`OPEN_ONLY`) |
| `lootZone` | zone of the last counted loot | no |
| `instanceID`, `leftAt` | the instance it belongs to; when the player left it | no |

The character entry `db.global.farm[charKey]` gains `autoQuiet`, a place key or nil (LH-24).

---

### LH-20: Farm auto rules: pure start, end, keep, split, trim

**Files:**
- Create `modules/FarmAutoRules.lua`; `LootHistory.toc` (after `modules\FarmModel.lua`, line 240).
- Modify `modules/FarmModel.lua`: `Pause` and `Resume` (180-200), `OPEN_ONLY`, `TrimCap` (378-382). `core/Constants.lua` `C.FARM` (354-385).
- Test: create `tests/test_farm_auto_rules.lua`; extend `tests/test_farm_model.lua:322`.

**Interfaces**

Consumes: `FarmModel.New/Pause/Resume/Close`, `C.SourceType`.

Produces `NS.FarmAutoRules` (`R`). It reads no client API, no settings and no store; every input is an argument.

```lua
R.KindOf(source) -> "kills"|"gathering"|"fishing"|nil
R.IsAuto(s) -> boolean                                  -- s.auto and not s.owned
R.AddLoot(loots, at, from, zone, subzone, within) -> loots  -- one entry per second; prunes past the window
R.StartFrom(loots, need, within) -> { from, zone, subzone, n, sec } | nil
R.IdleEnd(s, now, minutes) -> at | nil
R.Keeps(s, reason, shortestMin) -> boolean              -- s after its last Bank
R.Splits(s, zone, inInstance, on) -> boolean
R.PlaceKey(instanceID, zone) -> "i:<id>" | "z:<zone>" | nil
R.InstanceAction(id, kind, open, opts) -> "start" | "replace" | nil
FarmModel.LastActivity(s) -> epoch
FarmModel.TrimCap(sessions, keep) -> count              -- signature unchanged
```

`loots` entries are `{ t, from, zone, subzone }`, oldest first. `within`, `minutes` and `shortestMin` are minutes. `opts` is `{ enabled, instances, party, raid, scenario, pvp }`. `C.FARM.AUTO_EVENTS = 200`, `C.FARM.AUTO_LEAD = 10`, `C.FARM.LEAVE_GRACE = 300` (seconds).

**Steps**

- [ ] Write `tests/test_farm_auto_rules.lua`:

```lua
test("FarmAuto KindOf: corpses and Mythic+ are kills; containers and quests are nothing", function()
  assertEqual(R.KindOf("KILL"), "kills");  assertEqual(R.KindOf("MPLUS"), "kills")
  assertEqual(R.KindOf("GATHERING"), "gathering"); assertEqual(R.KindOf("FISHING"), "fishing")
  for _, src in ipairs({ "CONTAINER", "QUEST", "VENDOR", "MAIL", "ROLL", "OTHER" }) do assertNil(R.KindOf(src)) end
end)
test("FarmAuto start: gains in one second are one loot; the third loot starts, backdated", function()
  local l = {}
  for _, at in ipairs({ 0, 0, 60, 60 }) do R.AddLoot(l, T0 + at, T0 + at, "Felwood", "", 5) end
  assertNil(R.StartFrom(l, 3, 5), "four gains, two loots")
  R.AddLoot(l, T0 + 120, T0 + 120, "Felwood", "", 5)
  local st = R.StartFrom(l, 3, 5)
  assertEqual(st.from, T0); assertEqual(st.n, 3); assertEqual(st.sec, 120); assertEqual(st.zone, "Felwood")
end)
test("FarmAuto start: the window is inclusive at 5:00 and closed at 5:01", function()
  local a, b = {}, {}
  for _, at in ipairs({ 0, 100, 300 }) do R.AddLoot(a, T0 + at, T0 + at, "Felwood", "", 5) end
  for _, at in ipairs({ 0, 100, 301 }) do R.AddLoot(b, T0 + at, T0 + at, "Felwood", "", 5) end
  assertEqual(R.StartFrom(a, 3, 5).from, T0)
  assertNil(R.StartFrom(b, 3, 5)); assertEqual(#b, 2, "the first loot is pruned")
end)
```

  Then, in the same style: `need = 1` starts on the first loot, sec 0. `IdleEnd`: last gain T0+100, `minutes = 15`: nil at T0+999, `T0 + 100` at T0+1000; `minutes = 0`: nil always. A session paused at T0+400 with an older gain at T0+100: `IdleEnd` at T0+1300 answers T0+400.
  `Keeps`: automatic, `activeSec = 299`, shortest 5: false; 300: true; 299 with reason `"manual"`: true; 299 with `owned`: true; 299 with `auto = "instance"`: true; shortest 0: true.
  `Splits`: `lootZone "Felwood"`, zone `"Winterspring"`: true; same zone, zone `""`, `inInstance`, `on` false, `auto = "instance"`, `owned`, or `lootZone` nil: false.
  `InstanceAction(2290, "party", nil, opts)`: `"start"`. With an open automatic session: `"replace"`. With an open player session: nil. With `party` false, `instances` false, `enabled` false or id nil: nil. Kind `"arena"` reads `opts.pvp`. An open session whose `instanceID` is 2290: nil.
- [ ] Extend `tests/test_farm_model.lua`: "TrimCap: automatic sessions go first". Ten sessions, ids 1 to 10, ids 4 and 7 with `auto = "loot"`, id 2 with `auto` and `owned`. `TrimCap(list, 8)` answers 2 and leaves 1,2,3,5,6,8,9,10. `TrimCap(list, 7)` then drops id 1. The existing case at :322 passes unchanged.
- [ ] Run both suites. Expected: the new cases fail on a nil `NS.FarmAutoRules` and on the trim order.
- [ ] Write the code. `LastActivity(s)` is the larger of `lastGainAt or 0` and, while running, `runningSince`; while paused, `pausedAt or startedAt`. `Pause` sets `pausedAt = at` only when the session was running; `Resume` clears it.
- [ ] `docs/schema.md`, The farm store: add the field table above. `docs/module-map.md`: the new file.
- [ ] Gate. Commit `LH-20: farm auto rules, pure start, end, keep, split and trim`.

(call) A Mythic+ chest counts as a kill, because there is no separate checkbox for it. (call) Finishing an automatic session by hand always keeps it, however short.

---

### LH-21: Auto start settings tab and defaults

**Files:**
- Modify `defaults/Profile.lua:186-203`; `settings/SchemaFarm.lua` (`SF.TABS` 25, `SF.OFFER` 58-73, `offerRows` 83 on, `SF.Rows`).
- Test: `tests/test_farm_offer.lua:612-649` (pins General's order), `tests/test_schema.lua:726` (`PARTITION`), new cases in `tests/test_farm_auto_rules.lua`.
- Docs: `docs/schema.md:462`, `docs/settings-panel.md:315-324`, `docs/farm.md:149`, `docs/module-map.md:168`, `docs/smoke-tests.md` FARM-21 and FARM-24 (3865, 3897).

**Interfaces**

Consumes: the file's own `row(group, leaf, spec)` helper and `changed(leaf, v)`.

Produces: `settings.farm.auto`, read everywhere as `NS.Farm.AutoOpts() -> table` (live table; missing keys read the defaults), and `SF._autoOff() -> boolean`, `SF._kindsOff() -> boolean`.

```lua
auto = { enabled = false, kills = true, gathering = true, fishing = true, loots = 3, within = 5,
         instances = true, endIdle = 15, shortest = 5, split = true,
         notice = true, noticeSec = 8, chat = true, sound = false, panel = false },
```

**The tab.** `SF.TABS = { "General", "Auto start", "Activity" }`. Paths below are under `settings.farm.`. Every tooltip ends with its default sentence; every row but the first also ends with its Needs sentence.

| Subgroup | Label | Path | Range |
|---|---|---|---|
| Out in the world | Start farm sessions automatically | `auto.enabled` | |
| | Kills / Gathering / Fishing | `auto.kills` / `.gathering` / `.fishing` | |
| | Loots before starting | `auto.loots` | 1-20, step 1 |
| | Within (minutes) | `auto.within` | 1-30, step 1 |
| Instances | Start in instances without asking | `auto.instances` | |
| | Offer a farm session in instances | `offer.enabled` | |
| | Dungeons, Raids, Delves and scenarios, Battlegrounds and arenas | `offer.party`, `.raid`, `.scenario`, `.pvp` | |
| Ending | End after idle (minutes) | `auto.endIdle` | 0-60, 0 = never |
| | Shortest automatic session kept (minutes) | `auto.shortest` | 0-30, 0 = keep all |
| | New session in each zone | `auto.split` | |
| Notice | Show a notice | `auto.notice` | |
| | Seconds on screen | `auto.noticeSec` | 3-30, step 1; also Needs Show a notice. |
| | Say it in chat / Play a sound / Open the farm panel too | `auto.chat` / `.sound` / `.panel` | |

Order the rows so the two columns match the approved mockup (FarmAuto): the master beside Kills, Loots beside Gathering, Within beside Fishing.

**Steps**

- [ ] Test "Farm page: Auto start holds the twenty rows in order": collect rows with `page == "Farm" and group == "Auto start"`; assert the 20 paths in the table's paired order, and that General no longer holds any `offer.` row. Change `PARTITION.Farm` to `{ { "General", 11 }, { "Auto start", 20 }, { "Activity", 15 } }` and the comment above it.
- [ ] Test "defaults": each value above; `offer.*` still all true.
- [ ] Test "gray rows": `auto.enabled = false`: every `auto.` row but the master has `disabledIf() == true`. The four kind rows are gray only when the offer is off and Start in instances is not in force (`auto.enabled and auto.instances`): check all four combinations.
- [ ] Rewrite the General-order case in `test_farm_offer.lua` to read the Instances run from `"Auto start"`. Its kind-row tail becomes *Needs Offer a farm session in instances or Start in instances without asking.*
- [ ] Run suites `test_schema`, `test_farm_offer`, `test_farm_auto_rules`: red, then write the rows, then green.
- [ ] Reword two tooltips. `showPanelOnStart`: "Opens the farm panel when you start a session. Sessions that start by themselves follow Open the farm panel too on the Auto start tab." Master: "Starts a farm session when you loot a few times in a short while, and ends it when you stop. Default: off."
- [ ] Amend FARM-21 and FARM-24 to say the Instances rows are on Farm > Auto start; blank their Results.
- [ ] Add smoke row `**FARM-74. The Auto start tab (LH#61).** Client: both. Settings > Farm > Auto start → four groups: Out in the world, Instances, Ending, Notice. With Start farm sessions automatically off, every row under it is gray except Offer a farm session in instances and its four kinds. Tick it → the rows light up. Untick both Start in instances without asking and Offer a farm session in instances → the four kinds gray out. Fail: a row gray with its parent on, or a tooltip without its default. Result:`
- [ ] Gate. Commit `LH-21: Auto start tab and defaults for farm sessions`.

(call) The four kinds keep their shipped default, all on. The mockup draws two unticked only as a sample. (call) Stored paths of the moved rows do not change, so no player loses a choice.

---

### LH-22: The watcher: backdated start with replay, one owner of the gain slot

The largest item, in three commits. `LH-22 (1 of 3): ...` splits `countMobs` into read and apply with no behavior change. `LH-22 (2 of 3): ...` makes `Reconcile` the one owner of the gain slot. `LH-22: ...` adds the watcher and replay. Only the last subject marks the item done.

**Files:**
- Create `modules/FarmAuto.lua`; `LootHistory.toc` (after `modules\Farm.lua`, line 248).
- Modify `modules/Farm.lua`: `OnGain` 290, loot windows 350-475, `finishMine` 577, `Start` 617, `goLive`/`goDown`/`Reconcile` 925-967, `OnSettingChanged` ~740. `modules/Attribution.lua:213, 286-289, 499, 651`. `modules/FarmOffer.lua` `FO:Enable`. `core/Compat.lua`, `core/SimSeam.lua`, `modules/SimWorld.lua` (~755), `.luacheckrc`, `core/PerfSetup.lua`.
- Test: create `tests/test_farm_auto.lua`; update `tests/test_sim_seam.lua:45-90`, `tests/test_perf.lua:83-84`, `tests/test_disabled.lua:1109, 1138`.

**Interfaces**

Consumes: `R` (LH-20), `Farm.AutoOpts()` (LH-21), message `NS.MSG.GAIN`.

Produces:

```lua
Compat.IsResting() -> boolean                 -- false when absent, erroring or secret
Farm:StartAuto(info) -> s | nil               -- info = { kind="loot"|"instance", at, zone, subzone, n, sec, from, instanceID }
Farm:Replay(s, events)                        -- events oldest first, each applied at its own .t
Farm._watch                                   -- true while watching with no session open
FA:Feed(g, now) ; FA:Note(event) ; FA:Clear()
FA:Sync()                                     -- register or drop its GAIN receiver to match Farm._watch
FA:Announce(what, s, info)                    -- what = "start"|"split"|"end"; the one seam for notice and chat
```

**Behavior to build**

- `Farm:Reconcile` has three states. *Live*: a session is open. *Watch*: none open, addon up, `auto.enabled`, no simulation store. *Off*: anything else. It alone calls `GainFeed:SetFarm(C.FARM.GAIN_KINDS)` for live or watch and `SetFarm(nil)` for off, and only when the set changes, so finish-to-watch does not flicker. Remove the calls in `goLive` and `goDown`. It ends with `FA:Sync()`, so a start, a finish, a stand-down and a store swap all move FA's receiver; `Farm:Disable` calls `Reconcile`, not `goDown` alone.
- Attribution's four gates become `F and (F._live or F._watch)`. In watch, `Farm:OnLootWindow`, `OnFishingCatch`, `OnContainerOpened` and `OnQuestTurnedIn` hand a captured event to `FA:Note` and tally nothing.
- Split `countMobs` into `readWindow(source, n) -> event` (corpses, slots, unit names, container guid: read now, while the window is open) and `applyWindow(self, s, event, at)`. The live path calls one after the other, so replay and live share all code.
- A `GAIN` payload is the feed's reused scratch table. The buffer keeps a shallow copy, including the reference in `g.record`.
- Buffer cap `C.FARM.AUTO_EVENTS`; the oldest event goes first. Events older than the first loot still in the window go too.
- A loot is a gain whose `R.KindOf(source)` is ticked. Its `from` is the time of a window of the same source within the last `C.FARM.AUTO_LEAD` seconds, else the gain's own second.
- `FA:Feed` clears the buffer and returns while resting or in an instance. The buffer also clears on any start, stand-down and store swap, and, with New session in each zone on, when a loot lands in another zone than the last.
- On a start: `Farm:StartAuto`, then `Farm:Replay` from `from` on, then the price queue, then one `Changed("gain")`, then `FA:Announce("start", s, info)`. The gain that triggered the start is in the buffer already. The bus queues receivers added during a send, so Farm's own receiver does not see that gain again; a test pins this.
- `Farm:Start` keeps its refusals, its words, `NoteStart` and the panel, and shares a local `open(self, at, zone, subzone)` with `StartAuto`. Any automatic start opens the panel only if `auto.panel`.
- Pause and resume verbs set `s.owned = true` on an automatic session.
- `FO:Enable`'s settings listener also calls `Farm:Reconcile()` and `FA:Sync()`.
- FA's receiver is bracketed in a new perf bucket `farmAuto`, `within = "gainSend"`, after `farmKill`.
- For now `FA:Announce` prints, when `auto.chat`: `farm session started in Felwood.`

**Steps**

- [ ] `tests/test_farm_auto.lua`, on the `world` helper with the senders `sendItem`/`sendGold` of `test_farm.lua` and `auto.enabled = true`:

```lua
test("Farm auto: off registers nothing", function()       -- auto.enabled = false
  assertNil(NS.GainFeed._farm); assertFalse(F._watch == true); assertEqual(farmReceivers(), 0)
end)
test("Farm auto: the third loot starts a session dated from the first, with all three in it", function()
  loot(T0); loot(T0 + 60)
  assertNil(F:Active())
  loot(T0 + 120)                                          -- each: item 2589 x2 under KILL
  local s = F:Active()
  assertEqual(s.startedAt, T0); assertEqual(s.items[2589].qty, 6, "the third counted once")
  assertEqual(s.auto, "loot"); assertEqual(s.autoN, 3); assertEqual(s.autoSec, 120)
  assertEqual(s.lootZone, s.zone)
end)
```

- [ ] "replay equals a hand start": run the same script (two corpse windows, one node, one catch, a 1g23s45c drop, one container) once after `F:Start()` at T0 and once through the watcher with the same times. `items`, `money`, `activity`, `kills`, `zoneSec`, `totals` and `activeSec` after a finish at T0+300 are equal (use the suite's deep-compare helper).
- [ ] "never starts": resting; inside instance 2290; while a simulation store is in; with a player's session open; kinds unticked; three containers; three mails. Each ends with `F:Active()` nil or the player's session unchanged.
- [ ] "one owner": wrap `GainFeed.SetFarm` with a counter. Watch → start → finish → watch makes 0 calls after the first. `auto.enabled` off → 1 call with nil. Disable the addon → nil, `_watch` nil, no receiver. A `grep` case asserts `SetFarm(` appears in `modules/Farm.lua` once per state inside the one helper and in no other module.
- [ ] "turning it off mid-session": the session stays open with `owned == true`.
- [ ] "buffer": 250 gains in one second keep 200 events. A loot in Felwood then two in Winterspring do not start (split on); with split off they do, with both zones in `zoneOrder`.
- [ ] `Compat.IsResting`: true, false, absent, erroring, and a secret value (answers false). Seam table: `"wrapped"`; the simulator's provider answers false.
- [ ] Red, build, green, on both clients.
- [ ] Docs: `docs/farm.md` registration section (three states), `docs/compat-layer.md`, `docs/message-bus.md` (FA receives GAIN), `docs/performance.md` bucket table.
- [ ] Smoke rows:
  - `**FARM-75. A session starts by itself (LH#61).** Client: both. Turn on Start farm sessions automatically. Outside a rest area, loot three mobs within 5 minutes → after the third loot, chat says a farm session started in your zone. /lh farm → the panel shows the loot of all three, and the clock counts from the first. Fail: loot missing or counted twice. Result:`
  - `**FARM-76. Where it must not start (LH#61).** Client: both. In a rest area loot three times (or open three bags) → nothing starts. Outside, open three containers and take three mails → nothing starts. Fail: any session starts. Result:`
- [ ] Gate. Commit `LH-22: farm sessions start by themselves, backdated and replayed`.

(call) Experience lines are not buffered. The session's XP total still counts, but the Kills tab shows no XP for kills before the start. State it in `docs/farm.md`.

---

### LH-23: Instances: start without asking, the left pause, return within 5 minutes

**Files:** Modify `modules/FarmOffer.lua` (`Check` 322, `Sync` 369, header 10-12), `modules/FarmAuto.lua`, `modules/Farm.lua` (`closedToGains` 156, `resumeOnTally` 161, `IdleTick` 167, `OnFlags` 526, `OnLogout` 852, `Restore` 868), `modules/FarmHud.lua` (`PAUSE_WORDS` 47, `StateOf` 66-74), `modules/FarmPanel.lua:175-181`. Test: `tests/test_farm_auto.lua`, `tests/test_farm_offer.lua`, `tests/test_farm_panel.lua` (it pins the paused words).

**Interfaces**

Consumes: `R.InstanceAction`, `Farm:StartAuto`, `Farm:Finish(reason, at)`.

Produces: `FA:OnSettled(id, name, kind) -> handled` (true: the offer must not ask), called on every settled read, `id` nil outside.

**Behavior**

- `FO:Sync` wants its two events when the offer is on **or** `auto.enabled` is on. `FO:Check` calls `FA:OnSettled` after its simulation guard and before its own rules. It asks only if the offer is on and the answer was false.
- Entering a ticked kind: `"start"` starts `{ kind = "instance", instanceID = id, at = now }`. `"replace"` finishes the open automatic session (`"instance"`, at its last gain, or now with none) and then starts. A player's open session answers false, so today's question is asked.
- Leaving (the settled id is not `s.instanceID`) with an automatic instance session: `Pause(s, "left", now)`, `leftAt = now`. An idle or AFK pause becomes `left` too.
- While `left`: gains are closed out, costs still count, and neither a gain nor AFK clearing resumes it.
- Back in the same id with `now - leftAt <= C.FARM.LEAVE_GRACE`: resume. Past it, `IdleTick` finishes with `("left", leftAt)`; so does entering any instance.
- Logout finishes a `left` session at `leftAt`. `Restore` tests `left` first: past the grace it finishes at `leftAt`, else it stays paused until the settled read.
- The player's Resume during `left` sets `owned` and runs the clock wherever they are.
- HUD word: `Paused: left the instance` (`PAUSE_WORDS` in `modules/FarmHud.lua:47`, and `left = "left the instance"` on the existing `PAUSE_WORDS` line, `modules/FarmDetails.lua:55`, for the Log). Panel hint: `Go back within 5 minutes to carry on. Resume keeps it as your own session.`

**Steps**

- [ ] Tests, planting `IsInInstance`/`GetInstanceInfo` and running the settle timer as `test_farm_offer.lua` does:
  - Enter 2290 `party` at T0: session with `auto "instance"`, `instanceID 2290`, `startedAt T0`; the offer window is not shown.
  - Same with `auto.instances = false`: the offer is shown, nothing starts.
  - Open player session: the offer shows its existing "finish and start" question; the session is untouched.
  - Open automatic world session, last gain T0+50, enter at T0+90: saved with `endReason "instance"`, `endedAt T0+50`.
  - Leave at T0+600, back at T0+900: same session id, running, `activeSec` 600 at the resume. Leave at T0+600, tick at T0+901: saved, `endReason "left"`, `endedAt T0+600`.
  - Leave, sell for gold and pay a repair: income unchanged, cost added.
  - Reload while `left`: at +200 s still paused; at +301 s finished at `leftAt`. Logout while `left`: `endedAt == leftAt`.
  - `raid` unticked, automatic world session open, enter a raid: the session runs on.
- [ ] Red, build, green.
- [ ] Rewrite the "never starts one by itself" comments (`FarmOffer.lua:10-12`) and `docs/farm.md:104-108`: spec R4 replaced that rule for players who turn this on.
- [ ] Add a `## Fixed by design` section at the end of `docs/settings-panel.md` (this repo has none; copy the column layout of `../KickCD/docs/settings-panel.md`): "How long you can be out of an instance before its automatic session ends | `core/Constants.lua` `C.FARM.LEAVE_GRACE` | 5 minutes | Covers a corpse run or a repair trip. The clock is stopped meanwhile, so a wrong value costs nothing and Resume overrides it. | A player asks for a longer one. | 2026-12-28, LH#61".
- [ ] Smoke rows:
  - `**FARM-77. An instance starts one without asking (LH#61).** Client: both. Auto start and Start in instances without asking on, no session open. Enter a dungeon → about 2 seconds later a session starts and no question shows. With a session you started yourself open → the question shows as before. Fail: both, or neither. Result:`
  - `**FARM-78. Leaving and coming back (LH#61).** Client: both. In that session, leave the dungeon → the panel reads Paused: left the instance. Return within 5 minutes → it runs again. Leave and stay out 6 minutes → it ends, dated from when you left. Fail: a new session on return. Result:`
- [ ] Gate. Commit `LH-23: instances start farm sessions without asking and pause when you leave`.

(call) After an automatic instance session ends while you are still inside, loot does not start another; the next settled read (a new area or re-entry) does.

---

### LH-24: Ending: 15 idle minutes, zone split, shortest kept, quiet after Stop

**Files:** Modify `modules/Farm.lua` (`IdleTick`, `OnGain`, `CountWindow`, `OnFishingCatch`, `finishMine`, `FinishVerb`, `Restore`), `modules/FarmAuto.lua`. Test: `tests/test_farm_auto.lua`.

**Interfaces**

Consumes: `R.IdleEnd`, `R.Keeps`, `R.Splits`, `R.PlaceKey`, `C.FARM.IDLE_TICK` (30 s).

Produces:

```lua
FA:Stop()                      -- discard the open automatic session and go quiet here
FA:Quiet() -> key | nil        -- the character's autoQuiet
finishMine(self, mine, reason, at, keepUp) -> saved | nil   -- keepUp: skip Reconcile, a new session follows
```

**Behavior**

- **Idle end.** `IdleTick` first settles a `left` session by LH-23's rule and asks nothing else of it, so an End after idle below 5 minutes cannot cut the return time short. For any other automatic session it asks `R.IdleEnd`, out of combat only; in combat the next tick asks again. It finishes with `("idle", at)` and sets `endMin`.
- **Split.** Before a loot of a ticked kind is counted (a gain, a loot window with slots, or a catch), read `Compat.Zone()`. If `R.Splits`, finish the old session (`"zone"`, at `lastGainAt`, `keepUp`), then `StartAuto{ kind="loot", from="zone", at=now, zone=... }`, then count the loot in the new one. Every counted loot sets `lootZone`. Announce `"split"` only.
- **Keep.** `finishMine` drops a session `R.Keeps` refuses, exactly as an empty one is dropped: debug line, no chat about the drop. The reason `"stale"` and `"logout"` follow the same rule; `finishStale` then prints nothing, since its "nothing was gained" would be untrue.
- **Quiet.** Stop, and a finish by hand while `auto.enabled`, set `autoQuiet` to the current place key. While it matches the current place, neither loot nor an instance starts anything. It clears on the settled read in another place and on a start by hand.
- **Stop** says: `farm session discarded. Automatic start is quiet until you change zone.`
- Finish by hand opens the summary as today. An automatic end never does.

**Steps**

- [ ] Tests:
  - Idle, calling `F:IdleTick(at)` by hand: last gain T0+400: open at T0+1290, finished at T0+1300 with `endedAt T0+400`, `endReason "idle"`, `endMin 15`. `endIdle = 0`: open at T0+9000. In combat at T0+1300: open; out of combat at T0+1330: finished, still `endedAt T0+400`. A session paused `left` with `endIdle = 1`: open 2 minutes after leaving, ended as `left` past 5.
  - Split: 6 active minutes in Felwood, last gain T0+360, travel through Moonglade (no loot): still one session. Loot in Winterspring at T0+500: the old one saved with `endedAt T0+360`, the new one `startedAt T0+500`, `autoFrom "zone"`, and the loot in the new one only. Once through a window then its lines, and once through lines alone; each gives one split.
  - `split = false`: one session, two zones.
  - Keep: 4 min 59 s in the world: not saved, `nextId` still moved on. 5:00: saved. An instance session of 40 s with one gain: saved.
  - The player's session: 10 idle hours, a zone change, 1 minute long: never ended, split or dropped. The same for an automatic one after a pause and resume by hand.
  - Quiet: `FA:Stop()` in Felwood, then three loots: nothing. Settled read in Winterspring, three loots: starts. Survives a reload (read from the store). Another character is unaffected.
  - Cap: `farmKeep = 3` with two automatic and one player session, finish another: the oldest automatic is gone.
- [ ] Red, build, green.
- [ ] Docs: `docs/farm.md` gets "How an automatic session ends"; `docs/schema.md` gets `autoQuiet`.
- [ ] Smoke rows:
  - `**FARM-79. It ends when you stop (LH#61).** Client: both. Set End after idle to 1 and Shortest kept to 0. Let a session start, then stand still → within about 90 seconds it ends, and its length stops at your last loot. Put both settings back. Fail: the idle minute is in the total. Result:`
  - `**FARM-80. A new zone splits it (LH#61).** Client: both. During an automatic session of 5 minutes or more, travel to another zone → nothing happens until you loot there. Loot → the old session is saved and a new one holds that loot. Fail: a split on travel alone. Result:`
  - `**FARM-81. Finish keeps it quiet (LH#61).** Client: both. Finish an automatic session by hand, then loot three more in the same zone → nothing starts. Change zone and loot three → one starts. Fail: a start in the first zone. Result:`
- [ ] Gate. Commit `LH-24: automatic farm sessions end when idle, split by zone and stay quiet after Stop`.

(call) If a player has 100 sessions of their own saved, a new automatic one is the only automatic session in the list, so the trim removes it at once. Print one line per login: `automatic farm session not saved: your list is full of sessions you started. Raise Sessions kept per character to keep more.`

---

### LH-25: The notice (Stop, Open panel) and the chat line with its link

Build after LH-24: Stop, the split line and the end line need it.

**Files:**
- Create `core/ToastSetup.lua` (TOC beside `core\FeedSetup.lua`, line 123), `modules/FarmAutoNotice.lua` (after `modules\FarmAuto.lua`).
- Modify `modules/FarmAuto.lua` (`FA:Announce`), `modules/FarmPanel.lua` (`SetTestMode` 880), `core/Compat.lua`, `core/SimSeam.lua:63-94`, `core/LifecycleSetup.lua` (after the FarmOffer steps), `.luacheckrc`, `tests/wow_mock.lua`.
- Test: create `tests/test_farm_auto_notice.lua`; `tests/test_surface_parity.lua:268` (stub parity), `tests/test_sim_seam.lua`.

**Interfaces**

Consumes: `LibKa0s-Toast-1.0` (vendored, minor 6), `B.MakeFlatButton(parent, text, width, height, onClick, opts)`, `FA:Stop()`, `FarmPanel:Show()`, `FarmDetails:OpenSummary(ref)`, `FarmDetails.Resolve(ref)`.

Produces:

```lua
NS.NewToast(descriptor) -> toast                 -- copy ../DropWatcher/core/ToastSetup.lua, stub included
Compat.AddOnLinkType() -> "addon" | nil
FN:Show(s, info) ; FN:Remove(s) ; FN:SetTestMode(on)
FN.Link(s, store) -> string | nil                -- the bracketed chat link
FN.OpenLink(link) -> "panel" | "summary" | "gone" | nil   -- nil: not our link
FN:Enable() ; FN:Disable()
```

**The chat link**

- Type: the client's own addon hyperlink, `|Haddon:LootHistory:farm:<live|sim>:<id>:<startedAt>|h[Open farm session]|h`. This is the pattern WhatGroup ships (`../WhatGroup/core/Compat.lua:226-243`, `../WhatGroup/core/WhatGroup.lua:433-461`). Copy it.
- `Compat.AddOnLinkType()` answers `LinkTypes.AddOn` only when `EventRegistry.RegisterCallback` exists too. With nil, the line prints without a link. Do not hook `SetItemRef`: WhatGroup tried that with a custom type and the click did nothing in game.
- Click: `EventRegistry:RegisterCallback("SetItemRef", function(_, link) FN.OpenLink(link) end, FN)`. Blizzard's handler raises that event for addon links and treats the click as handled. We replace no Blizzard function, call nothing protected and show only our own frames, so the click is safe in combat and causes no taint.
- Match by plain prefix `addon:LootHistory:farm:`, colon included. Any other link returns nil and is left alone.
- Register when the first link is printed. Drop at stand-down. Register again at stand-up if one was printed this session.
- `startedAt` is in the link because ids repeat across characters. The lookup needs this character's session with both the id and that start.
- Opening: the open session → `FarmPanel:Show()` (never a toggle). A saved one → `FarmDetails:OpenSummary({ store=, char=NS.Util.PlayerKey(), id= })`. Neither → `that farm session was not kept, or has been deleted.`

**Chat lines** (when `auto.chat`):

```
farm session started in Felwood. [Open farm session]
new farm session in Winterspring. [Open farm session]
farm session ended after 15 idle minutes: 42 min, <coins>. [Open farm session]
farm session ended, you left the instance: 42 min, <coins>. [Open farm session]
```

The value is the finish line's own: net or gross by `hudBasis`. A dropped session prints nothing. When entering an instance ends one, only the start line prints.

**The notice**

- One card, 380 x 76, padding 10, icon `timer` 40 px. Lines: `Farm session started`; the zone or instance name; `3 loots in 2 minutes`, or the kind's name (`Dungeon`). Under a minute it reads `3 loots in 40 seconds`; one loot reads `1 loot`.
- Buttons 84 x 22 at the right, **Open panel** over **Stop**, their right edge 24 px in. The library always draws its close mark top right (`libs/LibKa0s/Toast.lua:365-380`); the mockup omits it. Closing the card keeps the session.
- `duration` is a getter on `auto.noticeSec`; hover holds it. `sound` is a getter on `auto.sound`, the library's default sound.
- Key: the session id. `FN:Remove(s)` runs when it ends, splits or becomes the player's. A split shows no notice.
- Place: top center, 75% up the screen, as the offer. Pass it through `getPosition`, since the library's `defaultPosition` is a fixed table and cannot follow the screen's height. A drag saves `settings.farm.auto.point`; dragging works only in farm test mode, where `Preview` shows a sample tagged **TEST**. The profile reset clears the point.

**Steps**

- [ ] Plant `LinkTypes = { AddOn = "addon" }` in `tests/wow_mock.lua`. The kit already has `EventRegistry` with `TriggerEvent`. Add both globals to `.luacheckrc` `read_globals`.
- [ ] Tests:
  - `FN.Link` for session 7 started at T0, store live, contains `|Haddon:LootHistory:farm:live:7:1795000000|h[Open farm session]|h`.
  - `EventRegistry:TriggerEvent("SetItemRef", link)`: open session → panel shown, and still shown after a second click; saved → summary on id 7; right id with a wrong start → the "not kept" line; `addon:LootHistoryX:farm:...` and `item:2589` → nil, nothing shown.
  - No callback before the first printed link; none after disable; back after enable. `LinkTypes = nil`: the line has no `|H` and nothing is registered.
  - `notice`, `chat`, `sound`, `panel` each off and on alone: exactly that output changes.
  - Stop: the session is gone, `FA:Quiet()` set, the card removed. Open panel: panel shown, card removed, session untouched. The library's close: session untouched.
  - Split: 0 new cards, 1 chat line. Feature off from login: `NS.NewToast` built no frame (`toast:Stats().built == false`).
  - Stub parity: every member the module calls exists on the stub.
- [ ] Red, build, green.
- [ ] Docs: `docs/frame-layering.md` (the notice, at the library's HIGH default), `docs/disabled-state.md`, `docs/compat-layer.md`, `docs/schema.md` (`auto.point`, named non-setting state).
- [ ] Fixed by design row: "Sound of the farm notice | `modules/FarmAutoNotice.lua` | the library's default | It has an on and off switch; one short cue needs no picker. | A player asks to choose it. | 2026-12-28, LH#61".
- [ ] Smoke rows:
  - `**FARM-82. The notice (LH#61).** Client: both. Let a session start → a card shows the zone and the loots, for 8 seconds. Hover it → it stays. Open panel → the farm panel opens. In another session press Stop → the session is gone, chat says so, and looting here starts no new one. Fail: buttons under the close mark. Result:`
  - `**FARM-83. The chat link (LH#61).** Client: both; WoW Forever matters most, no Ka0s addon has used this link there yet. Click [Open farm session] on a start line → the panel opens, also in combat. After the session is saved, click it again → its summary opens. Click an item link → the normal item tooltip. Fail: nothing happens, or a Lua error. Result:`
  - `**FARM-84. Moving the notice (LH#61).** Client: both. /lh farm test → a sample notice tagged TEST. Drag it, end test mode, let a session start → the notice shows there. Fail: it can be dragged outside test mode. Result:`
- [ ] Gate. Commit `LH-25: notice and chat link for automatic farm sessions`.

---

### LH-26: Automatic mark in lists, hover, summary, details, export

**Files:** Modify `modules/FarmAutoRules.lua`, `modules/FarmTab.lua` (`COLUMNS` 154-173, export 180-214, `RowTip` 297-315, `TAB_WIDTHS` 369), `modules/FarmSessions.lua:35-37`, `modules/FarmDetails.lua` (`MetaLines` 1180, `SummaryModel` 1281), `modules/FarmHud.lua` (`SetMeta` 334). Test: `tests/test_farm_auto_rules.lua`, `tests/test_farm_tab.lua`, `tests/test_farm_sessions.lua`, `tests/test_farm_details.lua:707`.

**Interfaces**

Produces: `R.StartedText(s) -> string | nil`, `R.EndedText(s) -> string | nil` (nil for a player's session), and `FT.DateCell(s) -> string`. Export key `"started"`, column **Started**, values `Automatic` / `By you`.

**The words**

| Case | Text |
|---|---|
| `auto "loot"` | `Automatically, 3 loots in 2 min` (under a minute: `in 40 sec`) |
| `autoFrom "zone"` | `Automatically, first loot in a new zone` |
| `auto "instance"` | `Automatically, on entering` |
| `idle` | `15 idle minutes` (`endMin`) |
| `left` / `zone` / `instance` | `You left the instance` / `You looted in a new zone` / `You entered an instance` |
| `manual` / `logout` / `stale` | `By you` / `You logged out` / `Left open, closed later` |

**Steps**

- [ ] Test every row of the table, plus nil for a session with no `auto`.
- [ ] Test the cell: an automatic session's date cell starts with the `timer` icon markup in `text.muted`, at 10 px; a player's equals today's text. Sorting by date is unchanged. An `owned` session keeps its mark.
- [ ] Test the hover: `Started: ...` and `Ended: ...` are the last two lines for an automatic session; a player's hover is byte-equal to before.
- [ ] Test the export: `EXPORT_KEYS` ends with `"started"`; the header and both values.
- [ ] Test the summary and Details: the first meta line ends ` · Automatic`, and hovering it gives both texts (`hud:SetMeta(lines, tip)` in `modules/FarmHud.lua:334`, a new optional second argument). The existing :721 text is unchanged for a player's session.
- [ ] Red, build, green. Widen the date column by 14 px (tab 60 → 74, docked list 52 → 66) and take it from the zone column.
- [ ] Hold `modules/FarmDetails.lua` at or under its current length: append the word by one call to a helper in `FarmAutoRules.lua`, on an existing line. If that does not fit, first move `charName`, `colorByte`, `hued`, `zonesBySeconds` and `MetaLines` (1150-1194) to `modules/FarmDetailsMeta.lua`, as its own `LH-26: ` commit with no behavior change.
- [ ] Docs: `docs/browser.md` (Farm columns), `docs/farm.md`.
- [ ] Smoke row `**FARM-85. Telling them apart (LH#61).** Client: both. Farm tab with one automatic and one hand-started session → a small muted timer stands before the automatic one's date, in the tab and in the panel's Sessions list. Hover → how it started and why it ended. Open its summary → Automatic after the times. Export → a Started column. Fail: a clipped date or a mark on your own session. Result:`
- [ ] Gate. Commit `LH-26: automatic farm sessions carry a mark`.

---

### LH-27: Farm auto in test and sim mode, perf scenario, docs, README

**Files:** Modify `modules/FarmTestData.lua:261-279`, `modules/SimScenario.lua` (`STEPS.farm` 541-566, `OPS` 168), `tests/test_sim_e2e.lua:113, 311-333`, `tests/perf.lua` (scenario 8 at 269, `BYTE_CEILING` ~44, scan pins ~48), `docs/performance.md:92`, `README.md:104-108`, and the docs below.

**Interfaces**

Consumes: `FA:Feed(g, now)`, `Farm:IdleTick(now)`. Produces: sim ops `farmAutoStart`, `farmAutoEnd`; perf scenario `farmAuto`.

The simulator blocks automatic starts (LH-22), so the scenario drives the core itself. `FA.simOpts`, set only by these ops and cleared when the simulation stops, holds the shipped defaults with `enabled = true` and `shortest = 0`. While it is set, `FA:Feed` works on the simulated store. The player's own settings are not read or written.

**Steps**

- [ ] Test data: sample session 2 gets `auto "loot"`, `autoN 3`, `autoSec 120`, `endReason "idle"`, `endMin 15`; session 4 gets `auto "instance"`, `endReason "left"`. Set them after the seeded values, so no random draw moves. The existing "two builds are equal" case stays, plus one asserting exactly those two are marked.
- [ ] Scenario: append `Farm: automatic start` (three kill loots 60 s apart) and `Farm: automatic end` (tick 15 minutes later) after `Farm: finish`. Expect two sessions; the second has `auto "loot"`, three loots, `endReason "idle"`. Point the older expectations at `mine.sessions[1]` instead of the last one.
- [ ] Pin again: the saved `db.global.farm` is byte-identical after the run, and three loots delivered in a simulation outside this step start nothing.
- [ ] Perf: scenario `farmAuto` feeds 1,000 watched gains, 5 a second, kinds unticked so none starts. The buffer never passes 200. Set its byte ceiling from the first measured run plus 20%. Add a feature-off variant that must allocate 0 bytes. Update the row count in `docs/performance.md`.
- [ ] Budgets: a start that replays 200 events is one 5 ms step. If the measured run is over, replay in slices through the stepped helper the stats scan uses, and hold new gains in the buffer until the last slice.
- [ ] Docs: `docs/farm.md` (one section, "Automatic sessions": start, instances, ending, quiet, what is not counted), `settings-panel.md`, `schema.md`, `message-bus.md`, `combat-path-sweep.md:198-220`, `disabled-state.md`, `simulator.md`, `module-map.md`, `testing.md`, `test-cases.md`, and the pending sign-off paragraph at the end of `smoke-tests.md`.
- [ ] README, Usage > Farm mode, add: "Farm sessions can also start on their own. Turn on Start farm sessions automatically in Settings > Farm > Auto start: a session begins after a few loots, with those loots included, and ends when you have been idle for a while. It can start in dungeons and other instances without asking, and it begins a new session when you loot in a new zone. A small mark in the lists shows which sessions started this way." Check the word budget with `/dev-copilot:wow-readme check`.
- [ ] Smoke row `**FARM-86. Test and sim mode (LH#61).** Client: both. /lh test farm → two sample sessions carry the mark. /lh sim start, run Farm → a session starts by itself, then ends as idle; /lh sim stop → your own sessions are unchanged. Fail: a simulated session in your list. Result:`
- [ ] Gate. Commit `LH-27: automatic farm sessions in test and sim mode, perf and docs`.

---

## Choices a player would notice

1. Turning the feature off mid-session keeps that session, as the player's own.
2. Pausing or resuming an automatic session by hand makes it yours: it no longer ends, splits or drops by itself.
3. Finishing one by hand keeps it however short, and keeps the zone quiet, as Stop does.
4. A world session too short to keep vanishes without a chat line.
5. With 100 sessions of your own saved, automatic ones cannot be kept; one line per login says so.
6. After an instance session ends while you are inside, loot does not start another.
7. The notice has a close mark the mockup does not show.
8. Kills looted before a session started show no XP in the Kills tab.
