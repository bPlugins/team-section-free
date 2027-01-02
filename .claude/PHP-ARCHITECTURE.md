# PHP architecture

`index.php` → `includes/plugin.php` (`TSBPlugin`) → the classes below. Namespace `TSB`, Team Builder in `TSB\TeamBuilder`.

| Class / file | Hooks | Role |
|---|---|---|
| `index.php` | `plugin_action_links_*`, `ts_fs_loaded` (fires) | Constants `TSB_VERSION`, `TSB_DIR_URL`, `TSB_DIR_PATH`; `ts_fs()`; "Upgrade" or deal link |
| `rootPlugin/Init.php` | `init`, `default_title`, `default_content` | Registers `build/blocks/*` except folders in option `tsbBlocks`; registers `tsb`; "Start Now" prefill |
| `rootPlugin/Enqueue.php` | `enqueue_block_assets`, `admin_enqueue_scripts` | Style `tsbk-font-awesome` (alias `fontAwesome`); `TSB_BLOCK_DATA.disabledBlocks`; copy-button assets |
| `rootPlugin/AdminMenu.php` | `admin_menu`, `admin_enqueue_scripts` | Dashboard page (`manage_options`) |
| `rootPlugin/ShortCode.php` | shortcode `tsb`, `use_block_editor_for_post` | Shortcode; forces the block editor for `tsb` |
| `rootPlugin/CustomColumn.php` | `manage_tsb_posts_columns`, `manage_tsb_posts_custom_column` | Shortcode column |
| `rootPlugin/BlockCategory.php` | `block_categories_all` | Category "Team Blocks". The title must not contain "section" ([ADR-001](decisions/ADR-001-rename-block-category-title.md)) |
| `rootPlugin/RestApi.php` | `wp_ajax_tsbGetBlocks`, `wp_ajax_tsbSaveUninstallOption` | Dashboard AJAX. The plugin has no REST routes |
| `class-tsbk-settings.php` | `init` 5 and 20, `wp_ajax_tsbkSaveGoogleFonts` | "Load Google Fonts": starts off; dashboard note when a team uses a Google font, prints `window.tsbkGoogleFonts`, saves the switch |
| `class-tsbk-cleanup.php` | `admin_init` | Removes this plugin's old Freemius data once |
| `teamBuilder/TeamBuilder.php` | – | Loads Team Builder unless `BPTM_FILE` or `\BPTM\Block` exists |
| `teamBuilder/Block.php` | `init`, `wp_enqueue_scripts`, `enqueue_block_assets`, `enqueue_block_editor_assets` | Wrapper markup, assets, script data, custom CSS |
| `teamBuilder/Quick.php` | shortcodes `tsb_team`, `tsb_team_sidebar` and the older `bp_team`, `bp_team_sidebar` | Maps shortcode attributes to block attributes |
| `teamBuilder/functions.php` | – | `bptm_get_option()`, `bptm_is_on()`, `bptm_translation()` |

## Extension points (keep names and arguments)

Filters: `bptm_translation`, `bptm_render_html`, `bptm_script_data`, `bptm_fonts`, `bptm_quick_attributes`, `bptm_is_builder_preview`. Action: `bptm_custom_css_printed`. The original Team Section block offers no filters of its own.

## AJAX

| Action | Nonce | Capability | Does |
|---|---|---|---|
| `tsbGetBlocks` | `tsb_admin_nonce` | `manage_options` (3.0.2: none) | Reads or replaces option `tsbBlocks` |

## Known weak points (documented, not changed)

The points about `tsbGetBlocks`, `[tsb]` and `ABSPATH` below describe 3.0.2. They are fixed on `development` since 2026-12-28 (checklist phase 1, not released).

- `tsbGetBlocks` saves decoded JSON without checking capability or content. The nonce is created only in `AdminMenu.php` for the dashboard, which needs `manage_options`, so in practice only administrators can call it; a capability check is still missing.
- `[tsb]` without `id` reads a missing array key, which gives a PHP warning.
- A `tsb` post whose content includes its own shortcode would call itself without end; there is no guard. Not tested.
- `build/blocks/team-section/render.php`, `ShortCode.php`, `Enqueue.php` and `CustomColumn.php` have no `ABSPATH` check.
- The plugin header description in `index.php` belongs to a different plugin ("Makes background element scrolls slower…").

## Added with checklist phases 2 to 4 (not released)

- `includes/class-tsbk-block-data.php`: `TSBK_Block_Data::json()` prints block data for `data-attributes`. It decodes entities once per string, because the browser did that with old content. Do not remove that step.
- Functions in `includes/teamBuilder/functions.php` are in the namespace `TSB\TeamBuilder`. Hook, option and shortcode names did not change.
- `ShortCode.php`, `passwordForm()`: a password sent on a page returns to that page.
