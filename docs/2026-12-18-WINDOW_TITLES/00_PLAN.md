# Window titles read the addon's name, without "Ka0s" (2026-12-18)

## The request (owner, 2026-12-18)

Loot History's browser title bar reads "Ka0s Loot History". It "should just read Loot History". The
owner asked for three things:

- check this for all Ka0s addons;
- fix it wherever an addon doesn't conform;
- add it as an upstream standard.

## The rule (decided by the lead; the owner may override)

- **Plain name.** Every **window title bar** an addon draws reads the addon's name without the brand
  word, for example "Loot History". A view may follow the name as "Name · View", as Character Ledger's
  "Character Ledger · Professions" does.
- **Library windows too.** This includes the library windows the addon gives a title to: the debug
  console, the perf panel, the sim panel, and the copy and export windows. The library appends its
  own suffix, for example " — Debug".
- **The brand stays** where the addon appears in a list beside other addons' entries:
  - the TOC `## Title`;
  - the Blizzard settings category and the settings page headers;
  - the key-binding header;
  - the minimap/broker label;
  - the diagnostics markers;
  - CurseForge and the README H1, which have their own rules.
- **A sim or test word** after the name stays as it is today, for example "Range Master - SIM".

## The audit (lead's grep, 2026-12-18; each builder re-audits its repos in full)

A branded title (`"Ka0s …"` or a `BRAND` constant holding "Ka0s …") was found in these windows:

| Addon | Window |
|---|---|
| Loot History | browser (`modules/Browser.lua:938`) |
| Bank Ledger | browser (`modules/Browser.lua:1041`, `NS.BRAND_NAME`) |
| Skin Tester | showroom bar (`modules/Showroom.lua:450`); debug and perf (`NS.BRAND_NAME`) |
| Quick Comms | preview window (`modules/PreviewWindow.lua:261/263`); debug and perf (`NS.BRAND`) |
| KickCD | debug and perf ("Ka0s KickCD") |
| WhatGroup | debug ("Ka0s WhatGroup") |
| Combat Trail | debug and perf (`NS.BRAND`) |
| Drop Watcher | debug and perf (`NS.BRAND`) |
| Outfitter Reborn | debug and perf (`NS.BRAND`) |
| Multi Meters | debug and perf (`Constants.BRAND`) |
| Character Ledger | debug and perf (`Constants.BRAND`) |
| Premade Groups Filter Extension | debug (`BRAND`) |

These were already plain: Absorb Tracker, Aura Master, Consumable Master, Item Search, Loot History's
debug and perf, Panel Master, Party Frame Enhanced, Pretty Chat, Range Master, and TradeCraft (which
uses `BRAND_SHORT`).

## Execution

- **Branch:** `feat/2026-12-18-window-titles` in WowAddonStandards, in each addon fixed, and here.
- **WT-STD:** WowAddonStandards gets the rule in standalone-windows (*Title text*), an anti-pattern,
  the AUDIT.md title-bar step, NEW_ADDON_CONTEXT and NEW_ADDON.md, a changelog entry and a minor bump
  on the branch.
- **WT-<ADDON>:** in each addon, a failing test first (the title reads the bare name), then the fix,
  a smoke row with a blank result, and the gate.
- **WT-REV:** an independent read-only review.
- **Out of scope:** LibKa0s and Item Search, which are busy on `feat/2026-12-18-npc-search` and need
  no change.
- **Release:** no version bumps and no tags. Merging and the standard's tag wait for the owner's
  go-ahead.
