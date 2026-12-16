# Owner feedback, round 9 (2026-12-16)

Inputs: `inputs/owner-feedback-9.md`, images 1-9. Branch everywhere: `feat/2026-12-16-owner-feedback-r9`.
Mockup canvas: https://claude.ai/artifact/M2NFCFrQXuW9dZuMTo8XBK (CL options A/B/C, TradeCraft fixes A/B).

| ID | Repo | Item | Waits on |
|---|---|---|---|
| R9-SMOKE | 21 addons + CommonTasks | Every smoke check added or changed since `2.0.0-release` marked `pass (owner-marked 2026-12-16)`, on the owner's word. Rule: a blank result is filled only when git blame puts a line of its check after the tag (`plan-data/mark-smoke.py`). Bundle sheets 2026-12-13, 2026-12-14 and 2026-12-15 (fade) filled. Forever probes (`docs/forever-probes.md`) are questions, not pass/fail checks, and are left blank. | - |
| R9-CL1 | CharacterLedger | Tooltip colour coding: numbers and left-hand labels, per the option the owner picks; applied to every tooltip kind | owner pick |
| R9-CL2 | CharacterLedger | 6 px of space above and below the green summary line (all options) | - |
| R9-LH1 | LootHistory | Holdings opens on Character: All (tab spec `scope = "all"`; `initialFor` and Reset read it); Save / Clear / Reset rules unchanged; the scope is still never saved | - |
| R9-LH2 | LootHistory | History footer: the hidden grip's 22 px inset goes (the grip is wired into the footer as `foot.grip`, relayout on show and hide) | - |
| R9-TC1 | TradeCraft | Recipe list right-click: the game's menu gains Add to shopping list and Add to tracker | - |
| R9-TC2 | TradeCraft | Renames: "+ Shopping list" to "Add to shopping list", "Track" to "Add to tracker" (menus, buttons, docs, tests) | - |
| R9-TC3 | TradeCraft | Row overlap with EllesmereUI's dot and chance column, and the game's half-covered skill-up glyph | owner pick (A or B) |

## Findings (answers to the owner's questions)

- **TradeCraft, overlapping right-hand text (image 7):** EllesmereUI's profession restyle (`EllesmereUIBlizzardSkin/Frames/EUI_BlizzardSkin_ProfessionTabs.lua:566-583`) puts a 6 px difficulty dot and a 34 px skill-up chance % at the row's right end (`pct` at RIGHT -4). TradeCraft's profit is anchored at RIGHT -6 (`modules/RecipeList.lua:663-665`), on top of it. Long, negative or multi-coin values collide most.
- **TradeCraft, left-hand glyphs (image 8):** the game's own `SkillUps` marker on each row, half covered by TradeCraft's count box (documented in TradeCraft `docs/known-limitations.md:96-99`).
- **TradeCraft, SKILL UP panel (image 9):** EllesmereUI's (same file, :825-905: "SKILL UP", "You: %d", "%d%% chance"). Not TradeCraft.
- SkillUpForever, which TradeCraft's comments name as the right-edge owner, is not installed in the owner's Forever AddOns.
