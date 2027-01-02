# File structure

All 228 files tracked by git on `main` at 6206984 (v3.0.2), before the documentation in this folder was added. Line counts are in brackets. Folders whose files are all alike are summarised.

## Summarised folders

| Folder | Files | What it is |
|---|---|---|
| `.claude/` | 8 | Documentation (this folder). |
| `assets/img/team/` | 30 | 10 sample portraits, each in three sizes (full, 300x300, 150x150). Saved Team Builder blocks reference these paths; never move or rename. |
| `assets/vendor/fontawesome/` | 10 | Font Awesome 6.7.2, used by both blocks (`tsbk-font-awesome`). |
| `assets/vendor/fontawesome-compat/` | 6 | 6.5.2 drawing of the icons that 6.7.2 redraws. Made by `tools/build-icon-compat.py`. |
| `build/` | 34 | Compiled output that WordPress loads. **Committed on purpose** and shipped to users. Never edit by hand. |
| `languages/` | 7 | `.pot`, `.po`, `.mo` and four JSON files for script translations. |
| `src/admin/fonts/`, `src/admin/images/` | 15, 2 | Dashboard fonts (Lato, Roboto, with licences) and plugin icons, copied into `build/` |

## Everything else

| File | What it does |
|---|---|
| `.eslintrc.js` (52) | ESLint rules for `src/` |
| `.gitignore` (2) | Ignores `node_modules` |
| `.vscode/settings.json` (3) | Editor settings |
| `assets/css/font-awesome.min.css` (9) | Only imports `assets/vendor/fontawesome`, for cached pages |
| `assets/img/placeholder.svg` (1) | Placeholder image |
| `includes/class-tsbk-settings.php` | "Load Google Fonts" setting (`TSBK_Settings`) |
| `src/utils/googleFonts.js` | Passes that setting to bpl-tools |
| `src/admin/Components/GoogleFontsSetting.js` | Its card on the Settings page |
| `includes/class-tsbk-cleanup.php` | One-time removal of this plugin's old Freemius data (`TSBK_Cleanup`) |
| `src/admin/utils/product-21587.json` | Prices and features for the Pricing and Feature comparison pages. **Update by hand when prices change** |
| `uninstall.php` | Deletes nothing; replaces the old SDK's uninstall callback. Do not remove |
| `includes/plugin.php` (35) | `TSBPlugin`: loads and starts every PHP class |
| `includes/rootPlugin/AdminMenu.php` (60) | Dashboard submenu page and its assets |
| `includes/rootPlugin/BlockCategory.php` (28) | "Team Blocks" inserter category |
| `includes/rootPlugin/CustomColumn.php` (27) | Shortcode column in the `tsb` list |
| `includes/rootPlugin/Enqueue.php` (40) | Registers Font Awesome, passes the disabled-block list to the editor, `tsb` list assets |
| `includes/rootPlugin/Init.php` (139) | Registers blocks and the `tsb` post type; "Start Now" prefill |
| `includes/rootPlugin/RestApi.php` (72) | Two admin-ajax handlers (despite the name, no REST routes) |
| `includes/rootPlugin/ShortCode.php` (59) | `[tsb id=…]` |
| `includes/teamBuilder/Block.php` (446) | Team Builder server side: wrapper markup, assets, script data, custom CSS |
| `includes/teamBuilder/Quick.php` (228) | `[bp_team]` and `[bp_team_sidebar]`, page-builder preview init |
| `includes/teamBuilder/TeamBuilder.php` (24) | Loads Team Builder unless the standalone plugin is active |
| `includes/teamBuilder/data/google-fonts.php` (1066) | List of Google font names |
| `includes/teamBuilder/functions.php` (155) | `bptm_*` option, translation and boolean helpers |
| `index.php` | Plugin header, constants, plugin-row link |
| `package-lock.json` (24371) | Locked npm versions |
| `package.json` (40) | Scripts and dependencies |
| `readme.md` (1) | Repository readme |
| `readme.todo` (48) | Developer to-do notes |
| `readme.txt` (243) | WordPress.org listing and changelog |
| `src/admin/Components/App.js` (52) | Dashboard routes |
| `src/admin/Components/Layout.js` (36) | Dashboard frame and navigation |
| `src/admin/dashboard.css` (36) | Stray compiled copy of `dashboard.scss` |
| `src/admin/dashboard.css.map` (1) | Source map of the above |
| `src/admin/dashboard.js` (39) | Entry: mounts dashboard and deal page |
| `src/admin/dashboard.scss` (12) | Dashboard styles |
| `src/admin/post.css` (45) | Stray compiled copy of `post.scss` |
| `src/admin/post.css.map` (1) | Source map of the above |
| `src/admin/post.js` (13) | Entry: shortcode copy button in the `tsb` list |
| `src/admin/post.scss` (51) | Styles for that button |
| `src/admin/utils/blocks.js` (72) | Block list on the dashboard (2 free, 7 Pro) |
| `src/admin/utils/data.js` (529) | Dashboard text: changelog, demos, pricing, feature comparison |
| `src/admin/utils/hook.js` (54) | Dashboard data hook |
| `src/blocks/index.js` (17) | **Dead code** with a broken `require`; not a build entry |
| `src/blocks/parent/Edit.js` (90) | Block chooser shown in a new `tsb` post |
| `src/blocks/parent/block.json` (30) | `tsb/team-section-selector` |
| `src/blocks/parent/editor.scss` (144) | Chooser styles |
| `src/blocks/parent/index.js` (9) | Registers the chooser |
| `src/blocks/team-builder/Components/Backend/ClipBoard.js` (122) | Shortcode copy box in the `tsb` editor |
| `src/blocks/team-builder/Components/Backend/ClipBoard.scss` (179) | Its styles |
| `src/blocks/team-builder/Components/Backend/Controls/Fields.js` (184) | Shared Toggle, Select, Range, Unit, Columns controls |
| `src/blocks/team-builder/Components/Backend/Controls/ThemePicker.js` (159) | Theme picker (sidebar and toolbar) |
| `src/blocks/team-builder/Components/Backend/Controls/ThemeThumb.js` (300) | Theme thumbnails |
| `src/blocks/team-builder/Components/Backend/Controls/VisibilityControl.js` (115) | Field visibility per area and device |
| `src/blocks/team-builder/Components/Backend/Edit.js` (113) | Block editor component |
| `src/blocks/team-builder/Components/Backend/Members/ImageControl.js` (104) | Member image field |
| `src/blocks/team-builder/Components/Backend/Members/MemberSettings.js` (108) | All settings of one member |
| `src/blocks/team-builder/Components/Backend/Members/Repeaters.js` (163) | Social links and skills lists |
| `src/blocks/team-builder/Components/Backend/Preview.js` (67) | Canvas preview and empty state |
| `src/blocks/team-builder/Components/Backend/Settings/Settings.js` (78) | Sidebar tabs and toolbar |
| `src/blocks/team-builder/Components/Backend/Settings/Tabs/Layout.js` (177) | General tab |
| `src/blocks/team-builder/Components/Backend/Settings/Tabs/Style.js` (448) | Style tab |
| `src/blocks/team-builder/Components/Common/Team/TeamMembers.js` (273) | Root renderer, used by editor and front end |
| `src/blocks/team-builder/Components/Common/Team/bridge.js` (131) | Reads `window.bptmData` |
| `src/blocks/team-builder/Components/Common/Team/context.js` (476) | Builds each piece of a member (name, image, social …) |
| `src/blocks/team-builder/Components/Common/Team/css.js` (501) | Attributes to scoped CSS |
| `src/blocks/team-builder/Components/Common/Team/details.js` (283) | Popup, panel and drawer content styles |
| `src/blocks/team-builder/Components/Common/Team/effects.js` (258) | Scroll animation, tap reveal, equal heights |
| `src/blocks/team-builder/Components/Common/Team/modal.js` (385) | Popup, panel and drawer behaviour |
| `src/blocks/team-builder/Components/Common/Team/model.js` (578) | Cleans attributes, resolves links and visibility |
| `src/blocks/team-builder/Components/Common/Team/registry.js` (188) | The 43 themes and their default fields |
| `src/blocks/team-builder/Components/Common/Team/sanitize.js` (418) | HTML, URL and text cleaning |
| `src/blocks/team-builder/Components/Common/Team/socialIcons.json` (1) | Icons offered in the icon picker |
| `src/blocks/team-builder/Components/Common/Team/themes.js` (586) | Card markup of every theme |
| `src/blocks/team-builder/block.json` (1368) | `tsb/team-members` |
| `src/blocks/team-builder/editor.scss` (754) | Editor styles |
| `src/blocks/team-builder/index.js` (13) | Registers the block (`save: () => null`) |
| `src/blocks/team-builder/render.php` (22) | Calls `Block::render()` |
| `src/blocks/team-builder/style.scss` (15) | Imports `styles/` |
| `src/blocks/team-builder/styles/_base.scss` (572) | Variables, columns, breakpoints, animation |
| `src/blocks/team-builder/styles/_drawer-styles.scss` (306) | Drawer styles |
| `src/blocks/team-builder/styles/_icons.scss` (204) | Icon styles |
| `src/blocks/team-builder/styles/_modal.scss` (474) | Popup, panel, drawer frame |
| `src/blocks/team-builder/styles/_panel-styles.scss` (231) | Panel styles |
| `src/blocks/team-builder/styles/_popup-styles.scss` (768) | Popup styles |
| `src/blocks/team-builder/styles/themes/_circle.scss` (299) | Circle themes |
| `src/blocks/team-builder/styles/themes/_flip.scss` (304) | Flip themes |
| `src/blocks/team-builder/styles/themes/_grid.scss` (1019) | Grid themes |
| `src/blocks/team-builder/styles/themes/_horizontal.scss` (545) | Horizontal themes |
| `src/blocks/team-builder/styles/themes/_legacy.scss` (410) | grid-popup, grid-single, filter and drawer grids |
| `src/blocks/team-builder/styles/themes/_list.scss` (253) | List themes |
| `src/blocks/team-builder/styles/themes/_sidebar.scss` (188) | Sidebar themes |
| `src/blocks/team-builder/styles/themes/_table.scss` (1058) | Table themes |
| `src/blocks/team-builder/utils/editorData.js` (108) | Theme, field and thumbnail-size lists for the editor |
| `src/blocks/team-builder/utils/fontAwesome.js` (26) | Loads Font Awesome in the editor when needed |
| `src/blocks/team-builder/utils/icons.js` (12) | Block icon |
| `src/blocks/team-builder/utils/logic.js` (183) | Which controls apply; theme-switch side effects |
| `src/blocks/team-builder/utils/members.js` (110) | Member helpers, blank member, URL resolving |
| `src/blocks/team-builder/utils/options.js` (55) | Select options |
| `src/blocks/team-builder/view.js` (77) | Front-end entry; `window.BPTM` |
| `src/blocks/team-section/Components/Backend/ClipBoard.js` (122) | Shortcode copy box in the `tsb` editor |
| `src/blocks/team-section/Components/Backend/ClipBoard.scss` (178) | Its styles |
| `src/blocks/team-section/Components/Backend/Edit.js` (298) | Block editor component, inline text and social editing |
| `src/blocks/team-section/Components/Backend/General/General.js` (562) | General tab |
| `src/blocks/team-section/Components/Backend/Settings/Settings.js` (290) | Sidebar tabs and toolbar; theme presets (second copy) |
| `src/blocks/team-section/Components/Backend/Settings/panel/BlockPreview.js` (61) | Theme buttons in the toolbar |
| `src/blocks/team-section/Components/Backend/Settings/panel/style.scss` (33) | Their styles |
| `src/blocks/team-section/Components/Backend/Style/Style.js` (223) | Style tab |
| `src/blocks/team-section/Components/Common/Style.js` (147) | Attributes to CSS, used by editor and front end |
| `src/blocks/team-section/block.json` (618) | `tsb/team` |
| `src/blocks/team-section/editor.scss` (91) | Editor styles |
| `src/blocks/team-section/index.js` (14) | Registers the block (saves inner blocks only) |
| `src/blocks/team-section/render.php` (10) | Prints the wrapper with `data-attributes` |
| `src/blocks/team-section/style.scss` (897) | Front-end styles, plus unused Pro theme CSS |
| `src/blocks/team-section/utils/functions.js` (29) | Unused local `sanitizeURL` |
| `src/blocks/team-section/utils/icons.js` (27) | Block and layout icons |
| `src/blocks/team-section/utils/options.js` (69) | Theme, layout, align and tab lists |
| `src/blocks/team-section/view.js` (62) | Front-end renderer |
| `src/utils/options.js` (115) | Dashboard icons and the chooser's block list |
| `team-section(3.0.0).zip` (12267) | Old release package; not part of the plugin |
| `team-section.zip` (9527) | Old release package; not part of the plugin |
| `webpack.config.js` (25) | Adds the two admin entries; `optimization: {}` replaces the default optimisation settings |

## Not in git

`node_modules/`, and `../bpl-tools/` (a separate repository that `src/` imports from by relative path; the build fails without it).

## Added with checklist phases 2 to 4 (not released)

| File | Purpose |
|---|---|
| `includes/class-tsbk-block-data.php` | Safe block data |
| `src/components/ProCard.js` | Upgrade card at the end of each block's sidebar |
| `src/admin/Components/Settings.js` | Settings page |
| `src/blocks/team-section/utils/sanitize.js` | Cleans text, class names and CSS values |
| `src/blocks/team-section/icons-compat.scss`, `fonts/` | Old drawings of redrawn icons |
| `tools/` | Webpack loaders that adjust bpl-tools output without editing it |

## Added on 2026-12-29

`includes/utils/functions.php` (empty, for Pro), `src/admin/Components/GoogleFontsNote.js`, `tools/drop-lock-icons-loader.js`, `tools/prefix-classes-plugin.js`.
