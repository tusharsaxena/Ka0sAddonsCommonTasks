# Search Master rename (ItemSearch#11), 2026-12-25

Rename Ka0s Item Search to **Ka0s Search Master** everywhere: GitHub repo, local folder, TOC, code,
README and docs, the roster, the CurseForge project (name, slug, logo, description), with new logo art
(`Downloads/SearchMaster.png` and `.jpg`) and TGAs generated from it. Slash commands `/sm` and
`/searchmaster`.

## Owner rulings (2026-12-25)

1. Name: **Search Master** (from a list of 25; Field Guide, Codex, Wayfinder and Spyglass are taken on CurseForge).
2. Saved data: new names `SearchMasterDB` / `SearchMasterPerfDB`; nothing migrates; README FAQ and
   `docs/schema.md` explain the manual WTF rename (the Skill Master to Character Ledger precedent, CL-18).
3. CurseForge slug: `ka0s-item-search` becomes `ka0s-search-master`.
4. Showcase (slides, GIF, social preview, README Screenshots): left as is; the owner adds it later (remind).
5. WoW folder: delete the owner's WTF `ItemSearch.lua` (done, with its `.bak`); the owner makes the
   `AddOns/SearchMaster` symlink (remind).
6. Rename depth: the addon is Search Master; its features keep their code names (`ItemSearch*` and
   `NPCSearch*` modules); the settings pages become **Items** and **Creatures**.
7. Slash: `/sm` and `/searchmaster` only; `/is` and `/itemsearch` are dropped.

## Lead's calls

- Global names visible outside the addon move: frames (`ItemSearchWindow`, `ItemSearchKey`,
  `ItemSearchToggleWindow`, `ItemSearchWowheadKey`, `ItemSearchWowheadWindow`, `ItemSearchWaypointArrow`,
  the three options panels, `ItemSearchBadgeFont`), `BINDING_HEADER_ITEMSEARCH`, the SavedVariables.
  The two keys with defaults (Ctrl-Alt-S, Ctrl-Alt-W) re-apply once per character on the fresh saved
  data; the Show window key has no default and is rebound by hand (README FAQ).
- LibKa0s's `PROVIDER_MIGRATIONS.ItemSearch` key stays: it names the old saved values' map, and the
  payload is not touched (no LibKa0s tag). LibKa0s's live consumer lists (README, docs) move.
- Historical mentions stay: frozen bundles, changelogs, smoke rows already recorded, other addons'
  comments citing Item Search as the origin of a pattern. Live references move: the roster, rules
  naming the addon as a current example, path citations (`../ItemSearch/...`).
- The standard's live mentions change, so the standard goes to **v2.140.1** and every roster addon's
  standard reference and quirks stamps are refreshed to it (this also clears the v2.140.0 stamp drift).
- No version bump, no addon tag.
- Outward steps wait for the merge go-ahead: GitHub repo rename, CurseForge apply, journal folder rename.

## Items

See `items.tsv`. Git is the state: an item is done when a commit whose subject starts `<ID>: ` exists
in its repo, on branch `feat/2026-12-25-search-master-rename`.

## Finalize (on the owner's go-ahead)

1. Merge `--no-ff` in every repo, push, delete branches.
2. `gh repo rename SearchMaster` on tusharsaxena/ItemSearch; `git remote set-url` locally.
3. `/dev-copilot:wow-update-curseforge-project apply SearchMaster` (name, summary, description, logo),
   and the slug by hand on the General tab (owner ruling 3).
4. Rename `journal/curseforge/ItemSearch/` to `SearchMaster/` on CommonTasks master.
5. Reminders: the AddOns symlink, the showcase.
