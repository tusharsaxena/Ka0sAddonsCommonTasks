# Smoke tests: Ka0s Better Who 0.1.0

Written 2026-12-25 by BW-CHK. Every check is yours to run in the client. None is marked here, and an agent never
marks one passed.

The checks live in the addon, not in this bundle. Record each result there, on the check's `Result:` line, with
the date, the client and its build, and pass or what you saw:

- **`../BetterWho/docs/forever-probes.md`**: 21 probes (P-WHO1..9, P-LEVEL, P-SHIFT, P-MENU1..2, P-INSPECT,
  P-TALENTS, P-NAMEPLATE, P-ZONE, P-INSTANCE, P-LOOT, P-GUILD, P-LINK). These are the in-game reads the design
  left open (spec §10). Each one names the `NS.Compat` member that depends on it. Run them **first**, because
  many smoke checks lean on a probe's answer.
- **`../BetterWho/docs/smoke-tests.md`**: 98 checks in 26 themes, from INSTALL-1 to DEGRADED-1. The file's
  index lists them all. They cover every way in, every tab, the settings pages, test mode and the simulator, on
  both clients. TEST-6 and SAVED-7 cover the review's two fixes (`../BetterWho/docs/reviews/2026-12-25/03_SMOKE_TESTS.md`
  has the longer form of those two).

**Build under test:** BetterWho `feat/2026-12-24-better-who` at b9d318c (version 0.1.0, LibKa0s v1.141.0
vendored, `## Interface: 120107, 16001`, standard v2.138.0).

## Setup

1. **Check the checkout.** The game loads the addon straight from the repo, so the repo must be on the feature
   branch:

   ```
   git -C /mnt/d/Profile/Users/Tushar/Documents/GIT/BetterWho branch --show-current
   # feat/2026-12-24-better-who
   ```

2. **Symlink it into both clients.** Neither client has a `BetterWho` link yet. From WSL, the same way as the
   other Ka0s addons:

   ```
   ln -s /mnt/d/Profile/Users/Tushar/Documents/GIT/BetterWho \
     "/mnt/g/Games/Blizzard/World of Warcraft/_retail_/Interface/AddOns/BetterWho"
   ln -s /mnt/d/Profile/Users/Tushar/Documents/GIT/BetterWho \
     "/mnt/g/Games/Blizzard/World of Warcraft/_forever_/Interface/AddOns/BetterWho"
   ```

   From a Windows command prompt, `mklink /D` gives the same result:

   ```
   mklink /D "G:\Games\Blizzard\World of Warcraft\_retail_\Interface\AddOns\BetterWho" "D:\Profile\Users\Tushar\Documents\GIT\BetterWho"
   mklink /D "G:\Games\Blizzard\World of Warcraft\_forever_\Interface\AddOns\BetterWho" "D:\Profile\Users\Tushar\Documents\GIT\BetterWho"
   ```

   Restart each client completely after adding the link. A `/reload` does not pick up a new addon folder or its
   font and texture files.

3. **Start fresh.** Follow the smoke file's "Before you start": enable only Ka0s Better Who, delete
   `BetterWhoDB` from the account's `SavedVariables` for a clean install, and run `/console scriptErrors 1`.
   SLASH-2 also needs BigWigs installed, to test how the `/bw` claim behaves next to it.

4. **Pick places to test.** Use a capital city with other players around, for capture, the Search tab and
   P-NAMEPLATE. A dungeon run covers groups, loot, inspect and P-INSTANCE. Leave the Guilds checks for when
   you are in a guild with invite rights. The Retail applicant button (HOOKS-3) needs a group listing of your
   own.

## Order

1. Probes, on Forever first, then the ones marked "and on Retail". If an answer contradicts what the probe says
   the code assumes, it is a finding. Note it on the probe's Result line, and the fix goes in that client's
   quirks file.
2. INSTALL, SLASH, WINDOW and WAYS on both clients.
3. The tabs (SEARCH, CARD, HIST, INS, GLD, SAVED), then the popup and its hooks (POPUP, HOOKS, WHOHOOK).
4. The settings pages, then TEST and SIM, then the remaining themes (STATE, COMBAT, PROFILE, CAPTURE, GROUPS,
   INSPECT, DIAG, DEGRADED).

## Open while you smoke

- **F-005, `SetWhoToUi` is never restored.** The `/who` runner turns it on and never sets it back. The right
  value to restore depends on a probe (P-WHO4) on both clients, so it was carried, not fixed. If another addon's
  `/who`, or Blizzard's own Who list, acts differently once Better Who has run a search, it is this.
- **Not on the roster.** Better Who is not in `WowAddonStandards/standards/ADDONS.md` (your ruling,
  2026-12-24). Collection sweeps skip it until the row lands.
