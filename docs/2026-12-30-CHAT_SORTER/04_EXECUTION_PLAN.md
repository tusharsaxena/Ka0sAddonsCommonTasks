# Ka0s Chat Sorter Implementation Plan

> **For agentic workers:** run by workflows, one agent per item, items in order. An item is done when a commit whose subject
> starts `<ID>: ` exists on `feat/2026-12-30-chat-sorter` (or the build branch) in its repo (`plan-data/resume-state.sh`).
> Follow the repo's `CLAUDE.md`. Write the named tests first, see them fail, then implement.

**Goal:** a dual-client addon that takes ads and other addons' output out of chat and files them under tags in its own window.

**Architecture:** a pure engine (clean, match, judge) with no frames or client calls; a listening layer that feeds it from the chat
filter, chat events and the `AddMessage` post-hook; a store; and a window, notifications and settings that read the store.
Every client call goes through `core/Compat*.lua`.

**Tech stack:** Lua 5.1, Ace3, LibKa0s v1.149.0 (from the tag; v1.150.0 is not released), kit in `tests/_kit/`.

**Spec:** [`03_SPEC.md`](03_SPEC.md); decisions in [`inputs/OWNER_DECISIONS.md`](inputs/OWNER_DECISIONS.md); mockups in
[`inputs/mockups/index.html`](inputs/mockups/index.html).

## Global constraints

- Repo `ChatSorter`; `Title: Ka0s Chat Sorter`; version 0.1.0; MIT; `## Interface: 120107, 16001`.
- SavedVariables `ChatSorterDB`, `ChatSorterPerfDB`. Probe records live in `ChatSorterDB.global.probe`.
- Slash `/cs`, `/chatsorter`. `/cs` is taken knowingly (D2): record it as a deviation from slash-commands-§2.
- **Whispers are never read:** no `CHAT_MSG_WHISPER*` or `CHAT_MSG_BN_*` filter or event anywhere.
- **`AddMessage` is never replaced**, and no field is written on a Blizzard frame. Post-hook only.
- A secret value is never compared, joined, indexed or stored. A message with any hidden argument passes untouched.
- **No real chat in the repo:** no log line, player or guild name. Samples use `Sample...` and `Mock...` names.
- No row in `WowAddonStandards/standards/ADDONS.md` (D15); the first audit records that as the owner's ruling.
- `LibKa0s forever: no.`
- Judging: under 0.2 ms for a typical message with 200 rules, under 1 ms at worst, no garbage for a message no rule can match.
- Gate after every item, the three parts side by side: `lua tests/run.lua`, `KA0S_KIT_CLIENT=forever lua tests/run.lua`,
  `~/.claude/dev-copilot/bin/ka0s-bounded luacheck .`; 0 failures, 0/0; no authored `.lua` over 1500 lines.
- After committing a new text file: `rm` it and `git checkout --` it (CRLF pin).

## Review focus

1. **A message shown in several chat windows, or in none:** judged and counted once. → CS-LISTEN `listen_one_line_many_frames`, `listen_no_frame_still_filed`
2. **Accented, Cyrillic or Chinese text:** no error, no broken character on the board, plain words still match. → CS-CLEAN `clean_utf8_kept`
3. **A rule with an empty condition, or only *none of*:** matches nothing, never everything. → CS-RULES `rules_empty_never_matches`
4. **Deleting a tag that rules and saved rows still use:** both lose the tag; a rule left with none is switched off, not deleted. → CS-TABS `tags_delete_cleans_up`
5. **A burst of 100 addon lines at login:** removed in one pass, one count on the dot, no stutter. → CS-ADDONS `addons_burst_one_pass`

## Files

