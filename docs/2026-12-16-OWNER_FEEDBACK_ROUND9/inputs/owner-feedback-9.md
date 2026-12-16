# Owner feedback, round 9 (2026-12-16, after the round 8b merge)

Given in three messages during one session. Images are in `images/`.

## CharacterLedger

Images 1 (Daggers weapon skill tooltip), 2 (Defense tooltip), 3 (the "What it means" left-hand labels), 4 (the green summary line).

- add some color coding to the numbers
- Add better coloring to the LHS text (image 3) as well
- (image 4) add some vertical spacing around the green text
- apply similar logic to all other type of tooltips as well
- show me a ux mockup of the color coding you plan to apply

## LootHistory

- Holdings tab should open with Character: All as the default filter.
- Same rules for filter persistence + save/reset/clear applies otherwise
- Footer gap: the cosmetic 22 px gap in the LootHistory History footer is still open as a follow-up. Fix this as well in this pass.

## Smoke

- "Apart from this, you can mark all smoke tests passed for all changes since the last tagged release" (the last tagged release is `2.0.0-release`, 2026-12-13, in every roster addon).

## TradeCraft

Images 5 (profession window: recipe list with a right-click menu showing only "Set Favorite"), 6 (Recipe Tree row menu: Show where it's used, Show in Professions, Link to chat, + Shopping list, Track), 7 (recipe list, right-hand values), 8 (recipe list, left-hand icons).

- right clicking on a recipe should also show Track and shopping list like here (image 6)
- Rename "+ Shopping list" to "Add to shopping list"
- Rename "Track" to "Add to tracker"
- (image 7) RHS of recipe list has weird overlapping text. What is causing this?
- (image 8) LHS of recipe list has some weird icons - what is that?
- (image 9) The recipe details now has a skill up section - is this added by TradeCraft or some other addon?

## TradeCraft, later the same day (after R9-TC3 step-aside was built)

"Instead of stepping aside, if the addon detects ellesemereUI is selected - it should ask whether to use TradeCraft or EllesemereUI. Accordingly, disable this functionality in the other.
This should happen on new profile, or existing profile where this decision has not been taken.
Decision to be taken and action to be applied ONLY if EllesemereUI is also enabled (figure out which setting in EllesemereUI causes this).
If possible, in the selector, show side by side view of how TradeCraft shows it v/s how ellesemereUI shows it."

## 2026-12-16, after R9-TC4

"[Image #14] Working as expected now" (the Leatherworking window after picking TradeCraft and reloading: TradeCraft rows, no EllesmereUI restyle).

"mark all smoke passed and merge round 9"
