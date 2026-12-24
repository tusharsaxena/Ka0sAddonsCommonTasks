# 03 — Spec: Ka0s Better Who

Design for a new Ka0s addon, **Ka0s Better Who** (folder and repo `BetterWho`). Every product decision here
comes from the owner's brainstorm of 2026-12-24 ([`inputs/OWNER_DECISIONS.md`](inputs/OWNER_DECISIONS.md)); the
approved mockups are in [`inputs/mockups/`](inputs/mockups/) (`layout.html` option A, `card.html`,
`history-insights.html`, `guilds-saved.html`). Anything marked **builder's call** is left to the implementer,
inside the standard.

## 1. Intent

`/who` answers one question badly: it prints a line per character, stops at 50 and forgets everything. Better Who
turns it into a window that shows **everything we know** about a character or a search, and it **remembers**: every
time a player is seen, through `/who` or in the world, it records the sighting, and over weeks that history becomes
the most useful thing on the card.

Two uses drive every choice (owner):

1. **Curiosity.** Browse who's out there, look up a name, explore a guild, see trends.
2. **Vetting group applicants.** Decide in two seconds whether to invite someone: have I grouped with them, what
   did I note, how established are they, and on Retail what is their Raider.IO score.

### Goals

- Search past the 50-result cap by splitting a query and merging the results.
- A two-pane main window: a list on the left, the character card on the right.
- A standalone popup card, one click from chat, unit frames and (Retail) the applicant list.
- A local, account-wide history of sightings, groups, notes and tags, with History and Insights tabs.
- Guilds view with a recruiting view, and saved searches.
- Retail and WoW Forever from one codebase, with per-client data sources.

### Non-goals

- Any network or cross-player feature: no addon-channel sync, no sharing, no web lookups.
- Coordinates (we can only know our own position; owner dropped them).
- Forever group-applicant hook (owner: not now).
- Automating `/who` without a click (the game forbids it; see §4.2).

### Anti-goals (would make it a failure even if it works)