| File | Responsibility |
|---|---|
| `core/CompatChat.lua` | Filters, chat events, line removal, call stack, secret guards, whisper and invite, slash registration |
| `defaults/Rules_Shared.lua`, `Rules_Forever.lua`, `Rules_Retail.lua` | Shipped tags, lists and rules |
| `modules/Clean.lua` | Message text to clean text and words |
| `modules/Regex.lua` | Compile and run the regex subset with a step limit |
| `modules/RuleText.lua` | Text form to condition and back |
| `modules/Rules.lua` | Shipped plus player's changes, compiled, indexed by word |
| `modules/Judge.lua` | One message in, verdict out |
| `modules/Store.lua` | Rows: file, merge, prune, query, mutes |
| `modules/Listen.lua` | Filter and events to Judge to Store |
| `modules/AddonLines.lua` | The post-hook path |
| `modules/Board.lua`, `BoardFull.lua`, `BoardCompact.lua`, `RulesTab.lua`, `Tester.lua`, `TagsTab.lua`, `MutedTab.lua` | The window |
| `modules/Notify.lua`, `NotifyDots.lua`, `NotifyList.lua` | Notifications |
| `modules/Share.lua` | Import and export |
| `modules/Probe.lua` | `/cs probe` |

## Shared shapes

```lua
-- Clean.Text(raw) -> Cleaned
Cleaned = { text = "wts summom tanaris 2g", words = { "wts", ... }, set = { wts = true, ... }, price = "2g"|nil }
-- Condition (builder and text are two views of it)
Condition = { any = { { "{selling}", "cheap" }, { "{summon}" } }, none = { "lf" } }   -- or { regex = "..." }
Tag  = { id, name, color = "b48cff", icon, order, shipped = bool }
Rule = { id, name, enabled, cond = Condition, tags = { tagId }, channels = { key }|nil, shipped = bool }
-- Regex.Compile(pattern) -> prog|nil, err ; Regex.Find(prog, text, maxSteps) -> first|nil, last|nil, "steps"|nil
-- RuleText.Parse(s) -> Condition|nil, err ; RuleText.Format(cond) -> s
-- Rules.Match(cleaned, channelKey) -> { { rule, why = { "wts", "summom" } } }
Message = { lineID, channel, sender, guid, raw, kind = "chat"|"addon", addon = name|nil }
-- Judge.Message(msg) -> Verdict (remembered by lineID)
Verdict = { tags = { tagId }, show = "show"|"once"|"hide"|"block", filed = bool, row = rowId|nil, muted = bool }
-- Store.File(msg, cleaned, tags, now) -> Row, isNew ; Store.Query(filter) -> rows ; Store.Prune(now)
Row = { id, sender, guid, raw, tags, price, count, channels = { [key] = true }, first, last, kind, addon }
-- Notify.Raise(kind, { row, text, color }) ; kind = "warning"|"wanted"|"addon"
```

## M1: scaffold and probe

### CS-REPO (exception)
Repo, labels and the `.gitattributes` first commit. Done by the lead.

