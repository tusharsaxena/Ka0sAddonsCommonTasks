# Round 9 smoke checks (owed by the owner)

Every check lives in its addon's `docs/smoke-tests.md` (probes in `docs/forever-probes.md`), on branch `feat/2026-12-16-owner-feedback-r9`.

| Addon | Client | Checks | What they cover |
|---|---|---|---|
| CharacterLedger | Forever | SM-R9CL-1 .. 8 (8) | Weapon tooltip label tints and heat-scale numbers per column; Defense tooltip; a stat tooltip; currency and reputation rows; the broker tooltip; space around the green summary; colours follow a skin switch |
| LootHistory | Retail + Forever | HIST-68, HIST-69 (2) | Holdings opens on Character: All (Clear and Reset return there); a locked History window's footer has no gap at the right |
| TradeCraft | Forever | TREE-35, ROWS-20 .. 23, CHOOSE-1 .. 8 (13); probes P15, P16 | Renamed buttons fit; the recipe row menu's two entries (ROWS-20 passed in game 2026-12-16); rows with and without EllesmereUI's restyle (ROWS-22 now the interim look); the TradeCraft / EllesmereUI chooser, its two choices, the login re-apply and the settings row |

23 checks in all. ROWS-20 and CHOOSE-3 passed in game; the other 21 were marked `pass (owner-marked 2026-12-16)` on the owner's instruction ("mark all smoke passed and merge round 9").
