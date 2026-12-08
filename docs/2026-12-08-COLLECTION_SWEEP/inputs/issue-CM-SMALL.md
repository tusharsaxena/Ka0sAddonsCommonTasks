# ConsumableMaster #15, #13, #12: three small items (design note)

Run: 2026-12-08 collection sweep, M1 discovery. Repo read at `6bc3058` on
`feat/2026-12-08-collection-sweep` (LibKa0s v1.124.1 vendored). Read-only analysis; nothing in
ConsumableMaster was changed.

All three issues are `state:triaged`, `severity:low`, and come from the 2026-05-02 review's
out-of-scope follow-ups (ledger rows PLAN-10, PLAN-07, PLAN-05). `#14` restates `#12` and is already
closed `state:will-not-do` as its duplicate. It needs no work and should be cross-referenced when `#12`
closes.

**Declines.** The owner ruled mid-run that a declined adoption gets **no GitHub issue**. It goes in
[`../DECLINES.md`](../DECLINES.md) instead. Only one of the three items adopts a LibKa0s surface:
`#13` uses `O.PageBanner{ acts }` (OptionsTabs minor 13, `LibKa0s v1.84.0`). If the lead or the owner
declines `#13`, record it as a row in `DECLINES.md`, with
`ConsumableMaster | LibKa0s-Options-1.0, O.PageBanner acts (checkbox) | <reason> | settings/StatPriority.lua:801-812 | CM-SMALL-13`.
Do not file an issue for it. `#15` and `#12` are host-only changes. Declining either of them is
ordinary issue triage (`state:will-not-do` on the existing issue), not a library-adoption decline.

---

## 1. `#15`: a `/cm gc` verb that sweeps the discovered set on demand

### Problem

The 30-day TTL sweep of each category's `discovered` set runs in only two places: on
`PLAYER_ENTERING_WORLD` and when the addon stands up again. A player or maintainer who wants to see
the sweep's effect has to `/reload`. `/cm resync` runs auto-discovery but **not** the sweep, so it
does not do this job either. The issue's own rationale already ranks the verb as a debugging
convenience rather than a user need.

### Current code (file:line)

- `ConsumableMaster/core/ConsumableMaster.lua:493-500`: `discoverAndSweep(reason)` runs
  `runAutoDiscovery(reason)` and then `KCM.Selector.SweepStaleDiscovered(time())`. It is published as
  `KCM.Pipeline.DiscoverAndSweep`.
- `ConsumableMaster/core/ConsumableMaster.lua:779-780`: the PEW handler calls it.
- `ConsumableMaster/core/LifecycleSetup.lua:138-142`: the stand-up path calls it (`"stand_up"`).
- `ConsumableMaster/modules/Selector.lua:629-722`: the sweep itself. `DISCOVERED_TTL_SEC` is at
  `:634`, `noLongerEligible` at `:649-654`, `sweepBucket` / `sweepCategory` at `:656-689`,
  `reportSweep` (debug-gated `[GC]` line) at `:695-699`, and
  `S.SweepStaleDiscovered(nowUnix) -> totalSwept, touchedCats` at `:701-722`.
- `ConsumableMaster/settings/Slash.lua:165-320`: the host's `COMMANDS` table (slash-commands-§3). The
  `resync` entry is at `:233-249`. `LIVE_VERBS` is at `:368-372`.

### Design

**Verb.** Add one host entry to `COMMANDS`, directly after `resync`:

```lua
{"gc", "Sweep stale discovered items now (30-day rule) — the login sweep, on demand",
    function()
        if InCombatLockdown and InCombatLockdown() then
            say("in combat — picks computed now; macro writes will apply when combat ends.")
        end
        local swept, cats = KCM.Pipeline.SweepNow("manual_gc")
        say(("swept %d stale discovered item(s) across %d categor%s."):format(
            swept, cats, cats == 1 and "y" or "ies"))
    end},
```

**Pipeline seam.** Add `KCM.Pipeline.SweepNow(reason)` beside `discoverAndSweep` in
`core/ConsumableMaster.lua`. It does three things, in this order, and returns `totalSwept, touchedCats`:

1. `runAutoDiscovery(reason)`, so an item that is in the bags right now gets its timestamp bumped
   before the sweep looks at it. This is the same order as `discoverAndSweep`, for the same reason
   (`:491`).