- **Becoming a tracker.** Sightings never leave the player's machine. The addon never broadcasts, syncs or exports
  sightings to other players (export to the player's own clipboard is fine, like Loot History).
- **Costing frames.** A busy capital shows hundreds of nameplates; capture must stay O(1) per event and never
  stutter. Login and logout must not get noticeably slower as history grows.
- **Breaking other addons.** `/bw` belongs to BigWigs for most raiders; Better Who must never take it from them.
- **Taint.** Menu, chat-link and Who-frame hooks must not taint Blizzard frames.

## 2. Clients and data sources

One codebase, roster row `Retail · Forever`, one unsuffixed TOC with `## Interface: <retail>, <forever>`.
Per-client differences live in the addon's Compat layer, as the standard requires.

| Source | Retail | Forever |
|---|---|---|
| `/who` search, splitting, filters | yes | yes (click rule to probe, §10) |
| Sightings (who, nameplate, target, mouseover, group) | yes; skip any field the client returns as a secret value | yes |
| Inspect (item level, gear, talents) | yes | yes if the probe confirms the same returns |
| Groups with you (Better Who's own record) | yes | yes |
| Loot with you | Better Who's own record from group loot messages (§6.6); skip secret values | same |
| Raider.IO (M+ score, best run, raid progress) | optional, if `RaiderIO` is loaded | not available |
| Group Finder applicant hook | yes | no (owner) |

Third-party sources are optional. A card section whose source is missing is **hidden**, not shown empty.

## 3. Ways in

1. **Typing `/who …`** runs the search in Better Who and **suppresses** the chat lines and Blizzard's Who list
   (owner: option A). A setting, *Replace /who output*, on by default, restores the old behaviour when off.
2. **Shift-clicking a player name in chat** with the edit box closed opens that player's **popup card** at once
   from stored data, and sends a `/who` for the exact name (the click is the hardware event) to refresh it.
3. **Right-clicking a player name in chat**: a **Better Who** entry in the menu opens the popup card.
4. **Right-clicking a unit frame** (target, focus, party, raid, player menus): the same entry. When the unit can be
   inspected, the card is refreshed with an inspect.
5. **Retail Group Finder applicants:** a look-up button on each applicant row opens the popup card.
6. **Blizzard's Social > Who tab**, opened by hand: Better Who's main window opens **alongside** it (owner).
   Results of searches made there are still recorded as sightings.
7. **`/bw`, `/bwho`, `/betterwho`**, the minimap button / broker, and a key binding open the main window.
   `/bw` is registered **only if no other addon has claimed it** at `PLAYER_LOGIN` (check `SlashCmdList` and
   `hash_SlashCmdList`); `/bwho` and `/betterwho` always. Help text names whichever forms are live.

Each hook (1–6) has its own setting so the player can turn it off.

## 4. Search

### 4.1 The Search tab

Search box (accepts the full `/who` syntax: `n-"…"`, `g-"…"`, `c-"…"`, `r-"…"`, `z-"…"`, level or `min-max`, and
free text), **Search** button, **Filter** dropdown. Results list columns: Name, Level, Race, Class (class
coloured), Guild, Zone, and a "known" marker when the person has history. Sort by any column; **Group by** None,
Guild, Zone, Class. Filters narrow the current results without a new search: level range, class, race, zone, guild,
"no guild". Footer: "143 people found". Clicking a row shows the card in the right pane.

### 4.2 Past the 50 cap

`C_FriendList.SendWho` requires a hardware event on Retail (patch 8.2.5; warcraft.wiki.gg API page) and the server
caps one reply at 50. So:

- A search runs one `/who`. If it returns the cap, Better Who **plans sub-queries**: bisect the level range until a
  band returns under the cap; a single level still at the cap is split by class (that client's classes), then by
  race. Results merge by full name; duplicates collapse.
- Each sub-query needs a click. The Search tab shows a progress line, "Searching 4 of 6 · 143 found", and a
  **Continue ▸** button (also bound to the Search key and Enter in the search box). The button enables only after
  the previous reply (`WHO_LIST_UPDATE`) arrives, so the server's own throttle is respected.
- A partial result is usable at any time; **Stop** abandons the rest.
- Every result is recorded as a sighting (§6).
- Builder's call: whether to route replies with `C_FriendList.SetWhoToUi(true)`, how to keep `FriendsFrame` from
  popping, and how to filter the "N players total" system lines when *Replace /who output* is on.

### 4.3 Saved searches (Saved tab)

A saved search has a name, one or more `/who` terms (run in turn and merged, e.g. three classes), and optional
filters. The list shows Name, Search, Last run, Found and the delta since the last run ("+4"). Selecting one shows
what changed since the last run: new names, names not online now, level-ups. Options per search: *Remind me on
login* (a chat line with a clickable link that runs it, never runs by itself) and *Pin to the Search tab's
dropdown*. Actions: Run, Edit, Rename, Delete, and **Save current search** from the Search tab. Saved searches are
account-wide.

## 5. The character card

Approved in `card.html`. Two forms:

- **Full card** (right pane of the main window): verdict strip, then sections in this order, each hidden when it
  has no data:
  1. **Verdict strip:** name, realm, level, race, class (class colour), spec when known, guild; tags: *Grouped N× ·
     last <when>*, *M+ <score>* (Retail with Raider.IO), *New to you* (no history before today), and the
     player's own tags coloured good / caution / bad.
  2. **Raider.IO** (Retail, optional): M+ score, role, best run, raid progress, main if Raider.IO knows one.
  3. **Gear:** item level, a row of slot icons coloured by quality (hover for the item tooltip), talents/spec,
     "inspected <when>".
  4. **With you:** timeline of groups (date, instance or zone, how long) and the loot they received while grouped with
     you, both from Better Who's own record (§6.6).
  5. **Seen:** first seen (with level), last seen (with zone), levelling pace, usual zones, guild history.
  6. **Your note** (free text, editable in place) and **tags** (+ tag).
  7. Actions: Whisper, Invite, Add friend, and a ⋯ menu (Ignore, Inspect if possible, Forget player, Copy name).
- **Popup card** (standalone window, from the hooks in §3): the verdict strip, item level with its age, first seen,
  the note, and **Open in Better Who ▸**. Deliberately small. Builder's call: one popup reused, positioned near the
  cursor or a remembered spot.

Tags are the player's own words with a colour (good / caution / bad). Notes and tags are account-wide.

## 6. Sightings history

### 6.1 What is captured

A sighting is: person key, time, zone, sub-zone (blank for `/who`, which only gives the zone), level, guild, source
(`who`, `nameplate`, `target`, `mouseover`, `group`), and which of the player's characters saw it ("Seen by").
Race, class and sex live on the person, not on each sighting. **No coordinates.**

Sources: `WHO_LIST_UPDATE`, `NAME_PLATE_UNIT_ADDED` (players only), `PLAYER_TARGET_CHANGED`,
`UPDATE_MOUSEOVER_UNIT`, `GROUP_ROSTER_UPDATE` (each member), `INSPECT_READY`. **Everywhere**, instances included
(owner). On Retail any value the client hands back as a secret value is skipped, never stored.

### 6.2 Person key

Prefer the player GUID when a unit gives one; `/who` gives only a name, so the key is `Name-Realm` (normalized, the
player's own realm filled in on single-realm results). A GUID-keyed record and a name-keyed record with the same
`Name-Realm` merge. A renamed or transferred character becomes a new person; that is accepted.

### 6.3 Dedupe ("internal cooldown")

A sighting of the same person in the same zone within the cooldown (default **1 hour**, setting) is dropped,
**except** when level or guild changed, which always records. Every sighting, kept or dropped, updates the
person's `lastSeen` time and zone, so "last seen" is never stale. Sources dedupe together.

### 6.4 Where capture is off

Settings › Capture: *Record from /who*, *Record in the open world*, *Record in capital cities* (on by default), and a
*Never record in these zones* list (add by name or "current zone"). A built-in capital-city list per client, kept in
data so it is easy to correct. Everything **on** by default.

### 6.5 Retention and size

- Raw sightings older than **Keep sightings for** (default **30 days**) are pruned.
- The **person summary** (first seen and level, level milestones, guild history, groups with you, inspect cache) is
  kept until the person has not been seen for **Keep people for** (default **365 days**). **Notes and tags are never
  pruned** (a person with a note or tag is never pruned).
- Caps: per-person latest N sightings (default 50) and a global cap (builder's call, from the perf scenarios),
  oldest dropped first.
- Pruning runs after login in small chunks inside the per-frame budget, never in one frame.
- Storage is compact: sightings packed into short strings, zone and sub-zone names interned. Builder's call on the
  exact encoding; the offline perf scenarios must show a 150k-sighting database loads, prunes and renders inside
  the collection's budgets.
- *Purge all history* (with confirm) and *Forget player* (row and card menus).

### 6.6 Groups with you

Better Who records its own group history: on joining a group and on roster changes, each member gets a group entry
(start, end, instance or zone, difficulty when known). While grouped, it also records loot each member receives
(the group loot chat messages; on Retail any secret value is skipped) against the current group entry. This feeds
*Grouped N×* and the With-you timeline and needs no other addon (Loot History records only the player's own loot,
and neither it nor Drop Watcher has a read API for this).

## 7. History and Insights tabs

Approved in `history-insights.html`; built like Loot History's History and Insights tabs.

- **History:** one row per sighting: Date, Time, Player, Level (green ▲ on a level-up), Race, Class, Guild, Zone,
  Sub-zone, Source, Seen by. Filter bar: Group by (None, Player, Guild, Zone, Day, Source), Date, Source, Zone, Class,
  Level, Guild, Seen by, search box; **Save / Reset / Clear / Export** with the same semantics as Loot History (only a
  saved view survives to the next session). Group headers summarize ("6 sightings · first 4 months ago · 41 → 60").
  Right-click a row: Open card, Whisper, Delete sighting, Forget player. Footer: shown / total and database size.
- **Insights:** the same filter bar; every figure follows it. Tiles: sightings, players, guilds, new this week,
  busiest zone, busiest hour, most seen, "dinged while you watched". Sections: players by class, by level band, top
  zones, top guilds, by source, and a weekday × hour heatmap of sightings. Computed in chunks off the frame budget;
  builder's call on caching.
- Clicking a row opens the person's card in the right pane (both tabs use the two-pane layout).

## 8. Guilds and Saved tabs

Approved in `guilds-saved.html`.

- **Guilds:** left, every guild seen (Guild, Seen, Level-60 / max-level count, Active 7 d, Last seen), filterable and
  sortable. Right, the selected guild: members seen, first seen, class mix bar, level spread, usual zones, online-most
  hours, joined / left this month ("left" = last seen in that guild, later seen elsewhere or unguilded), and the
  members-seen list (click opens the card). **/who all of <guild> ▸** runs a guild search (with splitting).
- **No guild** is a pseudo-guild at the top: the **recruiting view**. Filters: level, class, seen within, *Contacted:
  hide/show*. Columns: Name, Level, Class, Seen ×, Last seen, Where, Last guild ("left 3 d ago" / "never guilded"),
  your note, and **Whisper** / **Guild invite** buttons. Whisper opens the chat edit box with the player's recruit
  message (set once in settings, `{name}` substituted) and **never sends by itself**. Guild invite shows only when
  the player can invite. Either action marks the person *contacted* with the date.
- **Saved:** §4.3.

The tab strip is **Search · Saved · Guilds · History · Insights**.

## 9. Everything a Ka0s addon has anyway

Per the standard (fetched at build time, never copied in): Ace3, vendored LibKa0s (latest tag, v1.141.0 at the time
of writing), settings panel (Capture, Search, Card, Hooks, Recruit, Data, plus the standard tabs), minimap button and
broker (left-click settings, right-click menu: Enabled, Locked, Test mode, Sim mode, Show window), skins, the window
chrome (title, lock, fold, fade), test mode (sample people, sightings, guilds and saved searches, with the amber strip),
sim mode (scripted `/who` replies and sightings run through the real recording into a scratch copy), debug console,
perf instrumentation, keybindings, profiles, slash help, enUS locale, US-English prose, docs tier model, smoke tests,
automated-test bundle. SavedVariables `BetterWhoDB` and `BetterWhoPerfDB`. History, notes, tags, groups and saved
searches are **account-wide** (global), settings are per profile.

## 10. Unknowns to probe on Forever (and Retail where noted)

Written to `docs/forever-probes.md` in the addon, run by the owner; the code reads each probe's assumed answer through
Compat so a different answer is a finding, not a crash.

- `/who` from an addon button without a hardware event is blocked (expected: yes, like Retail), and replies arrive by
  `WHO_LIST_UPDATE` with the same `C_FriendList.GetWhoInfo` fields.
- `Menu.ModifyMenu` exists and which menu tags the chat-name and unit-frame menus use (Drop Watcher's Compat already
  handles menus on both clients; reuse its findings).
- Shift-click on a chat player link sends `/who` as on Retail.
- `NotifyInspect` / `INSPECT_READY` / `GetInventoryItemLink("target")` / talent reads.
- Nameplate events for other players, and whether sub-zone text is available everywhere.

## 11. Acceptance

- Green gate: `lua tests/run.lua`, `ka0s-bounded luacheck .` 0/0, 1500-line cap; release battery later.
- Headless tests cover: query parsing, the split planner, merge/dedupe, the cooldown (including level/guild breaks),
  pruning and caps, person-key merging, capture exclusions, saved-search deltas, recruiting filters, Insights
  aggregates, `/bw` claim check.
- Offline perf scenarios: nameplate burst in a capital, a 150k-sighting database (load, prune, History render,
  Insights compute).
- `docs/smoke-tests.md` rows for every way in, every tab, both clients, with blank Results for the owner.
- An independent review recorded as a `refs/notes/ka0s-review` note before the owner's smoke.

## 12. Builder's calls (summary)

Module split; exact storage encoding and the global cap; Insights caching; how `/who` output is suppressed; popup
placement; which LibKa0s widgets to use (prefer existing surfaces; anything generic and missing becomes a LibKa0s
issue rather than a fork); test and sim data sets.

## 13. Builder check (2026-12-24)

A fresh reviewer read this spec and raised three questions; the lead settled each without changing an owner
decision:

1. **Loot lines in "With you"** — neither Loot History nor Drop Watcher exposes a read API, and Loot History only
   records the player's own loot. **Settled:** Better Who records group members' loot itself (§6.6). The run stays
   single-addon; no new API contracts in shipped addons.
2. **Roster, version, CurseForge** — **settled:** the roster row lands in WowAddonStandards on the run branch
   (following that repo's own version/changelog rules), **untagged**. Better Who starts at **0.1.0** as the
   new-addon playbook sets it. No CurseForge project, `docs/curseforge.json` or showcase in this run; the owner
   asks for those later.
3. **Missing LibKa0s widgets** (heatmap, split pane) — **settled:** built inside Better Who; a LibKa0s issue is
   filed proposing the heatmap for promotion. Not a blocker.
