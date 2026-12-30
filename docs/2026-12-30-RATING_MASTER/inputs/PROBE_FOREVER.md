# Forever probe, 2026-12-30

Read from the owner's saved file: `/rtm probe` on a level 1 paladin, 60 hunter, 22 druid and 12 paladin.
`shift` and `combat` were not run, and there is no Retail run. The three lower characters may have had buffs
on, so gear totals are judged on the hunter.

## Confirmed
- Rating to percent is the same at levels 1, 12, 22 and 60. Points for 1%: hit 10 (melee, ranged, spell),
  crit 14, haste 10, dodge 12, parry 15, block 5, expertise 10.
- Crit from Agility and Intellect, and dodge from Agility, come back as fractions, as the converter assumes.
- `UnitHPPerStamina` is 15; `STAMINA_BREAK` and `INTELLECT_BREAK` are 20; `MANA_PER_INTELLECT` is 15.
- 2 armor for each Agility. Hunter: 1567 on items + 56 from enchants + 320 x 2 = 2263, the sheet's figure.
- **GetItemStats leaves enchants out.** Hunter Stamina: 90 on items + 7 from two enchants = 97, the sheet's bonus.
- GetItemStats answers a printed "chance to hit by 1.6%" as `ITEM_MOD_HIT_RATING_SHORT` = 16.

## To fix (item RM-PFIX, after M2)
1. **Enchants with two stats are not counted.** The client prints "Enchanted: Stamina +4 and Armor +32": the
   name comes before the amount, and two stats share a line. The reader matched none of the six such lines
   and listed them as unknown.
2. **Ranged hit percentage is not counted.** "Equip: Improves your chance to hit with ranged weapons by 1.0%."
   is not in GetItemStats, and the catalog has no input for it. Two of the hunter's items carry it.
   Check the other ranged-only and spell-only percentage lines too.
3. **16 spell hit is 1.6% on Forever, not 2%.** The 2.00% came from RatingBuster's screenshot. The converter asks
   the client, so its output is right; the spec example, mockup and the mock's rate in `tests/character.lua` are not.
4. `ITEM_MOD_NATURE_RESISTANCE_SHORT` arrives beside `RESISTANCE3_NAME` for the same 10 points. The catalog reads
   only the second. Pin with a test that it is counted once.
5. "+33 Attack Power against Beasts" (`ITEM_MOD_ATTACK_POWER_VS_BEAST_SHORT`): keep out of attack power and list
   it as uncounted.
6. An item not yet loaded gives "Retrieving item information" with empty stats: pin that it reads as pending.

## Not checked
- Replaying the items with the full client string list was blocked, so items 2 and 5 rest on reading the
  catalog and items on the probe, not on a run.
- Talent multipliers against the sheet, the Shift comparison, and whether values are hidden in combat.
