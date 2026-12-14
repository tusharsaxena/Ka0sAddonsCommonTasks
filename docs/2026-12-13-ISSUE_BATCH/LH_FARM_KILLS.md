# Addendum: LH-FK, a Kills tab in Farm session details (owner, 2026-12-13)

The owner added this mid-planning, with a screenshot of the Farm session details window (tabs Items,
Money, Currencies, Costs, Activity, Log). It has no GitHub issue; the item id is `LH-FK`. Mockups:
https://claude.ai/artifact/4t2pNCChPT3UHWNyB9gt4u (third board).

## Owner rulings

- **Layout C:** a new **Kills** tab between Activity and Log, with these parts:
  - **The summary strip** above the table: kills (and kills/h), looted, money, items, XP (and XP/h),
    value, and value per kill.
  - **A Group by dropdown:** None, Mob, Subzone, Zone, and a 10-minute block. The default is Mob.
  - **Grouped rows:** Mob/group, Kills, Items, Money, XP, Value and Per kill. They are sortable, and each
    expands to its kills.
  - **Kill rows:** time, mob, subzone, items (count with quality swatches), money, XP and value.
  - **Tooltips:** a group row lists its top drops and its share of the session's value. A kill row lists
    that corpse's loot, money and XP.
- **Unlooted kills are listed**, marked "not looted", when the experience line names the mob
  (CHAT_MSG_COMBAT_XP_GAIN). The strip shows "Looted n" beside "Kills".

## Lead decisions

- **A new per-kill record in the session**, packed like the log, with a cap like `LOG_CAP` and trimmed the
  same way. Each entry holds the time offset, the creature ID decoded from the GUID (never a secret GUID),
  the mob name, the subzone and zone ids, items (itemID x qty), copper and XP.
- **Attribution:**
  - Loot from a KILL window is attributed to the corpse GUID of its slot. With AoE loot (several GUIDs in
    one slot), each GUID's slots go to that GUID.
  - Money comes from the slot's source.
  - XP comes from the XP chat line matched to the mob name within a short window. With no match, it goes on
    an unlooted kill row.
  - The name comes from the XP line, or else the loot window's corpse name through a GUID-to-name cache
    of the target or mouseover. If neither is known: "Unknown creature (id N)".
- **Retail:** the combat log is closed to addons. A kill with neither loot nor XP (max level, not looted)
  cannot be seen, and the tab footnote says so. The XP pattern is localized through the client's global
  format strings (COMBATLOG_XPGAIN_*), never hard-coded English.
- **Old sessions** show an empty Kills tab with a one-line note. There is no migration.
- **Export** follows the tab (LibKa0s-Export), one row per kill or per group as shown.
- **Tests and smoke:**
  - Tests: the record packing and trim, AoE attribution, XP matching, grouping, the totals equal the
    Items and Money tabs, and both clients.
  - Smoke rows: a kill farm with loot, AoE loot, an unlooted XP kill, grouping, and export.
- Sim and test data (`FarmTestData.lua`) gain kills, so the tab shows in test mode.
