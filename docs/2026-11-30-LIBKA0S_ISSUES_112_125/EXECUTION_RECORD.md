# Execution record

## 2026-11-30

- Bundle created; owner grill answers recorded in 00_PLAN.md (Scope table).

## 2026-12-01: #120 grill (owner rulings, binding over 03_UNLOCK_MODE_SPEC.md)

Mockup: https://claude.ai/artifact/HVUNwhKVZTCTEfFZVXw3fu

| Q | Ruling |
|---|---|
| Q1 look | **Keep today's look**: 18px, solid skin edge, 2px gap. No dashed token. |
| Q2 grow label | **No**: labels unchanged (name only). |
| Q3 marker | **No change**: the tagged-handle option stays (preview-mode as today). |
| Q4 sideways/centered growth | Anchor on **top**; compound directions decide by their vertical part. |
| Q5 close (X) | **Optional** on a HUD anchor (X = lock is redundant); standalone-windows amended. |
| Q6 coverage | **Only displays already on DragHandle**; hand-built unlocks (CombatTrail lanes, PFE holders, PanelMaster, OR bar) unchanged. |
| Q7 drops | **Free drop, opt-in snap**: saved where released, clamped only to the screen; opt-in `snap` highlights and measures on the extent; Feed's NUDGE_MAX drop clamp lifted, with a 2600-unit UIParent test. |
| Q8 right-click | **Page + instance** (no tab requirement); one `openSettings` drives gear and right-click, the strip's right-click included while unlocked. |
| Shape | **Options on DragHandle**: an opt-in place spec (extent, grow, side) on DragHandle + `DockTestStrip` `dock="anchor"` (strip beyond the handle, flips together); no new composite. |

LK-120 therefore builds: anchor width = max(extent width, measured label width); side from grow (UP -> bottom, else top); strip beyond the handle on the same side, taking the handle's slot when locked; flip together near the screen edge; strip takes the mouse while unlocked and routes right-click to openSettings; free-drop record helper + opt-in snap (pure Nearest core, extent-measured, highlight); Feed drop clamp lifted. Existing hosts are unaffected until they opt in.

## 2026-12-01: M3 + M4 built

- All 14 items done. LK-120 per the rulings; the existing FeedInput toast anchor is not converted to the new place spec (adoption or follow-up). Behavior change: a saved Feed nudge above 600 now reads back as saved (the intended #120 fix; Loot History sees it at re-vendor).
- STD-01: standard v2.125.0. `check-standard.sh` libka0s-counts reads the newest LibKa0s **tag**, so it stays red until v1.123.0 is tagged; merge order is LibKa0s (tag) first, then the standard.
- REL-01: the CHANGELOG block is dated 2026-12-01 (releasing.md convention for a prepared release); seven functions above CCN 15 were split with no behavior change; re-vendor notes (test_toc_paths suite entry, BankLedger.toc:64 and PanelMaster.toc:77) are in the CHANGELOG.