### CS-SCAF: born compliant
`/dev-copilot:wow-scaffold`'s procedure and `../WowAddonStandards/NEW_ADDON.md`, minus the roster step. Payloads from
`git -C ../LibKa0s archive v1.149.0`. Launcher menu: Enabled, Locked, Test mode, Sim mode, Show window, with a plain empty window
behind it and the key binding of launcher-§6. Settings shell with the pages of spec §9. The `/cs` claim of spec §9 at
`PLAYER_LOGIN`. A logo in the collection's style (`../RatingMaster/media/logos/` shows the set). Tests: `slash_both_registered`,
`slash_claim_wins_over_earlier` (another addon's `/cs` is pending and one is already imported; `/cs` runs ours in both).

### CS-PROBE: the owner's in-game check
`core/CompatChat.lua` seams and `modules/Probe.lua`; one guided command, each part under `pcall`, a hidden value stored as `secret`:

- `/cs probe`: client, build, loaded chat addons; the joined channels' names, base names and ids; presence of each function used.
- `/cs probe lines`: prints five marked lines (`print`, `DEFAULT_CHAT_FRAME:AddMessage`, twice the same text, one via a timer, one
  late), records the call stack each gave, removes them, and records what is left in the game's frame. It then **asks the player
  whether any marked line is still visible**, answered with `/cs probe seen yes` or `no`. This is the EllesmereUI question.
- `/cs probe watch`: for ten minutes, notes for each line only: event name or none, whether the game's chat handler was on the stack,
  which addon would be blamed, whether it was hidden from addons. **Never the text or the sender.** Summary counts at the end.
- Each prints one line saying it is saved and that `/reload` writes it.

`docs/retail-probes.md` and `docs/forever-probes.md` list the steps, what the code assumes, and a blank `Result:`.
Tests: `probe_no_text_or_names`, `probe_missing_api_is_absent`, `probe_secret_never_stored`, `probe_lines_removed_newest_only`,
`probe_watch_stops`.

**Checkpoint M1:** verify, push, **tell the owner the probe is ready**. M2 does not wait for it; CS-ADDONS does.

## M2: the engine

### CS-CLEAN
`modules/Clean.lua`, spec §4 step 4. Tests: `clean_strips_icons_colors` (`{rt4}SUMMON` to `summon`), `clean_link_name_kept`,
`clean_glued_opening` (`WTSGreenhammer 218g` to `wts greenhammer 218g`), `clean_prices` (`2g`, `2 G`, `1.5k`, `50g`, none for `8%` or `2h`),
`clean_utf8_kept`, `clean_empty`.

### CS-REGEX
`modules/Regex.lua`, spec §5. Tests: `regex_table` (at least 60 pattern, text, expected-span rows covering every construct),
`regex_bad_patterns_explained` (unclosed group, unclosed class, nothing to repeat, look-around, back-reference: an error, never a
raise), `regex_step_limit` (`(a+)+b` on forty `a` stops at 5,000 and answers `"steps"`), `regex_ignores_case`.

### CS-RULES
`modules/RuleText.lua`, `modules/Rules.lua`, placeholder `defaults/Rules_*.lua` holding spec §5's tags and one rule per tag. Words match
whole words; a phrase matches in order. Changes stored as differences against shipped content. Tests: `text_round_trip`,
`text_errors_explained`, `rules_any_and_none`, `rules_lists_expand`, `rules_empty_never_matches`, `rules_index_skips` (a message with no
indexed word evaluates no indexed rule), `rules_edit_survives_shipped_update`, `rules_reset_to_default`, `rules_client_content`,
`rules_step_limit_switches_off_after_three`.

### CS-JUDGE
`modules/Judge.lua` and `modules/Store.lua`, spec §4 steps 1 to 8. Tests: `judge_block_always_wins`, `judge_most_visible_wins`,
`judge_no_tags_not_filed`, `judge_friends_guild_group_self_never_hidden`, `judge_muted_not_filed_counted`, `judge_show_once_after_30_min`,
`judge_remembered_by_line`, `store_merges_80_percent`, `store_new_offer_new_row`, `store_prunes_one_day`, `store_cap_2000_oldest_first`,
`store_per_realm_and_faction`. Offline perf scenario `judge_200_rules` holding the budget.

**Checkpoint M2:** gate, adversarial verify, push.

## M3: chat

### CS-LISTEN
`modules/Listen.lua`, spec §4 and §10. Tests: `listen_one_line_many_frames`, `listen_no_frame_still_filed`, `listen_hidden_value_untouched`,
`listen_no_whisper_events`, `listen_custom_channel_by_name`, `listen_defaults_match_D5`, `listen_disabled_removes_filter`,
`listen_pause_files_but_shows`, `listen_error_shows_message` (an error inside the addon leaves the message in chat).

### CS-ADDONS
`modules/AddonLines.lua`, spec §6. Read the owner's probe records first; if they are not in yet, build it with hiding switched off
and say so. Tests: `addons_player_lines_never_claimed`, `addons_game_handler_on_stack_kept`, `addons_blames_first_addon_folder`,
`addons_skips_shared_libraries`, `addons_command_reply_kept_two_seconds`, `addons_own_lines_kept`, `addons_newest_identical_only`,
`addons_secret_kept`, `addons_burst_one_pass`, `addons_per_addon_show`.

### CS-BWAPI (BetterWho)
Branch `feat/2026-12-30-chat-sorter`. `BetterWho.API.v1.OpenCard(name) -> bool`, by public-api, documented in its `docs/ARCHITECTURE.md`.
Tests: `api_open_card`, `api_refuses_while_disabled`, `api_bad_name_false`.

**Checkpoint M3:** gate, verify (taint, privacy, cost per message), push both repos.

## M4: the window

### CS-BOARD
Both sizes, spec §7, on LibKa0s's window and virtual list (patterns: `../BetterWho`, `../DropWatcher`'s compact mode). Tests:
`board_tag_filter_any`, `board_search`, `board_sort`, `board_old_rows_dimmed`, `board_blocked_only_when_tag_selected`,
`board_sizes_keep_own_place`, `board_mouse_over_holds_list`, `board_addon_rows_no_whisper`, `board_better_who_only_if_api`,
`board_change_tags_sticks_to_repeats`.