2. `KCM.Selector.SweepStaleDiscovered(time())`, keeping its return values.
3. `KCM.Pipeline.Recompute(reason)`, so a pick that pointed at a swept entry is re-picked.
   `publishRefresh` (`:299-311`) repaints any open Macros tab and the bar.

`discoverAndSweep` itself stays unchanged: the login and stand-up callers already recompute
afterwards.

- **Defaults.** None. No schema row and no stored state. The TTL stays the existing constant.
- **Output.** One tagged line, always printed (slash-commands-§4's tagged printer through `KCM.Say`),
  plus the existing combat line when it applies. The debug-gated `[GC]` line in `reportSweep` is
  unchanged, so debug on still logs it.
- **Disabled state.** `gc` writes the profile and recomputes picks, so it drives a feature. It stays
  **off** `LIVE_VERBS` (`settings/Slash.lua:368`), and the library gate refuses it on the one shared
  line while `enabled` is false (slash-commands-§2 and slash-commands-§7, *The refusal line*).
  `resync` and `probe` are handled the same way.
- **Library absent.** The entry is host-owned and reaches nothing in LibKa0s, so it must keep
  dispatching on the degraded path. That means adding it to `HOST_VERBS` in the test below
  (slash-commands-§1).
- **Naming.** `gc` is not a reserved sub-verb (slash-commands-§2) and collides with nothing in
  `COMMANDS`. `sweep` would read better to a player, but the issue, the `[GC]` debug tag and
  `docs/schema.md` all say *GC*, so `gc` is what a maintainer will type. Optionally,
  `ALIASES = { rewrite = "rewritemacros", sweep = "gc" }` (`settings/Slash.lua:145`) maps the other
  spelling at no cost.
- **Both clients.** The sweep already filters to this client's categories (`Selector.lua:709-712`,
  clients-§4). A Retail-only bucket read on Forever is left alone. Nothing here depends on the client.
- **Secret values and taint.** Nothing reads unit or combat data. `BagScanner.Scan` reads item counts,
  which are not secret values. The only protected surface is the macro write, and `Recompute` already
  defers it out of combat through the existing queue. No new frame, hook or secure call.

**Considered and not chosen.** Making `/cm resync` call `DiscoverAndSweep` instead of
`RunAutoDiscovery` would add no verb, but it would silently change a documented verb's behavior
(`docs/slash-dispatch.md:50`, smoke row PANEL-9) and make *Force resync* destructive. A separate verb
keeps the destructive act explicit.

### Files to change

- `ConsumableMaster/core/ConsumableMaster.lua:493-500`: add and publish `KCM.Pipeline.SweepNow`.
- `ConsumableMaster/settings/Slash.lua:233` (after the `resync` entry): add the `gc` entry. Optionally
  add the `sweep` alias at `:145`. `LIVE_VERBS` at `:368-372` stays unchanged.
- `ConsumableMaster/docs/slash-dispatch.md:50`: add a `gc` verb row. `:249`: add `gc` to the refused
  column.
- `ConsumableMaster/docs/schema.md`: in the discovered-set GC passage, name `/cm gc` as the on-demand
  trigger.
- `ConsumableMaster/docs/smoke-tests.md`: add a new SLASH row (below). Add `gc` to SLASH-13's list of
  refused verbs (`:82`).
- `ConsumableMaster/tests/test_slashsetup.lua:296-299`: add `"gc"` to `HOST_VERBS`.
- `ConsumableMaster/tests/test_locale.lua:~295`: add the new `CLI SURFACE` strings (the description
  and the result line), because the locale inventory test lists every literal in `settings/Slash.lua`.
- README: no change needed. The landing page's Slash Commands block renders `COMMANDS` itself
  (slash-commands-§4).

### Tests

- `tests/test_slash.lua`, `"/cm gc sweeps an entry past the TTL and reports the count"`: seed a FOOD
  discovered entry at `now - 31 days` that is not in the bags. Run `gc`. The entry is gone and the line
  reads `swept 1 stale discovered item(s) across 1 category.`
- `tests/test_slash.lua`, `"/cm gc keeps an item that is in the bags and bumps it"`: an old entry that
  is in the bags survives, with its timestamp set to now. The line reports 0.
