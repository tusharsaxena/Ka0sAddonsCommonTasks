# In-game checklist: Ka0s Rating Master

For the owner to run; nobody else fills in a Result. About 15 minutes a client. `/reload` first, and have a bug catcher on.
The ID after a title is the full check in `../RatingMaster/docs/smoke-tests.md`, where the rarer ones are too.
No probe is part of this.

## Both clients

**1. Item lines** (LINE-1, LINE-3). Hover a bag item with Agility, Intellect or your own main attribute.
Expected: soft gray text such as `+18 Agility +36 RAP, +0.34% ranged crit`, no arrow, short names, nothing cut off. Hold Shift: the
rest joins after it. Let go: it leaves. The worn item's tooltip beside it does the same.
- Result (Retail): Pass (owner, 2026-12-31)
- Result (WoW Forever): Pass (owner, 2026-12-31)

**2. A link in chat** (LINE-3, TIP-4). Click an item link in chat, then press and let go of Shift.
Expected: the lines and the table grow and shrink, with no flicker while you hold it and no Lua error.
- Result (Retail): Pass (owner, 2026-12-31)
- Result (WoW Forever): Pass (owner, 2026-12-31)

**3. The table and the badge** (TIP-1, TIP-3). Hover an upgrade, a downgrade, a ring and a trinket.
Expected: `vs. Equipped` or `Best swap` with the worn item's name in its color, and a badge of the size of Search Master's.
- Result (Retail): Pass (owner, 2026-12-31)
- Result (WoW Forever): Pass (owner, 2026-12-31)

**4. The numbers** (TIP-2). Note a stat on your character sheet, equip an item, and compare.
Expected: the sheet moves by what **Change** said, give or take a buff or a proc.
- Result (Retail): Pass (owner, 2026-12-31)
- Result (WoW Forever): Pass (owner, 2026-12-31)

**5. In a fight** (TIP-8, GAME-4). Hover bag items and hold Shift while fighting.
Expected: no Lua error and no "blocked action" message.
- Result (Retail): Pass (owner, 2026-12-31)
- Result (WoW Forever): Pass (owner, 2026-12-31)

**6. The game's own comparison** (GAME-1). Hover a bag item with a worn one beside it.
Expected: no "If you replace this item" list under the worn item, and all its other text is there.
- Result (Retail): Pass (owner, 2026-12-31)
- Result (WoW Forever): Pass (owner, 2026-12-31)

**7. Other addons** (TIP-6, TIP-9). Hover with Pawn, EllesmereUI, Loot History and Search Master on.
Expected: every addon's lines are there once.
- Result (Retail): Pass (owner, 2026-12-31)
- Result (WoW Forever): Pass (owner, 2026-12-31)

**8. Settings** (PANEL-6, PANEL-10). Move a stat, set one to With Shift and one to Never, and set a weight.
Expected: the next hover follows each change, on the lines and in the table.
- Result (Retail): Pass (owner, 2026-12-31)
- Result (WoW Forever): Pass (owner, 2026-12-31)

**9. Test mode** (PREV-2). `/rtm test`, then every sample with Normal and With Shift.
Expected: no text outside the tooltip's edge, and the longer lines under With Shift.
- Result (Retail): Pass (owner, 2026-12-31)
- Result (WoW Forever): Pass (owner, 2026-12-31)

**13. A use effect** (TIP-11). Hover a trinket whose Use: raises a stat for some seconds, then wear it and hover another one.
Expected: gray text after the Use: line, **On use, 10% of the time:** under the table, and **You lose on use** the other way round.
With Pawn on, the badge counts it; untick **Count use effects** on Upgrade figure and the badge's figure changes.
- Result (Retail): Pass (owner, 2026-12-31)
- Result (WoW Forever): Pass (owner, 2026-12-31)

**14. A second copy** (TIP-12). With two of the same item, wear one and hover the one in your bag, then the worn one.
Expected: the bag one is compared, all changes 0, and never says **You are wearing this**.
- Result (Retail): Pass (owner, 2026-12-31)
- Result (WoW Forever): Pass (owner, 2026-12-31)

## Retail

**10. Gems and enchants** (TIP-10). Hover a worn or bag item with a gem such as `+16 Mastery & +7 Critical Strike`, holding Shift.
Expected: the gem's line has gray text, and it is not under **Not counted**. An enchant that is only a name still is.
- Result (Retail): Pass (owner, 2026-12-31)

**11. Another specialization** (PANEL-8). On a character whose items carry two main attributes, switch specialization.
Expected: the main attribute you use now gives results, and the gray one has no text.
- Result (Retail): Pass (owner, 2026-12-31)

## WoW Forever

**12. Before the first talent point** (PANEL-11). On a character without talent points, change a row on Stats and set a weight,
then spend a point.
Expected: both are still in use. **Back to the automatic list…** brings the automatic one, and it stays after `/reload`.
- Result (WoW Forever): Pass (owner, 2026-12-31)
