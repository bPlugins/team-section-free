# Documentation and work log

Newest first. This is not the public changelog; that is in `readme.txt`. Earlier work is in [progress-log.md](progress-log.md). Items marked "not released" have not reached users.

## 2026-12-28: new Blocks page in the dashboard

- Status: on `development`, not committed, not released. Asked for by the owner, after the design of `pricing-table-free`.
- Added: `src/admin/Components/BlocksList.js`. Changed: `App.js`, `utils/blocks.js` (demo links), `dashboard.scss`.
- Two groups: "In this plugin" and "7 more blocks in Team Section Pro". Only Team Builder has a switch. The "Activate All" and "Deactivate All" buttons, the Pro and Required badges and the "Get Pro" links are gone.
- Team Section shows a switch only if it is saved as off, so that it can be switched on again.
- Option `tsbBlocks` and its format are unchanged; old entries in it are kept.

## 2026-12-28: Pro conditions removed

- Status: on `development`, not committed, not released. Asked for by the owner.
- Removed: the check for an active Pro in `index.php`, `includes/class-tsb-pro-handover.php` (both added earlier the same day).
- Effect: none for users of the free plugin. Free and Pro can no longer be active together ([details](FREE-PRO-INTEGRATION.md)).

## 2026-12-28: Freemius, Our Plugins, promo banner and deal page removed

- Status: on `development`, not committed, not released. Version unchanged (3.0.2).
- Removed: `vendor/freemius-lite/`, `includes/admin/Deal.php`, `includes/class-tsb-promo-banner.php`, the Our Plugins page, the deal texts in `languages/`, two gulp packages.
- Added: `uninstall.php`, `includes/class-tsb-cleanup.php`, `includes/class-tsb-pro-handover.php`, bundled dashboard fonts, icons and prices, "External Services" in `readme.txt`, `.github/scripts/check-no-promos.js`, `dashboard.mjs` and `lifecycle.mjs` in `regression/`.
- Kept: "Upgrade to Pro" link, Pricing page and its checkout link, old changelog lines.
- `build/`: blocks restored to the released 3.0.2 files; only the dashboard is newly built.
- Old users: content, design, editor and pages unchanged ([results](REGRESSION-TESTING.md)).

## 2026-12-28: plan for removals and Google Fonts permission

- Status: plan only. No plugin code changed, no tests run.
- Decided by the owner: fonts stay on where already used, Pro is tested later, dashboard prices and images are bundled.
- Added: [the plan](plans/2026-12-28-remove-promos-and-google-fonts-permission.md), based on how `chart-block`, `click-to-copy` and `pricing-table-free` did it.
- Changed: `README.md`, `CURRENT-STATE.md`, `DEPENDENCIES-AND-LIBRARIES.md` (links to the plan).

## 2026-12-28: full exploration, documentation, baseline

- Status: not committed, not released. No plugin code changed.
- Added: the documents in this folder, `regression/` (test tools), `baseline/2026-12-28-v3.0.2/`.
- Changed: `README.md` (index), `progress-log.md` (entry added).
- Found: rebuilding with current bpl-tools stops Google Fonts for old Team Section blocks. See [DEPENDENCIES-AND-LIBRARIES.md](DEPENDENCIES-AND-LIBRARIES.md).

## 2026-12-28: branches and CI

- Commit 403a2c6 on `development` and `test`, pushed. Not on `main`.
- Added `.github/`: CI, Plugin Check, branch-flow check, block attribute lock, release rules.

## Public releases, for orientation (from `readme.txt`)

| Version | Date | Main change |
|---|---|---|
| 3.0.2 | 2026-12-02 | Deal page |
| 3.0.1 | 2026-11-18 | Promotional banner |
| 3.0.0 | 2026-11-11 | Team Builder block, block chooser |
| 2.0.5 | 2026-10-26 | Security fix for the prefilled page content |
| 2.0.0 | 2025-12-17 | Shortcodes, new themes, rendering through `render.php` |
| 1.0.9 | 2024-03-04 | Icon library |
