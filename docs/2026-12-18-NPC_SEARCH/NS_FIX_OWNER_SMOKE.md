# NS-FIX: fixes from the owner's first in-game look (2026-12-18)

An addendum to the executed NPC Search bundle. The plan files stay frozen; this records what changed
after the owner's first in-game smoke.

## What the owner reported

1. Pressing Ctrl-Alt-S over a creature froze the game for 5–7 s while the window loaded.
2. The first tooltip after `/reload` stuttered for about a second.
3. A Lua error on clicking a quest in a creature's pane: `ItemSearch token Text text.title refused`.

## Commits

| ID | Repo | Commit | What |
|---|---|---|---|
| NS-FIX-1 | ItemSearch | 712e4bf | The quest view and an unknown-level creature use `text.heading` (`text.title` is no token). Red test captures the error handler. |
| NS-FIX-2 | LibKa0s | f3b977a6, e8655982, 7f940a2a | `PrepareIndexesStep(budgetMs)`: the creature indexes build a few ms per call. The drops and skins pairs are packed to one number each. Once a host steps, lookups no longer build anything. Release record re-run (bundle 20261218-173016). The local tag v1.136.0 moved to 7f940a2a and is still not pushed. CREATURES_MINOR stays 1. |
| NS-FIX-3 | ItemSearch | 485439c, ae6642f | Re-vendored from the moved tag. A stepper runs one 5 ms step per frame (`C.ITEM_SEARCH.INDEX_STEP.BUDGET`), never in a load's frame, waits out combat and is cancelled at stand-down. When it finishes it clears the caches and repaints. |
| NS-FIX-4 | ItemSearch | 016c81d | Review finding: a creature opened mid-build painted empty with no note. Its header now reads "Reading ForeverDB..." until the build ends. |

## Cause and measurements (offline, Lua 5.1, the real ForeverDB and ForeverDB_Full)

| Step | Before | After |
|---|---|---|
| ForeverDB load (client LoadAddOn) | ~0.5 s, +128 MB | unchanged |
| ForeverDB_Full load (client LoadAddOn) | ~0.85 s, +210 MB | unchanged |
| Index build over the base | ~0.2 s in one frame | 28 steps, median 5.03 ms |
| Index rebuild over Full | ~0.9 s in one frame, drops kept 112 MB | 167 steps, median 5.03 ms, drops kept 38.7 MB |
| One-go builds in production | per lookup, and in the paint | 0 |
| Final repaint when Full's rows arrive | (inside the frozen frame) | ~0.1–0.15 s |

The lead re-ran the real-data harness after NS-FIX-4: key scenario 168 frames, the largest five
146/26/6/5/5 ms. Drops for creature 299 go from 37 base rows to 77 Full rows.

## Gates (re-run by the lead)

- LibKa0s 7f940a2a: 6499 passed / 0 failed / 4 skipped; luacheck 0/0 in 510 files.
- ItemSearch 016c81d: 698 / 0 / 1, serial and `--jobs auto`; luacheck 0/0 in 131 files.
- Review notes in `refs/notes/ka0s-review` on LibKa0s 7f940a2a and ItemSearch 016c81d, pushed.

## Smoke owed (the owner's to mark)

The ItemSearch `docs/smoke-tests.md` rows NS-PERF-1..4 are new. The fixes also change NS-WIN checks,
so re-check them:

- **The key over a creature after `/reload`.** Expect only the two load hitches, then a smooth game.
- **The first hover.** Expect only ForeverDB's load hitch.
- **The Drops tab.** It switches from the base's rows to Full's after a few seconds.
- **The header note.** It reads "Reading ForeverDB..." until the build ends.
- **The quest click.** It raises no error.

## Open questions for the owner

- **The final repaint of about 0.15 s.** It reads each drop's item facts again, cold, over Full. That
  cost existed before; it now shows as one short hitch. It could be spread over frames in a follow-up.
- **The 5 ms budget.** At 60 fps, Full's rows arrive about 3 s after the window opens. A larger budget
  means a shorter wait and heavier frames.
- **Library opt-in is per ForeverDB instance.** Another addon that adopts the creature lookups later
  must step the builds as well.

## Second round (2026-12-18/19): quest source items, and timing lines

### What the owner reported

