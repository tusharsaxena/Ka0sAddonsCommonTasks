# Report: Ka0s Rating Master

**State, 2026-12-30:** built, reviewed and pushed on `feat/2026-12-30-rating-master` in RatingMaster (f70d7f8) and here. Not merged,
not tagged, version 0.1.0, not in the roster and not on CurseForge. It waits for the owner's in-game results
([06_SMOKE_TESTS.md](06_SMOKE_TESTS.md)) and go-ahead to merge.

## What it does

- The item's own lines say what a stat gives you, in short names. Shift adds the stats set to With Shift.
- A block under the item compares it with what you wear, with an upgrade figure from Pawn or your own weights.
- Settings pages, test mode with samples, a first-run skin picker, a minimap button. Retail and WoW Forever.

## What changed after the first build

| Item | What | From |
|---|---|---|
| RM-FB-01..03 | item lines beside EllesmereUI, the worn item's name, no source lines, the badge's size | owner's feedback |
| RM-FB-04 | a grayed main attribute does not count; a printed number wins on Retail | owner's note on Retail items |
| RM-FB-05 | short item lines (option 3 of the mockups) | owner's choice |
| RM-FB-06 | Retail gems and joined enchants count | the Retail probe |
| RM-FB-07 | weights and lists from before the first talent point carry over | owner's yes |
| RM-FB-08 | "Use:" effects that raise a stat for a while count (RatingMaster#1); a line of their own, option A | owner's request and choice |
| RM-FB-09 | a second copy of a worn item is compared (RatingMaster#2) | owner's request |
| RM-FB-10 | no arrow before the text on item lines | owner's request |
| RM-VFY-FB4 | 8 findings of the review of RM-FB-08 and 09: 3 medium, 5 low | review |
| RM-VFY-FB2, FB3 | 8 findings of two independent reviews, 1 medium and 7 low | reviews |

## Evidence

- Tests at the pushed head: 432 passed, 0 failed, 1 skipped of 433 on each client. The skip is for a choice this addon does not make.
- Lint 0/0 in 100 files, 15 of 15 budgets, no function above CCN 15: `docs/automated-tests/20261230-182750` in RatingMaster.
- The recorded gear of a level 90 hunter, replayed: health, mastery and haste agree with the character sheet. Crit is 824 of 857;
  the rest is most likely enchants that print only a name.
- The fixes after each review (6cdd8d8, 70bbeed, 85c65d4, 35e35e2) and RM-FB-10 (5ca109a) were read by the lead only.
- Nothing since feedback round 1 has been confirmed in the game.

## Known gaps

- For the library: LibKa0s#181, LibKa0s#182.
- Procs are not counted, nor a use effect that is not in the public data. That Pawn passes over "Use:" lines was found by reading, not
  tried in the game.
- RatingMaster#1 and #2 are built and still open: they close with the owner's word.
- A Retail enchant that prints only its name is listed under Not counted.
- In a Loot History or Better Who row, Shift works only when held before hovering.
- A gem's "Primary Stat" is not counted in a language that words it differently from the character sheet.
- The full list is `docs/known-limitations.md` in RatingMaster.

## After the go-ahead

Merge both repos, then delete `feat/2026-12-30-rating-master` in both and the worktree `scratchpad/ct-rating-master`. The roster row, the
version and CurseForge wait for the owner's word.
