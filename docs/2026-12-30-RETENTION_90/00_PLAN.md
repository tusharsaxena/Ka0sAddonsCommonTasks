# 90-day retention, and gold and farm sessions that outlive it

Owner rulings, 2026-12-30:

1. LootHistory's gold summaries are never deleted; farm sessions are kept for ever and lose only their Log and
   Kills detail past **Keep history for**. Design, approved: LootHistory
   `docs/superpowers/specs/2026-12-30-permanent-gold-farm-design.md`.
2. Every addon with a retention period defaults to **90 days**, and the standard says so.
3. An installed addon still on 30 moves to 90; any other stored value is the player's and stays.

Branch in every repo: `feat/2026-12-30-retention-90`. No version bump, no tag, no merge without the owner's go-ahead.

## What was found

| Addon | Setting | Default today | Change |
|---|---|---|---|
| LootHistory | `global.retentionDays` | 30 | 90, step 30 to 90 |
| BankLedger | `global.settings.retentionDays` | 30 | 90, step 30 to 90 |
| BetterWho | `global.retention.sightingsDays` | 30 | 90, step 30 to 90 |
| DropWatcher | `global.history.retentionDays` | 30 | 90, step 30 to 90 |
| CombatTrail | profile `history.days` | 7 | 90, no step (below) |

- No other roster addon has a player-facing retention period. ConsumableMaster's 30-day sweep of discovered
  items is an internal cache rule with no setting, so it stays.
- BetterWho's `peopleDays` (365) and LootHistory's `rollupRetentionDays` (Always) keep summaries, not raw
  history, and stay.
- **AceDB stores nothing for a value equal to its default**, so a player who never changed the setting follows
  the new default without a step. The step only catches a 30 that is literally stored (an old build's
  migration, or a store that never went through a logout). It writes 90, not nil: AceDB backfilled the raw table
  before the step runs, so a nil would read as no value until the next load.
- A player who chose 30 on purpose, where 30 was the default, cannot be told from one who never chose.
- **CombatTrail:** its default was 7, so a stored 30 there IS a player's choice and stays. Players who never
  chose move from 7 to 90 with the default.

## Tasks (a commit subject starts with the id; that is the only state)

| Id | Repo | Work |
|---|---|---|
| ST-01 | WowAddonStandards | the retention rule, its changelog and version |
| BL-01 | BankLedger | default 90, the schema step, tests, docs |
| BW-01 | BetterWho | the same |
| DW-01 | DropWatcher | the same |
| CT-01 | CombatTrail | default 90, tests, docs; a stored value is untouched |
| LH-01 | LootHistory | default 90 and the schema step |
| LH-02 | LootHistory | gold: never pruned, and the hourly summary behind the Insights grid |
| LH-03 | LootHistory | farm: the cap goes, old detail is trimmed by the retention |
| LH-04 | LootHistory | settings text, docs and smoke rows |
| REV | all | independent review, fixes |

LH-01 to LH-03 share ONE new schema step (27). Every step has a test for: nothing stored reads 90; a stored 30
becomes 90; stored 14, 60 and 0 stay; a 30 chosen after the step stays.

## Sizes measured (the owner's WoW Forever data, 2026-12-30)

LootHistory holds 20,250 rows and 39,298 distinct values at 30 days. Lua refuses to load a file with more than
262,143 distinct values; 90 days is about 90,000. A year, or Always, would pass the limit at this pace.

## Resuming

Read `git log master..` in each repo, continue at the first missing id, and never discard a dirty tree unread.
