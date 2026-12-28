# 2026-12-28 issue batch: design spec

Status: mockups approved by the owner on 2026-12-28 with the changes in §1. **Nothing is built until the owner says go.**

- Mockups: <https://claude.ai/artifact/UVaHDXHHsWCAPtQuscWxHx> (private), rendered copies in `inputs/mockups/`.
- Research with `file:line` evidence: `inputs/recon/*.json`. Issue texts: `inputs/issues/`.
- Where this spec and a recon file disagree, **this spec wins**: the recon was written before the owner's rulings.

## 1. The owner's rulings

| # | Topic | Ruling |
|---|---|---|
| R1 | SM#19 | Shared LibKa0s index that rebuilds only when its source changed, **and** saved indexes between sessions. LibKa0s level, for any addon that indexes. |
| R2 | SM#12 | Do not build. Close with the counts. |
| R3 | SM#21 | Pull thin drops toward a typical rate **and** mark the figure rough. |
| R4 | LH#61 | Start after 3 loots in 5 minutes. Instances start without asking when automatic start is on. A notice (8 s, Stop and Open panel) and a chat line with a link that opens the farm session. End after 15 idle minutes. Split at every zone change. |
| R5 | LH#60 | Profit is the change in gold held; moves to alts or the warband sit on their own line. A tab in the main window. |
| R6 | DW#26 | New "Tradeable quest items" switch, on by default. |
| R7 | LK#144 | Visible changes allowed: one chance text; TradeCraft merges same-named nodes and knows more mining veins (mining only). |
| R8 | LK#167 | Build now, one value per addon profile, separate from Master scale. |
| R9 | LK#169 | Heatmap in every addon with an Insights tab that has data over time. MultiMeters has none and is left out. |
| R10 | Rollout | Re-vendor all 22 addons. |
| R11 | LK#174 | Out of scope (built by another session). |
| R12 | Mockup round, 2026-12-28 | Gold Summary gains **This year**. Gold leaves the **Timeline** and **History** tabs. Every amount shows **gold, silver and copper with coin icons**, never letters. New **gold insights**. **One Insights tab** with sub headers **History, Farm, Gold**. Everything else approved as drawn. |
| R13 | After R12, 2026-12-28 | **Gold stays in Timeline and Holdings.** It leaves the History tab only. This replaces that part of R12. |

## 2. Goals, non-goals, limits

**Goals.** Close LK#144, #167, #168, #169, #170, #171, SM#19, #20, #21, DW#26, LH#60, #61, and close SM#12 unbuilt.

