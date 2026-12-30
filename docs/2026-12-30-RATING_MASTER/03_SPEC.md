# Spec: Ka0s Rating Master

Folder and repo `RatingMaster`, public. Owner decisions are in [`inputs/OWNER_DECISIONS.md`](inputs/OWNER_DECISIONS.md)
and are cited as D1 to D12. **Our call** marks a choice the owner did not make and can overrule.

## 1. Intent

Hover an item and see what it gives **your** character, and what you gain or lose by wearing it. RatingBuster is the
model (D1). Rating Master should need no setup, stay short until you ask for more, and let you change nearly everything.

**It fails, even if it runs, when:**

- it shows a wrong number as fact;
- it makes hovering over a full bag stutter;
- it breaks or taints the game's tooltips, or fights Pawn, Loot History or Search Master;
- it contains RatingBuster or StatLogic code or tables. Both are GPL v2 and this addon is MIT. Nobody working on it opens
  their source, including the copy installed in the owner's Forever client. Observing the addon's output in game is fine.

## 2. Scope

**First version:** text on item lines, the summary block in three looks, full detail on Shift, comparison for every slot,
the upgrade figure, stat lists chosen by class, settings with a live preview, both clients.

**Later, not now:** buffs you choose to assume, hit cap warnings, filling empty sockets, a window of its own, and ignoring
enchants or gems when there is no reliable way to read them (see §5).

## 3. Approaches considered

| Approach | Trade-off |
|---|---|
| **Ask the game, fall back to sourced formulas (chosen, D10)** | Stays right when Blizzard changes a number. Depends on in-game checks |
| Ship full tables per class and level | Works without the game's help. Goes stale with each patch, and published Forever figures already disagree |
| Read every number from tooltip text | Catches odd effects. Breaks per language, and is the slowest |

## 4. Working out the numbers

Three separate parts, each testable without the game:

1. **Reader:** item link in, a plain list of stats out, plus what it could not count.
2. **Converter:** stats and your character in, results out (health, crit and so on), each with its source and an
   "estimate" flag.
3. **Comparer:** two results in, the change out.

**Reader.** `C_Item.GetItemStats` first. A stat it does not report is read from the tooltip's lines (`C_TooltipInfo`) by
matching the client's own localized strings, never typed English (localization standard). Each stat is counted once, never
from both. Anything unmatched, use and proc effects, and set bonuses you do not have go in the "not counted" list.

**Converter.** In this order: a client function; a formula from Blizzard's own interface code; a published formula,
flagged as an estimate.

| From | Client function | Clients |
|---|---|---|
| Rating to percent | `GetCombatRatingBonusForCombatRatingValue` | both |
| Attributes to attack power | `GetAttackPowerForStat`, `GetRangedAttackPowerForStat` | both |
| Agility and Intellect to crit | `GetCritChanceFromStat`, `GetSpellCritChanceFromStat` | Forever |
| Stamina to health | `UnitHPPerStamina` | both |
| Agility to dodge | `GetDodgeChanceFromAttribute` answers for your current Agility; scaled to the item's | both |
| Agility to armor | none; 2 each, from Blizzard's Forever character sheet | Forever |
| Strength to block value | none; 1 for each 20, same source, shield classes only | Forever |
| Intellect to mana | none; 15 each past the first 20, same source; not for warriors or rogues | Forever |
| Spirit to regen | `GetManaRegenFromSpirit`, `GetHealthRegenFromSpirit` answer for your current Spirit; scaled to the item's. Health while standing is 0.75 of it | Forever |

**Mana per 5 seconds is two results.** *Mana per 5s* is what gear gives all the time. *Mana per 5s (not casting)* is
Spirit's. The mockups show 13 Intellect giving 1.3 mana per 5s, copied from the owner's RatingBuster screenshot. Blizzard's
character sheet has no such rule for players, so Intellect gives no regen unless a talent with a source does.

**What `~` means.** Only that the number comes from a published formula instead of the client or Blizzard's own interface
code. An answer from a client function carries no `~`. What these functions return is not yet confirmed in game, so the probe
run (§10) comes before the main smoke test, and a function that answers wrongly is replaced in code.
 Character Ledger's