- `tests/test_slash.lua`, `"/cm gc runs discovery before the sweep and recomputes after"`: stub the
  three calls and assert the order `discover, sweep, recompute`.
- `tests/test_slash.lua`, `"/cm gc warns that macro writes are deferred while in combat"`: the same
  shape as the existing `resync` combat case (`:868`).
- `tests/test_slash_store.lua`, `"Slash: a disabled addon refuses gc and leaves the discovered set
  alone"`: refusal line present, the sweep never ran, and the stale entry is still stored. Same shape as
  `:435-450`.
- `tests/test_slashsetup.lua`, the existing `"with the library absent every host-owned verb still
  dispatches"`: covers `gc` once it is in `HOST_VERBS`.
- `tests/test_forever.lua`, `"/cm gc on Forever leaves a Retail-only category's bucket untouched"`: a
  VANTUS bucket with a stale entry survives on the Forever client.
- Smoke: **SLASH-n. `/cm gc`.** With debug on, `/cm gc` prints one result line, and `[GC]` appears
  only when something was swept. A Macros tab that is open repaints. While disabled, the shared
  refusal line prints.

### Adopters and adoption steps

There is only one adopter, ConsumableMaster. It has no library change. Steps: add the characterization
test first (stale entry still present after `resync`), then add the seam, the verb, the docs and
smoke row, and get luacheck and the harness green. Land it as one commit.

### Risks

- The verb is destructive, since it deletes discovered entries. The TTL rule is the same one login
  already applies, so `gc` only does sooner what the next `/reload` would do. Entries in `added` and
  `blocked` are never touched (`Selector.lua:631-633`).
- `noLongerEligible` relies on a definite negative from the classifier (`:640-654`). On an immediate
  post-login `gc`, while items are still loading, the classifier answers nil and the entry is kept,
  which is safe.
- The help block and the landing page each gain one row.

### Dependencies on other items in this run

None hard. `settings/Slash.lua` is also touched by any re-vendor adoption on `LibKa0s-Slash-1.0`. If
one lands in the same branch, order the commits so the re-vendor goes first. `#50` (perf ceilings) is
unrelated: the verb adds no per-frame or recompute-path work.

### Effort

**S.**

---

## 2. `#13`: surface `_viewedSpecAuto` as a user-visible checkbox

### Problem

The Stat Priority page's banner picker (options-ui-§14) has a hidden mode. If you pick your current
spec, the page *follows* your spec through respecs. If you pick any other spec, the page *pins* it.
The flag that switches between the two, `KCM.Options._viewedSpecAuto`, is set implicitly by which spec
was picked. Two things follow:

- A player cannot pin their **current** spec. Picking it re-arms follow mode.
- A player cannot see which mode the page is in.

The picker also governs which list the spec-aware Macros tabs show (Flask, Combat Potion, Stat Food,
Weapon Enchant). So a silent retarget after a respec changes what those tabs show as well.

### Current code (file:line)

- `ConsumableMaster/settings/StatPriority.lua:63-67`: `O._viewedSpec` and `O._viewedSpecAuto`, which
  is session state, defaults to `true` and is not in SavedVariables.
- `ConsumableMaster/settings/StatPriority.lua:163-182`: `currentSpecKey()` and `resolveViewedSpec()`.
  A pin is honored only while auto is false. Otherwise the page follows the current spec and re-arms
  auto.
- `ConsumableMaster/settings/StatPriority.lua:801-812`: `H.PageBanner(ctx, {...})`. Its `onSelect`
  sets `O._viewedSpecAuto = (v == currentSpecKey())`, which is the implicit switch.
- `ConsumableMaster/settings/OptionsShim.lua:247-252`: on `SPEC_CHANGED`, follow mode moves
  `_viewedSpec` to the new spec.
- `ConsumableMaster/libs/LibKa0s/OptionsTabs.lua:1127-1130` and `:995-1023`: `O.PageBanner`'s `acts`
  (minor 13, four since minor 18). Each act is either a button or a checkbox
  `{ label, tooltip, get, set }` that re-reads `get` on every refresh (`holdBannerRefresher`,
  `:983-991`). `H.PageBanner` reaches it through Helpers' `__index` (`settings/Panel.lua:91`).

### Design

Add **one checkbox act** to the existing banner, beside the picker, on the band's single row
(options-ui-§14, *Acts beside the picker on one row*):

