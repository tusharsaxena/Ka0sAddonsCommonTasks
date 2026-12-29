# Smoke tests

**31** checks from this run: 9 on features (part 1) and one tooltip check in each of the 22 addons (part 2). Part 3 lists 4 older
Loot History checks still without a result. The full steps are in each addon's `docs/smoke-tests.md`, the home of each row. The Result column is the owner's.

## Before starting

- `/reload`, or restart the client if an addon misbehaves. No new code file was added by this run.
- "Both" means Retail and WoW Forever, one result for each.
- **Loot History:** a Gold broker text of Account total picked before this update was the old default, so the game never saved it. It shows the
  new default until it is picked once more.

## Part 1. Features

| Addon | Row | Client | Check | Result |
|---|---|---|---|---|
| LootHistory | GOLD-11 | Both | The gold broker shows this character's gold and, once it moved, the session's change, on a profile that never picked a text | |
| LootHistory | GOLD-12 | Both | Hover the gold broker: the new window with a bar for each character, the 30-day gold line, then *Change, everyone* with a bar for each period. It closes when you move off, and follows the skin | |
| LootHistory | GOLD-16 | Retail | The Warband bank has its own bar and is in the total and the line; moving gold into it changes neither | |
| LootHistory | INS-31 | Both | Insights > History (or `/lh test`): amounts over 10,000 gold on Value By Source, its × Character chart and Gains Vs Losses By Character show gold, silver and copper uncut, also at the window's smallest size; Insights > Gold on All time too | |
| DropWatcher | COLL-10 | Both | Hover a crafting reagent's icon: `Kind: Reagent`. The rest of the row as before | |
| DropWatcher | COLL-13 | Forever | A tradeable, class-locked quest item (an Ahn'Qiraj idol, a Dire Maul class book) reads Quest item for every class: no upgrade, no Can't use, no toast. With Tradeable quest items unticked it stays out of Drops | |
| SearchMaster | IS-16 | Forever | Gathered from: the Skill column matches the nodes' own "Requires" line; `?` only where neither ForeverDB nor the library knows | |
| SearchMaster | IS-78 | Forever | An item from a chest with a Merged line in its tooltip: a plain percent when the chests together were opened 20 times or more, never 100% on a chest opened often | |
| SearchMaster | DIAG-15 | Forever | `/sm debug on`, hold the pointer on a quest creature: one objectives line per quest, a new one only when the count changes | |
| TradeCraft | CARD-22 | Forever | A recipe with an herb or ore: Gathered reads its kind and the skill the node asks for; never "Herbalism 0" | |

## Part 2. Tool window scale names only the addon's own windows

General > Window (its place in each addon's settings), hover **Tool window scale**. It names exactly these windows, and each one opens.
Every addon but PrettyChat and PremadeGroupsFilterExtension also says "Separate from Master scale."

| Addon | Row | Client | Windows it names | Result |
|---|---|---|---|---|
| AbsorbTracker | FADE-14 | Both | debug console, copy, simulator, performance, skin picker | |
| AuraMaster | FADE-14 | Both | debug console, copy, performance, skin picker | |
| BankLedger | PANEL-40 | Both | debug console, copy, export, simulator, skin picker | |
| BetterWho | PANEL-6 | Forever | debug console, copy, export, simulator, performance, skin picker | |
| CharacterLedger | SM-FADE-13 | Forever | debug console, copy, simulator, performance, skin picker | |
| CombatTrail | SM-CT-FD15 | Both | debug console, copy, simulator, performance, skin picker | |
| ConsumableMaster | FADE-15 | Both | debug console, copy, performance, icon, skin picker | |
| DropWatcher | FADE-15 | Both | debug console, copy, simulator, performance, skin picker | |
| KickCD | FADE-13 | Both | debug console, copy, simulator, performance, skin picker | |
| LibKa0sSkinTester | PANEL-27 | Both | debug console, copy, performance, skin picker | |
| LootHistory | PANEL-35 | Both | debug console, copy, export, simulator, performance, icon, skin picker | |
| MultiMeters | PANEL-71 | Retail | debug console, copy, export, simulator, performance, skin picker | |
| OutfitterReborn | FF-OR-15 | Both | debug console, copy, performance, icon, skin picker | |
| PanelMaster | FADE-14 | Both | debug console, copy, skin picker | |
| PartyFrameEnhanced | WIN-13 | Both | debug console, copy, performance, skin picker | |
| PremadeGroupsFilterExtension | FADE-13 | Retail | debug console, copy, skin picker | |
| PrettyChat | PANEL-35 | Both | debug console, copy, skin picker | |
| QuickComms | FADE-12 | Both | debug console, copy, performance, icon, skin picker | |
| RangeMaster | FADE-13 | Both | debug console, copy, simulator, performance, skin picker | |
| SearchMaster | PANEL-7 | Forever | debug console, copy, performance, icon, skin picker | |
| TradeCraft | FADE-10 | Forever | debug console, copy, performance, skin picker | |
| WhatGroup | FADE-11 | Retail | debug console, copy, skin picker | |

## Part 3. Still open from the gold and farm rounds of 2026-12-29

| Addon | Row | Result |
|---|---|---|
| LootHistory | GOLD-14 | |
| LootHistory | GOLD-15 | |
| LootHistory | FARM-87 | |
| LootHistory | FARM-74 | |

## Part 4. Your own character in Better Who (added 2026-12-30)

The steps are in BetterWho's `docs/smoke-tests.md`.

| Addon | Row | Client | What it checks | Result |
|---|---|---|---|---|
| BetterWho | INSPECT-33 | Forever | You are in History with your gear, talents, PvP and statistics | |
| BetterWho | INSPECT-34 | Forever | Gear, enchant and talent changes arrive by themselves; a fight is waited out | |
| BetterWho | INSPECT-35 | Forever | Rescan and Forget player on your own card | |
| BetterWho | UNITTIP-26 | Forever | The Better Who block on your own frame | |
| BetterWho | PARTY-27 | Forever | No row for you in the party summary | |
| BetterWho | WINDOW-19 | Forever | *Look up your target* on yourself opens your own card | |
| BetterWho | HOOKS-8 | Forever | **Better Who** on your own frame's right-click menu opens your own card | |
