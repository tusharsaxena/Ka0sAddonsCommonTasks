#!/usr/bin/env python3
"""Generate items.tsv and the per-repo work lists from inputs/findings-*.json plus the issue notes.

Run from anywhere: python3 gen-items.py. Output: items.tsv and work/<repo>.json next to this file.
The rulings below are the lead's (and the owner's, where marked) decisions on owner-decision and
in-game-only findings; they are data, so the plan and the executors read the same thing.
"""
import json, glob, os

D = os.path.dirname(os.path.abspath(__file__))
INP = os.path.join(D, '..', 'inputs')
ADDONS = ['AbsorbTracker', 'AuraMaster', 'BankLedger', 'CombatTrail', 'ConsumableMaster', 'DropWatcher',
          'ItemSearch', 'KickCD', 'LibKa0sSkinTester', 'LootHistory', 'MultiMeters', 'OutfitterReborn',
          'PanelMaster', 'PartyFrameEnhanced', 'PremadeGroupsFilterExtension', 'PrettyChat', 'QuickComms',
          'RangeMaster', 'CharacterLedger', 'TradeCraft', 'WhatGroup']

# Rulings on owner-decision / in-game-only findings. "OWNER" marks the owner's own answers (2026-12-08).
RULING = {
    'ABT-11': 'Route through a Schema seam that can address a named non-current profile if LibKa0s-Schema has one; otherwise ratify an architecture-§5 row in Documented deviations.',
    'AMS-12': 'Option (a): name pytest in DEPENDENCIES.md and in docs/testing.md\'s gate.',
    'CL-2': 'OWNER: ratify. Add an events-frames-taint-§10 row (callee lines, re-check trigger) to Documented deviations; still replace the plain fallback\'s toggleCharacter shows (Interact.lua:95, :131) with one NS.Print line; add a taint smoke row.',
    'CL-9': 'After the M6 re-vendor: drop the WidgetsHeader<3 / OptionsSwitch<2 checks, fix the comments, and replace the hand-stubbed case with a real library-absent load through tests/degraded_env.lua.',
    'CL-18': 'Add a one-time import from SkillMasterDB when CharacterLedgerDB is empty (SkillMasterDB in the TOC SavedVariables, migration test, docs/schema.md note).',
    'CT-7': 'Conform: drop the omit, so Master controls carries General visibility, Master scale and Master opacity, wired through NS.SetByPath to every window.',
    'CT-9': 'Conform: tab label Skin, key Appearance, with a Database migration step for a stored active tab.',
    'CM-8': 'Option (a): move the probe store to db.global.probe with a one-time migration from ConsumableMasterProbeDB; keep the TOC entry for one release overlap.',
    'DW-5': 'OWNER: require a click. AA.Fire queues a one-click prompt instead of whispering; the whisper goes only on the click. Delete the stale "(no rule yet)" row; update tests, locale, docs/data-flow.md, docs/settings-panel.md and the README.',
    'IS-46': 'Adopt LibKa0s-Recipes-1.0 (ItemSearch#8) at the M6 re-vendor.',
    'LKA-2': 'Measure Skin.lua: peel on the named seam if it is over 1300 lines, otherwise re-rule row 8 with a new trigger, a new Decided date and the restated re-check clause.',
    'LKA-3': 'Rule each band entry in RESULTS.md: IconBrowser points at #128 (peeled this release); ForeverDB, Sim, WaypointArrow and Callout are accepted with a dated trigger, and Callout goes into a register row.',
    'LKA-21': 'Yes, library policy: ForeverDB evaluate() refuses in combat with reason "combat", uncached, with a test and the API doc.',
    'LKST-16': 'Option (a), host-side: at alpha <= 0 the showroom stops taking the mouse (or hides), with a note on the row and a test.',
    'MM-7': 'Re-rule the title-bar row: narrow it to what the library still cannot do, correct the Why and stamp the date. The header-mark-state adoption stays declined and goes in DECLINES.md.',
    'MM-8': 'Adopt: a top-level probe verb with /mm debug <word> kept as aliases, docs, a test and the regenerated case list.',
    'PM-063': 'Option (a): lock the overlay on PLAYER_REGEN_DISABLED and replay the pending unlock at PLAYER_REGEN_ENABLED, with a test and a smoke row.',
    'PFE-16': 'Owner list: confirm checkboxes draw on Forever, then close #15. No agent action beyond the smoke row.',
    'PFE-17': 'Drop "pending the owner\'s ratification" and note the v2.127.0 widening in the Why.',
    'PGE-50': 'Option (a): snapshot PGF\'s dungeon state on Apply and restore it on Clear, with a test.',
    'RNG-8': 'Put each still-unmeasured probe on docs/forever-probes.md (Result: line owner-only) and add the map row; if none is open, mark the row Not applicable and write the results into the own section.',
    'RNG-11': 'Merge to six tabs with no schema path moving (Label into Text unless the code shows a cleaner pair), updating docs/settings-panel.md, the smoke rows and the Defaults test.',
    'ABT-17': 'Owner list: re-run BAR-18 and record moved/stayed. The agent rewords the limitation to name the owed smoke check.',
    'IS-28': 'Add the smoke row first; the owner runs it. No code change until it is measured.',
    'LH-101': 'Add the probe entry to docs/forever-probes.md (Result: owner-only). No code change until it is measured.',
    'WHG-1': 'Add the InCombatLockdown guard before StartMoving now (harmless either way), with a mock test, and add smoke row S-01.',
}
OWNER_ONLY = {'PFE-16', 'ABT-17', 'IS-28', 'LH-101'}   # agent does the doc/smoke part only

