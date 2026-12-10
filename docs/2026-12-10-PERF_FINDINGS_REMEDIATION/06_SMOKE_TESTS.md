# Smoke tests: 2026-12-10 perf findings remediation

The owner runs these in game; nothing here has been marked passed by Claude. Fill in **Result** with
`pass`, `fail: <what>` or `n/a`. The 15 addons vendor LibKa0s v1.131.0 from their
`feat/2026-12-10-perf-findings` branches (the game loads the GIT checkouts, so check out the branch,
which they already are, and `/reload`).

## A. Every addon: library changes

| ID | Client | Steps | Expect | Result |
|---|---|---|---|---|
| PF-S-DEF1 | Retail | In each addon you use (AT, AM, CT, CM, DW, KCD, LH, OR, PFE, QC, RM, MM), make a **new profile** and close the first-run skin picker with its **X**; on a second new profile use **Escape**. | Ka0s Default is worn and shown as the skin in settings; the picker does not come back after `/reload`. | Passed (owner, 2026-12-10) |
| PF-S-DEF1 | Forever | The same in each Forever addon (adds CL, IS, TC; MM and PGFE are Retail-only). | WoW Forever is worn and shown. | Passed (owner, 2026-12-10) |
| PF-S-DEF1b | either | On a new profile, **preview** another skin (e.g. Obsidian) in the picker, then close without Apply. | The preview is undone; the client default stays worn and stored. | Passed (owner, 2026-12-10) |
| PF-S-DEF1c | either | On a profile that **already has** a non-default skin, open `/<slash> skin`, preview another, close. | The chosen skin stays; nothing is overwritten. | Passed (owner, 2026-12-10) |
| PF-S-DEF1d | either | On a new profile, enter combat with the skin picker up and close it with X. | Nothing changes during combat; after combat the client default is worn, no Lua error. | Passed (owner, 2026-12-10) |
| PF-S-LK1 | either | In any addon: `/<slash> perf start`, then `/<slash> perf finish` with nothing exercised. `/<slash> perf report`. | `(no bucket fired)` prints on the line under the bucket table header. A normal capture has no such line. | Passed (owner, 2026-12-10) |
| PF-S-LK2 | either | During a capture in Item Search, Loot History or Trade Craft, hover item tooltips. | The report's nesting note says the tooltip bucket was observed at top level (or within windowRender for IS), never unstated. | Passed (owner, 2026-12-10) |
| PF-S-RV | both | Log in, `/reload` twice in each addon. | No Lua error, no LibKa0s missing-module line; settings pages draw. | Passed (owner, 2026-12-10) |

## B. First-run preset defaults

| ID | Client | Steps | Expect | Result |
|---|---|---|---|---|
| PF-S-DEF2 | Retail, Forever | **Range Master:** new profile, close the first-run **preset** picker with its close mark (another new profile: Escape). | Chat says `Simple preset applied: 4 range display(s)`; Target/Focus/Pet/Mouseover dots show; the skin picker opens next. Closed in combat: Simple applies when combat ends. | Passed (owner, 2026-12-10) |
| PF-S-DEF2b | either | **Range Master:** new profile, press **Not now**. | Today: nothing is applied (deliberate skip). **Owner ruling pending**, see 99_REPORT.md. | Passed (owner, 2026-12-10) |
| PF-S-DEF3 | Retail, Forever | **Aura Master:** new profile, close the preset picker (X, then Escape on another). | Simple's three containers (player buffs, weapon enchants, player debuffs) show. (Already true before this run; confirm.) | Passed (owner, 2026-12-10) |
| PF-S-DEF4 | either | **Loot History:** new profile, close the toast preset picker with X (another: Escape; another: the gear). | Toasts switch to Simple's single feed; chat `[LH] Toast preset applied: Simple.`; the gear then opens Settings on Toasts > Presets. **Not now** keeps Advanced's two feeds. | Passed (owner, 2026-12-10) |

## C. Per-addon fixes

