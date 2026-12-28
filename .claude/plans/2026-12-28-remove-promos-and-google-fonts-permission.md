# Plan: remove Freemius, Our Plugins, promo banner and Black Friday; add a Google Fonts permission

Written 2026-12-28 for whoever implements it. **Status: parts A and B done on 2026-12-28 (on `development`, not released).** What was tested is in [REGRESSION-TESTING.md](../REGRESSION-TESTING.md).

Studied for this plan: `chart-block` 1.2.3, `click-to-copy` 2.0.8, `pricing-table-free` 2.1.8. Their code was read, not run.

| Part | Model to follow | Why |
|---|---|---|
| A. Removal | `pricing-table-free` | Safest check for Pro, cleans up its own Freemius data, safe uninstall, CI guard |
| B. Google Fonts | `click-to-copy` | Off on new sites; stays on where a saved block already uses a Google font |

A and B must ship in the same release. Part A needs a new build, and a new build without part B removes Google Fonts from old Team Section blocks.

## Owner's decisions (2026-12-28)

**Later the same day** the owner had all Pro conditions removed. Section A2, step 3 and the stand-in no longer apply.

| # | Question | Decision |
|---|---|---|
| 1 | Google Fonts on updated sites | **On** if a saved block already uses a Google font, otherwise off |
| 2 | Pro | **Ignore for now; test later.** Until then, Pro compatibility is untested and must be reported that way |
| 3 | Prices from `api.bplugins.com` and images from `ps.w.org` (A7) | **Do it the way the other plugins did:** bundle them, as in `click-to-copy` and `pricing-table-free` |

The owner started part A on 2026-12-28. To let it ship without part B, `build/blocks/` was kept as released in 3.0.2 and only the dashboard was rebuilt.

---

## Part A: removal

### A1. Delete

| Path | What it is |
|---|---|
| `vendor/freemius-lite/` (16 tracked files, the only content of `vendor/`) | Freemius Lite SDK |
| `includes/admin/Deal.php` | Black Friday page and sale dates |
| `includes/class-tsb-promo-banner.php` | Promo banner |

The banner calls `TSB\Deal`, and Deal calls `ts_fs()`. Remove the files and their `require` lines in one change.

### A2. `index.php`

1. Remove header line 11 (`@fs_premium_only`), the `ts_fs()` function with the SDK start (27–63), and the two `require` lines (69, 71).
2. In `tsbPluginActionLinks`, remove the deal branch. Keep the "Upgrade to Pro" link exactly as it is, including the key `help-and-demos`.
3. Replace `if ( function_exists( 'ts_fs' ) )` with the Pro check from `pricing-table-free/index.php:24-45`: Pro is active if `ts_fs()` exists, or if a `team-section-pro/` plugin is in the site or network active list **and its file exists**. While Pro is active, the free plugin loads nothing.
4. Keep `TSB_VERSION`, `TSB_DIR_URL`, `TSB_DIR_PATH`. CI reads `TSB_VERSION` from this file.

**Trap: activating Pro while free is active.** WordPress loads Pro in a request where free is already loaded, so the check in step 3 cannot help. Today `ts_fs()` exists at that moment, and the SDK's `set_basename()` deactivates the free plugin. If `ts_fs()` simply disappears, Pro would load its own code on top of free's constants and classes, which can be a fatal error.

| Option | For | Against |
|---|---|---|
| **Stand-in (recommended):** when free loads, define `ts_fs()` returning a tiny object whose `set_basename()` deactivates the free plugin | Same behaviour as today; no renaming | The name `ts_fs` stays in the code |
| Rename free's constants to `TSB_FREE_*`, as `pricing-table-free` did | No trace of the name | The `TSB\…` classes and `bptm_*` functions could still clash; touches many files |

Neither is proven until tested with the real Pro zip. How Pro reacts to `ts_fs()` is an assumption based on the free plugin's own code.

### A3. Dashboard source

| File | Change |
|---|---|
| `src/admin/dashboard.js` | Remove the `DealPage` import, `dealPageInfo`, the `tsbDeal` mount and the Freemius comment. Keep the missing-element check |
| `src/admin/Components/App.js` | Remove the `OurPlugins` import and route, and the unused `Activation` import. The `*` route already sends an old `#/our-plugins` bookmark to Welcome |
| `src/admin/Components/Layout.js` | Import the header from `bpl-tools/Admin/Header/Free`, or keep it; check the header looks the same without the button |
| `src/admin/utils/data.js` | `displayOurPlugins: false`; remove `dealPageInfo`, `licenseActiveNonce`, and `sprintf` if unused. **Keep** `freemius.product_id` / `plan_id` and `pricingInfo` |

`data.js` has an uncommitted edit by the owner. Work on top of it; do not revert it.

