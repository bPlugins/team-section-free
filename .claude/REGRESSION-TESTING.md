# Regression testing

The tools in `regression/` start a throwaway WordPress in memory, fill it with old and new content, and photograph every page. They never touch the local site or its database.

## Set up once

```bash
cd .claude/regression
npm install
npx playwright install chromium
```

`node_modules` is ignored by git.

## For every change

Run from `.claude/regression`. Take "before" from the released code, not from the working folder.

```bash
# 1. Before: the released plugin
git -C ../.. archive --prefix=before/ main build includes index.php vendor assets languages readme.txt | tar -x -C /tmp

# 2. After: build, then copy the same items of the plugin to /tmp/after
#    (never npm start output)

# 3. Capture both, only the pages that matter, in parallel
node capture.mjs /tmp/before out/before 9410 '^(team-|shortcode-)' &
node capture.mjs /tmp/after  out/after  9411 '^(team-|shortcode-)' &
wait

# 4. Compare pixels, HTML, computed styles, links and outside requests
node compare.mjs out/before out/after

# 5. Popup, panel, drawer and editor checks
REG_THEN=interact.mjs node capture.mjs /tmp/after out/interact 9412 '^team-default$'

# 6. Dashboard (six tabs at three widths, settings, Plugins page)
REG_THEN=dashboard.mjs node capture.mjs /tmp/after out/dash 9413 '^team-default$'

# 7. Update, clean-up, uninstall, hand-over to a stand-in for Pro
# (REG_NOPRO=1 leaves out the Pro steps, which fail since the Pro conditions were removed)
REG_NOPRO=1 node lifecycle.mjs /tmp/after out/life
```

- The fourth argument is a pattern of page names. The full set is 68 pages × 3 widths (about 4 to 5 minutes); a focused pattern takes about a minute.
- Run at most two at once; each needs roughly 1 GB of memory.
- `out/` holds results. Do not commit it; it is over 100 MB for a full run.
- `REG_EDIT=team-custom,team-v1` picks editor pages, `REG_WP=6.5` another WordPress version, `REG_CHROME=/path` another browser.
- Fonts from Google are blocked on purpose: a request is recorded, the font itself does not show.

**Reading the result.** Identical code gives zero differences, so every line reported by `compare.mjs` is real. Each must be explained by the request; otherwise it is a regression.

Also run: `npx eslint src`, `php -l` on changed files, `npm run build`, and, on `development` or `test`, `node .github/scripts/check-block-contract.js` and `check-integrity.js`.

`security.mjs` has three modes: `html <plugin> <out> [php]` saves the server output of every test page, `diff <a> <b>` compares two of those, `attack <plugin> <out> [php]` runs the misuse checks.

`REG_PHP=attack.php REG_THEN=hardening.mjs node capture.mjs <plugin> <out> <port> '^team-default$'` runs the hardening checks; `REG_ONLY=<pattern>` picks steps. `REG_WP=6.5 REG_PHPVER=7.4` runs any capture on the oldest supported versions.

## Test pages (`regression/fixtures/seed.php`)

| Pages | Covers |
|---|---|
| `team-default`, `team-members`, `team-horizontal`, `team-custom` | Untouched block, own members, horizontal, all kinds of styling |
| `team-v1` | Data in the 1.0.x format |
| `team-googlefont` | Google font. Catches the known build risk |
| `team-theme1` … `team-theme11` | Free themes and leftover Pro themes |
| `shortcode-tsb`, `shortcode-bp-team`, `shortcode-bp-team-sidebar` | Shortcodes |
| `builder-<theme>` | All 43 Team Builder themes |
| `builder-default`, `builder-custom`, `builder-popup`, `builder-panel`, `builder-drawer` | Defaults, styling, member details |

Add a page for every new option. Do not change existing pages: older results would no longer compare.

# Results

Newest first. Never edit an older entry.