# Library-side items born of addon findings: id -> one-line library change
LIB_FROM_ADDON = {}
STD = []
rows = []
work = {r: [] for r in ADDONS + ['LibKa0s']}

for f in sorted(glob.glob(os.path.join(INP, 'findings-*.json'))):
    d = json.load(open(f))
    repo = d['repo']
    for x in d['findings']:
        x = dict(x)
        x['ruling'] = RULING.get(x['id'], '')
        if x['route'] == 'standard':
            STD.append(dict(x, repo=repo))
            continue
        if x['route'] == 'libka0s' and repo != 'LibKa0s':
            LIB_FROM_ADDON['LIB-' + x['id']] = dict(x, repo=repo)
            # the addon-side adoption happens after the re-vendor
            x['deps'] = 'LIB-' + x['id']
            x['milestone'] = 'M6'
            work[repo].append(x)
            rows.append((x['id'], 'M6', repo, x['severity'], x['route'], x['title'], x['deps']))
            continue
        x['milestone'] = 'M3' if repo == 'LibKa0s' else ('M6' if x['id'] in ('CL-9', 'IS-46') else 'M5')
        x['deps'] = 'RV-' + repo if x['milestone'] == 'M6' else '-'
        work[repo].append(x)
        rows.append((x['id'], x['milestone'], repo, x['severity'], x['route'], x['title'], x['deps']))

for k, x in LIB_FROM_ADDON.items():
    work['LibKa0s'].append(dict(x, id=k, milestone='M3', deps='-', origin_repo=x['repo']))
    rows.append((k, 'M3', 'LibKa0s', x['severity'], 'libka0s', x['title'], '-'))

ISSUES = [
    ('ISS-LK122', 'M3', 'LibKa0s', 'LibKa0s#122: LibKa0s-Export-1.0 (design, build, docs, tests)'),
    ('ISS-LK127', 'M3', 'LibKa0s', 'LibKa0s#127: TextRow gapBelow (the library guarantees the gap)'),
    ('ISS-LK128', 'M3', 'LibKa0s', 'LibKa0s#128: peel or re-rule IconBrowser.lua and tests/test_media.lua'),
    ('ISS-LK130', 'M3', 'LibKa0s', 'LibKa0s#130: adoption-prompt sections through v1.129.0'),
    ('ISS-LK131', 'M3', 'LibKa0s', 'LibKa0s#131: place spec width'),
    ('ISS-LK132', 'M3', 'LibKa0s', 'LibKa0s#132: pixel watch stopAt (option 1)'),
    ('ISS-LK133', 'M3', 'LibKa0s', 'LibKa0s#133: function tooltips on options rows'),
    ('LK-REL-129', 'M3', 'LibKa0s', 'Release v1.129.0: release gate, merge to master, tag, push (pre-authorized)'),
    ('ISS-LK129', 'M7', 'LibKa0s', 'LibKa0s#129: re-run the consumer census after every addon is on v1.129.0'),
    ('ISS-LK126', 'M7', 'LibKa0s', 'LibKa0s#126: superseded by the v1.129.0 re-vendor of every consumer; close'),
    ('ISS-CM50', 'M5', 'ConsumableMaster', 'ConsumableMaster#50: recompute and dormant allocation under their ceilings'),
    ('ISS-CM15', 'M5', 'ConsumableMaster', 'ConsumableMaster#15: /cm gc verb'),
    ('ISS-CM13', 'M5', 'ConsumableMaster', 'ConsumableMaster#13: _viewedSpecAuto as a checkbox'),
    ('ISS-CM12', 'M5', 'ConsumableMaster', 'ConsumableMaster#12: craftingQualityAtlas session memo'),
    ('ISS-IS8', 'M6', 'ItemSearch', 'ItemSearch#8: adopt LibKa0s-Recipes-1.0 (same work as IS-46)'),
]
for i in ISSUES:
    rows.append((i[0], i[1], i[2], 'medium', 'issue', i[3], 'LK-REL-129' if i[1] in ('M6', 'M7') else '-'))
for r in ADDONS:
    rows.append(('RV-' + r, 'M6', r, 'medium', 'revendor', 'Re-vendor LibKa0s v1.129.0, the mandated adoptions, lead-decided candidates (declines to DECLINES.md)', 'LK-REL-129'))
rows.append(('STD-128', 'M4', 'WowAddonStandards', 'medium', 'standard', 'Standard v2.128.0: every standard-route finding (see 01_SPEC.md, M4)', '-'))
rows.append(('ISS-CT13', 'M7', 'CombatTrail', 'low', 'issue', 'CombatTrail#13: OWNER: left untouched this run (record only in the report)', '-'))

os.makedirs(os.path.join(D, 'work'), exist_ok=True)
for r, xs in work.items():
    json.dump(xs, open(os.path.join(D, 'work', r + '.json'), 'w'), indent=1)
json.dump(STD, open(os.path.join(D, 'work', 'WowAddonStandards.json'), 'w'), indent=1)
with open(os.path.join(D, 'items.tsv'), 'w') as o:
    o.write('id\tmilestone\trepo\tseverity\troute\ttitle\tdeps\n')
    for r in rows:
        o.write('\t'.join(str(c).replace('\t', ' ').replace('\n', ' ') for c in r) + '\n')
print(len(rows), 'items;', {m: sum(1 for r in rows if r[1] == m) for m in ('M3', 'M4', 'M5', 'M6', 'M7')})
print('std findings', len(STD), '; lib-from-addon', len(LIB_FROM_ADDON))
print('owner-only', sorted(OWNER_ONLY))
