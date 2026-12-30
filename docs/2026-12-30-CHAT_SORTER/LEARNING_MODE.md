# Addendum: learning mode

Asked for by the owner on 2026-12-30, after the spec was approved (**D18**): *"reads chat messages, finds repeated patterns for
which rules don't exist, and suggests a rule"*. It adds to [`03_SPEC.md`](03_SPEC.md) and changes nothing else in it.
**Our call** marks what the owner can overrule.

## What it does

Messages that no rule matches are compared with each other. When the same kind of message keeps coming, the addon offers a
ready-made rule. **It never adds a rule, hides a message or changes a tag by itself.**

**It learns from** watched public channels only: messages with no matching rule, not from you, friends, guild or group. Never
whispers, guild, party, raid, system or addon lines, whatever is switched on for watching. Hidden (secret) messages are skipped.

**It suggests when** either is true:

- **The same ad:** one sender posts nearly the same message (80% of the words) 4 times in an hour.
- **The same kind of ad:** a phrase of one to three words turns up in 5 messages from at least 3 senders in a day. A single word counts
  only next to an opening word (`wts`, `wtb`, `lf`, `lfm`) or a price, so ordinary talk is not suggested.

**Both limits are settings** (owner, 2026-12-30: the numbers above are the defaults). On the Chat settings page, under *Learning*,
account-wide like the rules:

| Setting | Default | Range |
|---|---|---|
| Same ad: repeats by one player | 4 | 2 to 20 |
| Same ad: within | 1 hour | 10 minutes to 24 hours |
| Same phrase: messages | 5 | 3 to 50 |
| Same phrase: different players | 3 | 2 to 20 |
| Same phrase: within | 1 day | 1 hour to 7 days |

Changing one applies to what is already counted. *Different players* can never be set above *messages*. Phrase counts are kept as
long as the longest window needs, whatever the ads' retention is.

**A suggestion holds** a name, a builder condition the player can read, a tag, how many messages it would have caught, up to three
examples, and a warning when it would also catch ordinary chat, measured against the recent messages it was not built from. A
suggestion that catches more ordinary messages than ads is not shown. The tag is the existing one whose rules share the most
words, or a proposed new one. Spellings one letter apart seen in the same place in the phrase are offered together
(`summon / summom`).

**The player can** *Add rule*, *Edit first* (opens it in the builder, unsaved), *Not now* (comes back if it keeps growing), or *Never*
(on a list that can be undone). Adding one also tags the matching messages still in memory.

## Limits (our call)

- On by default; `/cs learn` and a settings switch turn it off and clear what it holds.
- Holds the last 500 unmatched messages, for this session only. Between sessions it saves phrase counts and open suggestions with
  their examples; open suggestions expire with the ads' retention, counts as above. No names are saved: distinct senders are counted within the session.
- At most 2,000 phrases, rarest and oldest out first. At most 10 open suggestions, strongest first.
- Counting costs under 0.1 ms a message. Finding suggestions runs in small steps out of combat, at most once a minute.

## Where it shows

- The Rules tab gets a **Suggestions** entry at the top with a count, as in the mockup.
- A fourth notification kind: **green, Suggestions**, on by default, no sound or toast. The button then has up to four dots.

## Items

### CS-LEARN (M3, after CS-LISTEN)
`modules/Learn.lua`: `Learn.See(msg, cleaned)`, `Learn.Step(budgetMs) -> done`, `Learn.Suggestions() -> { Suggestion }`,
`Learn.Accept(id) -> ruleId`, `Learn.Dismiss(id, forever)`.
`Suggestion = { id, name, cond = Condition, tag = tagId|nil, newTag = name|nil, caught = n, alsoCatches = n, examples = { raw } }`.
Tests: `learn_same_ad_four_times`, `learn_phrase_needs_three_senders`, `learn_ignores_matched`, `learn_ignores_private_chat`,
`learn_ignores_friends_guild_group_self`, `learn_plain_talk_not_suggested`, `learn_single_word_needs_opening`,
`learn_joins_spellings`, `learn_warns_ordinary_chat`, `learn_tag_guess`, `learn_not_now_returns_when_grown`, `learn_never_stays_away`,
`learn_accept_makes_player_rule`, `learn_caps_hold`, `learn_saves_no_names`, `learn_off_clears`, `learn_limits_from_settings`,
`learn_limit_change_applies_to_counts`, `learn_players_never_above_messages`. Offline perf scenario `learn_busy_channel`.

### CS-SUGGEST (M4, after CS-TABS)
The Suggestions entry in the Rules tab. Tests: `suggest_count_shown`, `suggest_edit_first_not_saved`, `suggest_never_list_undo`,
`suggest_empty_state`. CS-NOTIFY (M5) adds the green kind and `notify_four_dots` in place of `notify_three_dots`; CS-SET adds the switch,
the five limits and `/cs learn`; CS-DEMO makes the sim produce one suggestion.