## 2026-12-28: full old-user test repeated on the final uncommitted code of checklist phases 1 to 4

No code change. Compared with released 3.0.2, WordPress 7.2, PHP 8.3 unless stated.

| Check | Result |
|---|---|
| All Team Section, shortcode, Team Builder and `edge-*` pages, 3 widths | 255/258 identical. `edge-markup` x3: only `rel="noopener noreferrer"`, same picture |
| New: 3.0.2 HTML from a page cache with the new files (14 pages at 1440px, 13 at 390px) | 26/27 without a visible pixel change. `edge-icons-redrawn` at 1440px: same drawings, small differences at the edges of 30 icons; its 390px run is missing |
| New: open nine old blocks, change one name, save, reload | 9/9. Only that name changed |
| `interact.mjs`, `hardening.mjs`, `fonts.mjs` | 44/44, 47/47, 29/29 |
| `dashboard.mjs` | Pass |
| `security.mjs attack`, `fonts-scan.mjs`, `lifecycle.mjs`, PHP 8.3 and 7.4 | 64/64, 34/34, no errors, each |

The first cached-page run reported differences: photos had not loaded yet and the theme's button varied by one colour step. The repeat waits for the photos and compares 3.0.2 with itself first (0 differences). Those two scripts were temporary and are not in the repository. The scratch folder with older captures was deleted from drive C: during the run; tools were installed again on D:.

## 2026-12-28: checklist phases 2 to 4 (not released)

Compared with released 3.0.2, WordPress 7.2 and PHP 8.3 unless stated.

| Check | Result |
|---|---|
| Team Section and shortcode pages, 3 widths | 60/60 identical |
| Team Builder pages, 3 widths | 144/144 identical (`builder-flip-3-900` differed once by 0.86 % on an overloaded computer; 9/9 identical when captured alone) |
| `edge-*` pages, 3 widths | 48/51 identical. `edge-markup` ×3: only `rel="noopener noreferrer"` on new-tab links, from the earlier bpl-tools rebuild |
| Icons that Font Awesome redrew (`edge-icons-redrawn`) | 3/3 identical |
| Server HTML, PHP 8.3 and 7.4 | Same, except the password form address (intended) and the new page |
| WordPress 6.5 with PHP 7.4, 12 pages, 3 widths | 35/36 at first. `team-v1-1440` was 1px lower; 3.0.2 itself gives 501 or 500px there. Two repeats of both versions: identical |
| `security.mjs attack`, PHP 8.3 and 7.4 | 64/64 each |
| `hardening.mjs` (harmful data, Widgets, Customizer, ShortCode editor, standalone Team Builder stand-in) | 47/47. Harmful data and password steps on 3.0.2: 16/33, so the test does find the faults |
| `interact.mjs` | All checks passed over two runs. In the first the browser could not take the last screenshot (three tests at once); that page passed 4/4 when repeated |
| `fonts.mjs`, `fonts-scan.mjs` (8.3 and 7.4) | 29/29, 34/34 each |
| `dashboard.mjs`, WordPress 7.2 and 6.5 | Pass. Two earlier runs failed on "saves and restores": the script left the page before the save had finished. It now waits for the answer |
| `lifecycle.mjs`, PHP 8.3 and 7.4 | No errors, content kept |
| ESLint, `php -l`, CI guards, no `.map` | Pass (6 old ESLint warnings) |

The full Team Section and Team Builder captures were made before the last edit (the password form in `ShortCode.php`); shortcode and `edge-*` pages were repeated after it.

Not tested: real Pro, multisite, live update from WordPress.org, real page builders, building from a clean clone.

Note: when drive C: is full, WordPress Playground fails with "No space left on device". Set `TEMP` and `TMP` to a folder on another drive.

## 2026-12-28: checklist phase 1, PHP security (not released)

Compared with released 3.0.2, WordPress 7.2.

