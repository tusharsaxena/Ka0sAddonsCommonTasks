# Ka0s Better Who Implementation Plan

> **For agentic workers:** executed by ultracode workflows (owner, 2026-12-24), one agent per item, a gate +
> adversarial verify per milestone. Every item is done when a commit whose subject starts `<ID>: ` exists in the
> item's repo on `feat/2026-12-24-better-who` (`plan-data/resume-state.sh`). Follow the target repo's `CLAUDE.md`.

**Goal:** a new dual-client Ka0s addon, Ka0s Better Who, that replaces `/who` with a two-pane window, searches past
the 50 cap, keeps an account-wide sightings history and shows it as a character card, History, Insights, Guilds and
Saved tabs.

**Architecture:** Ace3 + vendored LibKa0s v1.141.0, the standard's modular layout (`core/ modules/ defaults/
settings/ locales/`, UI under the layout the context pack names). A storage module owns all persistent data behind a
small API; capture, the `/who` runner and the hooks write through it; the UI reads through it and listens for AceEvent
messages. Per-client differences only in `core/Compat.lua`.

**Tech Stack:** Lua 5.1 (WoW), Ace3, LibKa0s (skins, window chrome, settings, launcher, test kit), the vendored
headless harness `tests/_kit/`.

**Spec:** [`03_SPEC.md`](03_SPEC.md) (owner decisions: [`inputs/OWNER_DECISIONS.md`](inputs/OWNER_DECISIONS.md);
mockups: [`inputs/mockups/`](inputs/mockups/)).

## Global Constraints

- Folder/repo `BetterWho`; TOC `Title: Ka0s Better Who`; version **0.1.0**; MIT; author add1kted2ka0s (Ka0s).
- Roster row `Retail · Forever`; one unsuffixed TOC, `## Interface: <retail>, <forever>`.
- SavedVariables `BetterWhoDB`, `BetterWhoPerfDB`. History, notes, tags, groups, saved searches: **global** (account-wide). Settings: profile.
- Slash: `/bwho`, `/betterwho` always; `/bw` only if unclaimed at `PLAYER_LOGIN` (`SlashCmdList` / `hash_SlashCmdList`).
- Defaults: cooldown **1 hour**; keep sightings **30 days**; keep people **365 days** after last seen; per-person cap **50**; global cap set from the perf scenario (target: 150k sightings inside budgets); capture in capitals **on**; *Replace /who output* **on**; every hook **on**.
- **No coordinates.** **No addon-channel traffic of any kind.** Secret values (Retail) are skipped, never stored.
- Notes and tags never pruned; a person with a note or tag is never pruned.
- Perf budgets (collection rulings): 16 ms frame / 50 ms load / 16 ms / 5 ms event; capture handler O(1).
- Green gate after every item: `lua tests/run.lua` (both client profiles: default and `KA0S_KIT_CLIENT=forever`), `~/.claude/dev-copilot/bin/ka0s-bounded luacheck .` 0/0, no authored `.lua` over 1500 lines.
- New files land LF: after committing a new file, `rm <file> && git checkout -- <file>` so the eol test passes.
- US-English prose; enUS locale; standard fetched from `../WowAddonStandards` at build time, never copied in.

## Review Focus

1. **Shift-click / menu on a player never seen and `/who` returns nothing** (offline, other faction): the popup must still open with "No /who result; never seen" rather than erroring or staying blank. → BW-POPUP test `popup_unknown_player`.
2. **Cross-realm and odd names** (`Name-Realm` with spaces/apostrophes like `Dae'gun`, accented letters, a `/who` result with no realm): keys must normalize identically from every source. → BW-STORE test `key_normalization_sources`.
3. **`/who` reply never arrives** (server throttle, a reply eaten by another addon calling `SetWhoToUi`): Continue must not dead-lock; a timeout re-enables it and says so. → BW-WHO test `runner_reply_timeout`.
4. **A level-60 search at the cap for every class** (the split planner hits its floor): the planner must stop and report "50+ (could not split further)" instead of looping. → BW-WHO test `planner_floor`.
5. **First login after a long break with a full database** (prune of tens of thousands of rows): chunked prune must stay inside the frame budget and the window must be usable while it runs. → BW-PERF scenario `prune_150k_chunked`.

