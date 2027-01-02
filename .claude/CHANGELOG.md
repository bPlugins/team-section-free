# Documentation and work log

Newest first. This is not the public changelog; that is in `readme.txt`. Earlier work is in [progress-log.md](progress-log.md). Items marked "not released" have not reached users.

## 2027-01-02: third WordPress.org report

- Status: committed on `development`, tag `v3.0.3` moved to it (owner's decision: same version). Not released on WordPress.org, no SVN. [Plan](plans/2027-01-02-fix-third-wporg-report.md), [results](REGRESSION-TESTING.md).
- **Rule for this work:** old pages and the editor look exactly as before. So two fixes apply only to what is edited from now on:
  - `shownFormats` on a member (text formats such as `<s>` and `<code>` in name, title, bio). Older texts keep hiding those words.
  - `modernColors` on `tsb/team-members` (colours such as `oklch()`). It has **no default**: the block id is a hash of all attributes.
- **PHP:** `class-tsbk-rest-controller.php` (REST reading needs `edit_pages`), hidden contact fields left out of the page (`Block::without_hidden_contacts()`), empty `ts_fs()` in `index.php` so 3.0.2 and Pro can be activated beside this copy, `TSBK_Block_Data::runShortcodes()` (simple shortcodes in a text still run; one that would break the block stays text).
- **Font Awesome 6.7.2.** `assets/vendor/fontawesome-compat/` keeps the 6.5.2 drawing of the 460 redrawn glyphs, made by `tools/build-icon-compat.py`. Use the handle `tsbk-font-awesome`; it loads both files in the right order.
- **Names:** `tsb-font-awesome`, `tsb-admin-shortcode` and `tsb-tooltip` (new in 3.0.3) are now `tsbk-…`. Front-end elements of Team Section have `tsbk-…` classes beside the old ones.
- **Editor-wide CSS** of bpl-tools is dropped at build time; `editor.scss` of both blocks has it for our own parts.
- **Left on purpose:** member fields without effect (Group, Tags, CC, BCC) and theme names with "Filter": changing them changes the editor. The readme explains "Filter".

## 2026-12-29: second WordPress.org report

- Status: local only, not committed, not released. Version set to 3.0.3 in the code, because the report asks for it.
- **Google Fonts are off for every site until an administrator turns them on** (owner's decision, replaces "stay on for updated sites"). The dashboard shows a note when a team uses a Google font (`src/admin/Components/GoogleFontsNote.js`).
- **Security:** `align` accepts only empty, left, center, right, wide, full. Style values with an open bracket or quote are dropped one by one. The `[tsb]` shortcode prints only the team blocks of its post.
- **Names:** what 3.0.2 did not have uses `tsbk` (options `tsbk_settings`, `tsbk_cleanup_version`, classes `TSBK_*`, `window.tsbkGoogleFonts`). `tsb_team*` aliases removed. bpl-tools classes get the prefix `tsbk` at build time (`tools/prefix-classes-plugin.js`). Shipped names stay.
- **Dashboard and editor:** no lock, crown or key icons (`tools/drop-lock-icons-loader.js`), no "Pro" badge, plain upgrade link on the Plugins page, demos of Pro themes say "(Pro)", Team Builder is titled "Grid, List & Popup".
- **Pro:** `index.php` returns when `TSBPlugin` exists; the empty `includes/utils/functions.php` stops a fatal error when Pro is activated beside free.
- **Build:** packages that bpl-tools needs are pinned in `package.json`; CI follows the readme.
- **Tried and undone:** removing five unused attributes of `tsb/team-members`. The id of the block is a hash of all attributes, so every old id (`#bptm-…`, used in custom CSS and popup links) would have changed.

## 2026-12-28: WordPress.org checklist, phases 2 to 4

- Status: not committed, not released. Version unchanged (3.0.2; only the `tsb/team` block version went to 2.0.1 to renew cached CSS). [Plan](plans/2026-12-28-fix-wporg-checklist-fails.md): 36 rules fixed, 4 partly, 4 open.
- **Front end:** new `includes/class-tsb-block-data.php` writes the block data safely and decodes old entities as the browser did. `view.js` keeps other blocks alive when one is broken. New `utils/sanitize.js`: names, titles and bios keep only text styling (colour, background colour, font, decoration). CSS values and the block id are cleaned in `Common/Style.js`.
- **CSS:** `.columns-*` and `.dashicons` apply only inside the block. Unused `.tsm-*` rules removed.
- **Font Awesome:** one copy, 6.5.2, handle `tsb-font-awesome`; `fontAwesome` and `bptm-fontawesome` stay as aliases. `assets/webfonts/` removed; `assets/css/font-awesome.min.css` only imports the other copy, for cached pages. 6.5.2 draws some icons differently, the default Facebook icon included, so a 30 KB subset of the 6.4.2 drawings (`src/blocks/team-section/fonts/`, `icons-compat.scss`) keeps old Team Section icons as they were.
- **Editor:** one neutral upgrade card per block (`src/components/ProCard.js`), administrators only. The empty Query and Pagination tabs of Team Builder are gone; their saved attributes stay. ShortCode posts are no longer locked to one block. The selector hides unavailable blocks.
- **Dashboard:** Settings no longer offers "Delete data on uninstall" (it never did anything). The saved option is left in the database.
- **PHP:** `bptm_*` functions moved to the namespace `TSB\TeamBuilder`; shortcodes `tsb_team` and `tsb_team_sidebar` added, `bp_team*` still work; `rewrite => false` for `tsb`; the password form of a ShortCode post returns to the page that shows it (in 3.0.2 it left the visitor on a page without the team).
- **Build and texts:** loaders in `tools/`, text domain on bpl-tools strings, new `.pot`, empty `en_US` files removed, immer 11.2.26, react-router-dom 7.18.8, headers (WordPress 6.5, PHP 7.4, GPLv3 or later), readme lists libraries, source and build steps.
- Tests: `fixtures/attack.php`, `hardening.mjs`, page `edge-icons-redrawn`; `dashboard.mjs` now waits for the answer of a save.
- Old users: tested pages unchanged ([results](REGRESSION-TESTING.md)).

## 2026-12-28: WordPress.org checklist, phase 1 (PHP security)

- Status: not committed, not released. Version unchanged (3.0.2). [Plan](plans/2026-12-28-fix-wporg-checklist-fails.md).
- `ShortCode.php`: `[tsb]` without an id, or a post that contains itself, no longer runs without end. Only posts of type `tsb` are shown; private ones need the right to read them.
- `team-section/render.php`: no `extract()`; only known `align` values are used.
- `RestApi.php`: `tsbGetBlocks` needs `manage_options` and accepts only known or already saved block names.
- `Init.php`, `AdminMenu.php`, `data.js`: "Start Now" has its own nonce, and its link works (it was a 404 in `wp-admin/wp-admin/`).
- `google-fonts.php`, `Block.php`: PHP array instead of NOWDOC, same list. `index.php`: `TSB_VERSION` is always the version. ABSPATH guards in four files.
- **Intended change:** `[tsb id=...]` that points to a page or another post type shows nothing to visitors. People who can edit that post see a note if it contains a team block.
- Menu position stays 14. Added `regression/security.mjs` and `edge-*` test pages.
- Old users: tested pages unchanged ([results](REGRESSION-TESTING.md)).

## 2026-12-28: plan for the WordPress.org checklist

- Status: plan only. No plugin code changed.
- Added: [the plan](plans/2026-12-28-fix-wporg-checklist-fails.md), after comparing the 44 fails with the current code and with `pricing-table-free`, `click-to-copy` and `chart-block`.
- Found: ten of the report's fixes would affect old users or fail; the plan has a compatible way for each.

## 2026-12-28: "Load Google Fonts" setting

- Status: on `development`, not released. Committed by the owner in 867d60b together with the three entries below; the switch colour and the font tests are not committed yet. Version unchanged (3.0.2). Part B of the [plan](plans/2026-12-28-remove-promos-and-google-fonts-permission.md).
- Added: `includes/class-tsb-settings.php`, `src/utils/googleFonts.js`, `src/admin/Components/GoogleFontsSetting.js`; tests `fonts.mjs`, `fonts-scan.mjs`, `fixtures/roles.php`.
- Changed: `index.php` (loads the class), `includes/teamBuilder/Block.php`, `includes/rootPlugin/AdminMenu.php`, `App.js`, `utils/data.js`, `dashboard.scss`, `index.js` of both blocks, `view.js` of Team Section, `readme.txt` (External Services).
- Starts on when a saved block already uses a Google font, otherwise off. New sites: off.
- `build/` is now fully rebuilt. The `bpl-icons-*.js` files are gone from it: they belong to an icon picker that this plugin does not use, and bpl-tools 3.1.2 leaves it out.
- Old users: pages unchanged, Google Fonts included ([results](REGRESSION-TESTING.md)).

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