| Test | Result |
|---|---|
| 68 pages at 1440, 900 and 390px | 204/204 identical |
| New `edge-*` pages, 17 at three widths | 48/51 identical; `edge-markup` differs in HTML only |
| Server HTML, font list, editor data (87 items), PHP 8.3 and 7.4 | 0 different |
| `security.mjs attack`, PHP 8.3 and 7.4 | 64/64 each |
| `interact.mjs` | 44/44 |
| `fonts.mjs`, `fonts-scan.mjs` (8.3 and 7.4) | 29/29, 34/34 each |
| `dashboard.mjs`, "Start Now" opens a page with a valid block | pass |
| `lifecycle.mjs`, PHP 8.3 and 7.4, without Pro steps | pass |
| CI guards, ESLint | pass, 0 errors |

- `edge-markup`: links with `target="_blank"` now get `rel="noopener noreferrer"`. The build from before phase 1 gives the same HTML, so this comes from the earlier rebuild with bpl-tools 3.1.2.
- First runs that were not clean: the attack test was 63/64, because WordPress itself prints `align` plus any saved value as a class. The check now tests only that the plugin adds nothing. The HTML comparison showed one difference in the editor data, because the test site had chosen its Google Fonts setting before the pages existed; the test now deletes that setting first.
- 3.0.2 fails the attack test with "Maximum call stack size exceeded".
- Not tested: real Pro, multisite, live update, page builders, WordPress 6.5.

## 2026-12-28: "Load Google Fonts" setting, full rebuild with bpl-tools 3.1.2

WordPress 7.2, PHP 8.3.37, theme Ipsum 1.0. The fixture site stands for an updated site: blocks saved, no font setting yet.

| Check | Result |
|---|---|
| 3.0.2 against this build, 68 pages × 1440, 900, 390px, outside requests included | **204 identical, 0 different** |
| First value of the setting, 34 cases of saved content (`fonts-scan.mjs`), PHP 7.4 and 8.3 | Passed; no post changed; 300 pages took 0.55 s, once |
| On, off, on again: pages, editor, saving, permissions, cached pages (`fonts.mjs`) | 29 of 29 |
| New site, setting off (18 captures) | Same as 3.0.2 except no request to Google |
| Team Builder switched off on the dashboard (6 captures) | No error |
| Popup, panel, drawer, editor (`interact.mjs`) | 44 of 44 |
| Dashboard, 6 tabs × 3 widths (`dashboard.mjs`), lifecycle on PHP 7.4 and 8.3 | Passed |
| ESLint `src`, CI guards | 0 errors, 7 existing warnings; passed |

The 204 captures ran before a last change of the switch colour. Only the three `admin-dashboard` files differ between the two builds.

