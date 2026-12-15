# Fade and the folded mode marker (2026-12-15)

The owner's go-ahead, 2026-12-15, answering the test/sim run's report ("For you to decide"): **"Go ahead and do
both of these"**:

1. **The folded mode marker.** Several hosts hand-build a mode word (TEST MODE, SIM, SAMPLE) in a folded
   window's title bar, because the docked strip hides with the body (preview-mode, *A minimized window keeps
   a marker*). A shared LibKa0s option carries it instead.
2. **The fade, LibKa0s#98.** Every Ka0s window and HUD display fades in on show and out on hide,
   configurable per addon on a new General > Window tab. The issue body is the spec.

Branch everywhere: `feat/2026-12-15-fade-fold-marker`, from `master`. The owner asked, mid-planning on
2026-12-15, to merge the test/sim batch ("go ahead and merge the last batch"), so `feat/2026-12-14-test-sim`
is merged into `master` in its 19 addons and this repo before the rollout branches are cut. This repo's
branch was cut from that branch's head, which the merge puts on `master`.

## Calls made by the lead (no owner question needed)

| # | Call | Why |
|---|---|---|
| C1 | Fade defaults as the issue suggests: on, 0.2 s in, 0.2 s out; sliders 0 to 1 s in 0.05 s steps, 0 = no fade. | The issue names them; the owner wrote the issue. |
| C2 | The rows go on each addon's **General** page in a tab named **Window**: *Fade windows and displays*, *Fade-in duration (s)*, *Fade-out duration (s)*. Profile-scoped, additive paths, no schema step. | The issue's Settings section. |
| C3 | One library surface in `LibKa0s-Widgets-1.0` (a new secondary file): a fader a host attaches to a frame, show and hide that fade, reversal from the current alpha, a resting alpha honored, a per-owner config getter, and a test-kit way to run fades instantly or step them. The option rows come from `LibKa0s-Options-1.0` the way the skin picker's rows do. | The issue's *One library surface*. |
| C4 | A secure or protected frame fades **in** only; its hide is immediate, and a fade-out under way when combat starts finishes at once. Only alpha animates; no hook on a Blizzard frame. | The issue's combat and taint rules: a fade never delays a secure state change. |
| C5 | A toggle reads the **logical** state (a frame fading out counts as hidden), so a second press during a fade-out reverses it rather than re-hiding. | Reversal rule; `IsShown()` stays true until the real Hide. |
| C6 | The folded marker lives in `Fold` (WidgetsHeader): while folded and a mode is live, the fold shows the mode's localized word in the title bar in the mode's color (amber test, cyan sim; a flavor word such as SAMPLE or PREVIEW allowed) and keeps the docked strip hidden; expanded, the word goes and the strip is the marker. A host tells the fold when its mode changes. | Today's hosts' look, so no visual choice changes; one marker per mode on screen. |
| C7 | Library release **v1.134.0**, standard **v2.133.0** (renumber if taken), both tagged **locally only**. | Tags and merges wait for the owner's go-ahead. |
| C8 | Every addon re-vendors v1.134.0, gets the Window tab, routes its own standalone windows and HUD displays through the fader, and replaces any hand-built folded mode word with the fold's. Frames shown or hidden per update tick (single aura icons, rows, bars inside a display) are not displays and do not fade. | The issue's acceptance: library windows fade by re-vendoring; each addon routes its own frames. |

## Milestones

- **M1 Library and standard** (workflow 1): LibKa0s build (LK-FADE, LK-FOLD, release record, local tag
  v1.134.0), independent review with fixes, then the standard (STD-FADE: options-ui, standalone-windows,
  preview-mode's minimized bullet, changelog, local tag v2.133.0). Lead check, push the two branches and
  notes.
- **M2 Rollout** (workflow 2): per addon, FF-<n> commits: re-vendor, the Window tab, the fader on its own
  windows and displays, the fold's marker, tests first, smoke rows with blank Results, docs, inventory and
  badge; then an independent review with fixes and a `ka0s-review` note. Lead check, push 21 branches.
- **M3 Report**: `06_SMOKE_TESTS.md`, `99_REPORT.md`, memory. No merge, no tag push, no issue close until
  the owner's go-ahead.

`plan-data/m1.js` and `plan-data/m2.js` are the run scripts.
