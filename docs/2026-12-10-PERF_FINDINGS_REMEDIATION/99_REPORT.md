# Execution report: 2026-12-10 perf findings remediation

**State:** M1-M3 done; 55 of 57 items done or excepted (`plan-data/resume-state.sh`); PF-FIN-01 is this
commit; PF-FIN-02 (merge, push masters and the v1.131.0 tag, clean up) waits for the owner's go-ahead.
Branches are pushed with their `refs/notes/ka0s-review` notes. No version bumps, no interface bumps.

Workflow run `wf_65f04563-700`: 64 agents, 0 errors. Every repo got an implementer, an independent
reviewer and a review-fix pass; each addon then re-vendored v1.131.0. The lead re-ran every gate after
the run: all 16 repos green (tests 0 failed, luacheck 0/0), and every addon's `libs/LibKa0s` and
`tests/_kit` match the tag byte for byte (CR stripped, icons pruned).

## What changed

| Repo | Items | Change |
|---|---|---|
| LibKa0s v1.131.0 | PF-LK-01..04 | Perf 18 prints `(no bucket fired)` for an empty record. TooltipBlock 3 passes a parent (`perfParent`, default false = top level). Skin picker (OptionsSkinPicker 13, Queue 3): a close with no stored skin settles on `DefaultSkin()` on every close route, parked until combat ends if closed in combat; a stored choice is never overwritten. Tag cut locally at 1eb4f011. |
| CombatTrail | PF-CT-01..03 | HUD rows re-anchor/re-style only when their position or look changes (the hidden in-combat values are still written each beat); chart and pace bar re-place only on input change. The 3.11 ms beat stall fixed (cooldown pick-and-sort ran every beat; now once per cast read). The 5.08 ms fight call isolated, not changed blind: new buckets fightStart, loadout, firstHit (likeliest cause: Loadouts building the talent import string on every pull). Nesting declared and parents passed. |
| CharacterLedger | PF-CL-01 | Bonus refresh only invalidates; liveness from buffs plus one main-hand tooltip only while an enchant is on; the 19-slot read happens at the first breakdown a shown display asks for, timed under windowRender/detachedRender. |
| ConsumableMaster | PF-CM-01, -02 | In combat a recompute records its reason and repaints only; one pass at PLAYER_REGEN_ENABLED with the coalesced reasons. Verified nothing visible in combat depended on it (bar counts come from bags on repaint). performance.md corrected. |
| TradeCraft | PF-TC-01 | Bag change with an unchanged bar shape updates counts in place (open flyout too); unchanged counts draw nothing; a new shape still rebuilds. Offline: 2.0 ms vs 3.2 ms for a 200-item grid. |
| RangeMaster | PF-RM-01, -02, PF-PR-RM | container.poll bucket; `/rm diagnostics` ticker section (watched units, forced refreshes). First-run preset picker: close mark/Escape keep **Simple** (4 containers, one band-colored dot each); in combat it applies at regen if the profile is still empty. |
| OutfitterReborn | PF-OR-01..04 | statePoll bucket; equipExecute passes equipUpdate. **Ammo:** every Forever shot did trigger a full Inv.Sync of all worn slots and bags; now BAG_UPDATE(bag) syncs that bag only and worn-slot events sync worn slots only. Docs: equipExecute is offline-only. |
| QuickComms | PF-QC-01 | thankAura bucket for the auto-thank handler. |
| MultiMeters | PF-MM-01 | Visibility debug line and diagnostics report the effective outcome (`->show(requested)` only when the window really ends up shown); Visibility.lua header fixed. |
| LootHistory | PF-PR-LH | First-run toast preset picker: close mark, Escape and the gear apply **Simple** (1 feed: items, money, currencies, Common+). Not now still keeps Advanced. |
| ItemSearch | PF-IS-01 | Tooltip block passes the bucket open at hover time (false at top level, windowRender inside the window). |
| all 15 | PF-RV-* | Re-vendored LibKa0s v1.131.0. |

## Already true (exceptions.tsv)

PF-PR-AM (Aura Master seeds Simple into every new profile before its picker shows), PF-PFE-01,
PF-DW-01, PF-QC-02 (parents were already passed; the capture never ran those paths), PF-PR-SWEEP (no
other first-run picker leaves nothing applied; every skin picker is the library's and stores
DEFAULT_SKIN), and 11 PF-DOC items whose analyses named no doc-only correction. Each row has a proof
command.

## Open for the owner

1. **Range Master "Not now":** a deliberate skip on a new profile still leaves it empty, which shows
   nothing (Loot History's Not now keeps its seeded feeds; Aura Master seeds Simple up front). Ruling
   needed: keep the skip empty, or seed Simple and let Not now keep it.
2. **Smoke:** `06_SMOKE_TESTS.md`.
3. **Go-ahead for PF-FIN-02:** merge 16 repos plus this one, push masters and the v1.131.0 tag.

## Follow-ups noted, not done

- Standard (not edited, per run scope): performance-§3 should document the fourth containment state
  (false = observed at top level) and that an omitted parent reads "not observed"; PERF_ANALYSIS.md
  should explain `(no bucket fired)`.
- LibKa0s line budgets: Perf.lua at 999 (trigger 1000), OptionsSkinPicker.lua at 1399 (trigger 1400).
- Combat Trail: cache the talent import string if the next capture confirms `loadout` is the 5 ms call.
- Unrelated: the CharacterLedger and ItemSearch worktrees listed earlier today were removed by the
  other session's finalize, not by this run.

## Heads at checkpoint

`LibKa0s=1eb4f011 AbsorbTracker=8b360c5 AuraMaster=32b3e56 CombatTrail=6262de6 ConsumableMaster=3ca9d42 DropWatcher=ee9d0be KickCD=6a9373e LootHistory=db59fcd8 OutfitterReborn=f115aca PartyFrameEnhanced=602f857 QuickComms=75e4adf RangeMaster=364637a ItemSearch=e59bbb1 CharacterLedger=c7067be TradeCraft=63999ca MultiMeters=61ae476`

## Finalize (PF-FIN-02, 2026-12-10)

- Owner: "smokes pass, go ahead". All 23 smoke rows recorded as passed in `06_SMOKE_TESTS.md`.
- Range Master "Not now" ruling was not given; the current behaviour stands (Not now leaves the
  profile empty, closing the picker applies Simple). Still open for a later call.
- Merged `--no-ff` in LibKa0s, the 15 addons and this repo; `v1.131.0` tag pushed; run branches
  deleted locally and on origin. ItemSearch and CharacterLedger master had moved (README follow-ups);
  both merged cleanly.