**Pricing keeps the Freemius checkout link.** It is a plain link that opens `checkout.freemius.com` in a new tab and needs no SDK. All three reference plugins kept it. Removing it would stop Pro sales from the dashboard.

### A4. Data left in the database

Add `includes/class-tsb-cleanup.php`, modelled on `class-bptb-cleanup.php`. It runs once, on `admin_init`, for administrators, not during AJAX, and records a version number.

- Delete `team-section-redirect`.
- In `fs_lite_accounts`, remove only the `team-section` entry of each section. Skip the `users` section.
- **Never delete** `fs_lite_accounts` itself or `unique_id`: other bPlugins plugins share them.
- **Never touch** posts, `tsbBlocks`, `tsbDeleteDataOnUninstall` or `bptm_settings`.

Before writing it, check on a site that opted in which keys really exist. `team-section-opt_in`, `-info-check` and `-marketing-allowed` are read by the SDK, but no write was found.

### A5. `uninstall.php` (required)

On sites that opted in, the SDK stored an uninstall callback, `FSActivate::_uninstall_plugin`. Once that class is gone, deleting the plugin would fail. WordPress uses `uninstall.php` instead when it exists.

Add a guard-only file that deletes nothing, like `pricing-table-free/uninstall.php`. The "Delete data on uninstall" option does nothing today. Making it work is a separate change that needs its own approval, because it deletes user content.

### A6. Packaging and texts

- `package.json`: remove `gulp` and `gulp-freemius-deploy`, then update `package-lock.json`.
- `.github/scripts/stage-dist.sh` (on `development`): include `uninstall.php`, stop expecting `vendor/`.
- `readme.txt`: remove `freemius` from Contributors; add "External services" (Freemius checkout, bPlugins sites, Google Fonts). Keep the old changelog lines about Black Friday: they are history.
- `languages/`: regenerate, so the removed texts disappear.
- CI: add a `check-no-external.js` like `click-to-copy`'s, so the SDK or sale code cannot return unnoticed. It must allow the `ts_fs()` stand-in, the checkout link and the Google Fonts address in bpl-tools.

### A7. Other outside requests in the dashboard (approved)

- Pricing and Feature Comparison fetch prices from `api.bplugins.com` when opened. Use `Pricing/Base` and `FeatureCompare/Base` with a bundled `product-21587.json`. Bundled prices must then be updated by hand.
- The logo, banner and thumbnail come from `ps.w.org` (`data.js` 24–26 and 519). Bundle them in `assets/`.
- The released dashboard CSS loads Lato and Roboto from Google. The current bpl-tools build no longer does. Bundle the two fonts, or the dashboard text will look slightly different.

---

## Part B: Google Fonts permission

### B1. How it works today

| Block | Where | Released 3.0.2 | After a rebuild with current bpl-tools |
|---|---|---|---|
| Team Section `tsb/team` | `Components/Common/Style.js` → bpl-tools `getTypoCSS()` | Always loads | **Never loads** (the bug to fix) |
| Team Builder `tsb/team-members` | own code: `googleFontsUrl()` in `css.js` | Loads unless `bptm_settings.disable_google_fonts` is on (no screen for it) | Same: loads without permission |

No typography default in either `block.json` names a font, so an untouched block never requests one. `[bp_team]` and `[bp_team_sidebar]` cannot set a font. `[tsb]` shows a saved block, which the scan below covers.

### B2. Who gets what

| Site | Setting starts as | Visitor sees |
|---|---|---|
| New site | Off | Nothing from Google until an administrator allows it |
| Updated, a block uses a Google font | **On** | No change |
| Updated, no Google font in use | Off | No change |

### B3. PHP: new `includes/class-tsb-settings.php`

Based on `click-to-copy/inc/class-ctcb-settings.php`.

- Option `tsb_settings`, key `google_fonts`.
- On `init` priority 5, if the key does not exist, scan once and save the result. The scan finishes before any block on that page is rendered.
- Scan posts containing `<!-- wp:tsb/team` (this prefix also finds `tsb/team-members` and `tsb/team-section-selector`), excluding revisions, trash and auto-drafts. Parse them, including inner blocks. Also scan the `widget_block` option.
- Use each block's own rule, so the scan matches what the page really loaded:
  - `tsb/team`: `nameTypo`, `titleTypo`, `bioTypo`; `fontFamily` set and not `Default`; `isUploadFont` not falsy.
  - `tsb/team-members`: `nameTypography`, `roleTypography`, `detailsTypography`, `infoTypography`, `ribbonTypography`, `readmoreTypography`, `popupNavTypography`; `fontFamily` or the older `font_family`; `isUploadFont` not `false`; not in the system font list of `css.js`. Ignore this block if `disable_google_fonts` is on.
