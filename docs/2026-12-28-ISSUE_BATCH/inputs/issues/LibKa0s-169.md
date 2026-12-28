# 169 Charts: add a heatmap renderer (Ctx:renderHeatmap) (OPEN)

LibKa0s-Charts-1.0 draws bars, stacked bars, range bars, strips and
list panels, but no grid of shaded cells. Ka0s Better Who's Insights
tab needed one ("When people are online": sightings by weekday and
hour, 7 x 24) and built it in its own modules/Heatmap.lua, written
against the chart context alone so it can move across with its
names kept.

Proposed surface (as in Better Who today):
- lib.Shade(count, max, steps) -> 0..steps: zero alone is step 0,
  any count above zero at least 1, the largest the top step. Pure.
- lib.HeatAlpha(level, steps): a faint stub for 0, climbing to 1.
- Ctx:renderHeatmap(pool, header, grid, y, w, pad) -> y, cells, with
  grid = { rows = {label...}, cols = n, colLabel = fn(c) -> string|nil,
  count = fn(r, c), max, info = fn(r, c, n) -> hover lines }. Cells
  and labels come from the context's pools ("<pool>" and
  "<pool>Labels"), a cell's fill is ctx.barFill over colors.bar at
  the step's alpha, labels in fonts.axis and colors.muted, each
  repainted through _reskin; hovers through ctx:showTip.
- K constants: HEAT_CELL_H 14, HEAT_CELL_GAP 1, HEAT_LABEL_W 34,
  HEAT_AXIS_H 14.

Likely next consumers: Loot History's time-of-day by weekday
breakdown and Drop Watcher's activity sections. Better Who would
drop its copy on the re-vendor that brings it.

Source: Better Who `modules/Heatmap.lua` (tusharsaxena/BetterWho, branch feat/2026-12-24-better-who, commit c1c0938).



