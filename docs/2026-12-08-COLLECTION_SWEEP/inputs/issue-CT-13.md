# CombatTrail#13: buffs in the Used column (design note, collection sweep 2026-12-08)

Issue: <https://github.com/tusharsaxena/CombatTrail/issues/13>, "Used column: track buffs like Camp
Benefits and Might of Stormwind (wago.tools seed research, separate Retail and Forever lists)". Labels:
`enhancement`, `severity:low`, `state:untriaged`. Open. One owner comment (2026-11-17) adds a second ask:
plain food and drink must not be listed.

**The headline: the feature has already shipped.** It merged to CombatTrail `master` on 2026-11-25 as
`c379c0f` (branch `feat/2026-11-25-log-level-buffs`), in three commits:

- `7b066b9` CL-13a: the seed research and `defaults/BuffSeeds.lua`;
- `ac3c360` CL-13b: buffs in Used under their spell IDs, and no plain food or drink;
- `29ca153` CL-REV: the review fixes (buff food through what it gives, the separate `-buffs` bundles, no
  cached sealed item facts).

The issue was never closed or triaged. Most of this note therefore covers verifying what shipped and the
small work still owed, not building the feature again.

## Problem

The issue asks for four things:

1. **Fight buffs in Used.** World, camp, shrine, zone, faire and event buffs, for example Camp Benefits
   1229741 and Might of Stormwind 460940 on Forever. Each is recorded under its spell ID with
   `src = "buff"`. The edit and "never show" work on them, and hidden spells are stored beside hidden
   items.
2. **Separate per-client seed lists** derived from wago.tools DB2. Every ruling is data, frozen in
   `docs/seed-research/<date>-*` bundles and covered by a `docs/validate-seeds.md` contract with a
   Flavor section per client.
3. **Plain food and drink stay out of the list** (owner comment). Food & Drink consumables are excluded
   whether the signal is the Eat or Drink aura, a pre-pull cast or a bag drop. Buff food counts only
   through Well Fed, and a stat drink only through its buff.
4. **Secret safety.** A sealed aura ends the walk and never produces an entry. Older records still
   render, and the schema version moves, with a migration test.

Status against those asks today:

