# 171 ExportWindow: a test/sim marker on the export dialog and copy window (OPEN)

The export dialog and its copy window (`LibKa0s/ExportWindow.lua`, ExportWindow minor 4) show whatever data the host hands them. In a host's test mode or sim session that is sample or simulated rows, yet neither window can show the test (amber) or sim (cyan) strip. That breaks preview-mode's marker rule (anti-pattern #97) in every host that exports.

**Found by** the 2026-12-26 test/sim re-look (`/dev-copilot:wow-test-sim-mode-data`):
- MultiMeters `docs/test-sim/2026-12-26/03_FIX_LIST.md` TS-30 (`modules/Export.lua:815` descriptor)
- BankLedger `docs/test-sim/2026-12-26/03_FIX_LIST.md` TS-1 (`modules/Export.lua`)
- LootHistory uses the same window and owes the same check.

**Ask:** an additive descriptor field, for example `marker = function() return "test" | "sim" | nil end`, that docks the library's TestStrip under both title bars (the dialog's and the copy window's), the way folded windows show their mode word. Absent field: no strip, as today.

**After the tag:** MultiMeters and BankLedger each pass the field (one line each, plus a case and a smoke row), and LootHistory checks its export.

Each host records this row as Deferred for its 2026-12-26 release, citing this issue.