- AJAX action `tsb_save_google_fonts`: nonce, `manage_options`, sanitised input.

### B4. Passing the setting to the blocks

- **Team Section:** print `window.tsbGoogleFonts` with `wp_add_inline_script( …, 'before' )` on `tsb-team-view-script` (`{ enabled }`) and `tsb-team-editor-script` (`{ enabled, settingsUrl }`), after the block is registered. Skip it when the block is disabled.
- **Team Builder, page:** in `Block::data()`, set `disable_google_fonts` to true when the old option is on **or** the new setting is off. `googleFontsUrl()` needs no change, and the `bptm_script_data` filter still works.
- **Team Builder, editor:** also print `window.tsbGoogleFonts` on `tsb-team-members-editor-script`, so the bpl-tools Typography note shows the right state.
- **JS:** new `src/utils/googleFonts.js` that calls bpl-tools `setGoogleFonts()`. Import it first in both `index.js` files and in Team Section's `view.js`. bpl-tools itself is not changed.

**Difference from the reference: cached pages.** After an update, a page cache can serve old HTML, without the inline value, together with the new script. `click-to-copy` treats a missing value as off, so the font disappears until the cache is cleared. In Team Section's `view.js`, treat a missing value as **on**: new PHP always prints the value, so it should only be missing on pages cached before the update. Team Builder already behaves this way. In the editor, missing means off. Test with a script-optimising plugin as well, since those can move inline scripts.

After an administrator changes the setting, cached pages keep the old state. Say so in the setting's text.

### B5. Dashboard

Add a "Load Google Fonts" card to the existing Settings page, using `GoogleFontsSetting.js` from `click-to-copy` as the model. Pass its value and nonce through `data-info` in `AdminMenu.php`. Fix one flaw of the original: it shows errors in the green success style. Link target: `edit.php?post_type=tsb&page=team-section-dashboard#/settings`.

### B6. While it is off

The chosen font name stays saved and stays in the CSS; only the download stops. The text shows in the visitor's own copy of the font or a generic one. Turning the setting on brings the font back. The editor shows "Google Fonts are off" with a link to the setting, or a request to ask an administrator.

### B7. `readme.txt`

Describe under "External services": when it loads (including the automatic "on" for updated sites), `fonts.googleapis.com` and `fonts.gstatic.com`, what is sent (IP address, browser details, font name), and Google's [terms](https://developers.google.com/terms) and [privacy policy](https://policies.google.com/privacy).

### Known limits

- The scan misses blocks in theme files and in page-builder data, and content imported later. An administrator can turn the setting on.
- While Pro is active, free does not load, so the scan runs when free loads again.
- On multisite, each site has its own setting.

---

## Must not change

Block names, all 126 attributes and their defaults, saved content, `render.php` output, shortcodes, the `tsb` post type, `tsbBlocks`, `bptm_settings`, the editor controls, and bpl-tools.

## Order of work

1. Stop `npm start`. Switch to `development`; the owner's uncommitted `build/` files need a decision first.
2. Part B, then build and compare. The page must match 3.0.2 before anything is removed.
3. Part A, then build and compare again.
4. A7.
5. Texts, translations, CI guard, documentation.
6. Version number and release only when the owner asks.

## Tests

Tools: `.claude/regression`, compared with `baseline/2026-12-28-v3.0.2/`.

| Test | Expected |
|---|---|
| All 68 pages at 1440, 900 and 390px, updated site | Same as 3.0.2, including `team-googlefont` |
| `interact.mjs` (popup, panel, drawer, editor) | 44/44 |
| New fixtures: Team Builder with `fontFamily`, with `font_family`, with `isUploadFont: false`; font block in a widget, a reusable block, an inner block and a `[tsb]` post | Setting starts on or off according to the rule in B3 |
| New site with a Google font chosen, setting off | No request to Google from page or editor |
| Setting on, then off again | Font loads, then stops; saved blocks unchanged |
| `disable_google_fonts` already on | Team Builder still loads nothing |
| Old cached HTML with the new script | Font still loads |
| AJAX without nonce, or as a non-administrator | Refused |
| Dashboard: every tab, old `#/our-plugins` link, old deal page address | No JavaScript or PHP error |
| Database with Freemius data from two plugins | Only the `team-section` entries are removed |
| Opted-in site: deactivate, then delete the plugin | No fatal error |
| Pro: activate over free; both active; network active; Pro folder deleted by hand | No fatal error, blocks render. **Postponed by the owner; needs the Pro zip** |
| Search in the shipped files | No SDK, banner, deal or Our Plugins code |

## Remaining risks

- **Pro activation (highest):** cannot be verified without the Pro zip.
- **WordPress.org review:** whether the automatic "on" for updated sites is accepted is unknown.
- **Custom code** that calls the SDK through `ts_fs()` will stop working.
