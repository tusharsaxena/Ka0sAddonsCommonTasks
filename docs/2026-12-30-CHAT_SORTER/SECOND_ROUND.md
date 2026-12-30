# Addendum: second round, after the owner tried M4

**D19** and **D20** in `inputs/OWNER_DECISIONS.md` are the owner's words. The look is `inputs/mockups-round2/index.html`, approved by the owner on
2026-12-30 ("Yes"): it replaces the first mockup for the board and the Rules tab. Where this file and `03_SPEC.md` differ, this file wins.
**Our call** marks what the owner can overrule. Milestone **R2**, after M5, items in this order.

## CS-SIDE: offer or wanted

Every player ad gets a side, `offer`, `want` or none, read from its cleaned words. It is separate from the tags.

| Kind | Offer: has something to give | Wanted: is looking for it |
|---|---|---|
| Items and services | WTS, selling, for sale, a crafter LFW | WTB, buying, LF enchanter (my mats) |
| Groups | LFM, LF1M, LF tank, need a healer | LFG, tank looking for a group |
| Guilds | guild recruiting | looking for a guild |

- A pure function in a new module, no client calls, within the judging budget. What it reads is `lf` followed by what: a count or a role is an
  offer (a group with room), a service or a class for hire is wanted. **Our call:** words for both sides, or for neither, give no side. A side is
  never guessed from the tag.
- The opening words are two shipped word lists the player can edit, one a side. English only for now; the real words come with CS-LOGS.
- The row stores the side. A repeat takes the newest one. Rows saved before this load without error and get their side when next said.
- A rule may ask for a side (`either` by default) in its condition, in the builder, the text form (choose a form, document it) and import and export. An old
  string without it still imports. Learning proposes a side when all its messages share one, in place of an opening word where that reads better.
- Selling and Buying become one shipped tag, **Goods**, with one rule. Nothing was released, so the old ids need no migration beyond loading cleanly.
- Tests: `side_table` (a row for every cell above and at least 30 lines with made-up names), `side_both_is_none`, `side_rule_condition`,
  `side_text_round_trip`, `side_old_row_loads`, `side_old_string_imports`, `goods_replaces_selling_and_buying`.

## CS-BOARD2: the board

- Remove the compact size: its module, the title-bar mark, its saved size and place, its settings, strings, tests, perf rows, smoke rows and docs. A saved
  compact choice opens the one window. The window can still be made smaller.
- Tags are single select. **All** stands on top with the count of every ad and is what the board opens on. Clicking another tag moves the choice.
  **Our call:** All leaves out blocked ads, which show only under the tag that blocks them, as before.
- A `Both / Offers / Wanted` switch beside the search, a Side column, and counts in the rail that follow the search and the switch.
- The × column is headed `#` and its rows hold the bare number.
- Tests: `board_all_first_and_default`, `board_one_tag_at_a_time`, `board_side_filter_and_counts`, `board_count_column_plain`, `board_old_compact_setting`.

## CS-RULES2: the Rules tab

- Left: a line per rule, its tag's color square, which is also its switch, and its name. An empty square is off. No tag boxes. *+ New rule* at the bottom.
  A line for suggestions on top only when there are any, or while that page is open.
- Right: the rule as a sentence: *If it says any of*, *and any of* (when there is one), *but not*, *and it is* (the side), *then tag it*. Save and Undo show once
  something changed. One box to try a message, which answers in one line for this rule; what the other rules make of it opens from there.
- **More** holds the rest: edit as text, edit as regex, add an *and any of* row, only in some channels, alert me, remove or reset, and below a line word lists, import
  and export. Every function of the old page stays reachable, with its refusals and warnings: a stopped rule, a rule without a tag, a slow pattern.
- A mark on the line itself only when something is wrong or not saved.
- Tests: `rules_line_square_switches`, `rules_more_reaches_everything` (each old function by name), `rules_save_only_when_changed`,
  `rules_suggestion_line_only_when_any`, `rules_try_answers_for_this_rule`.

## CS-WINDOWS: every chat window, and hiding on

- Hook a chat window opened or reopened after login as well, once per frame (RESUME.md, "D19"). Whisper pop-outs and the combat log stay unhooked.
- Set `NS.Constants.HIDE_ADDON_LINES` to true on both clients. The probe records allow it (RESUME.md); follow `docs/common-tasks.md`, and correct the
  sentences that say addon messages stay in chat.
- Tests: `addons_window_opened_later`, `addons_window_reopened_hooked_once`, `listen_channel_only_in_second_window`, `addons_hidden_as_shipped`.
- Smoke rows, results blank: a new window, a whisper and its reply, guild chat, a dungeon, and `/cs` on Retail with CombatStatus.
