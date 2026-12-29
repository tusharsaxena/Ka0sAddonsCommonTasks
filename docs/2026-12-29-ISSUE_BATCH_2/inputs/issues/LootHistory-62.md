# Perf: farmSessionsFirstOpen no longer measures a first open

The check `farmSessionsFirstOpen` in `tests/perf_budget_scenarios.lua` builds no frames any more, probably because something earlier in the run has already built the window (it reads 0 of 31 frames). It should run on a window that has not been opened yet.