- Linken's Training Sword (11133) showed "Quest item (quest unknown)", in the tooltip and in the
  window, while its quest, "It's a Secret to Everybody", was in the log as Complete.
- The verdict was Hold 50.
- A stutter of up to half a second on hovering a new creature, then a "big freeze" on a hover and on
  Ctrl-Alt-S.

### Cause of the quest item

ForeverDB ties the item to quest 3908 through `qx` field 18, the quest's source item. LibKa0s read
only field 10, the objectives. 1,359 quests carry a field 18, over 1,112 distinct items. With no
quest known, the verdict fell to the quest-item floor of 20, which is Hold.

### Commits

| ID | Repo | Commit | What |
|---|---|---|---|
| NS-FIX-5 | LibKa0s | 0c238291, aa428560 | New member `QuestsSourcingItem` (ForeverDB minor 7, still unreleased), indexed in the same qx pass (+1 ms, +171 KB). Release record re-run as bundle 20261218-232151. The local tag v1.136.0 moved to aa428560 and is not pushed. Also fixed: `preQuests` dropped field 4 when field 3 was empty (120 real quests). |
| NS-FIX-6 | ItemSearch | c3c054b, c82b7ea | Re-vendored. A source item reads "Used in quest: <title>"; one that also starts the quest keeps a single "Starts quest" line. The verdict scores the quest. On real data, 11133 reads Keep 60 while in the log or ready, Hold 20 once turned in, and Hold 35 when not yet taken. |
| NS-DBG-1 | ItemSearch | 7f4b095 | The owner asked for timing lines. `[TIMING]` lines go to the debug console while debug logging is on, covering the creature hover's parts (with badge and `collect(Judge)` counts), the key press and window show, both ForeverDB loads, the index steps, and every frame over 100 ms with the last Item Search work. |

### The freeze, measured so far

- **Offline:** a first creature hover over the real data costs 2–27 ms, for creatures with up to 484
  drops.
- **The owner's `/is perf` capture (2026-12-18 23:33):** it recorded only in combat. The
  tooltipBlock bucket shows 3 calls, 14 ms in total, 11.5 ms at most, so the tooltip drawing is
  cheap in game too.
- **Not timed by `/is perf`:** the two ForeverDB loads, the stepper and the key press. NS-DBG-1
  times them. Next is the owner's console log with debug on.

### Gates

- LibKa0s aa428560: 6504 passed / 0 failed / 4 skipped; luacheck 0/0 in 510 files.
- ItemSearch 7f4b095: 708 / 0 / 1, serial and `--jobs auto`; luacheck 0/0 in 134 files; perf exit 0.
- The review of NS-FIX-5 and NS-FIX-6 found nothing. Notes are pushed.

### Smoke owed

- The sword with its quest in the log reads "Used in quest: It's a Secret to Everybody" and Keep.
- The window's Quests tab lists the quest.
- The console's `[TIMING]` lines appear with `/is debug on`.

### Open questions for the owner

- Should the quest view list a quest's source item? That needs a LibKa0s QuestInfo change.
- Should a turned-in quest item stay at Hold 20?
- The new member's name, `QuestsSourcingItem`.

## Third round: the badge freeze (2026-12-19)

The owner's `[TIMING]` log showed that opening the window over creature 7045 (540 drops) froze for 11.7 s,
11.2 s of it spent on a verdict badge per drop in one frame (+402 MB). Creature 7041 took 6.7 s. The
512-item facts cache thrashed, so reopens stayed slow, and a 130-200 ms hitch came every second from
LibKa0s's gear-score retry.

- **NS-FIX-7 (LibKa0s b496e2ac, record 3fe65d11).** The cause is Pawn: it returns nil for an item it
  reads no stats from (a random-suffix base link, or a ring or trinket with only a use or equip
  effect), so the score never settled. Such an item now settles at once with no score. The retry
  judges at most 4 links per tick and stops after 4 ms. VerdictScore is now minor 2 and VerdictGear
  minor 3. The local tag v1.136.0 moved to 3fe65d11.
