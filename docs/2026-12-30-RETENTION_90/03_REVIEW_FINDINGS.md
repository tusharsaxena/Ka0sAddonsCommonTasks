# Review findings, 2026-12-30

Two independent read-only reviews ran over the finished branches, one on LootHistory and one on the other four addons.
Neither found a migration that deletes days 31 to 90 or moves a value the player chose.

| Finding | Repo | What was done |
|---|---|---|
| A shorter **Keep history for** was stored before the question was answered, so a `/reload` with it open let the next login delete to it. Older than this run, but farm logs now went too. | LootHistory | LH-06 (`783649c8`): stored only on Yes. Smoke row CAP-46. |
| Two stale comments on the gold store. | LootHistory | LH-06. |
| The first day of hourly gold can be a part day, because the last 30-day prune cut inside it. | LootHistory | Accepted: the old grid read the same. |
| Farm sessions grow without limit: about 4.8 KB each once cleared, under 2 MB a year at the owner's rate. | LootHistory | As ruled. |
| A very full store could hold more distinct constants (about 301,000) than Lua 5.1 loads from one file (262,143), and 90 days gets there about three times sooner. | BetterWho | BW-02 (`2f54c3d`): the prune goes by a budget of 200,000 constants, sightings first, then people, never one who is kept. Only people the *Inspected* rule keeps for ever could pass it on their own, at 7,200 or more; that rule is off by default, and *Keep people for* (365 days) removes the rest, so the owner's one-year ruling needed no change. |
| Two texts still said the default is 30, and one test did not catch what it claimed. | DropWatcher | Second DW-01 commit. |
| One test did not catch what it claimed. | BetterWho | With BW-02. |

The card's scan states (BW-03 to BW-05), a separate request of the same day, are on BetterWho's retention branch too.
