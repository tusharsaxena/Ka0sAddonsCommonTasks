# Smoke tests: LibKa0s v1.131.0 re-vendor (2026-12-10)

The owner runs these in game and fills the Result column; never mark one passed on their behalf.

| ID | Client | Steps | Expect | Result |
|---|---|---|---|---|
| RV-S-1 | Retail, Forever | In BankLedger, PanelMaster, PrettyChat, WhatGroup (Retail), PGFE (Retail) and Skin Tester: on a **new profile**, close the first-run skin picker with X, and on a second new profile with Escape. | The client default stays worn (Ka0s Default on Retail, WoW Forever on Forever); no Lua error; the picker does not return after `/reload`. | Passed (owner, 2026-12-10) |
| RV-S-2 | either | In any of the six, on a profile with a non-default skin: `/<slash> skin`, preview another, close without Apply. | The chosen skin stays. | Passed (owner, 2026-12-10) |
| RV-S-3 | either | Open every settings page and tab of each of the six. | No Lua error report (OptionsFlow 4 stray-row report), no blank icons. | Passed (owner, 2026-12-10) |
| RV-S-4 | either | Skin Tester: `/st perf start`, then `/st perf finish` without opening the showroom; `/st perf report`. | `(no bucket fired)` under the bucket header. | Passed (owner, 2026-12-10) |
| RV-S-5 | either | Skin Tester: out of combat set Master scale 1.5, General > Master controls > Reset all settings, leave the popup up, enter combat, press Yes. | Nothing resets; the gray combat notice shows once. | Passed (owner, 2026-12-10) |
| RV-S-6 | either | Skin Tester: in combat press Reset all settings and the header Defaults. | No popup; only the gray notice, once per combat. | Passed (owner, 2026-12-10) |
| RV-S-7 | either | Skin Tester: out of combat Reset all settings > Yes; then in combat `/st resetall` > Yes. | Both reset the profile (the slash verb keeps its own rule). | Passed (owner, 2026-12-10) |
