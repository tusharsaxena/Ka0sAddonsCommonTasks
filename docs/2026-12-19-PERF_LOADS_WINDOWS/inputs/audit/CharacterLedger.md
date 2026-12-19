# CharacterLedger: perf audit (PL-AUD-CharacterLedger)

Read-only audit of `../CharacterLedger` at `3a74786` (master, release 2.1.0). The TOC has `## Interface: 16001`,
so the addon is Forever-only and every run used `KA0S_KIT_CLIENT=forever`. Nothing in the repo was changed.

Timings come from two runs, both through `ka0s-bounded`:
- the addon's own `tests/perf.lua`;
- a scratch harness, `/tmp/claude-1000/s/762094523420/scratchpad/audit-CharacterLedger/bench.lua`. It loads
  the addon the way `tests/perf.lua` does: the kit loader, `tests/wow_mock.lua`, then the real `OnInitialize`
  and `OnEnable`. Optional environment variables: `TESTMODE=1` for the sample data, `LOGN=<n>` for the Journal
  log size.

The machine was loaded and repeat runs varied by up to 1.7x, so the harness ms are for orientation only.
Mock ms cover the Lua path plus mock frame tables. The real client adds C-side layout, texture and font work,
so treat the in-client cost as the same order of magnitude. "Measured" below means measured on the mock.

## Summary

- **Eight surfaces of its own:**
  - six family windows: Professions, Skills, Character Stats, Currencies, Reputations and Statistics, all built
    by one factory, `modules/Window.lua:100`;
  - the Journal, with Log and Alts tabs and ten Alts chips;
  - the trainer popup.

  There are also detached block frames and merged groups, the LDB tooltip drawn as a panel ("window" style,
  `modules/BrokerPanel.lua`) and `/cl probe`. The debug console, perf panel, sim panel and skin picker belong to
  LibKa0s.
- **No LoadOnDemand dependency, no ForeverDB and no QuestieDB.** `tests/test_no_foreverdb.lua` guards this,
  and `core/Database.lua:157` records that ForeverDB was dropped. The embedded data is small: `defaults/*.lua`
  totals about 170 KB, and the largest file is `Trainers_Forever.lua` at 34 KB.
