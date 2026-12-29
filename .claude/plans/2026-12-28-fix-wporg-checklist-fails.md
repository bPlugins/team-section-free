# Plan: fix the 44 failed rules of the WordPress.org checklist

Written 2026-12-28 for whoever implements it. **Status: phases 1 to 4 are done and tested on 2026-12-28 (not committed, not released). Phase 5 is the owner's.**

Source: the "Team Section Checklist" report of 25 Dec 2026 (80 rules, 44 fails): https://claude.ai/artifact/JjSaZkrRjJ531bCdxQRaDY. It reviewed the **released 3.0.2**. Each fail was compared here with the current `development` code. Sibling plugins `pricing-table-free` (PT), `click-to-copy` (CTC) and `chart-block` (CB) were read for solutions, not run.

## What is left after phases 1 to 4

36 fixed, 4 partly, 4 open.

| Rule | State | Why |
|---|---|---|
| LIC-3 | Open | Git tag at the commit that ships; owner, at release |
| RDM-5 | Open | Never edit a released SVN tag; owner, at release |
| ADM-5 | Open | Menu position 14 kept, decision 4 |
| STD-8 | Open | Stored names (`tsb`, `[tsb]`, options) and the `TSBPlugin` wrapper kept |
| REM-1 | Partly | Fonts stay on for updated sites that use one, decision 1 |
| LIB-1 | Partly | One Font Awesome copy, but 6.5.2 and not the newest: newer ones redraw icons |
| LIB-4 | Partly | Five unused attributes of Team Builder kept |
| STD-7 | Partly | Class names and duplicate ids kept, users' CSS may use them; some bpl-tools editor CSS is global |

Correction to phase 2: moving to Font Awesome 6.5.2 alone would have changed the default Facebook icon on old pages. A small font with the 6.4.2 drawings prevents that.

The nine "verify by hand" items are also open, above all the licence of the 30 portrait photos (LIC-1).

## Result

After phase 1: 17 fixed, 10 partly, 17 open. SEC-1, SEC-2, SEC-5, SEC-13 and ADM-2 moved to fixed, STD-5 to partly ("Start Now" link). The table below is the state before phase 1.

| State on `development` | Count | Rules |
|---|---|---|
| Already fixed (not released) | 12 | PROC-4, PRV-1, PRV-2, REM-4, SVC-1, SVC-3, SVC-4, SEC-9, SEC-15, ADM-1, ADM-3, ADM-4 |
| Partly fixed | 10 | LIC-4, TRL-3, REM-1, SEC-4, SEC-10, ADM-2, STD-1, STD-3, STD-12, LIB-4 |
| Open | 22 | LIC-2, LIC-3, LIC-7, TRL-4, TRL-5, TRL-6, TRL-7, SEC-1, SEC-2, SEC-3, SEC-5, SEC-13, ADM-5, STD-2, STD-4, STD-5, STD-7, STD-8, LIB-1, RDM-1, RDM-5, RDM-6 |

Confirmed by running the current code in a throwaway WordPress: `[tsb]` without an id recurses until PHP dies; `[tsb id=…]` shows a non-public post type and any page to visitors; a saved attribute named `this` is a fatal error; a visitor can list `tsb` posts over REST. The Widgets editor, Customizer and standalone Team Builder crashes were confirmed by reading the code only.

## Where the report's own fix would hurt old users

Do these differently from the report.