### CS-EDIT
Rules tab: list, builder, text, regex, tester; `modules/Share.lua`. Tests: `edit_builder_text_same_rule`, `edit_bad_text_keeps_last_good`,
`tester_explains`, `tester_from_board_row`, `share_round_trip`, `share_shows_changes_first`, `share_bad_string_changes_nothing`,
`share_chat_settings_optional`.

### CS-TABS
Tags tab with the per-addon list, and Muted tab. Tests: `tags_setting_per_profile`, `tags_delete_cleans_up`, `tags_reorder`,
`addons_list_toggle`, `mute_session_and_always`, `mute_undo`.

**Checkpoint M4:** gate, verify, push.

## M5: notifications, settings, demo

### CS-NOTIFY
Spec §8. The dots are our own small frames beside the library's button; the button is not touched. Record the launcher deviation.
Tests: `notify_counts_by_kind`, `notify_seen_clears_dot`, `notify_three_dots`, `notify_kind_off`, `notify_wanted_once_per_30_min`,
`notify_toast_waits_for_combat`, `notify_dots_follow_hidden_button`, `notify_menu_and_slash_open_list`.

### CS-SET
Pages and commands of spec §9 and the first-run message. Tests: `settings_every_row_applies`, `first_run_once`,
`first_run_keep_in_chat`, `profile_switch_keeps_rules`, `profile_reset_keeps_rules`.

### CS-DEMO
Test mode data and sim mode through the real path. Tests: `test_mode_never_saved`, `sim_uses_real_path`, `sim_leaves_no_rows`.

**Checkpoint M5:** gate, verify, push, **tell the owner it is ready to play with** on placeholder rules.

## M6: real defaults (waits for the owner's logs)

### CS-LOGS
Read the owner's `WoWChatLog.txt` for each client **on this machine only**: public channel lines, never whispers, guild or party.
Count wordings; write only word lists, short names, misspellings and rules to `defaults/`. Every shipped rule gets a made-up message it
must match and one it must not. Measure against the log and report the shares only: tagged, wrongly tagged in a sample of 200, missed
in a sample of 200. Aim for under 2% wrongly tagged. Tests: `defaults_forever_table`, `defaults_retail_table`,
`defaults_no_cross_client_content`.

**Checkpoint M6:** gate, verify (search the diff for any log line or name), push.

## M7: finish

- **CS-PERF:** offline scenarios `busy_channel`, `no_match_message`, `board_2000_rows`, `addon_burst`; ceilings in `docs/performance.md`.
- **CS-DOCS:** README by `/dev-copilot:wow-readme`, all docs current, `docs/smoke-tests.md` for both clients with blank results.
- **CS-GATE:** test bundle through the vendored runner; no function above CCN 15; first audit, findings fixed or recorded.
- **CS-REVIEW:** independent whole-addon review; fixes as `CS-RVW-NN: `; summary as a `refs/notes/ka0s-review` note.
- **CS-CHK (Ka0sAddonsCommonTasks):** `06_SMOKE_TESTS.md`, `99_REPORT.md`, checkpoint row. Then the owner's smoke and go-ahead.