```lua
H.PageBanner(ctx, {
    label = L["Viewing spec"], tooltip = ..., list = values, order = sorting,
    value = O._viewedSpec,
    onSelect = function(v)
        O._viewedSpec = v
        -- The checkbox now owns the mode. A pick of ANOTHER spec turns follow off (that
        -- pick would otherwise be undone at the next respec); a pick of the CURRENT spec
        -- leaves the mode exactly as the checkbox has it.
        if v ~= currentSpecKey() then O._viewedSpecAuto = false end
        H.RefreshAllPanels()
    end,
    acts = { {
        label   = L["Follow my current spec"],
        tooltip = L["On: this page and the spec-aware Macros tabs switch to your spec when you change it. Off: they stay on the spec picked here."],
        get     = function() return O._viewedSpecAuto == true end,
        set     = function(on)
            O._viewedSpecAuto = on and true or false
            if on then
                local cur = currentSpecKey()
                if cur then O._viewedSpec = cur end
            end
            H.RefreshAllPanels()
        end,
    } },
})
```

- **Data shape.** No change. `O._viewedSpecAuto` stays a **session** boolean, defaulting to `true`
  (`StatPriority.lua:67`). It is view state, like `_viewedSpec`, which is also unsaved.
  - Keeping it unsaved is deliberate. It means no schema row, no SavedVariables key and no
    migration. It also means `/cm get` and `/cm set` do not reach it, which is correct: the slash
    surface reads settings, and this is a viewing choice.
  - A `/reload` returns the page to follow mode, as it does today.
  - Persisting it is a separate decision for the owner (see Risks). It would need a schema row under
    `char.` and a `docs/schema.md` entry.
- **Behavior change, stated.** Picking the current spec no longer *forces* follow mode on. The
  checkbox owns the mode, which is the point of the issue.
  - Picking another spec still turns follow off, and the checkbox unticks on the refresh.
  - Ticking the box jumps the picker to the current spec.
  - With no current spec (a low-level character, or Forever before a spec is known),
    `currentSpecKey()` returns nil. Ticking then keeps `_viewedSpec` where it is, and follow
    resumes on the next `SPEC_CHANGED`. The page's no-spec empty state is unchanged.
- **Placement and rules.**
  - The band stays one row with a picker and one act, two equal cells (options-ui-§14).
  - The band's height does not depend on the selection.
  - The checkbox is page-wide (it governs every tab and the Macros tabs), so it belongs in the band
    and not under the `Priority` tab (options-ui-§14).
  - The banner is still the only picker. The checkbox is a mode switch, not a second picker.
  - It is not a schema row, so it is not stamped to a page. The page's Defaults button does not
    reset it, and nothing needs to say so, because Defaults resets stored rows and this is session
    view state.
- **Label and tooltip** (options-ui-§21). The label is sentence case, *Follow my current spec*. The
  tooltip states both states and names the Macros tabs it affects. Both strings go through `L`
  (`locales/enUS.lua`).
- **Both clients.** `SpecHelper.GetCurrent` answers on both (`core/SpecHelper.lua:123`), and the page
  is drawn on both (Forever uses the `ranked` list, `RANKED`). No client gate is needed.
- **Combat.** The banner's picker already refuses in combat (OptionsTabs). A checkbox act has no
  protected effect: it changes a Lua flag and re-renders addon-owned AceGUI. It stays clickable in
  combat, the same as the picker's state.
- **Secret values and taint.** None are read. Spec ID comes from `GetSpecialization` and
  `GetSpecializationInfo`, which are not secret. Everything is drawn inside the addon's own settings
  canvas. No Blizzard frame is touched and no secure call is made.

### Files to change

- `ConsumableMaster/settings/StatPriority.lua:801-812`: the `onSelect` change and the `acts` entry.
  Update the comment at `:63-66` to say the checkbox now owns the flag. `resolveViewedSpec` at
  `:172-181` is unchanged.
- `ConsumableMaster/settings/OptionsShim.lua:247-252`: no change. It already reads the flag.
- `ConsumableMaster/locales/enUS.lua`: two keys (the label and the tooltip).
- `ConsumableMaster/docs/settings-panel.md:92`: the Stat Priority banner row now names the act.
- `ConsumableMaster/docs/smoke-tests.md`: a new PANEL row (below).
- `ConsumableMaster/tests/test_settings_layout.lua:21-30`: the banner spy already records `spec`, so
  the new assertions sit beside its existing banner cases (`:106-124`).