| Ask | Status | Evidence |
|---|---|---|
| 1. Buffs in Used, spell-keyed | Shipped | `modules/Usage.lua:340-366` |
| 1. Edit, Never show, hidden spells | Shipped | `modules/Usage.lua:616-619`, `defaults/Profile.lua:382`, `settings/History.lua:170` |
| 2. Per-client seeds, rulings as data | Shipped, at the 2026-11-25 builds | `defaults/BuffSeeds.lua:1-60,748-757`, `tools/seeds/{retail,forever}_rulings.json` |
| 2. Contract with a Flavor section per client | Shipped | `docs/validate-seeds.md:175` (`## Flavor: retail`), `:259` (`## Flavor: forever`) |
| 3. Plain food out, Well Fed in | Shipped | `modules/Usage.lua:388-398`, `:79-81`, `:90` |
| 4. Secret-safe walk | Shipped | `modules/Usage.lua:247-256` |
| 4. Schema bump and old-record test | Shipped: usage v1→v2, CT_SCHEMA 4→5 (now 6 after #11) | `modules/Recorder.lua:62`, `docs/schema.md:158-164,255-256` |
| Acceptance: Forever fight lists Camp Benefits and Might of Stormwind | **Not yet observed in game.** Smoke row SM-CT-R34 has not been run | `docs/smoke-tests.md:328`, sign-off row "(not run yet)" for `feat/2026-11-25-log-level-buffs` |
| Acceptance: Retail fight lists a seeded Retail buff | **Owed.** Only Classic-era and event buffs are seeded, so SM-CT-R35 is event-gated | `docs/smoke-tests.md:329`, `docs/seed-research/2026-11-25-retail-buffs/ANALYSIS.md:81` |

Open items:

- **(a) The owner has not named the current Retail fight buffs.** Until they are named, no
  current-expansion Retail buff is seeded.
- **(b) The "needs owner review" rejections are unreviewed.**
  - Retail: Warchief's Blessing 59641, 61212 and 64670, the Fire Festival Fury variants, the Boons, and
    49 food auras.
  - Forever: 1 food aura, plus the Boon and Brood Boon names.
  - Source: `docs/seed-research/2026-11-25-retail-buffs/ANALYSIS.md:33,58,88` and its Forever
    counterpart.
- **(c) Both pinned builds are out of date.**

  | Client | Pinned | Live on 2026-12-08 |
  |---|---|---|
  | Retail | `12.1.5.70961` | `12.1.7.71319` (2026-12-05) |
  | Forever | `1.60.1.71091` | `1.60.1.71309` (2026-12-05) |

  Source: wago.tools `/api/builds`, fetched in this analysis.
- **(d) The Forever fight-start aura read depends on timing.** It is unverified (see Risks).
- **(e) A raised walk looks the same as an empty one.** In `snapshotAuras`, a raised read and the end of
  the list both break the loop, so the record cannot tell "no buffs" from "auras refused".
- **(f) Test mode shows no buff row.** `modules/MockFights.lua` has no sample buff entry; CL-13b's notes
  record this.

## Current code (file:line)

All paths are in `/mnt/d/Profile/Users/Tushar/Documents/GIT/CombatTrail/`.

**Seed data**

- `defaults/BuffSeeds.lua:1-48`: the header. It states the three derive rules (`buffs`, `wellFed`,
  `foodSubclass`), the pinned builds and the bundles.
- `defaults/BuffSeeds.lua:50-747`: `NS.BuffSeeds = { Retail = { foodSubclass = 5, buffs = {...},
  wellFed = {...} }, Forever = {...} }`.
- `defaults/BuffSeeds.lua:748`: `NS.BUFF_SEEDS = NS.Compat.IsForever() and NS.BuffSeeds.Forever or
  NS.BuffSeeds.Retail`. The client is picked once, at file scope (clients-§5).
- `defaults/BuffSeeds.lua:753`: `NS.BuffSeedSet(list)` returns a fresh `{ [id] = true }` set.
- `CombatTrail.toc`: `defaults\BuffSeeds.lua` loads after `defaults\Hearthstones.lua` with a
  LOAD-BEARING note (it reads `NS.Compat`).

**Usage module (`modules/Usage.lua`)**

- `:76`: `AURA_LIMIT = 255`.
- `:79-81`: `WELL_FED_SPELL = 19705`, and `WELL_FED_SPELLS` = the seed's `wellFed` plus 19705.
- `:83`: `BUFF_SPELLS = NS.BuffSeedSet("buffs")`.
- `:86`: `FOOD_SUBCLASS = NS.BUFF_SEEDS.foodSubclass`.
- `:90`: `EATING_SPELLS = { 433, 430, 44166, 167152, 170906 }` (Food, Drink, Refreshment ×2, Food & Drink).
- `:95-137`: the eating-word cache and `isWellFed`. Each name is read through `Secrets.PlainString`, and
  an unsure answer is not cached.
- `:150-159`: `passResults` and `ask`. Every client call is wrapped in `pcall`, and a raise becomes `nil`.
- `:247-256`: `snapshotAuras()` walks `C_UnitAuras.GetAuraDataByIndex("player", i, "HELPFUL")` and
  breaks on `Secrets.IsSealed(aura) or not Secrets.CanAccessTable(aura)`.
- `:261-263`: `Usage.Snapshot()` returns `{ gear, bags, auras }`.
- `:340-343`: `buffEntry(spellID)` returns `{ spellID, kind = "buff", n = 1, src = "buff" }`.
- `:345-366`: `detectAuras`, in this order:
  1. a bag consumable's own aura;
  2. Well Fed, listed once as `{ kind = "food" }`;
  3. a seeded buff, once per spell.
- `:388-398`: `Usage.IsPlainFood(b)` (`eats == true` or the subclass equals `FOOD_SUBCLASS`) and
  `withoutFood(snap)`.
- `:449-457`: `onStarted` on the FIGHT_STARTED bus message takes `fight.usageSnap = Usage.Snapshot()`.
  The fight starts from `PLAYER_REGEN_DISABLED` (`modules/Watchers.lua:57`), so this runs as combat
  begins.
- `:515-518`: an edit tick carries an optional `spellID` next to `itemID`.
- `:616-619`: `Usage.Shown(e, hidden, hiddenSpells)`.

**Record and settings**

- `modules/Recorder.lua:62`: `CT_SCHEMA = 6`. Usage v2 came in at 5; #11 then moved it to 6.
- `defaults/Profile.lua:382`: `usage = { hidden = "", hiddenSpells = "" }`.
- `settings/History.lua:170`: the "Hidden buffs" row.

**Seed tool**

- `tools/seeds/seeds.py:137-138`: `BUILDS_URL` and `CSV_URL`.
- `tools/seeds/seeds.py:196`: `BUFF_CATALOG`.
- `tools/seeds/seeds.py:226`: `BUFF_PATTERNS`.
- `tools/seeds/seeds.py:334`: `fetch_table`.

**Contract**

- `docs/validate-seeds.md:50` (`## Flavors`), `:60` (`## Rules`), `:175` (`## Flavor: retail`), `:259`
  (`## Flavor: forever`), `:328` (`## Gate`), `:341` (`## Notes`).

**Bundles (frozen)**

- `docs/seed-research/2026-11-25-retail/` and `docs/seed-research/2026-11-25-forever/`: hearthstones,
  ignore seeds and dummies.
- `docs/seed-research/2026-11-25-retail-buffs/` and `docs/seed-research/2026-11-25-forever-buffs/`: the
  #13 research.

### wago.tools reachability (checked 2026-12-08 from this environment)

- `GET https://wago.tools/api/builds/latest` answers 200, `application/json`.
- `GET https://wago.tools/api/builds` answers 200. It lists both `wow` and `wowf` build histories.
- `GET https://wago.tools/db2/SpellName/csv?build=12.1.5.70961` answers 200, 11.4 MB, `text/csv`, with
  the `ID,Name_lang` header.
- `GET https://wago.tools/db2/SpellName/csv?product=wowf` answers 200, 0.85 MB, `text/csv`, with Forever
  names (for example 11 "Swiftness", where Retail has "Frostbolt of Ages").
- A browser-like User-Agent was used. `seeds.py:139` notes that wago answers 403 to urllib's default
  UA, and sets its own.

So `/dev-copilot:validate-seeds CombatTrail retail|forever` can run from here end to end.

## Design

The feature design is the one that shipped, recorded here so the reviewer has the exact shapes in one
place. Below it is the small remaining work this run can do.

### Shipped shapes (unchanged)

**The seed file** (`defaults/BuffSeeds.lua`). It is written only by `seeds.py apply`, except the header,
which is rolled by hand:

```lua
NS.BuffSeeds = {
    Retail  = { foodSubclass = 5, buffs = { 8733, 15366, ... }, wellFed = { 19705, ... } },
    Forever = { foodSubclass = 5, buffs = { ..., 460940, ..., 1229741 }, wellFed = { 19705, ... } },
}
NS.BUFF_SEEDS = NS.Compat.IsForever() and NS.BuffSeeds.Forever or NS.BuffSeeds.Retail
function NS.BuffSeedSet(list) --> { [spellID] = true }, a fresh table each call
```

Rows are in ascending order with an enUS name comment; `wellFed` rows carry no name.

**The three derive rules** (`seeds.py`: `derive_buffs`, `derive_wellfed`, `derive_food`), each run on the
flavor's own build:

- **`buffs`**: the enUS `SpellName` matches a `BUFF_CATALOG` pattern in full, and `SpellEffect` has an
  aura-applying effect (6, 35, 65 or 128).
- **`wellFed`**: either of two sources.
  - The name is "Well Fed" or "<word> Well Fed".
  - For each Consumable that is Food & Drink, or whose use spell is named Food, Drink, Refreshment or
    Food & Drink: the aura spells its use spell triggers (one `EffectTriggerSpell` hop), and the use
    spell itself when it applies a non-eating aura.
- **`foodSubclass`**: the Consumable subclass holding the most eating items. It is 5 on both clients.

**Sentinel gates**:

| Client | Sentinels |
|---|---|
| Retail | Songflower Serenade, Rallying Cry |
| Forever | Camp Benefits 1229741, Might of Stormwind 460940 |
| Both | Well Fed 19705 |

**Rulings** live in `tools/seeds/<flavor>_rulings.json` and only `seeds.py rule` writes them.

- Candidate keys: `buffs:<id>`, `wellfed:<id>`, `food:<subclass>`, ruled `accept` or `reject`.
- Flag keys: `shipped:<kind>:<list>:<id>`, ruled `keep` or `remove`.
- No ruling is keyed by build.

The gate `test_seeds.py::test_shipped_buffs_match_the_rulings` holds the shipped ids to accepted minus
removed, and to the newest bundle's derived ids.

**Bundle shape**: `docs/seed-research/<date>-<flavor>[-<label>]/` holds `SOURCES.md` (build pin, URLs,
helper commit), `candidates.json`, `DIFF.md`, `RULINGS.md`, the hand-written `ANALYSIS.md`, and `raw/`
(`SpellName`, `SpellEffect`, `Item`, `ItemEffect` and `ItemXItemEffect` as `.csv.gz`). A labeled bundle
sorts after its day's plain bundle. Bundles are never edited after the fact.

**The record entry** (usage v2, `docs/schema.md:158-164`):

| Entry | Shape |
|---|---|
| Item entry | `{ itemID, kind, n, src = "cast"\|"bag"\|"buff", slot?, t? }` |
| Buff entry | `{ spellID, kind = "buff", n = 1, src = "buff" }` |
| Well Fed | `{ kind = "food", n = 1, src = "buff" }`, no id |

**Migration.** Usage v1 records (CT_SCHEMA ≤4) read as they are, with no rewrite: they have no
spell-keyed entries, and their Food & Drink item entries are hidden at read time by `Usage.Shown`. There
is no settings `SCHEMA_VERSION` step, because AceDB fills `global.usage.hiddenSpells = ""`.

**Behavior on both clients**

- The walk runs once, at FIGHT_STARTED. Each client reads only its own seed (picked at file scope), so a
  Retail id never matches on Forever and the reverse is also true (`tests/test_usage_buffs.lua`, "the
  other client's buffs are not listed").
- The Used column, the detail's Usage section and Compare show a buff with `C_Spell` icon and name. The
  spell tooltip appears on hover.
- Hidden buffs stay in the record, the same way hidden items do.

**Secret-value and taint safety**

- Every client call goes through `pcall` (`ask`). Every value goes through `NS.Secrets`.
- The walk stops at the first sealed or inaccessible aura, so nothing after a seal is ever matched.
- Item facts read under sealing are not cached (CL-REV #3).
- No protected or secure API is touched, so no taint is possible. The Used column is plain FontStrings
  in the addon's own windows.

### Remaining work proposed for this run

| ID | What | Who | Size |
|---|---|---|---|
| CT-13-A | Re-run `/dev-copilot:validate-seeds CombatTrail retail` and `... forever` at the live builds | agent | S-M |
| CT-13-B | Show whether the start aura walk was complete | agent | S |
| CT-13-C | One sample buff in test mode | agent | S |
| CT-13-D | Owner questions | owner | n/a |
| CT-13-E | Close-out | owner | n/a |

**CT-13-A: re-run the seed validation at the live builds** (Retail `12.1.7.71319`, Forever
`1.60.1.71309`).

1. Each flavor freezes a new bundle: `docs/seed-research/2026-12-08-retail/` and
   `docs/seed-research/2026-12-08-forever/`. One bundle per flavor covers all seed files, as the
   contract's loop does.
2. Rule only the new candidates, by the contract's precedent: a stat, rating, damage, healing or
   regeneration aura is accepted; an unknown source is "needs owner review" and stays rejected.
3. Apply. The tool writes only that flavor's block.
4. Roll the `BuffSeeds.lua` and `Hearthstones.lua` headers' build lines by hand (contract `### After`).
5. Gate: `pytest tools/seeds`, `lua tests/run.lua` under both kit profiles, and luacheck.

If a build adds nothing, the bundle records "no change" and only the header pins roll.

**CT-13-B: make an incomplete start walk visible** (closes gap (e); hardening for risk R1).

- `snapshotAuras` returns a second value, `complete`. It is `false` when the loop broke on a raise, a
  seal or an inaccessible table, and `true` when it hit the end of the list (`nil` from a successful
  call).
  - To tell a raise from the end, call `pcall` directly instead of `ask` in this one loop.
  - `local ok, aura = pcall(get, "player", i, "HELPFUL")`: if `not ok`, set incomplete and break; if
    `aura == nil`, the list is complete, so break.
- `Usage.Snapshot()` adds `aurasComplete = <bool>` to the in-memory snapshot. Nothing new is stored in
  the record, so there is no schema change.
- `modules/Diagnostics.lua` adds one line to `/ct diagnostics`'s usage section:
  `usage start auras: read=<n> complete=<bool>`, from the last fight's snapshot. This lets SM-CT-R34 tell
  a missing buff caused by the client refusing auras apart from a missing seed.
- Default and behavior are otherwise unchanged. When the walk is incomplete, the auras read before the
  break are kept, as today.

**CT-13-C: one sample buff in test mode.** In `modules/MockFights.lua`, add a buff entry to one sample
fight per client:

- Forever: Might of Stormwind 460940.
- Retail: Songflower Serenade 15366.

Pick the id from `NS.BUFF_SEEDS.buffs` at call time, so the sample never lists the other client's id.
Test-mode counts move by one in the affected sample fight, and any test that pins those counts rolls.

**CT-13-D: owner questions.** These are recorded for M2. No agent decides them.

1. Name the current-expansion Retail fight buffs. Each one becomes a `BUFF_CATALOG` pattern and joins in
   a new Retail run.
2. Review the "needs owner review" rejections, listed in the two `-buffs` bundles' `ANALYSIS.md` files.

**CT-13-E: close-out.** Once the owner runs smoke rows SM-CT-R34 to SM-CT-R39:

- On a pass, move the issue to `state:done` and close it. The `issue-triage` "already true" path fits.
- If SM-CT-R34 fails on Forever, CT-13-B's diagnostics line shows whether the cause is risk R1. If it
  is, apply the fallback in Risks.

No LibKa0s surface is involved, so nothing here can be an adoption decline. If one appeared, the owner
ruling routes it to `../DECLINES.md` and not to a GitHub issue.

## Files to change

**Library (LibKa0s): none.** The feature is addon-local data and logic, and no library surface is
proposed.

**CombatTrail, for CT-13-A (data refresh, tool-written)**

- `defaults/BuffSeeds.lua:50-747`: rows written by `seeds.py apply` only.
- `defaults/BuffSeeds.lua:40-44`: header build pins, rolled by hand.
- `defaults/Hearthstones.lua`: header pin and any rows, if the Retail run derives a change.
- `defaults/IgnoreSeeds.lua`: only a removal flag the run raises.
- `tools/seeds/retail_rulings.json` and `tools/seeds/forever_rulings.json`: new rulings only.
- `docs/seed-research/2026-12-08-retail/` and `docs/seed-research/2026-12-08-forever/`: new frozen
  bundles.
- `docs/validate-seeds.md:1-30`: the paragraph naming the newest runs.

**CombatTrail, for CT-13-B**

- `modules/Usage.lua:247-256`: `snapshotAuras` returns `auras, complete`.
- `modules/Usage.lua:261-263`: `Snapshot` stores `aurasComplete`.
- `modules/Diagnostics.lua`: one line in the usage section.
- `tests/test_usage_buffs.lua`: new cases (below).
- `docs/debug.md`: the new diagnostics line.
- `docs/test-cases.md`: regenerated.
- The README test badge.

**CombatTrail, for CT-13-C**

- `modules/MockFights.lua`: one buff entry per client's sample.
- Any test that pins the sample's used count.
- `docs/test-cases.md`.

**Other addons: none.** ConsumableMaster also reads consumables, but #13 asks for nothing there, and
sharing the seed is not proposed.

## Tests

**Already shipped and green at merge** (lua 1670 / 0, forever profile 1660 / 0, `pytest tools/seeds` 37
passed).

`tests/test_buff_seeds.lua`:

- "buff seeds: the kit profile's client list is picked once"
- "buff seeds: WoW Forever lists Camp Benefits and Might of Stormwind, Retail neither"
- "buff seeds: Retail lists its own world buffs"
- "buff seeds: each client's Well Fed list holds 19705, and Food & Drink is subclass 5"
- "buff seeds: BuffSeedSet returns a fresh set each call, and no id twice in a list"

`tests/test_usage_buffs.lua`:

- "usage buffs: the active client's seeded buffs at the start are listed under their spell IDs"
- "usage buffs: the other client's buffs are not listed"
- "usage buffs: a sealed aura ends the walk, and a buff after it never produces an entry"
- "usage buffs: plain food eaten at the pull lists nothing (aura up, a pre-pull cast, count dropped)"
- "usage buffs: Well Fed lists the food once, never its Eat aura"
- "usage buffs: a potion is still listed as before"
- "usage buffs: an Other consumable whose use spell is an Eat or Drink aura is plain food too"
- "usage buffs: buff food under another name lists the food once (Dirge's Increased Stamina)"
- "usage buffs: an item first read under sealing is asked again, so plain food stays unlisted"
- "usage buffs: the section and the Used column show a buff with its spell's icon and name"
- "usage buffs: the edit unticks a buff, keeps its row, and ticks it back as detected"
- "usage buffs: never show hides a buff by its spell ID, stored beside the hidden items"
- "usage buffs: the hidden buffs row validates and normalizes like the hidden items"
- "usage buffs: Compare matches a buff across two fights by its spell"
- "usage buffs: a CT_SCHEMA 4 record's v 1 usage still renders, its plain food left out" (the migration
  test)

`tools/seeds/test_seeds.py`:

- `test_a_labelled_bundle_follows_its_day`
- `test_buff_rule`
- `test_buff_sentinel_gate_is_per_flavor`
- `test_wellfed_rule`
- `test_wellfed_rule_2_follows_what_food_gives`
- `test_food_rule`
- `test_read_buffs_per_client`
- `test_buff_findings`
- `test_apply_buffs_inserts_removes_and_keeps_the_other_client`
- `test_apply_buffs_into_an_empty_list_and_the_food_subclass`
- `test_apply_refuses_a_food_removal_with_no_replacement`
- `test_shipped_buffs_match_the_rulings` (the gate)

**New, for CT-13-A.** No new test. `test_shipped_buffs_match_the_rulings` re-gates against the new
bundles.

**New, for CT-13-B** (`tests/test_usage_buffs.lua`). Write the characterization test first:

- "usage buffs: a start walk that reaches the end of the list is complete"
- "usage buffs: a start walk that raises at index 1 is incomplete and lists no buff"
- "usage buffs: a start walk that raises after a seeded buff keeps that buff and is incomplete"
- "usage buffs: a sealed aura makes the walk incomplete" (extends the existing sealed case)
- "diagnostics: the usage section reports the last start walk's read count and completeness"

**New, for CT-13-C:**

- "mock fights: the sample lists the active client's seeded buff and never the other client's"

**Smoke (owner only; an agent never marks a row passed).** SM-CT-R34 to SM-CT-R39
(`docs/smoke-tests.md:328-333`). All are unrun.

## Adopters and adoption steps

**The only adopter is CombatTrail.**

1. On `feat/2026-12-08-collection-sweep`, run CT-13-A per flavor through `/dev-copilot:validate-seeds`.
   Commit each flavor separately, for example "CS-CT13A-R: seeds re-validated at Retail 12.1.7.71319"
   and "CS-CT13A-F: ... Forever 1.60.1.71309".
2. Do CT-13-B: test first, then code, then the gate (luacheck, `lua tests/run.lua` under both kit
   profiles).
3. Do CT-13-C, with the same gate.
4. Add a smoke sign-off row naming this branch and SM-CT-R34 to SM-CT-R39, plus the new diagnostics line.
5. Put the CT-13-D questions on the owner list.
6. After the owner's smoke pass, close the issue as `state:done` (CT-13-E).

## Risks

**R1: on Forever, the fight-start aura read may already be refused.**

- `forever-quirks` and CombatTrail `docs/forever-quirks.md:395-433` measured, on build 71139, that
  `GetAuraDataByIndex` raises at every index in combat.
- The usage snapshot runs on FIGHT_STARTED, which `PLAYER_REGEN_DISABLED` drives
  (`modules/Usage.lua:449-457`, `modules/Watchers.lua:57`).
- The same doc says "the auras on at the pull are read plain" in the saved fights. So the gate seems to
  close after the REGEN_DISABLED handler, but that is a timing assumption on a newer build (71309).
- If it is wrong, every Forever fight records no start buffs: no Camp Benefits, no Might of Stormwind,
  no Well Fed, no flask. It fails silently, because a raise reads as "end of list", and that is gap (e).
- CT-13-B makes this visible.
- The fallback, applied only if measured, is to keep the last complete out-of-combat aura snapshot and
  use it when the start walk is incomplete. That snapshot is refreshed on `UNIT_AURA` for `player` while
  `not InCombatLockdown()`, throttled to one walk per frame.
- Retail has the same exposure under client-quirks-§2.

**R2: build drift.** Both pins are behind the live builds. A renamed or removed spell shows up only on a
re-run, which is CT-13-A.

**R3: Retail coverage.** The Retail list is legacy and event buffs only, so the Retail acceptance
criterion is event-gated until the owner names the current buffs (CT-13-D).

**R4: false negatives from rejections.** Stat auras rejected as "needs owner review" (the Boons,
Warchief's Blessing variants) will not list until the owner rules on them.

**R5: localization.** The plain-food match on Eat or Drink names uses the client's localized name of
fixed spell IDs (`modules/Usage.lua:90,114-117`), so it works in every client language. A new
eating-aura spell id would be missed until added. This is low risk.

**R6: frozen bundles.** The new run must write new `2026-12-08-*` directories and never touch the
`2026-11-25-*` ones.

## Dependencies on other items in this run

- **The M5 re-vendor of LibKa0s v1.129.0 into CombatTrail.** There is no functional dependency. The
  usage path calls only `NS.Secrets` and `NS.Compat`, which the re-vendor may touch. Run the CT-13 gate
  after the re-vendor commit, so a change to `LibKa0s-Compat-1.0` or the Secrets facade is caught.
- **CombatTrail's own audit and review findings from M1.** A finding that touches `modules/Usage.lua`,
  `modules/Diagnostics.lua` or `tools/seeds/` should be sequenced with CT-13-B so the two edits are not
  made in parallel.
- **WowAddonStandards v2.128.0 (M4).** Only if a finding edits clients-§10 or the validate-seeds contract
  shape. `docs/validate-seeds.md`'s heading names would then need a check, because the command reads
  them by name.
- **None** on LibKa0s issues #122 to #133, ItemSearch#8 or the ConsumableMaster issues.

## Effort

**S overall for this run.**

| Item | Effort | Why |
|---|---|---|
| CT-13-A | S-M | Two tool runs. Most of the time goes to ruling any new candidates by precedent. |
| CT-13-B | S | |
| CT-13-C | S | |
| CT-13-D, CT-13-E | none for the agent | Owner work. |

The original feature, already done, was L.
