# Charts: the bar value column is capped at 92 px

`VALW = 92` in `Charts.lua` is the widest a bar's value column can get. Longer values, such as large gold amounts with coins, have no way to ask for more room. Consider a per-section or per-host maximum.
