# 170 kit: lizard_sighted misses a continued condition line starting with 'or (' (OPEN)

`tests/_kit/lizard_sighted.lua` doesn't neutralise a `while` condition that continues onto a new line starting with `or (`. With lizard 1.24.0 this drops the enclosing function, and the functions after it, from the complexity report. In Better Who's `modules/Store.lua`, 93 of 95 functions were listed, and `Store.Walker` and `Store.PeopleWalker` were missed, so the complexity gate was blind to them.

Better Who worked around it by moving the condition into a helper (`inBudget`, commit de33fdb on tusharsaxena/BetterWho feat/2026-12-24-better-who). The shadow should handle the continued-line form so other addons aren't silently blinded.