- **NS-FIX-8 (ItemSearch 1115c66 re-vendor, d3cfca1, review fix 4d8b4cf).**
  - The window works out 20 badges in its own frame and steps the rest within 8 ms or 40 badges per
    frame (never in a load's frame, paused in combat), then repaints once.
  - Badges are kept per item under the verdict generation, so a reopen works nothing out.
  - Badge facts are lighter and stay out of the 512 cache.
  - A hover's Still need is memoized and capped at 12 scans.
  - Offline over real data for 7045, the show frame went from 2.8 s to 0.28 s, and a reopen does no
    badge work. In game, expect roughly 4-5x the offline figures.
- **Review.** One minor finding: the IVD memo-hit path dropped the retry time and gear signature.
  Fixed in 4d8b4cf, with a test that failed first.
- **Smoke owed (blank):** NS-PERF-5..8, plus a fresh `/is debug on` `[TIMING]` log over 7045 and 7041.
- **Open owner calls:**
  - The retry bounds (4 links / 4 ms) and the badge step (8 ms, 20 first).
  - A LibKa0s vendors-only ForeverDB member, to cut what a cold badge still costs.
  - Building the Drops grid's rows on demand. What remains of a first 540-row show is ~160 ms offline,
    most of it building row frames.
  - Item Search's section icon browser title (window-titles run), owed after this run merges.

## Fourth round: the FPS drop, the open hitch and the wrong badges (2026-12-19)

The owner's second `[TIMING]` log over creature 7444 (577 drops) showed the freeze gone: the first
open took 0.47 s against 11.7 s before, and the once-a-second retry hitches had stopped. Three
problems remained:
- The badge stepper cost about 19 ms per badge in game, every frame for 243 frames (the owner saw
  300 fps drop to 40).
- Every open painted all 577 rows (140-460 ms, then a 160-510 ms frame of client layout).
- Over Frostsaber 7431, badges read Hold where the tooltip said Auction 75 or Vendor, and corrected only
  after a hover.

The fixes:
- **NS-FIX-9 (b703c19, review fixes ffd3f0d and d83addc).**
  - Virtual table rows: only the rows in view plus 4 each side are drawn, on every tab.
  - Badges for the rows on screen only, under a hard average cap of 6 ms a frame. The Badge sort fills
    the rest at 2 ms a frame, with "Reading badges: n left".
  - The badge cost is now split into parts in [TIMING], and long-frame lines carry the heap change, so
    a collector pause is visible.
  - The extra index step was harmless: each show armed one empty step. Now only a changed
    ForeverDB_Full state arms it.
  - Offline, the first show over 7444 went from 274 ms to 67 ms and a reopen to 17 ms.
- **NS-FIX-10 (73ca76e, review fix 71aa844).** The cause: the badge path judged items the client had
  not loaded, which have no sell or auction price, so the verdict was a plain Hold, kept as final and
  never asked for.
  - Such a badge is now pending ("...").
  - The rows on screen ask the client once per show, and the badge settles in place when the item
    arrives.
  - The Badge sort's fill asks for nothing off screen and leaves unloaded items last.
- **Smoke owed (blank):** NS-PERF-9..16, plus a fresh `[TIMING]` log over 7431 and 7444.
- **Open owner calls:**
  - The fill rate (the Badge sort over 577 drops takes about 1.5 min at 60 fps).
  - A LibKa0s vendors-only ForeverDB read: offline, 98% of a cold badge is ItemSources sorting 365,655
    rows.
  - Whether the badge memo should survive QUEST_LOG_UPDATE generation moves.
  - Whether a settling Pawn score should hand the badge back.
  - Whether arrivals under the Badge sort should re-sort once.

## Fifth round: the Badge sort, the vendors-only read and quest-safe badges (2026-12-19)

The owner's log of 09:53–09:56 over 7443, 7455 and 7458 (Forever): "wayyyy snappier", with only a micro stutter on the first tooltip and window.
- Window shows took 70–205 ms. On a reopen, badges were only 6.5 ms of 71 ms, and a show with no badge work still took 72 ms. Most of the open is the row build, not badges.
- After the show, `badges in view` frames ran up to 23–32 ms. The `judge` part varies by creature: 0.1 ms over 7455, 148.9 ms for 13 badges over 7458.

The owner's rulings:
- The Badge sort's 1.5 min is too long.
- The vendors-only read was approved, to be built and adopted now (LibKa0s#151).
- Badges should survive quest-log updates.
- The return on badges should be examined. My answer: badges don't drive the open time; they drive the post-show stutters and the Badge sort. Keep them through this round and decide from the next log. The middle option is tooltip-only badges.

The fixes:
- **NS-FIX-11 (LibKa0s b9ec5b07, record 92169fc9; tag v1.136.0 moved locally):** `ItemVendors(itemID)` at ForeverDB minor 7, which never shipped. It reads `vend`/`vendx`/`vp` only.
- **NS-FIX-12 (ItemSearch 94845d6):** QUEST_LOG_UPDATE and QUEST_TURNED_IN are quest-only bumps. A badge survives them unless its facts carry quest rows or a started quest (4–9 of 480–650 drops).
- **NS-FIX-13 (a74a1e4):** the fill earns half the real time, with an 8 ms bank and an 8 ms slice. Over 577 drops at 4 ms a badge, offline: about 4.6 s at 300 fps or 60 fps vsync, and about 7 s at 60 fps CPU-bound.
- **NS-DBG-2 (492420b):** the window show's `paint` mark carries sub-parts.
- **NS-FIX-14 (bd41a8c re-vendor, b56e039 adoption):** IS.BadgeStatic reads ItemVendors. Cold BadgeFacts went from 308 to 17 ms over 7444, and from 273 to 14 ms over 7448.
- **Review (d690cba):** no serious findings. Fixed: a fill with no clock is capped at 2 a frame; a re-picked fill keeps its own stat; ItemVendors is guarded; the low-fps wording is corrected; a perf largest-frame check is added.

Filed: LibKa0s#151 (the vendors-only read), ItemSearch#12 (QuestieDB as an optional source) and ItemSearch#13 (a creature's own drops by default, with world drops of unknown or tiny chance hidden).

Smoke owed (blank): NS-PERF-17..20, plus a fresh `[TIMING]` log over 7444 and 7448.

## Sixth round: world drops hidden (ItemSearch#13), tab rows built when shown, the Wowhead link (2026-12-19)

**The owner's log, 14:57–14:59.** On every creature show, `rows` was 51–96 ms of `paint`: 69–147 ms over 7443, 7451, 7455 and 7458. After the show, the badge `judge` part (LibKa0s Verdict JudgeFacts) cost about 19–22 ms per gear badge, which gave frames of 20–36 ms. The first tooltip after `/reload` showed a 251 ms long frame that Item Search's own work does not explain; that is filed as ItemSearch#14.

**The owner's requests.**
- Build ItemSearch#13.
- Keep world recipes in Still need.
- Build tab rows lazily.
- Add a Wowhead link: Ctrl-Alt-W, a header button, and `/is wowhead [item|npc|quest] <id>`.

**Filed.** ItemSearch#12 (QuestieDB as an optional source) and ItemSearch#14 (the first-tooltip long frame).

**Commits on ItemSearch.**
- **IS13-1..6** (6d741f3..f271e60): a drop shows by default when its chance is known and at least 0.1%, or when it is a quest drop; every other drop is a world drop, hidden behind the Drops filter's "World drops" toggle. The default is the setting `creatures.worldDrops`. The tooltip follows the same rule.
- **IS13-R** (8d1d083), **IS13-7** (7ec269c): Still need keeps world recipes.
- **IS13-8** (fae1405, c997c7f): a tab's rows are built when the tab is shown, and the counts come from raw list sizes.
- **IS13-R2** (880e433).
- **WH-1..3** (e1d7c3e..4d56c3f): the Wowhead link, its window built on LibKa0s's CopyWindow, with URLs of the form `https://www.wowhead.com/forever/<kind>=<id>`.
- **WH-R** (1d640ce).

**Offline results** (realfdb13, over the real ForeverDB and Full):
- A reopen's paint went from 12–17 ms to 2.8–4.1 ms.
- A first show went from 24–39 ms to 18–29 ms. What remains is mostly reading the Related groups, once per creature per session.
- Selecting Related the first time costs 10–18 ms.

**Reviews.** There were three independent reviews, and none found anything serious. Their findings are fixed in 8d1d083, 1d640ce and 880e433. The notes are on f271e60, 4d56c3f and c997c7f.

**Smoke owed.** Results are blank for:
- NS-PERF-5..20;
- NS-WD-1..14;
- WH-1..8;
- a fresh `[TIMING]` log over 7443, 7448, 7451, 7455 and 7458.

Also owed: the owner's confirmation of the Ctrl-Alt-W default-key deviation row in ItemSearch's ARCHITECTURE.md.