Earlier runs of `fonts.mjs` failed because of the test itself (wrong selector, WordPress's "already being edited" dialog). `dashboard.mjs` pressed the first switch on Settings, which is now Google Fonts; it now presses the delete-data switch again.

Not tested: real Google font files (requests are blocked in the tests), a real cache plugin, multisite, a live update, the real Pro, very large sites. Not covered by the scan: blocks in theme files or in page-builder data; there an administrator must turn the setting on.

## 2026-12-28: new Blocks page (not released)

| Check | Result |
|---|---|
| Blocks page at 1440, 900, 390px | No errors, no sideways scrolling (3.0.2 did scroll sideways at 390px) |
| Team Builder switch: four changes, checked in the database and after a reload | Correct; other saved names kept |
| Site where Team Section was saved as off | Can be switched on again |
| Search, also without a result | Works |
| Demos, Pricing, Feature comparison, Settings at three widths | 0 pixels changed |

Not repeated: the visitor pages and the editor, because no block or PHP file changed.

## 2026-12-28: Pro conditions removed from the free plugin (not released)

Compared with released 3.0.2. Same environment as below.

| Check | Result |
|---|---|
| Team Section and shortcode pages, with the 3.0.2 block files (60 captures) | 60 identical |
| Team Builder pages (144 captures, run with the `npm start` output then in `build/`) | 144 identical |
| Popup, panel, drawer, editor (same `npm start` output) | 44 of 44 passed |
| Dashboard, 6 tabs × 3 widths, settings, Plugins page | Passed |
| Update, clean-up, uninstall, PHP 7.4 and 8.3 | Passed |
| **Stand-in for Pro activated while free is active** | **Failed: "Cannot declare class TSBPlugin"** |
| **`npm start` output found in `build/` (restarted 10:13)** | **`team-googlefont` no longer requests its font; CI guards fail on `.map` files** |

The last failure comes from the build, not from this change. `build/` was left as it is, because the owner's `npm start` was writing it.

## 2026-12-28: Freemius, Our Plugins, promo banner and deal page removed (not released)

WordPress 7.2, PHP 8.3.37, theme Ipsum 1.0. Compared with released 3.0.2.

| Check | Result |
|---|---|
| Block files in `build/blocks/` | Same as 3.0.2 |
| 68 pages × 1440, 900, 390px: pixels, HTML, styles, links, outside requests | **204 identical, 0 different** (includes `team-googlefont`) |
| Popup, panel, drawer, editor | 44 of 44 passed |
| Dashboard, 6 tabs × 3 widths | No errors, no broken image. Outside requests: none (3.0.2 used five hosts) |
| Dashboard settings and block switch | Save and restore correctly |
| Update from data with two plugins in `fs_lite_accounts` | Only the `team-section` entries removed; settings and content kept |
| Uninstall on an opted-in site | No error, content kept |
| Stand-in for Pro: activated over free, both active, folder deleted by hand | No error; free stays off or on as intended |
| PHP syntax, 26 files, PHP 7.4 and 8.3; lifecycle test on both | Passed |
| ESLint `src` | 0 errors, 7 existing warnings |
| CI guards run locally | Passed |

Dashboard differences from 3.0.2, seen by administrators only: no "Our Plugins" button. Because the dashboard was built with bpl-tools 3.1.2, demos and checkout open in a new tab, and a few sentences are worded differently.

First dashboard runs failed because of the test itself (a leftover `pages.json`, parallel logins, a locked switch, a typed confirmation). The scripts were corrected and rerun on both versions.

Not tested: the real Pro, multisite, a live update from WordPress.org, CI on GitHub.

## 2026-12-28: baseline of 3.0.2, no code change

WordPress 7.2, PHP 8.3.37, theme Ipsum 1.0. Evidence in [baseline/2026-12-28-v3.0.2/](baseline/2026-12-28-v3.0.2/).

| Check | Result |
|---|---|
| 3.0.2, 68 pages × 3 widths | 204 of 204 without errors. One view needed a retry after a network hiccup of the test server |
| Same code captured twice (18 captures) | 18 identical, so the comparison has no noise |
| Popup, panel, drawer (1440px) and popup (390px) | 16 of 16 passed |
| Editor, 7 fixtures | 28 of 28 passed |
| 3.0.2 against free 2.0.0 and 2.0.5, Default to Theme 4 (33 captures each) | Same design, styles and HTML except link cleaning |
| 3.0.2 against 1.0.9 | Expected differences since 2.0.0 (wide alignment, new defaults) |
| **Release against a fresh build with bpl-tools 3.1.2** | 201 identical, **3 different: `team-googlefont` no longer requests its font** |
| ESLint `src` | 0 errors, 8 existing warnings |
| PHP syntax, 36 files, PHP 8.2 | Passed |

The comparisons with 1.0.9, 2.0.0 and 2.0.5 used an earlier version of the capture script that still showed the test theme's search button. The few pixel differences there (at most 0.3%) come from it.

Not run: see "Not verified" in [OLD-USER-BASELINE.md](OLD-USER-BASELINE.md).

## Results of 2026-12-29 (3.0.3, uncommitted, against released 3.0.2)

Page comparison with Google Fonts turned on, so only other differences show. `REG_FONTS=on` does that; without it the setting starts off.

| Test | Result |
|---|---|
| 86 pages, 3 widths | 249 of 258 identical. The other 9: `edge-markup` (only `rel` on links), `edge-sc-group` and `edge-sc-nested` (hand-made ShortCode posts, the editor of 3.0.2 could not save them) |
| `builder-circle-1` at 1440 | Differed from the first reference; two new captures of 3.0.2 equal the new build, so the reference was the odd one |
| WordPress 6.5, PHP 7.4 | 57 of 57 identical |
| Server HTML, PHP 8.3 and 7.4 | 84 of 88 the same; the rest intended (the two above, redirect of the password form, a new editor setting) |
| Cached 3.0.2 pages with new files | 27 of 27 |
| Edit and save 9 old blocks | 9 of 9, only the edited name changed |
| `interact` / `hardening` / `fonts` | 44/44, 57/57, 40/40 |
| `security` attack, PHP 8.3 and 7.4 | 65/65 each |
| `fonts-scan`, PHP 8.3 and 7.4 | 36 cases each, 0 bad |
| `dashboard`, `lifecycle` | Pass, content kept |
| Real Pro 3.0.0 (copy, no network), PHP 8.3 and 7.4 | Free then Pro, Pro then free, each alone: no fatal error, blocks shown |
| Build from a clean folder | Same as `build/` |

Failed first, then fixed: Team Builder ids changed (attributes put back), left/center/right became wide (accepted again), fatal error when Pro was activated beside free (compatibility file).

Not tested: multisite, a live WordPress.org update, page builders, Pro with a licence, and Pro's editor and dashboard screens.

## Results of 2027-01-02 (3.0.3 with the third report's fixes, against 3.0.3 at 74e2691)

WordPress 7.2 and PHP 8.2 on a native PHP site with SQLite (`REG_BASE=1`), unless named otherwise. Google Fonts on for the page comparison.

| Test | Result |
|---|---|
| 86 pages, 3 widths, pixels, styles and HTML | 258 of 258 identical (new `tsbk-` classes and link names ignored in the HTML) |
| The same on WordPress 6.5.15, Twenty Twenty-Four | 258 of 258 identical |
| Editor pictures, 12 blocks, settings and style tab | 24 of 24 identical |
| Open popup, panel, drawer, 3 widths | 8 of 9 identical; the 9th differs by 20 pixels, and so does the old version from itself |
| Every Font Awesome icon, 3 styles, v4 and v5 names | 0 pixels different. Left out: `fa-solid fa-web-awesome`, which 6.5.2 cannot draw |
| `report3.mjs` (new, one check per card) | 36/36; the old version passes 13 |
| `interact` / `hardening` / `fonts` / `dashboard` | 64/64, 57/57, 40/40, 10/10 |
| Dashboard pictures | Only the corrected texts and the missing demo icon differ |
| Edit and save 9 old blocks | Only the edited name changed |
| Server HTML, PHP 8.3 | 88 of 88 the same |
| `security` attack | PHP 8.3: 65/65. PHP 7.4 with WordPress 6.5: 64/65, the same on the old version (6.5 prints any `align` value itself) |
| `lifecycle`, PHP 8.3 and 7.4; `fonts-scan`, PHP 8.3 | Pass, content kept; 36 cases, 0 bad |
| Real Pro 3.0.0 (copy) and 3.0.2 beside it, both orders | 6 of 6; the old version stops with a fatal error in 2 |
| Plugin Check | 0 errors, 21 warnings (before: 0 and 23) |
| ESLint, PHP syntax, CI guards, clean rebuild | 0 errors, pass, pass, same as `build/` |

Failed first, then fixed: hiding every bracket would have stopped simple shortcodes that work in old texts.

Not tested: multisite, a live WordPress.org update, page builders, Pro with a licence.