- No library change. `acts` (minor 13 and later) is already in the vendored v1.124.1.

### Tests

- `tests/test_settings_layout.lua`, `"Stat Priority: the banner carries one Follow my current spec
  act beside the picker"`: exactly one act, with `get` and `set`, and the localized label.
- `tests/test_statpriority.lua`, `"Follow checkbox: ticking it jumps the page to the current spec
  and follows a respec"`: `_viewedSpec = other`, auto false, `set(true)`. `_viewedSpec` equals the
  current spec. Then fire `SPEC_CHANGED` with a new spec, and it moves.
- `tests/test_statpriority.lua`, `"Follow checkbox: unticking pins the CURRENT spec through a
  respec"`: `set(false)` while on the current spec, then `SPEC_CHANGED`. `_viewedSpec` is unchanged.
  This is the case the issue exists for. It fails on today's code because there is no way to clear
  auto while on the current spec.
- `tests/test_statpriority.lua`, `"Picker: choosing another spec unticks Follow; choosing the
  current spec leaves Follow as it was"`.
- `tests/test_statpriority.lua`, `"Follow checkbox: ticking with no current spec keeps the viewed
  spec"`: `GetCurrent` returns nil.
- `tests/test_forever.lua`, `"Stat Priority banner draws the Follow act on Forever"`.
- Smoke: **PANEL-n. Follow my current spec.** On Stat Priority, the band shows the picker and the
  ticked box. Untick it and respec: the page and the spec-aware Macros tabs stay on the old spec. Tick
  it: they jump to the current spec. Pick another spec: the box unticks. `/reload`: the box is ticked
  again.

### Adopters and adoption steps

There is only one adopter, ConsumableMaster. This is an adoption of `LibKa0s-Options-1.0`'s
`O.PageBanner{ acts }`, which the addon already vendors. Steps: write the characterization test first
(pinning the current spec is impossible today), then add the act, the locale keys, the docs and the
smoke row, and get luacheck and the harness green. Land it as one commit. If it is declined, record it
in `DECLINES.md` as stated at the top. Do not file a GitHub issue.

### Risks

- **Changed implicit behavior.** A player used to "pick my spec = follow" now needs the checkbox.
  It starts ticked every session, so a player who never touches it sees no difference.
- **Persistence expectation.** A player might expect an unticked box to survive `/reload`. Today the
  pin itself (`_viewedSpec`) does not survive either, so the two stay consistent. Making both
  persistent is a larger, separate decision for the owner.
- `H.RefreshAllPanels()` from `set` triggers the structural re-render that `onSelect` already
  triggers. The checkbox's re-read hook runs on that refresh, so it cannot show a stale value.

### Dependencies on other items in this run

- If this run's re-vendor to LibKa0s v1.129.0 changes `O.PageBanner`'s `acts` contract, implement
  this item after the re-vendor and against the new tag. Nothing known to the run changes it.
- If any audit or review finding in this run touches `settings/StatPriority.lua`'s banner (for
  example options-ui-§21 label sweeps), land it first or in the same commit.

### Effort

**S.**

---

## 3. `#12`: session-scoped memo for the per-render `craftingQualityAtlas` lookup

### Problem

Every `KCMItemRow:RefreshDisplay` on an item row calls `craftingQualityAtlas(itemID)`. That call:

- reads `GetItemInfo` for the link,
- **allocates a two-element `getters` table on every call**, and
- makes up to two `C_TradeSkillUI` calls.

The answer never changes for an item ID within a session. Crafted ranks are distinct item IDs, as the
Zephyr fixture in `tests/test_addbyid.lua:491` shows. The panel refreshes every visible row on each
`PANEL_REFRESH`, including the first-open `GET_ITEM_INFO_RECEIVED` burst. The 2026-05-02 review
(T6.4 / F-020) proposed a memo. The item was carried "with a profiling trigger". No capture has
measured it.

### Current code (file:line)

- `ConsumableMaster/modules/KCMItemRow.lua:131-156`: `craftingQualityAtlas`. The per-call table
  `local getters = { tsi.GetItemCraftedQualityInfo, tsi.GetItemReagentQualityInfo }` is at `:144`.
