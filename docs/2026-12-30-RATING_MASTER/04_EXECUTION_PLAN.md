# Ka0s Rating Master Implementation Plan

> **For agentic workers:** run by workflows, one agent per item, items in order. An item is done when a commit whose subject
> starts `<ID>: ` exists on `feat/2026-12-30-rating-master` in its repo (`plan-data/resume-state.sh`). Follow the repo's
> `CLAUDE.md` and write the named tests first.

**Goal:** a dual-client addon that shows, in an item's tooltip, what its stats give your character and what you gain or lose.

**Architecture:** a pure pipeline (Reader, Converter, Comparer, Score) with no frames; a tooltip layer that draws its result;
a settings layer that draws the same result from sample data. Every client call goes through `core/Compat*.lua`.

**Tech stack:** Lua 5.1, Ace3, LibKa0s v1.149.0 (from the tag, not the working tree), kit in `tests/_kit/`.

**Spec:** [`03_SPEC.md`](03_SPEC.md); decisions in [`inputs/OWNER_DECISIONS.md`](inputs/OWNER_DECISIONS.md).

## Global constraints

- Repo `RatingMaster`; `Title: Ka0s Rating Master`; version 0.1.0; MIT; `## Interface: 120107, 16001` (as RangeMaster's TOC).
- SavedVariables `RatingMasterDB`, `RatingMasterPerfDB`, `RatingMasterProbeDB` (the probe's, kept apart from settings).
- Slash `/rtm`, `/ratingmaster`. Never `/rm`.
- **Never open RatingBuster or StatLogic source**, installed or online (GPL v2). Published formulas cite their source.
- No row in `WowAddonStandards/standards/ADDONS.md`; the first audit records that as the owner's ruling.
- `LibKa0s forever: no.` (no ForeverDB reads).
- A secret value is never compared, added, concatenated or indexed.
- First work on an item under 2 ms; a repeat hover under 0.1 ms with no allocation.
- Gate, after every item: `lua tests/run.lua`, `KA0S_KIT_CLIENT=forever lua tests/run.lua` and
  `~/.claude/dev-copilot/bin/ka0s-bounded luacheck .`, run side by side; 0 failures, 0/0; no authored `.lua` over 1500 lines.
- After committing a new text file: `rm` it and `git checkout --` it (CRLF pin).

## Review focus

1. **The item's data has not loaded** (first hover on a link): no block and no error, then the block when it loads. → RM-BLOCK `tip_item_not_loaded`
2. **A random-suffix or scaled item** whose link carries its stats: read from the full link, never the item id. → RM-READ `reader_uses_full_link`
3. **A unique ring or trinket you already wear:** compare only with its own slot. → RM-COMP `compare_unique_equipped`
4. **Swapping gear while the tooltip is open:** the next redraw uses the new gear, not the cached result. → RM-BLOCK `tip_gear_change_drops_cache`
5. **A level 1 character, or one with no talents:** a class default list and no division by zero. → RM-CONV `convert_low_level`, RM-SCORE `score_zero_old_value`

## Files

| File | Responsibility |
|---|---|
| `core/CompatStats.lua` | Every client read of stats, items and tooltip lines, with secret guards |
| `defaults/Catalog.lua` | The stats: key, group, clients, format, `GetItemStats` keys, label |
| `defaults/Formulas_Forever.lua`, `defaults/Talents_Forever.lua` | Sourced constants; talent multipliers, a source per row |
| `defaults/StatLists.lua` | Default list per class and tree or specialization |
| `modules/Reader.lua`, `Converter.lua`, `Comparer.lua`, `Score.lua` | The pipeline |
| `modules/Context.lua` | Your character's values, last plain reading, change signature |
| `modules/Answer.lua` | Runs the pipeline for a link and keeps results |
| `modules/ItemTip.lua`, `TipLines.lua`, `TipBlock.lua`, `TipCompare.lua` | The hook, line text, the block, the game's comparison lines |
| `modules/Preview.lua`, `modules/SampleItems.lua` | The docked preview and its data |
| `modules/Probe.lua` | `/rtm probe` |

## Shared shapes

```lua
-- Reader.Read(link) -> Item|nil, "pending"|nil
Item = { link, equipLoc, classID, subClassID, stats = { [catalogKey] = n }, uncounted = { {kind="use|proc|set|unknown", text} } }
-- Converter.Convert(stats, ctx) -> Result
Result = { [catalogKey] = { value = n, estimate = bool, from = { {key, amount, value} } } }
-- Comparer.Compare(item, worn, ctx) -> Comparison
Comparison = { mode = "single|pair|hands|empty|worn", against = "chest"|..., notes = { "leavesOffhandEmpty"|... },
  columns = { { slot, rows = { [key] = { total, change, estimate } }, upgrade = Upgrade|nil } }, best = 1|2|nil }
-- Score.Upgrade(newLink, oldLinks, cfg) -> Upgrade|nil
Upgrade = { kind = "up|down|same|empty", percent = n|nil, source = "pawn|weights" }
-- Answer.For(link) -> { item, result, comparison }|nil, "pending"|nil
```

## M1: scaffold and probe

### RM-REPO (exception)
Repo, labels and the `.gitattributes` first commit. Done by the lead.

### RM-SCAF: born compliant
`/dev-copilot:wow-scaffold`'s procedure and `../WowAddonStandards/NEW_ADDON.md`, minus the roster step. Payloads from
`git -C ../LibKa0s archive v1.149.0`. Launcher menu: Enabled, Test mode. No lock, main window, `Bindings.xml` or sim mode. Settings
shell with the seven pages of spec §7. Tests: `slash_rtm_registered`, `slash_rm_not_registered`.

### RM-PROBE: the owner's in-game check
`core/CompatStats.lua` (the seams) and `modules/Probe.lua`. `/rtm probe` refuses in combat, then records, for spec §10:
client, build, class, level, talents; presence and return of every function in spec §4 at two or more inputs (rating 1, 8, 10,
14, 16, 28 for every `CR_*` index; stat 1, 20, 21, 100); every worn item's link, `GetItemStats` table and `C_TooltipInfo` lines with
their types; the character sheet's own readings; `C_TooltipComparison.GetItemComparisonInfo` and `...Delta` for a worn slot against a
bag item; whether the localized `ITEM_MOD_*` strings exist. `/rtm probe combat` arms a one-shot read of the same stat
functions in the next fight and records only *secret* or *plain*. `/rtm probe shift` records whether an open item tooltip is
refilled when Shift goes down. Each prints one line saying it is saved and that `/reload` writes it. Every read is under `pcall` and a
secret value is stored as the word `secret`.
`docs/forever-probes.md` and `docs/retail-probes.md` list the steps, what the code assumes, and a blank `Result:`.
Tests: `probe_records_all_sections`, `probe_missing_api_is_absent`, `probe_secret_never_stored`, `probe_refused_in_combat`.

**Checkpoint M1:** verify, push, **tell the owner the probe is ready**. M2 does not wait for it.

## M2: the pipeline

### RM-READ: catalog and reader
`defaults/Catalog.lua` (spec §4 *The stats*), `modules/Reader.lua`. Tests: `reader_vest` (Intellect 13, armor 92, spell hit 16, spell
damage 27, healing 27; one uncounted set line), `reader_no_double_count`, `reader_uses_full_link`, `reader_pending`,
`reader_use_effect_uncounted`, `reader_localized_strings`, `catalog_clients`.

### RM-CONV: context and converter
`modules/Context.lua` (`Context.Get() -> ctx`, `Context.Signature() -> string`), `modules/Converter.lua`, the two Forever data files.
Talent rows come from public game data with a URL each; a talent without a source is left out and listed in
`docs/known-limitations.md`. Tests: `convert_spell_hit_16_is_2`, `convert_spell_crit_28_is_2`, `convert_int_13_mana_202_8` (talent
multiplier 1.04), `convert_first_20_stat_points`, `convert_dr_marginal_retail`, `convert_warrior_no_mana`,
`convert_shield_class_block_value`, `convert_missing_api_drops_line`, `convert_secret_uses_last_plain`, `convert_low_level`,
`convert_client_answer_not_estimate`.

### RM-COMP: comparer
`modules/Comparer.lua`, spec §5. Tests, one per slot rule: `compare_single`, `compare_rings_two_columns`, `compare_trinkets`,
`compare_dual_wield`, `compare_twohand_vs_both`, `compare_onehand_vs_twohand_note`, `compare_empty`, `compare_worn_item`,
`compare_unusable_nil`, `compare_unique_equipped`, `compare_broken_set_noted`, `compare_best_needs_score`.

### RM-SCORE: upgrade figure and answers
`modules/Score.lua` (Pawn's enchanted value through `Compat`, own weights over the whole catalog, Pawn string import),
`modules/Answer.lua`. Tests: `score_percent`, `score_zero_old_value`, `score_empty_slot`, `score_pawn_enchanted`,
`score_pawn_not_ready_nil`, `score_auto_order`, `score_import_spell_power_and_hit`, `answer_cached_until_signature`.

**Checkpoint M2:** gate, adversarial verify, push.

## M3: the tooltip

### RM-BLOCK: the block
`defaults/StatLists.lua`, `modules/ItemTip.lua`, `modules/TipBlock.lua` on `LibKa0s-TooltipBlock-1.0`. Three layouts, badge, Shift detail
with sources, uncounted list, `~` footnote. The third column, badge and bars are hung regions of fixed width. Tests:
`tip_table_rows`, `tip_bars_scaled_per_stat`, `tip_gain_lose`, `tip_two_columns_any_layout`, `tip_shift_adds`,
`tip_estimate_footnote_only_when_shown`, `tip_item_not_loaded`, `tip_gear_change_drops_cache`, `tip_reentry_guard`,
`tip_forbidden_untouched`, `tip_disabled_writes_nothing`, `lists_at_most_eight_always`.

### RM-LINES: text on item lines
`modules/TipLines.lua`, spec §6.1. Never writes the same line twice. Tests: `lines_vest`, `lines_max_two`, `lines_idempotent`,
`lines_unknown_left_alone`, `lines_secret_skipped`, `lines_german_strings`.

### RM-HIDE: the game's comparison lines
`modules/TipCompare.lua`, spec §6.6: a secure post-hook, never a replaced Blizzard function. If no clean way exists, the
setting is not offered; record why in `docs/taint.md`. Tests: `hide_only_delta_lines`, `hide_swap_hint`, `hide_off_untouched`.

**Checkpoint M3:** gate, verify (taint and allocation), push.

## M4: settings and preview

### RM-SET: pages
General, Item lines, Summary, Stats, Comparison, Upgrade figure, Profiles, as in the mockups. The Stats page is a drag list with
Always, With Shift and Never (pattern: `../BetterWho/settings/TipLinesPage.lua`), a list picker and *Back to the automatic list*. Tests:
`stats_edit_forks_list`, `stats_reset_follows_class`, `settings_every_row_applies`.

### RM-PREV: live preview and test mode
`modules/Preview.lua`, `modules/SampleItems.lua`, spec §7: docked, never floating, test marker, ends in combat. Tests: `preview_follows_setting`,
`preview_closes_with_settings`, `preview_refused_in_combat`, `preview_samples_never_reach_client`.

**Checkpoint M4:** gate, verify, push.

## M5: finish

### RM-PERF
Offline scenarios `hover_first`, `hover_repeat`, `hover_bag_sweep`, `gear_change`; ceilings in `docs/performance.md`.

### RM-DOCS
README by `/dev-copilot:wow-readme`, all docs current, `docs/smoke-tests.md` for both clients with blank results.

### RM-GATE
Automated-test bundle through the vendored runner; no function above CCN 15; first standards audit, findings fixed or recorded.

### RM-REVIEW
Independent whole-addon review; fixes as `RM-RVW-NN: `; summary as a `refs/notes/ka0s-review` note.

### RM-CHK (Ka0sAddonsCommonTasks)
`06_SMOKE_TESTS.md`, `99_REPORT.md`, the checkpoint row. Then wait for the owner's smoke and go-ahead.
