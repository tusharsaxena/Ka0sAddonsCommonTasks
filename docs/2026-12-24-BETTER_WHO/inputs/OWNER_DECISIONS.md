# Owner decisions: Ka0s Better Who (brainstorm, 2026-12-24)

Everything below was said or approved by the owner in the brainstorming session of 2026-12-24.
Items marked **(agent call, owner OK'd)** were proposed by the agent and accepted without change.

## Purpose

- A new addon, **Ka0s Better Who**: more information about a character than `/who` gives, in a window.
- Used mostly for **curiosity** and **checking out group applicants**.
- Not limited to the 50-result cap of `/who`.
- Other addons' data may be used (Raider.IO named as an example).

## Clients

- Works on **Retail and WoW Forever**; feature sets and third-party dependencies may differ per client.
- Third-party sources are **optional**; a section with no source is hidden, not shown empty (agent call, owner OK'd).
- Group-applicant hook: **Retail only**; ignore applicants on Forever for now.

## Feature set

- Search past the 50 cap (split and merge), filters, grouping, sort.
- **Saved searches** and the **Guilds view with recruiting** are kept (owner overrode the agent's proposal to drop them).
- Character card: verdict strip, Raider.IO (Retail), gear/inspect, "with you" (groups and loot), seen (sightings), note and tags.
- Standalone popup card for quick looks. Card design **approved** ("good to go").
- **History** tab (every sighting) and **Insights** tab, modelled on Loot History's History and Insights tabs. **Approved.**
- Guilds and Saved tabs as mocked. **Approved** ("looks good").

## Entry points

- Typing `/who ...` opens Better Who with the results and **replaces** the chat output and Blizzard's Who list (option A). A setting restores the old behaviour (agent call, owner OK'd).
- Shift-click a name in chat (chat box closed) opens the card.
- Right-click a name in chat: menu entry.
- Right-click a unit frame: menu entry.
- Retail Group Finder applicant list: look-up button.
- Blizzard's Social > Who tab, opened by hand: **Better Who opens alongside it**.
- Slash commands: **`/bw`, `/bwho` and `/betterwho`**. (`/bw` clashes with BigWigs; agent registers it only if free.)

## Layout

- Main window: **two panes** (list left, card right) — option A.

## Sightings history

- Record every sighting from `/who` and the open world: name, zone, sub-zone, level, etc.
- **No coordinates** (we can only know our own position).
- Internal cooldown: same player in the same zone within **1 hour** is deduped.
- Pruning, default **30 days**.
- Agent calls, owner OK'd: one record type for both sources, deduped together; a level or guild change always
  breaks the cooldown; a separate always-current "last seen"; the per-person summary outlives the prune; notes
  and tags never pruned; per-person and global caps with chunked pruning; **never share or sync sightings
  between players**.
- Option to **not capture in capital cities** or in **specific zones**; capture is **on by default**.
- Instances: **record everything, everywhere** (dungeons, raids, battlegrounds, arenas).

## Repo and run

- New GitHub repo **BetterWho**, **public**, with the collection's issue labels.
- Owner's standing run guidelines apply: ask upfront, then decide; resumable checkpointed plan; branch and
  incremental commits; push at milestones; merge only on go-ahead; clean up branches, stashes, worktrees after
  merge; ultracode workflows.