| Rule | The report says | Problem | Do instead |
|---|---|---|---|
| SEC-3 | Encode `data-attributes` with `JSON_HEX_*` | Today the browser decodes saved entities once. Measured: saved `a.jpg?x=1&amp;y=2` would become a URL with a literal `&amp;`, and a saved `&lt;b&gt;` would change from bold to visible text | Use the flags **and** decode entities once per string in `view.js` after `JSON.parse`. Values stay as today, and a quote can no longer break the JSON |
| SEC-3 | Remove `style` from name, title, bio | Text coloured in WordPress before 5.9 is saved as `<span style="color:…">` | Keep only `color` and `background-color`, cleaned with `sanitizeCSSValue` |
| SEC-3 | Allow only `fa-*` icon classes in a fixed pattern | Old blocks may hold other class orders or v5 names | Allow any class made of `[A-Za-z0-9_-]` words. Limit it to `fa*` words only if the fixtures show no loss |
| SEC-2 | Allow only `team-builder` in `tsbBlocks` | A saved "off" for `team-section` or a Pro block would be lost at the next save | Allow all names in `src/admin/utils/blocks.js`, and keep already saved ones |
| SEC-5 | Render only `tsb/*` blocks | Shortcode posts may hold a wrapping block, and TRL-5 lets users add headings | Only posts of type `tsb`; keep rendering their whole content through `the_content` |
| STD-7 | Rename `.columns-*` | Users' own CSS may use these names | Keep the class names. Scope the rules with `:where(.wp-block-tsb-team)`, which keeps their weight (as PT does) |
| ADM-5 | Use a position such as 58.7 | WordPress ignores a decimal here (`is_int()` in `wp-admin/menu.php`), so the menu would jump below Comments | Decision 4 |
| LIB-1 | Keep one Font Awesome copy | The 6.5.2 copy lacks `fa-arrow-turn-right`, which 6.4.2 has (as an alias of `fa-share`) | Compare all icon names; add missing aliases in our CSS |
| LIB-4 | Remove five unused attributes of Team Builder | Breaks the "never remove attributes" rule and the CI block contract | Leave them; record as an accepted exception |
| STD-8 | Remove the `class_exists` wrapper | WordPress loads `team-section-pro` before `team-section`; without the wrapper both active could be a fatal error | Leave it until the real Pro has been checked |

## Decisions of the owner

**All five recommendations were accepted on 2026-12-28.** Menu position stays 14.

1. **REM-1, Google Fonts on updated sites.** The report wants them off after an update until an administrator opts in. The owner chose on 2026-12-28 to keep them on where a block already uses one. *Recommendation: keep the owner's choice; no old page changes. The rule may be marked Fail again.*
2. **TRL-7, "Delete data on uninstall".** The switch saves a value that nothing reads. Either remove the card (as CTC) or make it work (as CB). *Recommendation: remove it. Nothing was ever deleted, so nobody loses anything. If it is made to work, ignore choices saved before, and skip deletion while the Pro folder exists.*
3. **Upgrade cards (TRL-3).** *Recommendation: as PT: one neutral card at the end of the sidebar of each block, for administrators only. Remove the other nine and the empty Pro panels.*
4. **ADM-5, menu position 14.** PT and CTC still use 14, and WordPress moves the menu by itself when a place is taken. Dropping the value passes the rule but moves the menu below Comments for every administrator. *Recommendation: keep 14.*
5. **bpl-tools version.** *Recommendation: stay on 3.1.2, on which everything is tested. 3.2.0 removes parts this plugin imports (`Admin/Header/Free`, `Admin/Pricing/Base`, `Admin/FeatureCompare/Base`, `ProControls`) and renames the spacing classes used in 26 places.*

## Phase 1: security in PHP (no change on normal pages) - DONE 2026-12-28

