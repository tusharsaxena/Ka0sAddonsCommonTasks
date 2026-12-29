# 61 Farm mode: start farming sessions automatically (brainstorm the start, stop, pause and new-session rules) (OPEN)

## What

Start farming sessions automatically, so a session is already running when farming starts instead of waiting on the player to start one by hand. The rules for when a session should start, stop, pause or roll over into a new one aren't settled yet. **This needs a brainstorm before anything is built.**

## What exists today (farm mode, #39)

- Sessions are started and finished by hand: the two key bindings ("Toggle farm session", "Start or finish farm session") and the `/lh` farm verbs (`modules/Farm.lua`, `Start`/`Pause`/`Resume`/`Finish`).
- **Automatic pause** already exists:
  - **idle:** after `farm.idleMinutes` (default 5), counted back to the last gain;
  - **AFK:** on the AFK flag, `farm.pauseOnAFK`;
  - **standDown:** during a perf capture.
  - The next loot, kill, node or catch resumes an idle or AFK pause (`Farm:IdleTick`, `Farm:OnFlags`).
- **Instance offer (D37):** entering a party, raid, scenario or PvP instance with a session open asks whether to end it and start a new one (`farm.offer.*`).
- **Zone tracking:** a running session records zone and subzone changes (`Farm:OnZone`), and the sessions list can group by zone.
- On login, a session saved open (after a crash or a logout) is suspended or left paused (`Farm.lua` first stand-up).

## Questions for the brainstorm

**Start**
- What counts as "farming started"? For example: N gains (loot, nodes, fish, kills) within M minutes in open world; the first gather or fishing cast; entering a zone the player has farmed before; entering an instance.
- Should it start silently, start with a toast that offers an undo, or only offer ("Start a farm session?")?
- Should it be per activity (gathering, fishing, mob farming, instance runs) and per zone? Should it stay off in cities and rest areas, and while doing quests?
- Is there an allow list or a block list of zones?

**Pause and resume**
- Are the idle and AFK rules enough? Should a vendor or mailbox visit, a flight path, a loading screen, a mounted trip with no gains, or combat that isn't farming pause the session?

**Stop**
- Should an auto-started session end on its own: after a long idle (for example 15–30 min), at logout or a reload, or on leaving the zone or instance?
- What happens to a session with nothing in it: discard it, or keep it below a minimum length or value?

**Start a new session (roll over)**
- Should a zone change roll over automatically, as the instance offer does but silently? Every zone, or only a change between farm zones?
- Should each instance run (each reset or each entry) be its own session, which would suit dungeon farming?
- What about a change of character, spec or professions?

**Records and settings**
- Should auto-started sessions be marked as auto in the sessions list and in Details?
- Settings: a master switch plus the rules above. What are the defaults (off or on)?
- How does this interact with test or sim mode, Forever (fishing with no loot window), and the existing instance offer? Does the offer become one of these rules?

## Out of scope until the brainstorm

Building any of it. The brainstorm comes first, then a design doc with UX mockups for the toast and the settings page, then the build.