| ID | Client | Steps | Expect | Result |
|---|---|---|---|---|
| PF-S-CT1 | Retail | **Combat Trail:** HUD up, pull dummies with several spells and a pet. Change row icons/paw/height mid-fight, switch skin, resize the HUD width. | Spell rows update every beat; new spells slot in; pet rows keep the paw and color; rows, chart and pace bar restyle and re-lay immediately; no stale sizes. | Passed (owner, 2026-12-10) |
| PF-S-CT2 | Retail | **Combat Trail:** chart cooldown icons on, cast a long cooldown mid-fight; change the icon threshold mid-fight. | The icon appears within about a second; the threshold change applies at once. | Passed (owner, 2026-12-10) |
| PF-S-CT3 | Retail | **Combat Trail:** new capture with HUD and Race on (60-80 s arms on dummies, a real arm B). | Nesting footer present; new buckets hudRender, hudCasts, fightStart, loadout, firstHit each under their parent; HUD cost down from 1.09 ms/beat. | Passed (owner, 2026-12-10) |
| PF-S-CL1 | Forever | **Character Ledger:** window closed, capture a combat arm. Then open it, hover a weapon/Fishing skill row; put a lure on and let it expire; swap gear with the window and a detached block open. | bonusRefresh well under 1 ms/call (was ~4.5 ms); breakdown still lists item/enchant/buff sources; the lure bonus shows and ticks, then drops; the gear read lands in windowRender/detachedRender only when a window is open. | Passed (owner, 2026-12-10) |
| PF-S-CM1 | either | **Consumable Master:** `/cm debug on`, pull, loot or use a consumable mid-fight; `/cm resync` and `/cm rewritemacros` mid-fight. | One `[Calc] deferred to regen` line; bar counts still drop live; one `[Calc] reason=regen_deferred:...` rewrite when combat ends; the slash commands print only the deferral line in combat. Retail rogue: a poison dropping mid-fight catches up in the same regen pass. | Passed (owner, 2026-12-10) |
| PF-S-TC1 | Forever | **Trade Craft:** mats bar shown; loot/use a stack of a mat on the bar, with a category flyout open; loot a mat from a new category. | Counts update in place without flicker; the open flyout shows the new count; a new category or top icon rebuilds the bar. | Passed (owner, 2026-12-10) |
| PF-S-RM1 | either | **Range Master:** Target container shown, target something, `/rm diagnostics`; retarget a few times. | `[Ticker]` section: running, interval, `watched units (1): target x1`, a since-login line; forced refreshes rise on retarget. Next capture lists container.poll inside ticker.tick. | Passed (owner, 2026-12-10) |
| PF-S-OR1 | Forever | **Outfitter Reborn:** hunter, outfit of worn gear, capture 30 s+ of Auto Shot. Then hand-swap a bag item into a worn slot and move an item between bags (also on Retail). | **Record** bagSync ms/call (was 0.49); statePoll row present; outfit window and worn marks still follow swaps; no Lua error. | Passed (owner, 2026-12-10) |
| PF-S-QC1 | either | **Quick Comms:** auto-thank on, capture while taking a stranger's buff and fighting. | A thankAura bucket with calls > 0; the thank toast still appears after combat. | Passed (owner, 2026-12-10) |
| PF-S-MM1 | Retail | **Multi Meters:** `/mm debug on`, world visibility off, `/mm toggle` in a city, cross a combat edge. Then General visibility Never and repeat. | First: `#1=hide(world)->show(requested)` and diagnostics `overridden: shown (requested)`, `effective=` beside ShouldShow. With Never: window hidden, no `->show` suffix, no overridden tail. | Passed (owner, 2026-12-10) |
| PF-S-IS1 | Forever | **Item Search:** `/reload`, capture; in arm A hover bag items in combat and open `/is` to search and select rows. | tooltipBlock top level (or with windowRender); gear.rebuild/evaluate inside tooltipBlock; never unstated. | Passed (owner, 2026-12-10) |

## D. Captures still owed from the 2026-12-10 analyses (not regressions)

- Absorb Tracker Forever retake with an absorb source (Protection potion, mage Ice Barrier/Mana Shield).
- Party Frame Enhanced in a party of 2+ with a pet class; Drop Watcher DIAG-4 (group boss kill with loot in the clean arm).
- Aura Master with a fresh debuff or a lapsed buff in arm A; Quick Comms with the pad shown and callouts pressed.