| Rule | Files | Work |
|---|---|---|
| SEC-5, STD-1 | `includes/rootPlugin/ShortCode.php` | Model: PT `includes/admin/ShortCode.php:47-117`. `shortcode_atts`, `absint`, return `''` without an id; only type `tsb`; `current_user_can( 'read_post' )` for private; a list of ids being rendered with `try/finally`. For another post type, editors of that post see a notice, visitors see nothing |
| SEC-2, SEC-4, STD-1 | `src/blocks/team-section/render.php` | No `extract()`. Read `align` from `$attributes`, allow `wide full left center right` and empty, make the id afterwards. Output for valid blocks must be byte-identical apart from the JSON encoding |
| SEC-1, SEC-2 | `includes/rootPlugin/RestApi.php` | `manage_options` before reading or writing; `is_string`, `wp_unslash`, list of names as above |
| SEC-1, SEC-2 | `includes/rootPlugin/Init.php`, `AdminMenu.php` | Own nonce for "Start Now"; `is_string` before `trim` on `$_GET['content']` and `title` |
| SEC-10 | `ShortCode.php`, `Enqueue.php`, `CustomColumn.php`, `render.php` | ABSPATH guard. Generated files: phase 4 |
| SEC-13 | `includes/teamBuilder/data/google-fonts.php`, `Block.php:340` | PHP array instead of NOWDOC; compare the resulting list with the old one |
| ADM-2 | `index.php:17` | Drop `time()` and `$_SERVER['HTTP_HOST']`; use the version |

The one intended change: `[tsb id=…]` that points to a page or another post type stops showing it to visitors.

Hardening outside the 44: **correction:** `emailBcc` must stay in the page data. `context.js:366` puts it into the mail link. Hiding other invisible member fields server-side needs the theme rules in PHP and is a project of its own.

## Phase 2: front end (every old page is affected, so test hardest)

| Rule | Files | Work |
|---|---|---|
| SEC-3 | `render.php`, `src/blocks/team-section/view.js`, new `src/utils/` helper | HEX flags plus one decode; `try/catch` per block so one bad block no longer blanks the others; the style and class rules above |
| SEC-4 | `Components/Common/Style.js` | bpl-tools 3.1.2 already cleans background, border, shadow, spacing and typography. Wrap the raw rest in `sanitizeCSSValue`: `rowGap`, `columnGap`, `textAlign`, `photoWidth`, `socialSize`, `nameColor`, `titleColor`, `bioColor`, `socialIconColors.bg` |
| STD-7 | `src/blocks/team-section/style.scss` | Scope `.columns-*`, `.dashicons` and `--position` with `:where()`. Editor helpers (`.mt10` and others): PT `tools/scope-utility-classes-loader.js` |
| TRL-4 | same file, lines 865-895 | Delete the unused `.tsm-*` rules |
| LIB-1, STD-7 | `Enqueue.php`, `Block.php`, `assets/` | One Font Awesome copy with its `LICENSE.txt`, handle `tsb-font-awesome`; keep `fontAwesome` and `bptm-fontawesome` registered as aliases. Do this alone, with an icon comparison before and after |

Keep the duplicate ids `tsbMember-0…`: the block's own CSS and possibly users' CSS and links use them.

## Phase 3: editor and dashboard

| Rule | Files | Work |
|---|---|---|
| TRL-3, TRL-6, STD-5 | `General.js`, `Style.js` (Team Section); `Query.js`, `Pagination.js`, `Layout.js`, `ThemePicker.js` (Team Builder) | Decision 3. Model: PT `ProCard.js`, without "unlock", with an admin URL from PHP. Remove the empty panels and the "View type" label. Keep saved attributes of those panels |
| TRL-4 | `src/blocks/parent/Edit.js`, `editor.scss` | Remove the locked state and the Pro badge; hide a block that is not available |
| TRL-5 | `Init.php:47`, `parent/Edit.js:36-40` | Drop `template_lock`, keep the template (as PT). Old shortcode posts open unchanged |
| TRL-7 | `App.js`, `RestApi.php`, `AdminMenu.php` | Decision 2 |
| STD-1 | `team-section/Components/Backend/Edit.js:291`, `Settings.js:285` | Guard `select('core/editor')` as in PT `Edit.js:169-174`. The other two blocks already do |
| STD-1 | `src/blocks/parent/*.js` | Import from `@wordpress/*` so the asset file lists the dependencies |
| STD-1, STD-7 | `includes/teamBuilder/functions.php` and its callers | Move the `bptm_*` functions into the `TSB\TeamBuilder` namespace. Hook, option and shortcode names stay |
| STD-5 (done in phase 1) | `src/admin/utils/data.js:51` | "Start Now" goes to `wp-admin/wp-admin/…` today; build it from `adminUrl` |
| STD-12 | `CustomColumn.php:21`, `Quick.php:207`, `index.php:32` | Event listener in `admin-post.js`; `wp_add_inline_script` where the builder preview allows it, otherwise leave and explain; class instead of inline style |
| STD-7 | `Init.php:44` | `rewrite => false` (the type has no public pages) |