- `ConsumableMaster/modules/KCMItemRow.lua:217-232`: `refreshQualityGlyph`, the only caller, reached
  from `refreshDisplay` (`:263`).
- `ConsumableMaster/core/TooltipCache.lua:189-200`: `TC.Invalidate` and `TC.InvalidateAll`, the
  existing session caches' reset. `/cm resync` calls `InvalidateAll` at `settings/Slash.lua:238-240`.
- Client surface, from the LibKa0s testkit's generated global lists:
  - Retail has both getters (`LibKa0s/testkit/client_globals_live.lua:398`).
  - Forever's `C_TradeSkillUI` has **neither** (`LibKa0s/testkit/client_globals_forever.lua`, no
    match). On Forever, the function today builds the table and returns nil on every render.

### Design

Keep one module-level memo in `modules/KCMItemRow.lua` and stop allocating per call:

```lua
-- itemID -> atlas string, or false for "this item has no crafting quality".
-- Session-scoped: never saved. A miss while the item is still loading is NOT memoized.
local qualityAtlasMemo = {}

local function atlasFrom(fn, link)
    if not fn then return nil end
    local info = fn(link)
    local atlas = info and (info.iconSmall or info.icon)
    if atlas and atlas ~= "" then return atlas end
    return nil
end

local function craftingQualityAtlas(itemID)
    if not itemID then return nil end
    local memo = qualityAtlasMemo[itemID]
    if memo ~= nil then return memo or nil end
    local _, link = KCM.Compat.GetItemInfo(itemID)
    if not link then return nil end            -- not loaded yet: ask again next render
    local tsi = C_TradeSkillUI
    if not tsi then return nil end             -- not memoized: no answer is not "no quality"
    local atlas = atlasFrom(tsi.GetItemCraftedQualityInfo, link)
        or atlasFrom(tsi.GetItemReagentQualityInfo, link)
    qualityAtlasMemo[itemID] = atlas or false
    return atlas
end

--- Drop the memo (tests; and /cm resync, beside TooltipCache.InvalidateAll).
function KCM.ResetQualityAtlasMemo() wipe(qualityAtlasMemo) end
```

- **Key and value.** The key is the numeric item ID. The value is an atlas string, or `false` for a
  definite "none". `nil` means "not asked yet, or the item was not loaded".
- **When it does not memoize.**
  - A nil link (item data not loaded) is not memoized, so the row picks up the glyph on the
    `GET_ITEM_INFO_RECEIVED` repaint, exactly as today.
  - A missing `C_TradeSkillUI` is not memoized either. This keeps tests that swap the global between
    cases (`tests/test_addbyid.lua:495-497`) honest.
- **Size.** Bounded by the distinct item IDs the panel draws in one session (tens to low hundreds).
  It is never saved.
- **Default.** An empty memo at load. No setting.
- **Reset.** `KCM.ResetQualityAtlasMemo()`. `/cm resync` calls it next to
  `TooltipCache.InvalidateAll()`, so an explicit resync is still a full re-read. Tests call it between
  cases.
- **Both clients.**
  - On Retail, the first render of each item calls the getters once. Later renders are a table read.
  - On Forever, the getters are nil. Each item memoizes `false` on its first render after its link
    resolves, and the per-render table allocation is gone. The visible behavior on both clients is
    unchanged: same glyph, same anchor logic in `refreshQualityGlyph`.
- **Secret values.** Item links and `C_TradeSkillUI` quality info are not secret values. They are
  static item data, not combat or unit state, so they are safe to store and compare.
  - The memo never stores anything derived from a unit, an aura or a combat event.
  - If a future client made the quality info secret, `atlas ~= ""` on a secret would error. The
    existing code has the same comparison, so the memo adds no new exposure. The guard would then be
    `issecretvalue` before comparing (client-quirks catalog).
- **Taint.** The change is pure Lua in an addon-owned widget. No Blizzard frame, no hook, no secure
  path.

**Profiling trigger.** The review's trigger was "implement when profiling shows a cost". The design
still recommends doing it now, for two reasons that need no capture:

- It removes a per-render table allocation on both clients. Allocation is what `tests/perf.lua`
  ceilings measure (see `#50`).
- On Forever, it removes work that can never produce a result.

