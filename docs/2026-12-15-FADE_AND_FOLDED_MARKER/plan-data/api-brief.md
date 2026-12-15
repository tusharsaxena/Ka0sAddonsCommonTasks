# LibKa0s v1.134.0 host brief (M1 result, for the M2 rollout)

LibKa0s v1.134.0 (unreleased, branch feat/2026-12-15-fade-fold-marker in /mnt/d/Profile/Users/Tushar/Documents/GIT/LibKa0s). In the snippets W = LibStub("LibKa0s-Widgets-1.0") and O = the host's Options instance (LibKa0s-Options-1.0 :New(d)).

== FADE (WidgetsFade.lua minor 1, Widgets key 32.4.7.19.3.8.8.9.6.2.3.1.1) ==
Config, one per owner (owner = the addon's folder name, the same string as d.addonName):
- W.RegisterFade(owner, source): source is a table, or fn() returning a table, that holds { fade = bool, fadeIn = seconds, fadeOut = seconds }. It is read at every show and hide, so a settings write or a profile switch needs nothing else. W.RegisterFade(owner, nil) forgets the owner.
- W.FadeConfig(owner) -> on, fadeIn, fadeOut. Values clamp to 0..1. A missing, non-number or secret field takes its default. 0 means no fade.
- W.FADE_DEFAULTS = { fade = true, fadeIn = 0.2, fadeOut = 0.2 }. W.FADE = { MIN = 0, MAX = 1, STEP = 0.05 }.
- An owner that registered nothing gets the defaults, so it fades.

Frame-level calls (each attaches a fader on first use):
- W.FadeShow(frame, owner)
- W.FadeHide(frame, owner)
- W.FadeSetShown(frame, on, owner)
- W.FadeToggle(frame, owner)
- W.FadeShown(frame) -> logical shown. It is false from the moment a fade-out starts. A frame with no fader answers frame:IsShown().
- W.FadeIsFading(frame) -> "in" / "out" / nil
- W.FaderOf(frame) -> the fader or nil

Explicit fader: W.Fader(frame, { owner = addonName, alpha = number or fn(host) (the resting alpha, which a display with an opacity setting MUST state), secure = bool or fn(host) (default frame:IsProtected()), host = any }) -> fader. Calling it again on the same frame merges the spec. Methods:
- fader:Show(), :Hide(), :SetShown(on), :Toggle()
- :IsShown() (logical), :IsFading(), :Finish()
- :Alpha(), :RestingAlpha(), :SetRestingAlpha(a)

Behavior:
- A show during a fade-out reverses it from the current alpha, and a hide during a fade-in reverses the other way. The reversal runs at proportional speed.
- A fade-out ends with the real Hide, then the resting alpha is put back. If the frame's OnHide starts a new fade on it, the resting alpha is not put back over that fade.
- A frame that someone else hides mid-fade (Escape, a host's plain Hide) ends its fade at the next step. A FadeShow that arrives before that step shows the frame afresh.
- Every show of a routed frame MUST go through the fader. A plain frame:Show() during a fade-out is invisible to the fader, so that fade-out still hides the frame. Do not route pooled frames (rows, icons and bars inside a display never fade, C8). If one is routed anyway, call fader:Finish() before releasing it.
- A display whose opacity changes MUST tell the fader through spec.alpha or SetRestingAlpha. A bare SetAlpha is overwritten by the stale resting alpha at the next fade.
- A secure or protected frame fades in only and hides at once. In combat both Show and Hide return false and do nothing.
- When combat starts, every fade-out finishes at once.

Wiring a host toggle:
- (1) In OnInitialize: W.RegisterFade(addonName, function() return self.db.profile.general end), or whatever table holds the three keys.
- (2) In defaults/: general = { fade = true, fadeIn = 0.2, fadeOut = 0.2 }, or merge lib.FadeDefaults().
- (3) On the General > Window tab: rows = O.FadeRows{ base = "general" }.
- (4) Each of the host's own window and HUD show/hide calls goes through W.FadeShow(frame, addonName) and W.FadeHide(frame, addonName). A toggle reads W.FadeShown(frame).
- Guard each call with `if W.FadeShow then ... else frame:Show() end` only if the host must run on a pre-1.134 copy. It should not need to after the re-vendor.

== OPTIONS ROWS (OptionsAppearance.lua minor 9, Options key 41.5.48.4.7.2.9.19.3.2.4.22.3.13.7.5.8.9.14.3.1.2.5.2) ==
O.FadeRows(spec) (library form lib.FadeRows(spec)) returns 3 schema rows in this order:
- <base>.fade: bool, "Fade windows and displays"
- <base>.fadeIn: number, min 0, max 1, step 0.05, default 0.2, "Fade-in duration (s)"
- <base>.fadeOut: same range and default, "Fade-out duration (s)"

spec fields:
- base (required)
- page (default "general")
- group (default lib.WINDOW_STRINGS.TAB = "Window")
- subgroup
- owner (the instance member defaults it to d.addonName): while the fade is off, both sliders are disabled through W.FadeConfig(owner). This works only once the host has called W.RegisterFade(owner, ...).
- strings (overrides keys of WINDOW_STRINGS)
- onChange(key, value), where key is "fade", "fadeIn" or "fadeOut"

Each row carries key, page, group and subgroup. The host concatenates the rows into its Window tab rows.
lib.FadeDefaults() returns a fresh { fade = true, fadeIn = 0.2, fadeOut = 0.2 }.
lib.WINDOW_STRINGS = { TAB, FADE, FADE_TIP, FADE_IN, FADE_IN_TIP, FADE_OUT, FADE_OUT_TIP }.

== HEADLESS / SUITES ==
Kit revision 76: mock_base sets the global LIBKA0S_FADE_MODE = "instant", so every fade completes inside its show or hide call. A suite asserting end state needs no change. It only re-pins KIT_VERSION from 75 to 76 and any moved MODULES pin.
To test the ramp:
- W.FadeMode("live")
- W.FadeStep(seconds) to advance, or W.FadeFinish() to complete everything (returns the count)
- W.FadeActive() -> number running
- Restore with W.FadeMode(nil). The nil must be explicit; with no argument FadeMode only reads.
A suite that loads its own mocks without the kit mock must set LIBKA0S_FADE_MODE = "instant" itself or call W.FadeMode("instant").

== FOLD MARKER (WidgetsHeader.lua minor 6) ==
W.Fold(frame, { ..., marker = { mode = fn(host) -> "test" | "sim" | nil (required), anchor = region or fn (default frame.title), word = string or fn(host, kind) (default "TEST MODE" / "SIM"), strips = { stripFrames } (hidden while folded), gap = 8, place = fn(fs, host), parent, font, owner (default spec.owner) } })

Methods:
- fold:RefreshMarker(): call it when the mode changes. Every fold lay-out also runs it, after onFold.
- fold:Marker() -> the FontString
- fold:MarkerShown() -> bool

The marker color is the owner's skin strip.test / strip.sim at full alpha. Without a skin it falls back to amber or cyan. The marker copies the anchor's font once, when it is built.

The fold never shows a strip. On expand, the host's own strip logic shows it again; run that logic from onFold(host, folded).

Adoption: remove the hand-built folded mode word (a modeBadge FontString or a title suffix) and pass spec.marker.

== LIBRARY WINDOWS ALREADY ROUTED ==
These fade with the host's registered config or the defaults; hosts owe nothing for them:
- DebugLog console: D:IsShown() is logical
- CopyWindow
- Export modal
- Perf panel: IsPanelShown is logical
- Sim step panel: IsPanelShown is logical
- WaypointArrow: arrow:IsShown() is logical
- IconBrowser and the skin picker: fade in only
Escape (UISpecialFrames) still hides them at once, with no fade-out.

MODULES pins that move:
- WidgetsCopyWindow 9, WidgetsHeader 6, WidgetsFade 1
- OptionsAppearance 9, OptionsSkinPicker 14
- DebugLog 25, ExportWindow 2, PerfPanel 15, SimPanelRender 8
- IconBrowser 5, WaypointArrow 5

== ADDITIONAL RULES FROM THE LIBRARY REVIEW AND THE STANDARD (v2.133.0) ==
- Every show of a routed frame must go through the fader: a plain frame:Show() during a fade-out is invisible to it and the fade-out still ends in a real Hide.
- A display with an opacity setting MUST state its resting alpha (spec.alpha, or SetRestingAlpha on every opacity change); a display that sets SetAlpha itself without telling the fader loses that opacity on the next fade.
- Library windows (debug console, copy/export, perf panel, sim step panel, waypoint arrow) now fade by default and their IsShown answers are LOGICAL (false from the start of a fade-out). Check every host site that reads those right after a hide.
- Standard v2.133.0: the Window tab goes after Master controls and the addon's schema-drawn General tabs, before Skin and Keybindings (SHOULD); every addon carries it, frameless ones included. Anti-pattern #134 covers unrouted windows/displays and a missing Window tab. A window that folds by host logic behind the stock mark (no W.Fold) keeps its own folded word, named in its docs; that is not a finding. The '(s)' in the two slider labels is the ratified exception to options-ui-section-21.