## Phase 4: build, texts, metadata

| Rule | Work |
|---|---|
| STD-4 | PT `tools/add-text-domain-loader.js` with `team-section`; translate the parent block and column labels; regenerate the `.pot` (needs WP-CLI) |
| SEC-10 | PT `tools/asset-php-guard-plugin.js` for `*.asset.php` |
| TRL-6 | Reword "Unlock 7+ …" (`data.js:82`) and the bpl-tools line "Unlock Everything!" (CB `tools/reword-bpl-tools-loader.js`) |
| STD-2, STD-3, RDM-6, LIC-7 | `Requires at least: 6.5`, `Requires PHP: 7.4`, one licence line and URL in `index.php` and `readme.txt`. "Tested up to" 7.2 after testing |
| RDM-1 | Pro lists in `readme.txt` and `data.js` name only what Pro adds; "(Pro)" on screenshots 7 to 20 |
| LIC-2, LIC-4, LIB-1 | "Source Code and Build" and library list as in PT `readme.txt:103-121`; `resolve.modules` in `webpack.config.js` |
| LIB-4 | Remove the empty `en_US` files. Unused SVG code (`sanitizeFile`) is still in the built `view.js`: import only what is used |
| SVC | Add the YouTube link of the Welcome page to the services text |
| Outside the 44 | The plugin description in `index.php:4` belongs to another plugin; stale Upgrade Notice; old zips in git |

## Phase 5: release (owner)

LIC-3 and RDM-5 are habits, not code: tag the commit that ships, never edit a released SVN tag, change the readme in trunk only. Then new version, `development` -> `test` -> `main`. The nine "verify by hand" items of the report stay with the owner, above all the licence of the 30 portrait photos (LIC-1).

Accepted exceptions after this plan: STD-8 (stored names `tsb`, `[tsb]`), LIB-4 (five attributes), and REM-1 and ADM-5 if the recommendations are followed.

## Tests

Before the first change, add fixtures (new pages only) and capture them with 3.0.2: entities in name, link and photo URL; coloured `<span>` text; every icon-class style; `rgba`, `hsl`, `var()`, `calc()` and `em`/`vw` values; each `align`; a shortcode post with a wrapping block; two blocks on one page.

After **each** phase:

1. All captures at 1440, 900 and 390px against 3.0.2: 0 differences, outside requests included.
2. `interact.mjs` (44), `fonts.mjs`, `fonts-scan.mjs`, `dashboard.mjs`, `lifecycle.mjs` on PHP 7.4 and 8.3, ESLint, CI guards. Update the checks for what a phase removes on purpose (panels, switch).
3. New attack tests: `[tsb]`, `[tsb id=0]`, an id that contains itself, another post type, a private post as visitor; `this`, `id` and `align` attributes; a broken value beside a good block; `1px;}body{…}`; an editor-role AJAX call; `data[]=x`.
4. Both blocks in the post editor, Widgets editor, Customizer and site editor; WordPress 6.5 with PHP 7.4.
5. Opening an old block must not change its saved content.

One phase per commit, so that a phase can be taken back alone.

## Second report, 2026-12-29

Fixed locally in 3.0.3; see the log of that date in `../CHANGELOG.md`. The owner chose Google Fonts off with a dashboard note, and kept menu position 14.