`defaults/StatMeaning_Forever.lua` already records several of these formulas with sources and is ours to reuse. A function
the client lacks drops that line; it never guesses.

Where a conversion is not a straight line (the first 20 Stamina, Retail's diminishing returns), the change is worked out at
your current totals: the result with the new item, less the result now.

**Talents (D7).** Talents that multiply a stat or turn one into another are counted from a small per-class table, built from
public game data with a source per row. Buffs, food and elixirs are not counted. On Retail, first version, a talent counts
only where a client function already includes it (**our call**: Retail's talents change often, and its rating figures matter
most).

**Combat.** Character values can be secret in combat. The converter then uses the last values it read outside combat.
A secret value is never compared, added or printed.

### The stats

One fixed catalog. A result a client does not have is not listed there.

| Group | Results | Clients |
|---|---|---|
| Attributes | Strength, Agility, Stamina, Intellect; Spirit (Forever) | both |
| Basics | Health, Mana, Mana per 5s, Mana per 5s (not casting), Health per 5s, Armor | both, regen on Forever |
| Physical | Attack power, Ranged attack power, Hit, Crit, Ranged hit, Ranged crit, Haste, Expertise, Weapon skill, Weapon damage per second, Weapon speed | both, less where absent |
| Spell | Spell damage, one per school, Healing, Spell hit, Spell crit, Spell haste, Spell penetration | Forever |
| Defense | Defense, Dodge, Parry, Block, Block value, Resistances (one per school) | both, less where absent |
| Retail | Mastery, Versatility, Leech, Avoidance, Speed | Retail |

**Defaults (our call).** *Always*: what the class and tree or specialization is played for, plus Health, at most eight.
Weapon damage per second is *Always* on weapons for physical classes. Attributes are *With Shift* on Forever, where their
results are shown instead. On Retail the main attribute and Stamina are *Always*. Everything else the class can use is *With
Shift*, and the rest *Never*.

## 5. Comparing

- **One slot:** against the item worn there.
- **Rings, trinkets, and one-handers you can dual wield:** against both worn items, one column each. The heading names the
  better swap by upgrade figure; with no figure there is no recommendation.
- **Two-hander:** against main hand and off hand together.
- **Main hand or off hand while wearing a two-hander:** against the two-hander, with the line "Leaves your off hand empty"
  (or main hand).
- **Empty slot:** the change equals the item's total, and the badge reads "Empty slot".
- **An item you are wearing:** no block by default; a setting shows its totals.
- **An item your class can never use:** no block.

Items compare as they are, with their own enchants and gems (D6). The *Ignore enchants and gems* switch appears only if
the in-game check shows we can remove them reliably.

Set bonuses: an active bonus on worn gear that the swap would break is listed under "Not counted" (**our call**).

## 6. What it draws

### 6.1 On the item's lines

Yellow text in brackets after a stat, such as `+13 Intellect (+203 mana, +0.23% spell crit)`. At most two results on a line; Shift shows
all. The line pattern comes from the client's own strings (`ITEM_MOD_...`), so it follows the player's language. A line with no
such string is left alone. This is the addon's own code, guarded against secret values: LibKa0s's tooltip block never reads a
line's text.

### 6.2 The block

It sits under the item's text and uses `LibKa0s-TooltipBlock-1.0`, so fonts and colors follow the skin. Heading, badge, what
it compares against, then the stats in your order. The library's rows have two columns, so the third column, the badge and the
bars are regions hung on the line with fixed widths. Nothing measures the game's tooltip, whose width can be secret.

| Layout | Shows |
|---|---|
| **Table** (default) | This item's total and the change |
| **Bars** | The change, with a bar. Bars are scaled per stat, so lengths are not comparable between stats |
| **Gain and lose** | Two lines |

The two-column comparison (§5) uses the table in every layout.

A stat with nothing on either item is left out. An unchanged stat shows by default, with a switch.

### 6.3 Holding Shift

Adds the stats set to *With Shift*, where each result comes from ("16 rating, 8 for each 1%"), and what was not counted. `~`
marks an estimate, with a footnote only when one is shown. By default the game shows the worn item on Shift too; both appear.
The key can be Shift, Ctrl, Alt, or always on.

### 6.4 Which stats

Each stat is *Always*, *With Shift* or *Never*, in an order you drag, as Better Who's tooltip page does. The first list comes
from your class and most-invested talent tree (Forever) or specialization (Retail), and follows you until you edit it. An
edited list is kept per class and tree or specialization, in the profile.

### 6.5 The upgrade figure

A badge: `Upgrade 2.4%`, `Downgrade 3.1%` or `No change`. Source, in *Automatic*: Pawn if loaded, else your own weights, else
no badge. Other choices are Pawn, My weights and Off.

It is (new value less old value) divided by old value. If the old value is zero or less there is no percentage. The value is
the score of the item itself, not of your whole character. With Pawn, it is Pawn's value **with** enchants and gems, so the
badge agrees with the rows above it (D6). It can therefore differ from the figure Pawn prints, which leaves enchants out
(**our call**). LibKa0s's shared Pawn read also leaves them out, so this addon reads Pawn itself. If Pawn is not ready, the badge is missing until the next hover.

Own weights cover every stat the reader knows, and import a Pawn string. LibKa0s's scorer knows twelve stats and lacks spell
power and hit, so the wider list lives in this addon first and a LibKa0s issue asks for it there (**our call**).

### 6.6 The game's comparison lines

Hidden by default (D8): the "If you replace this item" lines under the worn item's tooltip. Only those lines go, along with the "press a key to swap" hint that belongs to them; the worn
item's tooltip stays. The game adds them after the item's own text, so they are removed after that step, never by replacing a
Blizzard function. If they cannot be removed cleanly and without taint, the lines stay and the switch is not offered.

## 7. Settings

Pages: General, Item lines, Summary, Stats, Comparison, Upgrade figure, Profiles. The mockups show Summary and Stats.

**Live preview.** Four sample items (chest, ring, two-hander, trinket), a Normal and a Shift view, updating as you change
options. The mockup draws it inside the page. The game's settings page is likely too narrow, so it is a panel docked to
the right of the settings window (**our call**). It never floats alone: *Test mode*, `/rtm test` and the skin picker open the settings with the panel
beside it, and closing the settings ends it. It carries the standard's test marker, ends when combat starts and is refused
during combat. Samples are our own made-up data and are never passed to the client as items.

Launcher menu: Enabled, Test mode. There is nothing to lock and no main window. Skin picker preview: test. No sim mode,
since nothing here is driven by combat events.

Slash commands: `/rtm` and `/ratingmaster`, with the standard verbs, `test`, and `probe` (§10).

## 8. Working with others

- **Pawn, Loot History, Search Master, Better Who:** each adds its own lines, and Rating Master never edits theirs.
- **RatingBuster:** both would add the same facts. One chat line per session says so; nothing is disabled.
- Tooltips covered: the main item tooltip and chat links. The worn-item tooltips get line text but no block.

## 9. Speed

Results are kept per item link until your gear, talents, level, weights or settings change. A repeat hover does no new work
and creates no garbage. First-time work on an item stays under 2 ms and a repeat under 0.1 ms, checked by the offline
performance suite.

## 10. Checks in the game

`/rtm probe` records these to the addon's saved data, for the owner to run once per client:

1. What `GetItemStats` returns for vanilla items: which stats, and are enchants, gems and set bonuses included?
2. What each client function in §4 returns, against the character sheet. The owner's RatingBuster screenshot gives two
   reference points: 16 spell hit rating is 2.00%, and 28 spell crit rating is 2.00%.
3. Which tooltip values are secret in combat.
4. Whether the game's comparison lines can be removed cleanly.
5. Whether pressing Shift redraws an open tooltip, or the addon must do it.

The build does not wait: each is coded behind one replaceable function.

## 11. Done when

- It follows the Ka0s WoW Addon Standard: gate green on both clients, no function above CCN 15, first audit recorded.
- The reader, converter and comparer have tests, including every slot case in §5 and both screenshot figures.
- The docs, the smoke list and the probes are written. Smoke results are the owner's to fill in.
- The repo is public with its feature branch pushed. No merge, tag, CurseForge project or roster row without the owner.
