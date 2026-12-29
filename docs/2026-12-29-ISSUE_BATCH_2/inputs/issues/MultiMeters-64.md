# Perf: four Insights scenarios are over their API or byte ceilings [OPEN]

`lua tests/perf.lua` reports 4 of 56 checks over. All are well inside their time limits.

| Scenario | API calls | Bytes |
|---|---|---|
| insightsFirstSections | 2431 of 2057 | within |
| insightsRebuild | 4935 of 4614 | within |
| insightsPick | 5047 of 4725 | within |
| insightsReopen | 1122 of 720 | 276274 of 257700 |

They were over before the LibKa0s v1.148.0 update as well. Find what added the calls, then fix it or set new ceilings with the reason.

