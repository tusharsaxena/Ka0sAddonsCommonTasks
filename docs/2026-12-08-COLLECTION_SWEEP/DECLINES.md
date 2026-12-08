# Adoption declines: 2026-12-08 collection sweep

**Owner review pending.** By owner ruling (2026-12-08), a LibKa0s surface an addon could adopt but this run
declined is **not** filed as a GitHub issue. It is recorded here, one row per decline, for the owner to review
later. Re-opening one means adopting it in that addon (the evidence column says where).

| Addon | Library surface (major, member) | Why declined | Evidence (file:line) | Run item |
|---|---|---|---|---|
| MultiMeters | `LibKa0s-Widgets-1.0` WidgetsHeader minor 3: `place = true` with `btn:SetShownState` / `hb:Relayout` (header-mark-state) | Covers only the per-mark show toggle; the strip still needs host placement and paint for Control size, the class/custom color modes, the hover reveal and the art ladder, so adopting retires nothing (lead ruling on MM-7: the title-bar deviation row narrowed instead) | `modules/HeaderControls.lua:582` (`place = false`); `docs/ARCHITECTURE.md` Documented deviations, standalone-windows *Title-bar controls* row | MM-7 |
