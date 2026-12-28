# 26 Darkmoon cards (Two of Warlords) are not tracked: a tradable quest-class item falls to "Everything else", off by default (OPEN)

## What happens

On WoW Forever, a group roll on **Two of Warlords** (item 19259, rare) is not tracked. The roll popup's Drop Watcher card says only `Item`, and the drop does not appear in the window or in History.

Reported from a screenshot of the roll on 2026-12-27.

## Why (read from the code and the client's data, not tried in game)

- The client files the card under the **Quest** item class (class 12, subclass 0). It has no equip slot, so it matches none of Drop Watcher's kinds and falls to the last one, *Everything else that is rolled on* (`settings/SchemaRows.lua:159`, category `other`).
- That setting is **off by default**, so the drop is left out. The popup's card still names the kind, which is why it reads `Item`.
- Unlike an ordinary quest item, the card is **not soulbound**: it can be traded and sold, and people roll on it for its value.

All 32 Darkmoon cards (Ace to Eight of Beasts, Elementals, Portals and Warlords) have the same data on build 1.60.1.71619: class 12, no binding, rare.

## Workaround

Tick *Everything else that is rolled on*, or add the item to the *Always watch* list. The first also brings in ordinary quest items.

## Proposed

- Treat an item of the Quest class that does **not bind** as something worth watching, on by default, apart from soulbound quest items. Darkmoon cards get a kind of their own name (for example `Darkmoon card`) instead of `Item`.
- Decide whether that is a new row beside *Lockboxes*, *Containers* and *Crafting reagents*, or a narrower default for the existing one. Forever has 126 unbound Quest-class items of uncommon quality or better, so the list should be looked through first.
- Check the same case on Retail, where Darkmoon cards may be filed differently.

## Done when

- A roll on any of the 32 cards shows in Drops and History with the default settings, and the popup's card names its kind.
- A soulbound quest item still does not show by default.
- Tests cover both, and there is a smoke row for each client.