- **No search box** of any kind, and so no clear control (#148: nothing to do).
- **`tests/perf.lua` exists.** It times render passes and data reads, but no window's first open, no
  transition and no fold.
- **Over budget: the Statistics window once many categories are unfolded.**
  - The window lays **every** row of every docked block. Its pool reuses frames but never virtualises.
  - The cold "unfold all" for about 1000 rows measured **474–563 ms**.
  - A full relayout measured **96–120 ms**, and one category fold **about 95 ms**.
  - A same-shape repaint on every `STATISTICS_UPDATED` or skill event while it shows measured **20–36 ms**.
  - The default is folded (`modules/Tree.lua:30`), so only players who unfold much pay this.
- **Borderline:**
  - the `LAYOUT_CHANGED` fan-out: any fold, collapse or dock re-lays every shown window and detached frame.
    It measured 16 ms with six sample-data windows shown;
  - the Journal's first switch to Alts, 17–21 ms;
  - turning test mode on, which opens a window and the Journal in one frame, 20 ms.

## Windows and transitions

| # | Surface / transition | What it builds, loads or scans | Pooled / virtualised? | Repeated per open? | Evidence |
|---|---|---|---|---|---|
| W1 | **Family window, first open** (×6, `/cl`, key binding, launcher) | `build()`: frame, chrome (Shell, title, fold, title marks, test and sim strips), footer or legend, the scroll body with two column hosts, a header pool and a row pool. Then `W.Render`: `NS.Blocks.Data()` builds **every provider's model** (`Blocks.lua:341-357`); `plan()` runs `EntriesFrom` (provider rows, filter, sort) per docked block, builds a signature string over every row key, then `layOut` | Rows pooled (`Rows.lua:647-652`), **not virtualised**: one frame per row | build once; the render repeats | `Window.lua:539-571, 588-603, 712-727, 879-918` |
| W2 | Family window re-open (hide then show) | `lastSig = nil`, so a **full layout**: release every header and row, re-acquire, `SetSkill`/`SetTree`/`SetStat` per row, `SecureOverlay:Sync` | as W1 | **yes**, a full re-lay every show | `Window.lua:978-985` |
| W3 | Repaint, same row set (`SKILLS_UPDATED`, `STATS_UPDATED`, tree families' messages, `repaint`) | `plan()` in full again, `sig == lastSig`, then `RefreshValues` over **every** pooled row through a fresh `Blocks.Lookup` index | n/a | per event while shown | `Window.lua:896-900, 864-876`, `Blocks.lua:847-863, 948-956` |
| W4 | **Fold or collapse** (block chevron, tree node, Expand/Collapse all, detach/dock) | `LAYOUT_CHANGED` → `relayout()` → `MainWindow.Refresh(true)` = `Windows.RefreshAll(true)`: a **full layout of every shown family window**, plus `Detached.Refresh()` | n/a | per click | `Blocks.lua:927-940`, `MainWindow.lua:19`, `Window.lua:1044-1047, 1105-1107`, `Tree.lua:95-102` |
| W5 | **Statistics unfold** (tree node or Expand all) | Inside the render: `SD:Open` reads each newly unfolded category (`GetStatistic` and `GetAchievementInfo` per row), then lays its rows. The first ever use builds the category tree (`SD:Use`) | not virtualised | reads cached until stale | `StatisticsData.lua:254-319` |
| W6 | Window fold (minimise) and expand | Folded: the title only. Expand: `lastSig = nil`, then a full layout | n/a | per expand | `Window.lua:434-447, 884-891` |
| W7 | Grip drag | `W.Relayout`: columns and width only, at most once a frame; one full redraw on release | n/a | per frame of the drag (cheap) | `Window.lua:924-931` |
| W8 | `ShowAndScrollTo` (broker crafting row) | May expand a block (W4), then show (W2) and render again | n/a | per click | `Window.lua:1026-1041` |
| J1 | **Journal first open** | Builds the chrome, two tabs, **both** panels (`buildLog`, and `buildAlts` with 10 chips and 12 column heads), then `J.Render` | Log and Alts rows pooled **and virtualised** (only `state.logRows` / `state.altRows` bound) | build once | `Journal.lua:1287-1321` (build), `1114-1130` |
| J2 | Log render (open, wheel or scrollbar tick, range picker, column filter, any `SKILLS/REPS/CURRENCIES_UPDATED` or `LAYOUT_CHANGED` while shown) | `SL:Since(from)` copies the log, `JF.Apply` filters it, the visible rows are bound, and `renderSide` → `J.EtaRows` runs `log:ETA(key)` per key, each re-walking the log | visible rows only | **the whole log re-filtered on every wheel tick** | `Journal.lua:408-427, 430-447, 684-691`, `SessionLog.lua:147-158` |
| J3 | **Tab switch Log ⇄ Alts** | `J.SelectTab`, then `J.Render`. The first Alts render creates `altRows` rows of **`MAX_COLS` = 12 cells each** (frame, hit frame, mini bar, text), though 5 columns show | pooled, visible rows only | cells once; render each switch | `Journal.lua:89, 915-924, 1017-1044` |
| J4 | Alts chip (10 filters) | `J.AltRows`: `skillRows` walks every character's skills **and the whole `SkillCatalog` per character** (`CanLearn`), then sorts | n/a | per chip, wheel tick and refresh | `Journal.lua:710-776` |
| T1 | Trainer popup open | Frame build, trainer list, distance sort, cards from a pool; a 1 s ticker re-measures distances while shown | cards pooled | list per open | `TrainerPopup.lua:760-790, 727-740, 714` |
| B1 | LDB hover, window style | `P.Fill` on every hover: `Skin.Shell`, title, strips, then the pins and every shown block through `Blocks.LayRows` (the same unvirtualised path as W1, with the tooltip's own folds) | pooled, not virtualised | **every hover** | `BrokerPanel.lua:376-394, 268-320`, `Broker.lua:605` |
| D1 | Detached block frame or merged group | `D.Render`: release, then lay that block's rows; re-run by every `LAYOUT_CHANGED` | pooled | per refresh | `Detached.lua:481-500, 553-566` |
| P1 | `/cl probe` | Prints probe sections; no window | n/a | per call | `modules/Probe.lua:186` |
| S1 | Settings pages (Bars, Layout, Rows and others) | Schema-composed LibKa0s pages. `barsPageRender` allocates **1.46 MB a pass** | library | per dirty show | `tests/perf.lua:107-113` |

## Large loads

| Load | Size / cost | Trigger | In combat? | Evidence |
|---|---|---|---|---|
| LoadOnDemand addons | **none**: no `LoadAddOn`, and no ForeverDB, `ForeverDB_Full`, `ForeverDB_Locales` or QuestieDB | n/a | n/a | grep over `core`, `modules` and `settings`; `tests/test_no_foreverdb.lua` |
| Embedded data (`defaults/`) | 15 files, ~170 KB in all: Trainers_Forever 34 KB, Profile 29 KB, TrainerProvenance 22 KB, Preview 15 KB, Specializations 13 KB, StatMeaning 11 KB, SkillCatalog 10 KB, the rest < 10 KB | TOC load (loading screen) | no | `ls -la defaults` |
| Addon parse (mock, plain Lua) | 58–90 ms for the addon's files, 92–164 ms for vendored LibKa0s (**measured**, loaded machine) | login loading screen | no | bench |
| `OnInitialize` / `OnEnable` | 2.7–6 ms / 0.1 ms (**measured**) | login | no | `core/CharacterLedger.lua:210-217` |
| Reputation and currency full reads | `RD:Read` / `CD:Read`: an expand-read-restore of the character panel's lists (`SharedList`). 0.29 ms (**measured**, `repRead` / `currencyRead`). Debounced | `PLAYER_ENTERING_WORLD` (`RD:Request(true)`) | refused in combat, re-run on `PLAYER_REGEN_ENABLED` | `RepData.lua:250-270`, `CurrencyData.lua:276` |
| Statistics category tree | `SD:Use`: the whole category tree, and the pinned rows' categories | PEW only when a statistic is pinned; otherwise the first Statistics show | can (render) | `StatisticsData.lua:254-271, 410-413` |
| Statistics rows (1000-row fixture) | `statisticsFullRead` **3.9 ms**, 2085 API calls, 245 KB; `statisticsRefresh` **3.2 ms**, 1069 API calls (**measured**, `tests/perf.lua`) | an unfold or Expand all; `CRITERIA_UPDATE` debounced while shown | yes | `tests/perf.lua:76-97` |
| Alts snapshot | `A:Snapshot`: this character's skills, stats, reputations, currencies and specializations into `db.global.characters`; debounced 2 s | skill passes | yes (cheap) | `Alts.lua:20, 144-159` |
| Session log | up to `journal.keep` (50–2000, default 500) skill-ups **plus as many** rep and currency changes per character | Journal render (J2) | yes | `SessionLog.lua:18-24, 46-60`, `settings/Journal.lua:24-25` |
| `bonusRefresh` | **4.67 ms worst** in game (3 calls, `docs/perf-analysis/20261210-122441`); 0.06 ms offline | gear and aura events | yes | `docs/perf-analysis/20261210-122441/ANALYSIS.md:29,77` |

SavedVariables: `CharacterLedgerDB`, holding the profile, `char.log`, `char.fold` and `global.characters`, and
`CharacterLedgerPerfDB`. Nothing walks them at login beyond AceDB. The Alts list is sorted on each Journal Alts
render (`Alts.lua:162-176`).

## Search boxes

**None.** No `lib.SearchBox`, no `SearchBoxTemplate` and no hand-rolled EditBox used for search. The only
EditBox is the broker's "Custom text" template field on a settings page (`settings/OptionsSetup.lua:81,134`),
which is not a search. The Journal's column filters are context menus (`Journal.lua:579-652`). No own clear
control exists, so #148 needs nothing here beyond the re-vendor.

## Perf coverage (`tests/perf.lua`, 203 lines)

Present. It exits 0. The relevant lines from this run (mock ms):

```
windowRenderOff  1000  0.11537 ms  18.0 api  8840 B     (Professions, same-sig render, empty mock data)
detachedRender   1000  0.05536 ms
statisticsFullRead 50  3.89642 ms 2085.0 api 245155 B   (data read only, no rows laid)
statisticsRefresh  50  3.15250 ms 1069.0 api 154708 B
barsPageRender     50  2.84190 ms   16.0 api 1456456 B
barsDetachedTabRender 50 3.43122 ms 14.0 api 1540431 B
```

**Covered:**
- a same-signature render of the Professions window with empty mock data, so no rows are laid;
- one detached block's render;
- the data reads (skill, stat, bonus, reputation, currency and Statistics);
- the schema and the Bars settings page.

**Not covered:**
- any window's first open;
- re-open;
- a full layout with rows;
- the Statistics window laying rows at scale;
- a fold, collapse or Expand all, and the `LAYOUT_CHANGED` fan-out;
- the Journal: open, the Log and Alts tabs, chips, scroll, a large log;
- the trainer popup;
- the LDB panel hover;
- test mode on.

## Over budget (ranked)

Budgets: first open ≤ 50 ms; a transition or later frame ≤ 16 ms; one step ≤ 5 ms. M = measured on the mock;
E = estimated.

| Rank | Row | Cost | Budget | M/E | Fix (see Fix list) |
|---|---|---|---|---|---|
| 1 | **Statistics: unfold all / Expand all, cold** (40 categories, 1040 rows) | **474–563 ms**, 103 MB alloc (mock frames); in client est. 150–300 ms | 16 | M | F1, F2 |
| 2 | **Statistics: fold or unfold one category** with ~1000 rows open | **~95 ms** a toggle (189–196 ms per two); the fan-out re-lays every shown window | 16 | M | F1, F3 |
| 3 | **Statistics: full relayout** (re-open, skin switch, any `LAYOUT_CHANGED`) at 1040 rows | **96–120 ms**, 2.8 MB | 16 (50 on re-open) | M | F1, F4 |
| 4 | **Statistics: same-shape repaint** (`STATISTICS_UPDATED`, a skill or stat event while shown) at 1040 rows | **20–36 ms**, 2.7 MB a pass | 16 | M | F1, F4 |
| 5 | `LAYOUT_CHANGED` fan-out with the six windows shown (sample data, ~70 rows) | **~16 ms** (15.8–16.1) | 16 | M | F3 |
| 6 | Journal: first switch to Alts | **17–21 ms**, 4.2 MB (13 rows × 12 cells built) | 16 | M | F5 |
| 7 | Test mode on: opens the Professions window, the Journal, toasts and the arrow in one frame | **19.6 ms** mock; in client est. 20–45 ms | 50 | M/E | F6 |
| 8 | Family window first open with many rows (Character Stats, 29 sample rows) | 19 ms mock (~0.6 ms a row cold); Reputations with ~80 factions expanded est. ~50 ms | 50 | M/E | F1, F7 |
| 9 | Journal Log render (every wheel tick) with keep = 2000 (4000 entries) | 7.9 ms, 286 KB a tick (1.5 ms at 500) | 16 | M | F8 |
| 10 | LDB panel hover (window style) on a feed with many unfolded rows | same unvirtualised `LayRows` per hover, so as rows 3–4 at scale | 16 | E | F1, F9 |

**Within budget (measured):**
- family window re-open, 0.7–4.9 ms with sample data;
- same-sig render, 0.4–1.8 ms;
- the Journal: first open 12.5–20 ms, chip switch 0.9–1.6 ms, tab switch 2.5–9 ms, re-open 1.2 ms;
- the trainer popup: first open 10–13 ms, re-open 0.5 ms;
- `/cl probe`, 1.2–1.9 ms;
- broker hover with the mock's empty data, 0.15–0.56 ms.

## Fix list

- **F1: visible-rows virtualisation of the family window body.** Lay only the rows in the scroll viewport
  plus a margin; keep row tops from the plan, and acquire and bind on scroll. Rows are fixed-height per style,
  so the plan already knows every `layY` (`Blocks.lua:822-841`, `Window.lua:705-727`). At the least, do it for
  tree blocks (Statistics, Reputations). This also fixes B1, since `BrokerPanel` shares `LayRows`.
- **F2: stepped Statistics unfold.** Expand all and a deep unfold read categories through `lib.Stepper`
  (≤ 5 ms a step, combat-paused), show a loading row under the category until it is read, and lay rows as
  they arrive (partial data first). `SD:Open` reads every newly unfolded category in one frame today
  (`StatisticsData.lua:296-319`).
- **F3: scoped relayout.** A tree fold or block collapse re-lays only the window or detached frame that holds
  that block: a family-scoped message, or `Windows.ForBlock(id).Refresh(true)`. Today it is the global
  `LAYOUT_CHANGED` → `RefreshAll(true)` plus `Detached.Refresh` (`Blocks.lua:927-940`). Coalesce several
  writes into one pass on the next frame.
- **F4: cheap same-shape repaint.** Keep a model generation counter per provider. Skip `plan()` and the
  1000-key signature `table.concat` when no generation moved (only the values changed), and revalue only the
  bound (visible, after F1) rows. Reuse the `Blocks.Lookup` index across a pass instead of rebuilding it
  (`Blocks.lua:847-851`). Re-open (W2) should not force `lastSig = nil` when nothing changed while hidden: use
  a dirty flag set by the events while hidden.
- **F5: Journal Alts cells on demand.** Build `altCols` cells per row (5), not `MAX_COLS` (12), and grow
  them on a resize (`Journal.lua:915-924`). Optionally pre-warm the Alts panel in idle time after the
  Journal's first open.
- **F6: test mode on.** Spread the surfaces over frames: show the window now, then the Journal, toasts and
  arrow on the next frame (`core/CharacterLedger.lua:25-32`).
- **F7: first-open budget.** With F1, a first open lays only about one screen of rows. Add an `OpenTimer`
  (PL-LK-149) to `W.Show` and `J.Show` so `/cl debug` reports first-open and transition ms.
- **F8: Journal Log.** Cache the filtered list and the ETA rows per (range, filters, log length), so a wheel
  tick only re-binds. `J.EtaRows` calls `log:ETA(key)` per key, and each call re-walks the log
  (`Journal.lua:430-447`); compute every key's ETA in one pass.
- **F9: LDB panel hover.** Do not rebuild on a re-hover when nothing changed (dirty flag), and cap or
  virtualise the rows (F1).
- **Perf scenarios to add** (PL-R step 3), through the kit's budget helpers:
  - the first open of each family window with sample data;
  - re-open, and a full relayout;
  - a Statistics fold, an Expand all and a same-shape repaint at 1000 rows;
  - the `LAYOUT_CHANGED` fan-out with six windows shown;
  - the Journal: first open, Log ⇄ Alts, a chip, a wheel tick at keep = 2000;
  - the trainer popup's first open;
  - a broker hover per feed;
  - test mode on.
- **ForeverDB scheduler (PL-LK-150):** not applicable, since there is no consumer.
- **Search clear icon (PL-LK-148):** not applicable, since there is no search box.
