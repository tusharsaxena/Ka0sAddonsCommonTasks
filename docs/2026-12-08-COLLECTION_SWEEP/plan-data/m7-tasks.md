# M7 follow-ups gathered during the run

Each is done in M7, either by the lead inline or by an M7 agent.

- **CL-18 (CharacterLedger).** The lead rules: accept the reset. Add a `docs/schema.md` note (and a README
  FAQ line) saying pre-rename installs start on defaults, with the manual WTF rename to keep data:
  rename `SkillMaster.lua` to `CharacterLedger.lua` and the `SkillMasterDB` global inside it.
- **MultiMeters MM-6 nit.** Tests look up the nine removed locale keys through `L`:
  `tests/test_options_tabs.lua:159-163`, `tests/test_sim_checkbox.lua:44`,
  `tests/test_schema.lua:455` and `:490`. Use plain literals.
- **GitHub housekeeping the executors were fenced from.** These are lead-done, run-authorized:
  ABT-22 (#26 label), CT-24, CM-1 (close #50 with attribution), KCD-19 (#38), MM-15 (#60),
  PCS-23 (#8), QCS-18 (#16-#20), QCS-5 (comment on #11), RNG-19 (#19, #17), PFE-16 (owner:
  confirm on Forever first).
- **dev-copilot plugin.** `wow-revendor-libka0s` says declines are filed as issues. Owed upstream, and
  reported to the owner, not changed here.
