# LK-133: options rows accept a function tooltip, evaluated on hover

Source: [LibKa0s#133](https://github.com/tusharsaxena/LibKa0s/issues/133) ("Options rows: accept a function
tooltip (evaluated on hover)"), labels `enhancement`, `state:untriaged`, `severity:low`. No comments.
Read at LibKa0s `feat/2026-12-08-collection-sweep` (HEAD `e61a8c7c`, v1.128.0) and TradeCraft
`feat/2026-12-08-collection-sweep` (vendors v1.127.0, `CLAUDE.md:48`).

## Problem

A settings row's tooltip body can only be a fixed string. Some rows depend on runtime state the player
cannot see from the panel. TradeCraft's **Count the bank and alts** row (`list.elsewhere`) counts the
bank and alts through Ka0s Loot History (preferred) or Syndicator. A player with both installed cannot
tell which one is counting. The design wanted the tooltip to name the active source on hover.

None of the ways around this work:

- Computing the string at load goes stale. Syndicator becomes ready late, and the source can change
  during a session.
- Passing a function today breaks the hover: `O.AttachTooltip` tests `tooltip ~= ""` and calls
  `GameTooltip:AddLine(tooltip, ...)` on it. It also fails the host's own schema test, which
  requires `type(row.tooltip) == "string"`.
- Hooking the row's `OnEnter` in the host is ruled out. The issue cites options-ui-§13, but the rule
  that actually binds is **options-ui-§19**: no script on a pooled widget's `.frame` unless its single
  `"OnRelease"` undoes it, and no `"OnRelease"` on a widget a library maker returned (anti-pattern
  #93). options-ui-§13 is *Tabbed pages*. The TradeCraft review C14 text repeats the wrong citation.
  The fix is listed under Risks, but it touches only frozen review prose, which stays as written.

So TradeCraft ships fixed text naming both addons, and only `/tc probe` names the active source
(2026-12-07 review C14; spec `docs/superpowers/specs/2026-12-06-bank-alt-counts-design.md:68-72`
records the drift and points at this issue).

## Current code (file:line)

LibKa0s (`LibKa0s/`):

- `OptionsWidgets.lua:67`: `WIDGETS_MINOR = 46`. The file is paired on the shell minor at `:70-73`.
- `OptionsWidgets.lua:88-94`: `tooltipBody(row)` returns `row.tooltip or row.desc`, unchanged.
- `OptionsWidgets.lua:492-514`: `O.AttachTooltip(widget, label, tooltip)`. `show()` at `:497-506` does
  `if tooltip and tooltip ~= "" then ... GameTooltip:AddLine(tooltip, r, g, b, true)` with `r, g, b`
  from `O.__tipColor("gtip.line")`. It wires `SetCallback("OnEnter")` on an AceGUI widget or
  `HookScript("OnEnter")` on a plain frame (`:509-515`).
- The callers that pass a row's body through `tooltipBody`: bool `:684`, number `:747`, dropdown
  `:806`, edit box `:834`, color `:901`, ChoiceGrid row label `:1077`.
- The callers that pass a spec field straight through: InlineButtonPair button `:652`
  (`spec.tooltip`), SessionCheckbox `:962` (`spec.tooltip`), ChoiceGrid extra cell `:1060`
  (`cell.tooltip`).
- Precedent for pcall'd predicates: `isDisabled` at `:435-443` pcalls a `disabledIf` function, and a
  raise reads as enabled. Button bodies are pcall'd and reported at `:644-650` (`STRINGS.BUTTON_FAILED`).
- Precedent for a function-valued tooltip already in the library: `WidgetsDragHandleTip.lua:75-91`
  (`dhEntry`) accepts `function() -> string|nil`, called on every hover, where nil drops the line.
  ConsumableMaster's footer uses it. The Options surface is the only tooltip that stayed string-only.
- `OptionsCompose.lua:258-262`: `withTooltip` accepts a non-empty string only. A function in
  `spec.tooltips` is already ignored, and that should stay true.
- `OptionsComposeMaster.lua:51-54`: `withNote` concatenates `text .. " " .. note`. `text` is always
  the composer's own string, so a host function never reaches it.
- `Schema.lua:211-227`: `reportFieldErrors` never inspects `tooltip`/`desc`. So the "schema check" the
  issue names is **not** in the library. It is the host's own test (below), and the library's schema
  needs no change.
- `Launcher.lua:136-137` records that "the client does not run a disabled button's motion scripts by
  default". An AceGUI CheckBox's frame is a `Button`, and its `SetDisabled` calls `self.frame:Disable()`
  (`TradeCraft/libs/AceGUI-3.0/widgets/AceGUIWidget-CheckBox.lua:95-98`, `OnEnter` script at `:245`).
  A **disabled** bool row therefore shows no tooltip at all, today and after this change. See Risks.

TradeCraft:

- `settings/Pages.lua:36-40`: the row. Its fixed tooltip, `L["Count what your bank and your other
  characters hold, through Ka0s Loot History (recommended) or Syndicator. Without either, TradeCraft
  counts your bags alone."]`, carries `disabledIf = function() return NS.Holdings:Source() == nil end`.
- `settings/RowMakers.lua:96-99`: `bool(path, default, label, tip, extra)` puts `tip` in `tooltip`
  untouched, so a function passes through.
- `modules/Holdings.lua:51-55`: `current()` is the pure read (`"loothistory"`, `"syndicator"`, nil).
  `:61-71`: `H:Source()` returns the same value but **has side effects**: it hooks a newly ready source
  and calls `H:Changed()` (a debounced generation bump) when the source moved.
- `tests/test_schema.lua:10-16` asserts `type(row.desc) == "string" or type(row.tooltip) == "string"`.
  `:110-114` asserts `rawget(L, row.desc or row.tooltip) ~= nil`. Both fail for a function.
- `locales/enUS.lua:534`: the fixed tooltip's key.
- `modules/Diagnostics.lua:126-127`: the probe prints `holdings: source=... active=...`.
- `docs/settings-panel.md:37-39`, `docs/superpowers/specs/2026-12-06-bank-alt-counts-design.md:68-72`,
  `docs/smoke-tests.md:719-728` (ROWS-12, the bank and alt counts) and `docs/test-cases.md:87`.

ItemSearch (second adopter, vendors v1.124.1, `CLAUDE.md:46`):

- `settings/ItemSearchRows.lua:334-346`: the `waypoints` row (Automatic / TomTom / Item Search's
  arrow). Its tooltip explains the resolution rule in prose ("Automatic uses TomTom when it is
  loaded, and Item Search's arrow otherwise ..."), but nothing tells the player which one Automatic
  picked.
- `modules/ItemSearchWaypoint.lua:67-75`: `WP.Resolve`. `:90-92`: `WP.Method()` returns `"tomtom"`,
  `"arrow"` or nil. `:97-101`: `WP.MethodLabel(how)` is already documented as "the method's name as
  the pin's tooltip and the settings write it". Both are pure reads.
- `tests/test_item_search_settings.lua:142` asserts `type(row.tooltip) == "string"` for every
  spec §4.7 row, `waypoints` included (`:61`). `tests/test_schema.lua:14` has the same desc check as
  TradeCraft.

## Design

### API and data shape

- A schema row's `tooltip` (and the legacy `desc`) is `string | fun(row): string?`.
- The positional `tooltip` argument of `O.AttachTooltip(widget, label, tooltip)` is
  `string | fun(): string?`. So are `spec.tooltip` on SessionCheckbox and on each InlineButtonPair
  button, and `cell.tooltip` on a ChoiceGrid cell.
- A row function receives the row as its one argument, the same convention as `disabledIf(row)`
  (`OptionsWidgets.lua:438`). `tooltipBody(row)` stays the single seam. When the body is a function it
  returns a closure `function() return f(row) end`, so `AttachTooltip` always calls a zero-argument
  function.
- No new member, no new field name, and no default changes. A string tooltip draws byte-for-byte as
  before: the same `SetText`/`AddLine` calls, colors and wrap flag.

### Behavior (`O.AttachTooltip`'s `show()`)

1. The label line is unchanged: `SetText(label, gtip.value)` when the label is a non-empty string.
2. Body resolution happens **on every OnEnter**, never at build and never cached:
   - When the body is a string, the existing path is used.
   - When the body is a function, the library calls `pcall(fn)`. On a raise, it draws no body line,
     and the hover still shows the label. The library reports the raise **once per row per
     session** through the shell's debug sink, never chat, because a hover can fire many times a
     second. The line goes to `d.debug("Cfg", "tooltip raised for %s: %s", path, err)` when the
     descriptor has `debug`. The once-per-row set is weak-keyed on the row table. Showing nothing
     beyond the label matches `isDisabled`'s rule that a raising predicate reads as enabled.
   - **Secret guard before any comparison.** If the answer is a secret value
     (`issecretvalue and issecretvalue(v)`, written inline and nil-safe so the file adds no Compat
     dependency), no body line is drawn. Settings prose is never legitimately secret, and comparing a
     secret with `""` raises in combat. The answer is drawn only when `type(v) == "string"` and
     `v ~= ""`, with that order of tests. A non-string answer, a number included, is not coerced and
     draws nothing.
   - The drawn line uses the same `AddLine(v, gtip.line r, g, b, true)` as a string.
3. `GameTooltip:Show()` behaves as before. The existing label-only case (a label and no body) is
   unchanged.
4. OnLeave is unchanged.

### Both clients

- Retail (Midnight) and WoW Forever take the same code path. `GameTooltip`, `SetOwner`, `AddLine` and
  AceGUI callbacks are the same on both. `issecretvalue` exists only on Retail 12.x. The inline
  nil-guard makes the secret test a no-op on Forever, the shape `Compat.lua:177-181` uses.
- A function tooltip on a row gated `clients = { ... }` follows the row's existing client gate. The
  function is never called on a client that does not draw the row.

### Taint and combat

- The function runs inside an AceGUI `OnEnter` callback on the addon's own settings canvas. That is
  the same insecure context the string path already runs in. It touches no protected frame and
  writes no Blizzard state.
- **Contract, stated in the API doc:** a tooltip function is a *read*. It must not write settings,
  Blizzard frames or Blizzard tables (anti-pattern #131), and it must not arm work. It runs in
  combat if the player hovers in combat, so it must be cheap: no table walks over large stores and
  no `LoadAddOn`.
- pcall containment means a raising host function cannot propagate into AceGUI's dispatch (the
  reason `:644-646` gives for buttons).

### What does not change

- The compose layer stays string-only. `spec.tooltips` and `notes` keep accepting strings only
  (`withTooltip`, `withNote`), because options-ui-§15/§16 make composed rows' words the composer's.
  A host function placed on a composed row is anti-pattern #106 anyway.
- Tabs, the nav rail, drawer actions, keybind rows, `WidgetsDropdown` options and the skin picker
  keep their string tooltips. They are out of #133's scope, so no consumer reads a function there.
- `LibKa0s-Schema-1.0` (`Schema.lua`) is untouched. It never read tooltips.

### Versioning

- `OptionsWidgets.lua` `WIDGETS_MINOR` 46 to 47, with a minor comment line in the file's header
  ledger. No other file moves (`docs/releasing.md`: "A file you did not touch does not move").
- Ships in the run's LibKa0s **v1.129.0**. A new `docs/api/Options/version-<minors>-docs.md` gets a
  "What changed at this version" section documenting the shape, the per-hover call, the pcall and
  once-only debug line, the secret guard and the read-only contract.
- Mixed-copy safety: the pairing guard (`:70-73`) loads the highest `OptionsWidgets` minor in any
  install. An addon that declares a function tooltip always runs under a copy that understands it,
  because it vendors at least v1.129.0 itself.

## Files to change

LibKa0s:

- `LibKa0s/OptionsWidgets.lua:67` (minor 47, plus a header ledger line near `:62-66`),
  `:88-94` (`tooltipBody` returns a closure for a function), `:492-506` (`show()` resolves per hover,
  with the pcall, the secret guard and the once-only debug line). The `d.debug` reach comes through
  `lib.__AttachWidgets(O, d)` at `:382`, the same place `print` is captured at `:390`.
- `tests/test_options_tooltip_fn.lua` (new suite; `tests/test_options_widgets.lua` is 778 lines, so
  the new cases go in their own suite). Register it wherever the suite list lives.
- `docs/test-cases.md` (the new case names, in the widgets block near `:2610`).
- `docs/api/Options/version-<new minors>-docs.md` (new) and `CHANGELOG.md` (v1.129.0 entry).
- `docs/api/CONSUMERS.md`: no change, because no member moves.

TradeCraft (adopts on the M5 re-vendor to v1.129.0):

- `modules/Holdings.lua:51-55`: expose the pure read as `H:Current()`, returning `current()` with no
  hook and no bump. A hover then arms no generation bump. `H:Source()` keeps its side effects for
  `disabledIf` and the probe.
- `settings/Pages.lua:36-40`: replace the string with a function (see Adopters).
- `locales/enUS.lua:534`: keep the key, which becomes the function's base sentence, and add two keys:
  `"Counting through Ka0s Loot History."` and `"Counting through Syndicator."`.
- `tests/test_schema.lua:10-16` and `:110-114`: accept a function body. Call it and require a
  non-empty string, then check each state's answer for an enUS key.
- A new or extended suite with the cases under Tests (for example `tests/test_holdings.lua`, which
  already builds the Loot History and Syndicator fakes; see the C15 notes citing
  `tests/test_holdings.lua:39`).
- `docs/settings-panel.md:37-39` (the tooltip names the active source),
  `docs/superpowers/specs/2026-12-06-bank-alt-counts-design.md:68-72` (drift resolved: "As built
  from v1.129.0"), `docs/smoke-tests.md:719-728` (extend ROWS-12: hover names the
  source), `docs/test-cases.md:87` area (the new case names) and `CLAUDE.md:48` (provenance, done by
  the re-vendor).

ItemSearch (recommended adopter, same re-vendor):

- `settings/ItemSearchRows.lua:340`: the `waypoints` tooltip becomes a function that returns the
  existing sentence plus one of two new sentences. With Automatic resolved:
  `L["Now: %s."]:format(WP.MethodLabel(WP.Method()))`. With nil resolved: the existing `No arrow`
  label already covers it.
- `locales/enUS.lua`: one new key (`"Now: %s."`, or a full-sentence pair if the localization review
  prefers no format string).
- `tests/test_item_search_settings.lua:142` (accept a function), `tests/test_schema.lua:14` (the same)
  and `tests/test_locale.lua` (the new key is found by its static scan).
- `docs/settings-panel.md` (the waypoints row) and `docs/smoke-tests.md` (the waypoints row: hover
  with and without TomTom).

## Tests

LibKa0s, `tests/test_options_tooltip_fn.lua`. The characterization case is written first (testing-§13):

1. `options tooltip fn: a string tooltip draws exactly as before` (characterization: the same SetText
   and AddLine calls, text, colors and wrap flag).
2. `options tooltip fn: a function tooltip is not called at build`.
3. `options tooltip fn: a function tooltip is called on every hover`.
4. `options tooltip fn: the answer changes between hovers with no rebuild`.
5. `options tooltip fn: a row's function receives its row`.
6. `options tooltip fn: a function desc reads like a function tooltip`.
7. `options tooltip fn: nil, empty or a non-string answer draws the label alone`.
8. `options tooltip fn: a raising function draws the label alone and debugs once per row`.
9. `options tooltip fn: a secret answer is never compared or drawn` (the kit's `secrets.lua` marks the
   value; red under a `~= ""` before the guard).
10. `options tooltip fn: every row maker takes a function` (bool, number, dropdown, edit box, color,
    ChoiceGrid label).
11. `options tooltip fn: SessionCheckbox, a button pair and a ChoiceGrid cell take a function`.
12. `options tooltip fn: a plain frame through HookScript resolves per hover too`.
13. `options tooltip fn: the body line keeps gtip.line under an owned skin` (it reuses
    `tests/test_options_tooltip_skin.lua`'s `colors`/`sites` shape).
14. `options tooltip fn: a function in a composer's tooltips or notes is ignored` (in
    `tests/test_options_compose_tooltips.lua`: the canonical words stand).
15. The existing `tests/test_versioning.lua` covers `WIDGETS_MINOR` 47 against `tests/majors.lua`.

TradeCraft:

1. `settings: Count the bank and alts names Ka0s Loot History while it counts`.
2. `settings: Count the bank and alts names Syndicator while it counts`.
3. `settings: Count the bank and alts falls back to the fixed words with neither`.
4. `settings: Count the bank and alts follows a source that becomes ready after the panel is built`
   (the late Syndicator case: build the panel, make the fake ready, hover again).
5. `settings: hovering Count the bank and alts arms no holdings bump` (red under `H:Source()` in the
   function).
6. The amended `schema: every row carries a group, a label and a desc` (a function counts when it
   answers a non-empty string).
7. The amended enUS key case: every state's answer has an enUS key.

ItemSearch:

1. `item search settings: Waypoints names TomTom while Automatic resolves to it`.
2. `item search settings: Waypoints names Item Search's arrow without TomTom`.
3. `item search settings: Waypoints names the forced choice under TomTom or arrow`.
4. The amended `every spec §4.7 row is on the page ...` case (a function tooltip answering a string).

## Adopters and adoption steps

| Addon | Row | Verdict | Why |
|---|---|---|---|
| TradeCraft | `list.elsewhere` (`settings/Pages.lua:37`) | **Adopt** (owner-named) | The issue's own case. Hidden state the player cannot see, and it changes late. |
| ItemSearch | `waypoints` (`settings/ItemSearchRows.lua:337`) | **Adopt** (recommended) | Automatic hides which method draws. A pure resolver and label exist already (`WP.Method`, `WP.MethodLabel`). |
| ItemSearch | `fullDB` (`:304-312`) | Decline, record in `DECLINES.md` | The row is grayed exactly when the state matters (`FullStatus() == "missing"`), and a disabled row shows no tooltip (Risks). In the enabled states the fixed words are already true. |
| ItemSearch | `auction.*` (`:121-140`) | Decline, record in `DECLINES.md` | Same reason. The "Needs the Auctionator addon" sentence matters only while the rows are grayed by `missing`, where no tooltip shows. |
| The other 19 roster addons | none found | None to record | A sweep of every addon's `settings/` for runtime-dependent `disabledIf` and install-state prose found no other row whose words depend on hidden runtime state. PremadeGroupsFilterExtension's EllesmereUI skin state (`settings/Panel.lua:240-255`) is panel text, not a tooltip. |

By the owner's ruling (2026-12-08), declines are **not** filed as GitHub issues. Each declined row
goes in [`../DECLINES.md`](../DECLINES.md), one row per decline, with library surface
`LibKa0s-Options-1.0, function row tooltip`, the reason above, the file:line, and the run item.

Steps per adopter, inside its M5 re-vendor commit series (one commit per candidate):

1. Re-vendor v1.129.0 (`/dev-copilot:wow-revendor-libka0s`). This includes the provenance line.
2. Write the characterization or red tests first (the cases above), then the change.
3. TradeCraft only: add `H:Current()`, then the row function:
   ```lua
   local SOURCE_TIP = { loothistory = L["Counting through Ka0s Loot History."],
                        syndicator  = L["Counting through Syndicator."] }
   local BASE_TIP = L["Count what your bank and your other characters hold, through Ka0s Loot History (recommended) or Syndicator. Without either, TradeCraft counts your bags alone."]
   local function elsewhereTip()
       local now = SOURCE_TIP[NS.Holdings:Current() or ""]
       return now and (BASE_TIP .. " " .. now) or BASE_TIP
   end
   M.bool("list.elsewhere", P.list.elsewhere, L["Count the bank and alts"], elsewhereTip, ...)
   ```
4. Amend the host schema tests and the locale test, then run luacheck and the headless harness green.
5. Docs: settings-panel, spec "as built", smoke row and test-cases. In TradeCraft's next review, C14
   reads as resolved.

## Risks

- **A disabled bool row shows no tooltip (existing problem, not caused by this change).** A disabled
  `Button` runs no motion scripts (`Launcher.lua:136-137`), and the AceGUI CheckBox disables its
  frame. TradeCraft's "neither" state is exactly when its row is disabled, so the third branch is
  unreachable in game. The function answers it anyway, and headless tests cover it. The same applies
  to every "Needs <row>." tooltip that options-ui-§21 asks for on dependent rows. A fix such as
  `SetMotionScriptsWhileDisabled(true)` on the maker's frame is a property on a pooled frame, and
  under options-ui-§19 it would need an `"OnRelease"` undo that the makers own. That is a separate
  library item. It is **not** folded into #133. The lead should note it as a finding for the run's
  spec, or as a later LibKa0s issue if the owner wants one.
- **A side effect on hover.** A host calling a stateful getter (TradeCraft's `H:Source()`) from the
  tooltip would arm a holdings bump on hover. The mitigations are the read-only contract in the doc,
  TradeCraft's `H:Current()`, and TradeCraft test 5.
- **Host tests that hard-code `type(row.tooltip) == "string"`.** Most roster addons carry this
  check, copied from one shape. They only fail for an adopter, which amends its own. Non-adopters are
  untouched.
- **Localization.** A function returns concatenated sentences. Each is its own enUS key, the pattern
  ItemSearch already uses (`ItemSearchRows.lua:126-128`). The kit's static L-key scans still find
  the keys inside the function body.
- **Hover cost.** The cost is one pcall and one host read per OnEnter, which is negligible next to
  `GameTooltip:Show`. Hosts must keep the read O(1) (contract).
- **Wrong citation.** The issue and TradeCraft's review C14 cite options-ui-§13 for the OnEnter ban.
  The rule is options-ui-§19. Frozen review bundles stay as written, but new prose (the API doc, the
  TradeCraft spec update) cites options-ui-§19. TradeCraft's `tests/test_schema.lua:10` case name
  also cites options-ui-§13 for the label and desc rule. Check it against options-ui-§21 when that
  line is touched.

## Dependencies on other items in this run

- **M3 (LibKa0s v1.129.0 release):** the library change lands there. It is independent of the other
  LibKa0s issues (#122 Export, #126 to #132), except that its minor and docs file name must be
  composed with whatever else bumps `OptionsWidgets.lua` or the Options shell in the same release. Do
  it in the release's docs step, once.
- **M5 (re-vendor of v1.129.0 into all 21 addons):** the TradeCraft and ItemSearch adoptions happen
  here, as re-vendor adoption candidates. The declined ItemSearch rows go to `DECLINES.md`.
- **#132 (TradeCraft adopts `Widgets.Footer` on its docked tree):** the same repo and the same M5
  window, with no code overlap. Order the commits independently.
- **M4 (WowAddonStandards v2.128.0), optional:** one sentence in options-ui-§21 (or options-ui-§1's
  maker list): "A row whose words depend on runtime state the panel does not show (which data addon
  counts, which method Automatic picked) MAY pass a function tooltip (LibKa0s v1.129.0). It is a
  read, and each answer is an enUS key." This would include the ripple to the context pack. Only do
  it if the lead routes it. The library works without it.
- **TradeCraft review C14 / spec line 68-72:** closed by the adoption.

## Effort

**S.** The library change is about 25 lines in one file plus a 14-case suite and a docs file. The
TradeCraft adoption is one row, one pure getter, two keys and five cases. The ItemSearch adoption is
one row, one key and three cases.