**Non-goals.** Merging Bank Ledger into Loot History (LH#49). LK#174. A QuestieDB source. Quest-log state in the library.
Gold per zone or per hour. An allow or block list of zones for automatic farm sessions.

**It would be a failure if** automatic sessions started for anyone who did not switch them on; a player-started session were ever
ended, split or replaced by a rule; a momentary warband reading of zero showed as a huge loss; or an index answered from old data.

**Limits, for every item**
- One codebase for Retail and WoW Forever. On Forever there is no warband bank and no realm wording.
- Each repo's own `CLAUDE.md` gate: `lua tests/run.lua`, `~/.claude/dev-copilot/bin/ka0s-bounded luacheck .` at 0/0, files at most 1,500 lines, no function above CCN 15. Never run raw `lizard`.
- Test first. A behavior-preserving change gets a characterization test before the edit.
- Stepped work at 5 ms a step, 16 ms any frame, 50 ms first open, none in combat (performance-§13, §14). A hover never walks history and never loads ForeverDB_Full.
- Colors come from skin tokens. Every new threshold is a settings row with units, range, tooltip, default sentence and a smoke row, or a "Fixed by design" entry.
- No ForeverDB rows in fixtures or test mode; invented rows only. Sample characters only, never the owner's.
- Smoke Results stay blank: they are the owner's. No addon version bump, tag or release. No merge without the owner's go-ahead.

## 3. Approaches considered

| Topic | Considered | Chosen |
|---|---|---|
| Release shape | (a) one LibKa0s tag and one re-vendor sweep; (b) one tag per issue; (c) #167 on its own at the end | **(a).** #167 touches all 22 addons, and so does the sweep, so doing it later would mean sweeping twice. The standard's repo is free now, so #167 no longer has to wait. |
| Loot History sub headers | (a) child tabs that share one header tab; (b) one tab whose panes switch inside; (c) a second tab strip widget | **(a).** Child tabs keep their keys (`Insights`, `Farm Insights`), so saved views, `CurrentFilter` and `SelectTab` keep working with no migration. |
| Removing gold from History | (a) stop recording gold rows; (b) keep recording, leave them out of the History reads | **(b).** The gold record, the heatmap, "Keep history for" and All Data export need the rows. |
| Gold figures | (a) daily closes; (b) the stored in and out tallies | **(a).** The tallies on Retail hold very large false swings. |
| Thin drops | (a) leave out; (b) pull toward a typical rate; (c) mark only | **(b) + (c)**, by R3. |
| Farm auto counting | (a) loot windows; (b) gains in the same second | **(b).** Works with autoloot and with Forever's windowless catches. |

## 4. LibKa0s (one release)

The next minor after the newest tag at build time (v1.148.0 if nothing lands before it). Tagged **locally** at LK-REL; the tag is pushed only at the merge.

### 4.1 Small items
- **#170 kit.** `S.sanitize` puts `_ ` before a line-leading `while` or `for` whose header spans lines before its `do`. Any such header, not only `or (`. Line numbers do not move.
- **#169 heatmap.** New `ChartsHeatmap.lua` on the Charts major: `Ctx:renderHeatmap(pool, header, grid, y, w, pad) -> y, cells`. Better Who's **current** code, promoted: 9 steps, green to yellow to red, empty cells in the track color, legend, row and column tooltips. Weekday by hour in each consumer.
- **#171 marker.** Optional descriptor field `marker = function() return kind, text end`, kind `"test"`, `"sim"` or nil. The strip sits under the title bar of the export dialog and the copy window. The dialog re-reads it on Open, Refresh and each export; the copy window keeps the marker its text was made under. Absent means today's window exactly. The exported text gets no label.
- **#168 default sentence.** Composers stamp their rows; `tooltipBody` adds "Default: <value>." at hover from `row.default`, after the composer's words and before any tail the host added. Skip a row that already says "Default: ", has a nil or map default, or is a color swatch that does not start on the skin's color. Debug console says "Default: off."
- **#167 tool window scale.** Row **Tool window scale** on General > Window after the fade rows: 0.5 to 2, step 0.05, default 1, stored as `<base>.toolScale`, opt-in through `FadeRows{ toolScale = true }`. Applies to the debug console, copy, export, simulator, performance and icon browser windows and the skin picker. Windows open where they do today and keep their center on a live change. The Bank Ledger and Loot History export dialogs multiply it by Master scale. The standard's General > Window table gains the row (WS-01).

### 4.2 Indexing (SM#19)
- **`Stepper.Index:New{ name, sources, build, same?, extend?, announce?, host?, store? }`** in new `StepperIndex.lua`. Methods `Get`, `Step(budgetMs)`, `Ready`, `Finish`, `Status`, `Reset`. Rules: unchanged sources do no work; a source that changes mid-build restarts it; the old index answers until the new one is complete; no step in combat.
- **Recipes** and **ForeverDBCreatures** move onto it. When ForeverDB_Full arrives, `skins` and `vendors` are kept if its table equals the base's cell for cell (never because a version matched). `drops` is rebuilt whole with the tighter loop, kept only if the library's perf run confirms the gain. The origin answer ("full" or "base") stays what it is today and has its own test. No delta path for `drops`: it measured no faster, and the API page says so.
- **Saved indexes (R1).** `store` is a table the host supplies, through `ForeverDB.UseIndexStore(store)`. The standard allows it as one more SavedVariables table (WS-01). It holds **base** indexes only, never Full's `drops`. Key: ForeverDB's TOC version, `meta.hash` once loaded, and the builder's minor. Any mismatch, malformed or missing part discards the copy and builds as today. A saved index never answers before its key is checked.
- **Format.** LK-19D measures at least two formats (plain nested tables; packed strings decoded in 5 ms steps) for login parse time, decode time and size. The one with the lowest unbroken login cost wins; the figures go in the API page. Baseline: about 4.1 MB and 90 ms.
- Search Master keeps the copy in a SavedVariables table of its own, `KeepIndexes` on by default with a settings row that says what it costs. Switching it off empties the table.
- Addons that index only player data (Loot History, Outfitter Reborn, Combat Trail, Better Who, Character Ledger) keep their own code.

### 4.3 Shared ForeverDB rules (LK#144) and sample sizes (SM#21)
- `DropsOf` rows, and the creature, object and item rows of `ItemSources`, gain optional `seen` and `looted` (base `seenq` first, else `seen`; only numbers with both at least 1). Nothing else about them changes.
- New `ForeverDBSources.lua`: `Readable()`, `DescribeSources(itemOrSources, opts)`, `MergeNamedObjects(rows)`, `IsTestSource(name)`, `ChanceText(chance)`. `opts.reader` defaults to the library so Search Master's test mode keeps its canned reader.
- **`ChanceText`:** at most one decimal from 1% up, at most two below it, trailing zeros dropped, `<0.01%` below that: `1%`, `12.6%`, `33.3%`, `0.5%`, `0.02%`.
- `Recipes.GatherKind(name, item)` returns profession and skill. A shared nearest-spot search is **not** built: both addons' own versions also handle the far case, so nobody would use it.
- A kit check compares each host stub's answers with the documented Degradation values.

### 4.4 Tradeable quest items (DW#26)
Verdict host field `questItems = true`. With it, item class 12 with `bindType == 0` exactly is `questItem`, as the last rung before `other`. Without it, answers are exactly today's, so an older addon beside a newer library sees no unknown kind.

## 5. Search Master

- **#20.** One resolver behind Ctrl-Alt-S and Ctrl-Alt-W. It covers the map log, Blizzard's tracker (`block.id`, only for the four quest modules) and EllesmereUI's tracker (`line.id` with `kind == "quest"`, only under `EUI_CustomQuestTracker`). Order: the window's own row (Ctrl-Alt-W only), item tooltip, quest from the frame, creature tooltip, quest tooltip data. Zone headers, recipes and achievements are not quests. Same quest twice does not repaint. A quest ForeverDB does not know opens with the game's title and empty tabs. The window may open behind the map; the smoke check decides whether that needs more.
- **#21.** A row is **thin** when it has a sample of fewer than 20 corpses (`C.ITEM_SEARCH.THIN_CORPSES`) **and** its chance equals seen divided by looted within 0.0001. A thin row counts at `(seen + 20 * p) / (looted + 20)` with `p` = 2% for gear and 5% for the rest. Rows with no sample, or whose chance does not match it, are untouched. The figure is **rough** when more than half of it rests on thin rows.
  - Test figures (ForeverDB vendor prices, drops only, copper): Cobalt Mageweaver 7437: 50,698 to 3,766. Ravasaur Matriarch 253215: 44,724 to 5,142. Ashen Acolyte 260422: 1,018 to 923. Skeletal Warrior 48: 92, unchanged. These come from installed data, so they are a hand check; the suite uses invented rows.
  - A thin chance reads "1 of 1" in muted text and sorts below well-recorded drops, except in-log quest drops, which still lead. The worth line says "about", and a muted line says why it is rough. The item tooltip's "Drops from" uses the same words.
- **#19.** Adopt §4.2. Retire `IS.WarmNames`. `/sm diagnostics` says built, kept or saved per index.
- **#144.** `IS.*` source functions become thin forwards to the library; the output is identical apart from the chance text.
- **#12.** Close with: 0 new items; 128 items would gain drop sources and 286 would gain vendors (mostly old PvP rank gear); 3 quests; map spots for 24 creatures and 8 objects; ForeverDB already merges QuestieDB.

## 6. The other addons

- **TradeCraft (#144).** Source rows from `DescribeSources`; same-named nodes fold into one row that carries every id, and the waypoint and zone cache search all of them; sources with a test name are left out, as in Search Master; the node badge learns more mining veins, mining only; the shared chance text.
- **Drop Watcher (#26).** Switch **Tradeable quest items** after Crafting reagents, on. Words: "Darkmoon card" for the 32 cards (ids in `inputs/recon/drops.json`), "Quest item" for the rest. Insights counts both as Quest item. Old History entries keep their label. Retail's cards still read Reagent.
- **Heatmaps (#169).** Loot History "When you loot", Bank Ledger "When the bank is used", Drop Watcher "When items drop", Combat Trail "When you fight": weekday by hour, following the filters at the top. Existing by-hour charts stay. Better Who drops its own copy with no visual change.
- **Markers (#171).** MultiMeters, Bank Ledger, Loot History, Better Who.

## 7. Loot History: gold (#60, R12)

### 7.1 Header tabs
`History · Insights · Timeline · Holdings · Gold · Farm`. Six, down from the eight a separate Gold tab and gold insights would have made.

- **Insights** has sub headers **History · Farm · Gold**. **Gold** has sub headers **Summary · Income & Expenses · History**.
- A sub header is a child tab: `RegisterTab{ name, parent, label, order, … }`. `Insights` (label History) and `Farm Insights` (label Farm) keep their keys, saved views and filters. `SelectTab(child)` selects its parent's button; clicking a parent opens the child used last, else the first.
- Sub header buttons sit at the left of the bar under the tabs. Gold's few controls share that row, as drawn. The History and Farm insights already fill two filter rows, so there the sub headers get a row of their own above them.
- The Gold children share one period and one character. Insights: Gold has its own.

### 7.2 Money
- One formatter for every amount on screen: `Compat.CoinMarkup` (grouped thousands, the client's coin icons, non-zero parts, silver and copper two digits after a larger part). That covers tabs, cards, chart axes, tooltips, the broker, the farm panel, HUD, notices and the addon's own chat lines.
- Exported files keep their letters ("1g 2s 3c"): a text file cannot show an icon.
- Tables size money columns to their widest value and drop columns by priority when the window is narrow: Session first, then Last seen, This week, Today, This month. Character, Gold and This year stay.

### 7.3 Figures
- Change over a period = balance now (or the close at the period's end) minus the last close before it began, per holder. Gold in the mail between own characters counts in the account balance only, never in one character's, and moves to own characters are not profit on either side. A holder's first close ever is its baseline and counts as zero profit.
- Periods: Session, Today, Yesterday, This week, Last week, This month, Last month, **This year** (from 1 January, local time). Income & Expenses, Gold History and gold insights also offer Last 30 days and All time.
- A period that begins before the first record says where it starts: "this year, since 6 Oct".
- A session runs from login and survives `/reload`. The week starts on the region's reset day; Monday is an option.
- One character's profit leaves out moves to own characters and shows them on their own line. Before the by-source record starts, they cannot be told apart, and the figure says so.
- **By source.** New record per day and holder: `reason -> { in, out }` and the gold in the mail to that holder at the day's end, written from `Database:OnWrite`, kept as long as the daily rollup, removed by Forget, filled once from the rows still stored. The warband's polluted Retail tallies are never read or copied.
- **Unexplained** = net change minus the listed sources, so the table always equals the change in gold.
- Data fixes first: a warband reading of 0 over a positive balance is accepted only when a deposit or withdrawal explains it or a second read agrees; flights are booked as Travel; each character's faction is stored at login.

### 7.4 Gold tab
- **Summary.** Five cards: account total, this session, today, this month, this year. Table: Character, Gold, Session, Today, This week, This month, This year, Last seen; a Warband bank row (Retail) and a Total row. Right-click a character: **Show gold history**, **Forget this character** (the existing confirmation; never the current character or the warband).
- **Income & Expenses.** Source, Expenses, two-sided bar, Income, Net, for the period and character. Sources: Loot, Quests, Vendor, Auction house, Mail, Repairs, Training, Travel, Guild bank, Untracked, Other, Unexplained. Moves between own characters sit below and are not counted.
- **History.** Gold over time as a line, with each day's gain or loss below, by month once the period passes 92 days. Axis labels carry coins. Hover a day for its change and the balance.
- Footer: account total at the right. With the ledger or gold recording off, the tab says so in words instead of showing zeros.

### 7.5 Gold insights
Five cards: profit, average per day, best day with its date, most earned (source), most spent (source). Then Where gold comes from and Where gold goes (ranked, with shares), Profit by character, Average profit by weekday, and the heatmap **When you earn gold**. Moves between own characters are left out everywhere. The heatmap reads single gold rows, so it reaches back as far as "Keep history for" and says so. A period under 7 days hides the weekday chart.

### 7.6 Gold leaves the History tab only (R12 as changed by R13)
- The History tab, its counts, its filter options and the History insights leave gold rows out. Gold rows are still recorded, pruned, deleted and included in All Data export.
- **Timeline keeps gold exactly as today**: it lists, suggests and charts it, and saved picks of gold still work. Its amounts, axis labels included, move to coin icons (§7.2).
- **Holdings keeps its gold row exactly as today**, with "Show in Timeline".
- A click on a money toast used to open History searched for "Gold"; it now opens Gold: Summary.
- Consequence: single gold gains are no longer listed row by row on screen. All Data export still has them.

### 7.7 Broker and settings
- Second LDB object `LootHistoryGold`, type `data source`, coin icon, never on the minimap, recorded as a deviation from launcher-§1 (precedent: Outfitter Reborn). Text: account total (default), this character, or this character and session; rewritten only when it changes; "Off" when disabled.
- Left-click opens Gold: Summary, right-click opens the gold settings. The tooltip is drawn from cached figures: characters (15 at most, then "+N more"), warband, mail on its way, total, then the eight periods for this character and for all.
- `/lh gold`, a **Gold** launcher menu entry (the second and last free slot), a key binding with no default key.

## 8. Loot History: automatic farm sessions (#61)

- `settings.farm.auto`, **off** by default. Off means nothing is registered.
- **Start.** One loot = one or more KILL, GATHERING, FISHING or MPLUS gains in the same second, with its kind ticked. 3 loots (1-20) in 5 minutes (1-30) start a session, backdated to the first with the buffered gains replayed. Never while resting, in an instance (its own rule), in a simulation or with a session open. Opened containers, quests, vendors, mail and rolls do not count.
- **Instances.** A ticked kind starts at once on the settled read. An open player-started session still gets the existing question; an open automatic one is finished first. Leaving pauses it (reason `left`); returning within 5 minutes continues it, otherwise it ends at the time you left.
- **Zone split.** The first loot in a new zone ends the session at its last gain and starts a new one with that loot. Travel alone never splits. Chat line, no second notice.
- **End.** After 15 idle minutes (0 = never, up to 60), closed at the last activity.
- **Keep.** An open-world automatic session under 5 active minutes is dropped. Instance sessions are kept if anything was gained. At the 100-session limit the oldest automatic ones go first.
- **Quiet.** Stop on the notice discards the session. Stop and a manual finish both keep automatic start quiet until another zone or instance; saved per character.
- **Player-started sessions are never ended, split, dropped or replaced by these rules.** Pausing or resuming an automatic session by hand makes it the player's.
- **Seen as.** A LibKa0s-Toast-1.0 notice, 8 s, hover holds it, with **Stop** and **Open panel**; a chat line with **[Open farm session]** for start, split and end. Both have switches; also a sound (off) and "open the panel too" (off).
- **Record.** `s.auto = "loot" | "instance"`, additive. A muted mark beside the date, a Started line in the hover, summary and Details, an export column.
- `Farm:Reconcile` is the only writer of GainFeed's farm slot.

## 9. The builder's to decide
File splits, helper names not listed in the tasks, exact token choice among existing skin tokens, test fixture shapes, and wording of debug lines. Record any call that a player would notice in the run's execution record.
