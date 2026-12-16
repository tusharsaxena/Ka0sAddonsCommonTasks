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

## Record (2026-12-16)

Owner picks: CL = option B labels with option C numbers (canvas artboard "Chosen"); TC = B, step aside.
Lead gate re-run on the final trees: CharacterLedger Forever 1389 pass; TradeCraft Forever 879 pass; LootHistory Retail 3513 / Forever 3492 pass; luacheck 0/0 in all three.

- R9-SMOKE: 21 addons (774 results), bundle sheets 762 (issue batch 447, test/sim 97, fade 218). CommonTasks d6ae1f3.
- R9-CL2 (CharacterLedger 40ff549): `{spacer=true}` line, 4 px plus the 2 px line gap, above and below the green summary; Defense's "No crits from a +3 boss at N defense" is now its green summary line.
- R9-CL1 (CharacterLedger 1e294ad): tokens cl.labelYou/YouSub/Them/ThemSub and cl.heat1..5 (heat1/4/5 follow sem.good/warn/bad); per-column tones; thresholds in CharacterLedger `docs/tooltip-colors.md`. Lead calls listed there: no heat on armor/resist cuts or your own avoidance (class-dependent), helper rows stay body colour.
- R9-LH1 (LootHistory c43542e5): Holdings tab spec `scope = "all"`, `scopeFor(tab)` read by `initialFor` and `ResetView`.
- R9-LH2 (LootHistory 7d9d646c): the grip handed to the footer as `foot.grip`, relayout on show and hide.
- R9-TC2 (TradeCraft 2d9aa56): renames; buttons widened (TRACK_W 124, SHOP_W 136, folded "Add to list" 82).
- R9-TC1 (TradeCraft 30877c8): `Menu.ModifyMenu("MENU_PROFESSIONS_RECIPE_LIST_FAVORITE")`, tag from Forever UI source 1.60.1 `Blizzard_ProfessionsRecipeList.lua:65`; the game opens that menu only for learned recipes.
- R9-TC3 (TradeCraft aab0af6): with EllesmereUI's restyle on, no row profit (it stays in the row tooltip) and the count box moves to the row's right, 51 px in, left of EllesmereUI's dot and chance. Deviation from the mockup (count box shifted right on the left): on the left it covered EllesmereUI's recipe icon as well as the game's glyph, so it moved into the space the profit freed.

Follow-ups noted: LootHistory `--jobs auto` (sharded) runs fail 22 tests already on master (sequential gate green); LootHistory README badge and test-cases.md counts stale (sync-docs).

## Addendum: R9-TC4, the TradeCraft / EllesmereUI chooser (2026-12-16)

Owner direction (inputs, last section) replaces step-aside as the end state. EllesmereUI's switch is its "Profession Tabs" toggle, `EllesmereUIDB.professionTabs` (account-wide, reload-gated; EllesmereUIOptions `EUI_BlizzardSkin_Options.lua:2677-2694`). Owner rulings: the choice is per TradeCraft profile and re-applied at login (TradeCraft writes the EllesmereUI key to match and offers a reload); the chooser is built as drawn (canvas artboard "TradeCraft or EllesmereUI chooser", approved "ux looks good, go ahead"). Step-aside stays as the interim layout while the question is unanswered or a reload is pending.

P15 answered (TradeCraft f038d41): `hooked, 2 menus seen`; ROWS-20 passed in the owner's client. P16 answered (f474749): restyle `on`.
- R9-TC4 (TradeCraft 0f01efb, e01ee78): profile key `profession.owner` (ask / tradecraft / ellesmere, schema 6), modules ProfessionChoice + ProfessionChooser, settings row with three choices, popup TRADECRAFT_PROFESSION_RELOAD; writes only `EllesmereUIDB.professionTabs` (false, or cleared for on). Lead gate: Forever 893 pass, luacheck 0/0. Lead-accepted calls: × or Escape leaves "ask" for the session (asked again next login); the step-aside look holds until the reload; preview rows use item ids 13452, 9206, 13445, 13453 (CHOOSE-1 confirms). Smoke CHOOSE-1..8.