---

## M0 — Plan

### BW-PLAN (Ka0sAddonsCommonTasks)
This bundle. Commit `BW-PLAN: …` on `feat/2026-12-24-better-who`.

## M1 — Scaffold and roster

### BW-REPO (exception)
GitHub repo `tusharsaxena/BetterWho` (public, labels cloned from ItemSearch) and the `.gitattributes` initial commit on
`master` (71a3daa). Done by the lead; recorded in `exceptions.tsv`.

### BW-SCAF: scaffold born compliant
Follow `../WowAddonStandards/NEW_ADDON.md` steps 1–9 to the letter (installed dev-copilot 2.32.0's `wow-new-addon`
command describes the same procedure): Ace3 skeleton, TOC, `BetterWhoDB`/`BetterWhoPerfDB`, LibKa0s v1.141.0
vendored with the CLAUDE.md provenance line, `tests/_kit/` vendored and wired (`test_eol`, `test_prose`), launcher
(menu: Enabled · Locked · Test mode · Sim mode · Show window), settings shell, slash dispatch with the `/bw` claim
check, enUS locale, the docs tier model (Tier 1 six + quirks files for both clients), README skeleton, DEPENDENCIES.md,
first automated-test bundle (step 8 before any tag; no tag).
- **Produces:** the AceAddon object (named `BW` in this plan; namespace per the context pack's rule), `BW.db.global`, `BW.db.profile`, `BW.Compat`. Module names used below (`Store`, `Capture`, …) are members of that namespace.
- Tests: `slash_bw_claim_free`, `slash_bw_claim_taken` (a stubbed `SlashCmdList.BIGWIGS` with `/bw` registered → `/bw` not registered, `/bwho` is).

### BW-PROBES: Forever probe sheet + Compat seams
`docs/forever-probes.md` (format of `../DropWatcher/docs/forever-probes.md`) with every unknown in spec §10, each with
the line to type and the answer the code assumes. `core/Compat.lua` exposes the seams:
`Compat.IsRetail() -> bool`, `Compat.IsSecret(v) -> bool`, `Compat.SendWho(text)`, `Compat.WhoInfo(i) -> table`,
`Compat.ModifyMenus(tags, fn)` (reuse DropWatcher's Compat menu code and findings), `Compat.CanInspect(unit)`,
`Compat.Classes() -> {token…}`, `Compat.Races() -> {name…}`, `Compat.MaxLevel() -> number`.
- Tests: `compat_classes_per_client`, `compat_secret_skip`.

### BW-ROSTER (WowAddonStandards)
Add the Better Who row to `standards/ADDONS.md` (Clients `Retail · Forever`; launcher entries Enabled · Locked ·
Test mode · Sim mode · Show window (the Better Who window); skin preview `test`; sim checkbox `next to Test mode`),
plus whatever that repo's `CLAUDE.md` requires for a substantive change (version + changelog entry). **No tag.**
Fetch origin first; renumber if another session released the standard meanwhile.

**Checkpoint M1:** gate green; lead pushes BetterWho and WowAddonStandards feature branches.

## M2 — Data core

### BW-STORE: storage and retention
`modules/Store.lua`.
- **Produces:**
  - `Store.Key(name, realm) -> string` — `Name-Realm`, realm filled from the player's realm when absent, whitespace and case normalized.
  - `Store.Record(s) -> "new"|"deduped"|"skipped"` where `s = {name, realm, guid?, level?, guild?, race?, class?, sex?, zone, subzone?, source, t}`; `source ∈ who|nameplate|target|mouseover|group|inspect`. Updates person `lastSeen/lastZone` on every call; stores a sighting only past the cooldown or on a level/guild change.
  - `Store.Person(key) -> person|nil` (`{key, guid, name, realm, class, race, sex, level, guild, firstSeen, firstLevel, lastSeen, lastZone, levels={{t,lvl}}, guilds={{t,name}}, note, tags={{text,tone}}, contacted, inspect, groups}`).
  - `Store.Sightings(key) -> iterator of decoded sightings` and `Store.AllSightings(filter, chunkFn, doneFn)` (chunked).
  - `Store.SetNote(key, text)`, `Store.AddTag(key, text, tone)`, `Store.RemoveTag(key, i)`, `Store.MarkContacted(key, t)`.
  - `Store.Prune(now, budgetMs) -> done:boolean`, `Store.Forget(key)`, `Store.Purge()`, `Store.Stats() -> {people, sightings, bytes}`.
  - Fires `BW_PERSON_UPDATED(key)` (AceEvent message) on any change.
- Encoding: packed strings + interned zone/sub-zone/guild tables (builder's call on format; document in `docs/schema.md`).
- Tests: `store_record_new`, `store_cooldown_same_zone_1h` (second sighting at t+3599 deduped, t+3600 new), `store_level_change_breaks_cooldown`, `store_guild_change_breaks_cooldown`, `store_lastseen_updates_when_deduped`, `store_zone_change_records`, `key_normalization_sources` (Review Focus 2), `store_guid_name_merge`, `store_prune_30d`, `store_prune_keeps_noted_people`, `store_people_365d`, `store_per_person_cap_50`, `store_forget`, `store_purge`, `store_encode_roundtrip`.

### BW-CAPTURE: sighting sources and exclusions
`modules/Capture.lua`, `defaults/Capitals.lua` (per-client capital zone names).
- Events → `Store.Record`: `NAME_PLATE_UNIT_ADDED` (players only), `PLAYER_TARGET_CHANGED`, `UPDATE_MOUSEOVER_UNIT`, `GROUP_ROSTER_UPDATE` (each member), `WHO_LIST_UPDATE` (handled by BW-WHO calling `Capture.FromWho(info)`), `INSPECT_READY`. Everywhere, instances included. Secret values skipped field by field; a secret name/GUID skips the sighting.
- **Produces:** `Capture.IsExcluded(zone) -> bool` (capitals toggle + never-record list), `Capture.FromWho(info)`, `Capture.FromUnit(unit, source)`.
- Settings keys: `capture.who`, `capture.world`, `capture.capitals`, `capture.zones = {}`, `capture.cooldown = 3600`, `retention.sightingsDays = 30`, `retention.peopleDays = 365`.
- Tests: `capture_capital_excluded_when_off`, `capture_zone_list`, `capture_nonplayer_nameplate_ignored`, `capture_secret_name_skipped`, `capture_seen_by_character`, `capture_handler_o1` (perf counter: one table lookup path).

### BW-GROUPS: groups and loot with you
`modules/Groups.lua`. On roster change opens/closes a group entry per member `{start, stop, zone, instance, difficulty}`; while grouped parses `CHAT_MSG_LOOT` for other members' loot into the current entry (secret values skipped).
- **Produces:** `Groups.For(key) -> list of {start, stop, where, loot={{t,itemLink}}}`, `Groups.Count(key) -> n, lastT`.
- Tests: `groups_open_close`, `groups_loot_other_member`, `groups_ignores_own_loot`, `groups_count`.

### BW-INSPECT: inspect cache
`modules/Inspect.lua` (adapt `../DropWatcher/modules/Inspect.lua`). Auto for target and group members out of combat, throttled queue; manual from the card. Stores `{t, ilvl, items={slot→link}, spec, talents}` on the person.
- **Produces:** `Inspect.Request(unit, manual)`, fires `BW_PERSON_UPDATED`.
- Tests: `inspect_queue_throttle`, `inspect_skips_in_combat`, `inspect_stores_on_person`.

**Checkpoint M2:** gate green + adversarial verify of M2 diff; push.

## M3 — `/who` engine and hooks

### BW-WHO: query, planner, runner
`modules/WhoQuery.lua`, `modules/WhoRunner.lua`.
- **Produces:**
  - `Query.Parse(text) -> spec` (`{name, guild, class, race, zone, minLevel, maxLevel, free}`), `Query.Format(spec) -> string`.
  - `Planner.Split(spec, gotCap) -> {spec…}`: bisect level range; single level at cap → split by `Compat.Classes()`, then `Compat.Races()`; floor returns `{}` with `floorHit=true`.
  - `Runner.Start(textOrSpecs)` (must be called from a hardware-event path), `Runner.Continue()` (button OnClick), `Runner.Stop()`; merges by key; calls `Capture.FromWho`; messages `BW_WHO_PROGRESS(i, n, found)`, `BW_WHO_RESULTS()`, `BW_WHO_DONE(floorHit)`; reply timeout re-enables Continue.
- Tests: `query_parse_all_prefixes`, `query_roundtrip`, `planner_bisect_levels`, `planner_class_then_race`, `planner_floor` (RF4), `runner_merge_dedupe`, `runner_continue_waits_for_reply`, `runner_reply_timeout` (RF3), `runner_records_sightings`.

### BW-WHOHOOK: replace `/who`, Who tab alongside
`modules/WhoHook.lua`. Wrap `SlashCmdList.WHO` so typed `/who` runs through `Runner.Start` and opens the main window; when *Replace /who output* is on, suppress the chat result lines and keep `FriendsFrame` from popping (builder's call how; document in `docs/taint.md`); when off, Blizzard behaviour untouched. `WhoFrame` OnShow (opened by hand) → open Better Who alongside, docked beside it; results still recorded.
- Tests: `whohook_replace_on`, `whohook_replace_off_passthrough`, `whohook_whoframe_opens_alongside`.

### BW-HOOKS: chat shift-click, menus, applicants
`modules/Hooks.lua`. Shift-click on a `player:` link with the edit box closed → `Popup.Show(key)` + exact-name `/who` (hardware event). `Compat.ModifyMenus` on the chat-name and unit-frame player menus → **Better Who** entry → `Popup.Show(key)` (+ `Inspect.Request` when inspectable). Retail: a look-up button on Group Finder applicant member rows → `Popup.Show`. Each hook behind `hooks.<name>` setting.
- Tests: `hooks_shiftclick_opens_popup`, `hooks_shiftclick_editbox_open_ignored`, `hooks_menu_entry_added`, `hooks_applicant_retail_only`, `hooks_setting_off`.

**Checkpoint M3:** gate green + adversarial verify (taint focus); push.

## M4 — Window and card

### BW-WIN: main window, tabs, two panes
`ui/MainWindow.lua`, `ui/SplitPane.lua`. LibKa0s window chrome (title, lock, fold, fade, gear, close, skins); tabs **Search · Saved · Guilds · History · Insights**; left list host + right card host; remembers size/position/tab.
- **Produces:** `MainWindow.Open(tab?)`, `MainWindow.ShowCard(key)`, `MainWindow.Toggle()`.

### BW-SEARCH: Search tab
`ui/SearchTab.lua`. Search box (full `/who` syntax), Search, Filter dropdown, progress line + Continue ▸ / Stop, sortable columns (Name, Lvl, Race, Class, Guild, Zone, known marker), Group by (None, Guild, Zone, Class), local filters, footer count.
- Tests: `searchtab_filters_local`, `searchtab_sort`, `searchtab_progress_line`.

### BW-CARD: full card
`ui/Card.lua`. Sections per spec §5 in order, each hidden without data; Raider.IO via `RaiderIO.GetProfile` when loaded (Retail); note editing, tags with tone, actions (Whisper, Invite, Add friend, ⋯ Ignore / Inspect / Forget / Copy name).
- Tests: `card_hides_empty_sections`, `card_raiderio_absent_hidden`, `card_new_to_you_tag`, `card_grouped_tag`.

### BW-POPUP: popup card
`ui/Popup.lua`. `Popup.Show(key)`: verdict strip, ilvl + age, first seen, note, **Open in Better Who ▸**; updates on `BW_PERSON_UPDATED`.
- Tests: `popup_unknown_player` (RF1), `popup_updates_on_message`, `popup_open_in_main`.

**Checkpoint M4:** gate green + verify; push.

## M5 — Tabs

### BW-HIST: History tab
`ui/HistoryTab.lua`. Columns, filter bar (Group by None/Player/Guild/Zone/Day/Source; Date, Source, Zone, Class, Level, Guild, Seen by; search), Save/Reset/Clear/Export with Loot History's semantics (read `../LootHistory` for them), group headers, level-up ▲, row menu, footer with DB size. Rendering virtualized.
- Tests: `history_filter_each_dimension`, `history_group_headers`, `history_save_reset_clear`, `history_export_csv`.

### BW-INS: Insights tab
`modules/Insights.lua`, `ui/InsightsTab.lua`, `ui/Heatmap.lua`. Tiles and sections per spec §7; aggregates computed chunked via `Store.AllSightings`; follows the filter bar. File a LibKa0s issue proposing the heatmap for promotion (lead files it; agent writes the text into the item's commit body).
- Tests: `insights_tiles`, `insights_by_class_level_zone_guild_source`, `insights_heatmap_buckets`, `insights_follows_filter`.

### BW-GUILDS: Guilds and recruiting
`modules/Guilds.lua`, `ui/GuildsTab.lua`. Guild list + detail (spec §8), "left" rule, No guild recruiting view with filters, Whisper (prefilled edit box from `recruit.message` with `{name}`, never auto-send), Guild invite when permitted, contacted marking, `/who all of <guild>`.
- Tests: `guilds_list_counts`, `guilds_left_rule`, `recruit_filters`, `recruit_contacted_hidden`, `recruit_whisper_prefills_never_sends`.

### BW-SAVED: saved searches
`modules/Saved.lua`, `ui/SavedTab.lua`. CRUD, multi-term searches, delta since last run (new, offline now, level-ups), *Remind me on login* (chat link that runs it on click), *Pin to Search dropdown*.
- Tests: `saved_crud`, `saved_delta`, `saved_login_reminder_never_runs`, `saved_multiterm_merge`.

**Checkpoint M5:** gate green + verify; push.

## M6 — Product finish

### BW-SETTINGS: settings panel
All pages: Capture, Search, Card, Hooks, Recruit, Data (retention, caps, purge with confirm), plus the standard's tabs. Follow `settings-panel` rules from the standard.

### BW-TESTSIM: test mode and sim mode
Test mode: sample people, sightings, groups, guilds, saved searches, with the amber strip; combat clears it. Sim mode: scenarios `who` (a split search with scripted replies), `world` (nameplate burst), `group` (a dungeon run with loot), recording into a scratch copy. Per the standard's preview-mode and sim rules.

### BW-PERF: perf scenarios
Offline scenarios: `nameplate_burst_capital`, `load_150k`, `prune_150k_chunked` (RF5), `history_render_150k`, `insights_compute_150k`. Set the global cap from the results; `docs/performance.md` ceilings.

### BW-DOCS: documentation and smoke
README to the canonical structure (player-facing), all Tier 1 docs current, `docs/taint.md`, `docs/message-bus.md`, `docs/forever-probes.md`, `docs/smoke-tests.md` (every way in, every tab, both clients, blank Results), CLAUDE.md stub.

### BW-GATE: automated-test bundle
`ka0s-bounded tests/_kit/run-automated-tests.sh` → bundle + RESULTS.md; zero functions above CCN 15.

## M7 — Review and record

### BW-REVIEW
Independent review (`dev-copilot:review` WoW mode, whole addon) → fixes committed as `BW-RVW-NN: …`; summary recorded as a `refs/notes/ka0s-review` note on the branch head.

### BW-CHK (Ka0sAddonsCommonTasks)
`06_SMOKE_TESTS.md` (pointer to the addon's smoke file + the owner's setup steps: symlinks for Retail and Forever),
`99_REPORT.md` execution record, `checkpoints.tsv` row. Then wait for the owner's smoke and go-ahead to merge.