If the owner wants the trigger kept, the honest alternative is to drop only the per-call table (hoist
the two getter reads into locals) and leave the issue open. That half needs no memo and no
invalidation.

### Files to change

- `ConsumableMaster/modules/KCMItemRow.lua:131-156`: the memo, `atlasFrom`, the rewritten
  `craftingQualityAtlas`, and the published reset. Update the comment at `:131-137` to say it is
  memoized and why misses while loading are not.
- `ConsumableMaster/settings/Slash.lua:238-240`: call `KCM.ResetQualityAtlasMemo` beside
  `TooltipCache.InvalidateAll`. The Maintenance tab's *Force resync* button calls the same seam, so it
  is covered.
- `ConsumableMaster/tests/test_addbyid.lua:495-497`: call `KCM.ResetQualityAtlasMemo()` in
  `withClientDecorations`, before and after the body.
- `ConsumableMaster/docs/performance.md` or `docs/data-flow.md`: one line naming the memo next to the
  TooltipCache.
- `ConsumableMaster/docs/module-map.md`: the `KCMItemRow` row gains the reset.

### Tests

- `tests/test_addbyid.lua` (or a new `tests/test_itemrow_quality.lua`, registered in `tests/run.lua`):
  - `"Quality glyph: the C_TradeSkillUI getters run once per item, however many renders"`: count
    calls across three `RefreshDisplay`s and expect 1.
  - `"Quality glyph: an item with no crafting quality is memoized as none and still draws no glyph"`.
  - `"Quality glyph: a render before the item loads is not memoized; the glyph appears once the link
    resolves"`: link nil, then set. The second render shows the atlas.
  - `"Quality glyph: with C_TradeSkillUI absent nothing is memoized"`: swap it back in and the glyph
    appears.
  - `"Quality glyph: /cm resync drops the memo"`: after resync, the getters run again.
- `tests/test_forever.lua`, `"Quality glyph on Forever: no getters, no glyph, one lookup per item"`.
- The existing Zephyr case (`"Add-by-ID: a crafted potion's rows show each rank's tier icon…"`) must
  stay green unchanged.
- Smoke: none new. The existing Macros-page visual rows already cover the glyph. Optionally re-run
  `/cm perf` on the Macros page if the owner wants the trigger satisfied with numbers.

### Adopters and adoption steps

There is only one adopter, ConsumableMaster. No other Ka0s addon calls these getters (searched across
the sibling repos; the only other hit is LibKa0s's generated global list). No library candidate:
`LibKa0s-Item-1.0` has no crafted-quality surface, and one consumer does not earn one. Steps: write
the characterization test first (getter call count is greater than 1 across renders today), then add
the memo, the reset wiring and the doc line, and get luacheck and the harness green. Land it as one
commit. Close `#12` with a pointer to `#14`.

### Risks

- **Stale glyph.** A memoized `false` hides a glyph only if the client returned "no quality" for a
  loaded link and would later return one. Crafted quality is a property of the item ID, so this does
  not happen in practice. `/cm resync` is the escape hatch.
- **Test leakage.** The module-level memo survives across cases in one harness process. This is
  mitigated by the reset in `withClientDecorations` and by not memoizing while the global is absent.
- **No measured win.** The review deferred this for lack of numbers, and that is still true. The
  claimed benefit is limited to removing the per-render allocation and the dead lookups on Forever.

### Dependencies on other items in this run

- **`ConsumableMaster#50`** (perf ceilings): related, not blocking. `tests/perf.lua`'s `recompute` and
  `dormant` scenarios do not draw item rows, so this memo is **not** expected to move either ceiling.
  Do not count it as a fix for `#50`.
- Shares `settings/Slash.lua:238-240` with `#15` (both touch the `resync` area). Land them in either
  order, but in separate commits.

### Effort

**S.**

---

## Summary table

| Issue | Change | Library surface | New stored state | Effort |
|---|---|---|---|---|
| `#15` | `/cm gc` host verb and `Pipeline.SweepNow`, refused while disabled | none | none | S |
| `#13` | *Follow my current spec* checkbox act on the Stat Priority banner | `O.PageBanner{ acts }` (already vendored) | none (session flag as today) | S |
| `#12` | session memo of crafted-quality atlas per item ID, reset on `/cm resync` | none | none (session table) | S |
