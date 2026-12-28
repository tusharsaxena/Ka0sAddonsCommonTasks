# 21 Worth per kill trusts any drop chance: one thinly sampled drop can decide the figure (Ashen Acolyte shows 1g 92s) (OPEN)

## What happens

On WoW Forever, the creature tooltip for **Ashen Acolyte** (npc 260422, level 56-57, normal) says **Worth per kill 1g 92s 22c**. That is far too much for a normal level 57 creature.

The same tooltip lists its top drop as **Tapered Greatsword, 100%**, then Runecloth 32% and Roasted Quail 5.3%, "and 10 more". (Owner's screenshot, 2026-12-27.)

## Why (read from the code and the data, not reproduced in game)

`NPC.Worth` (`modules/NPCSearchModel.lua:190`) adds up each drop's chance times its price, plus the average money. The sum does what it says; the chance fed to it is wrong.

- Tapered Greatsword (13817, a gray item) sells for 1g 87s 96c. At 100% it alone is 98% of the figure shown.
- ForeverDB as installed on 2026-12-27 at 02:07 records it as **1 in 36 corpses, 2.78%**. That is about 5s 22c per kill, not 1g 87s 96c. Runecloth is now 36.1% (13 in 36), not 32%.
- So the tooltip most likely read an earlier ForeverDB version with a bad rate for this item. Where that 100% came from is **not known**: it could have been in the earlier data, or come from how it was read. Check this first.

## The gap in Search Master

The chance is used as it comes, with nothing asking how many kills are behind it. One lucky drop on a creature looted once or twice reads as 100%, and an expensive item then decides the whole figure. ForeverDB does publish the number of corpses behind a chance: `API.GetDrops` answers `looted`, and `recent` for the last four weeks.

Even 1 in 36 is thin: one sighting of one gray sword is still a large share of this creature's worth.

## Proposed

- Find where the 100% came from: hover the creature again on the current data. If it still shows 100%, the fault is in the reading (`DropsOf` in LibKa0s-ForeverDB-1.0, or `dropRows`).
- Take the sample size into account. Options to choose from:
  - leave a drop out of the worth until it has been seen on enough corpses;
  - pull a thinly sampled chance towards a typical rate for that kind of item;
  - or keep the sum, and mark it as a rough guess when most of it rests on one thinly sampled drop.
- Show on the hover which drop makes up most of the figure, and how many kills its chance is based on.
- Do the same for the percentages under *Top drops*: a chance from a couple of kills should not read as a plain 100%.
- The sample size is not in what LibKa0s hands over today, so this probably needs a library change first.

## Done when

- Ashen Acolyte shows a believable worth on the current data.
- A test covers a creature with a 1-in-1 expensive drop, and one with a well sampled drop that is unchanged.
- `docs/known-limitations.md` describes the new rule, and there is a smoke row for it.



