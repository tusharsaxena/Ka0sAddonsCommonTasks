# Addendum: type-ahead, the missing caret and the Wowhead Link window (2026-12-22)

Added after M3. The plan files are frozen; this file records what the owner's in-game checks turned up and what was done about it.

## Owner reports (2026-12-22 evening)

1. Item Search: "the list shows nothing until I press Enter" (the FU-IS-TYPE item, open since M2).
2. "There is no visual indicator that control is in the search box ... I was expecting some sort of cursor": the same in every library search box.
3. The Wowhead Link window looks horrible: remove the resize grip and the scroll bar, put the link in a one-line box (see `inputs/wowhead-now-2026-12-22.png` and `inputs/wowhead-wanted-2026-12-22.png`), centre the Close button and make the window narrower.

## Cause (items 1 and 2), from the owner's `[SEARCH]` debug log

- FU-IS-TYPEDBG (ItemSearch `684fd5d`) added `[SEARCH]` lines along the typed path. The owner's log showed `typed "frost"` hundreds of times a second at one text, and `matches painted` every frame before any key.
- The library search box (LibKa0s `WidgetsSearchBox.lua`, minor 1, PL-LK-148 `ebb73e1d`, 2026-12-19) called `SetTextInsets` inside its own OnTextChanged on every change, to make room for the clear mark. The Forever client fires OnTextChanged again after `SetTextInsets`, so the box re-fired itself once a frame forever.
- Every re-fire restarted Item Search's 0.25 s debounce, so the typed search never ran; Enter skips the debounce. Every re-fire also reset the caret's blink, so no caret showed in any library search box.

## What was done

| Id | Repo | Commit | What |
|---|---|---|---|
| FU-IS-TYPEDBG | ItemSearch | `684fd5d` | `[SEARCH]` debug lines along the typed search |
| FU-IS-WHBOX | ItemSearch | `5a4f416` | The Wowhead Link window as Item Search's own fixed 400 x 150 window: one-line link box, no grip or scroll bar, centred Close |
| FU-LK-SBLOOP | LibKa0s | `e6dda225` | The search box sets its insets only when the clear mark appears or goes, and a non-typed change of the same text is inert (WidgetsSearchBox 2). Four new cases failed first |
| FU-LK-REL2 | LibKa0s | `a8a57746`, `b3686ebf` | v1.139.1, release run green; tag `v1.139.1` local only |
| FU-RV2-ItemSearch | ItemSearch | `0209936` | Re-vendor v1.139.1 |
| FU-RV2-<Addon> | the other 20 addons | (see the execution record) | Re-vendor v1.139.1, on the owner's go-ahead after their check |

## Owner check (2026-12-22, 23:26 log)

The owner confirmed "everything works as expected" in Item Search on Forever: one `typed` line per key, then one `search "frost"` line about 0.25 s after the last key, results without Enter, and the caret shows. The Wowhead Link window was checked in the same session.

## Smoke rows added

| Id | Check | Result |
|---|---|---|
| SB-1 | Item Search: type a word and stop; results appear without Enter | passed (owner, 2026-12-22) |
| SB-2 | Item Search search box shows a blinking caret while it has focus | passed (owner, 2026-12-22) |
| SB-3 | Every other addon window with a library search box (Drop Watcher, Loot History, Bank Ledger, Skin Tester, and the rest): typing filters as you type and the caret blinks | |
| WH-9 | The new Wowhead Link window (Ctrl-Alt-W over an item) | passed (owner, 2026-12-22: "everything works as expected") |
