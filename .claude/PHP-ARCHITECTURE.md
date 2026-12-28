# PHP architecture

`index.php` → `includes/plugin.php` (`TSBPlugin`) → the classes below. Namespace `TSB`, Team Builder in `TSB\TeamBuilder`.

| Class / file | Hooks | Role |
|---|---|---|
| `index.php` | `plugin_action_links_*`, `ts_fs_loaded` (fires) | Constants `TSB_VERSION`, `TSB_DIR_URL`, `TSB_DIR_PATH`; `ts_fs()`; "Upgrade" or deal link |
| `rootPlugin/Init.php` | `init`, `default_title`, `default_content` | Registers `build/blocks/*` except folders in option `tsbBlocks`; registers `tsb`; "Start Now" prefill |
| `rootPlugin/Enqueue.php` | `enqueue_block_assets`, `admin_enqueue_scripts` | Style `fontAwesome`; `TSB_BLOCK_DATA.disabledBlocks`; copy-button assets |
| `rootPlugin/AdminMenu.php` | `admin_menu`, `admin_enqueue_scripts` | Dashboard page (`manage_options`) |
| `rootPlugin/ShortCode.php` | shortcode `tsb`, `use_block_editor_for_post` | Shortcode; forces the block editor for `tsb` |
| `rootPlugin/CustomColumn.php` | `manage_tsb_posts_columns`, `manage_tsb_posts_custom_column` | Shortcode column |
| `rootPlugin/BlockCategory.php` | `block_categories_all` | Category "Team Blocks". The title must not contain "section" ([ADR-001](decisions/ADR-001-rename-block-category-title.md)) |
| `rootPlugin/RestApi.php` | `wp_ajax_tsbGetBlocks`, `wp_ajax_tsbSaveUninstallOption` | Dashboard AJAX. The plugin has no REST routes |
| `class-tsb-cleanup.php` | `admin_init` | Removes this plugin's old Freemius data once |
| `teamBuilder/TeamBuilder.php` | – | Loads Team Builder unless `BPTM_FILE` or `\BPTM\Block` exists |
| `teamBuilder/Block.php` | `init`, `wp_enqueue_scripts`, `enqueue_block_assets`, `enqueue_block_editor_assets` | Wrapper markup, assets, script data, custom CSS |
| `teamBuilder/Quick.php` | shortcodes `bp_team`, `bp_team_sidebar` | Maps shortcode attributes to block attributes |
| `teamBuilder/functions.php` | – | `bptm_get_option()`, `bptm_is_on()`, `bptm_translation()` |

## Extension points (keep names and arguments)

Filters: `bptm_translation`, `bptm_render_html`, `bptm_script_data`, `bptm_fonts`, `bptm_quick_attributes`, `bptm_is_builder_preview`. Action: `bptm_custom_css_printed`. The original Team Section block offers no filters of its own.

## AJAX

| Action | Nonce | Capability | Does |
|---|---|---|---|
| `tsbGetBlocks` | `tsb_admin_nonce` | **none checked** | Reads or replaces option `tsbBlocks` |
| `tsbSaveUninstallOption` | `tsb_save_uninstall_option` | `manage_options` | Saves option `tsbDeleteDataOnUninstall` |

## Known weak points (documented, not changed)

- `tsbGetBlocks` saves decoded JSON without checking capability or content. The nonce is created only in `AdminMenu.php` for the dashboard, which needs `manage_options`, so in practice only administrators can call it; a capability check is still missing.
- `[tsb]` without `id` reads a missing array key, which gives a PHP warning.
- A `tsb` post whose content includes its own shortcode would call itself without end; there is no guard. Not tested.
- `build/blocks/team-section/render.php`, `ShortCode.php`, `Enqueue.php` and `CustomColumn.php` have no `ABSPATH` check.
- The plugin header description in `index.php` belongs to a different plugin ("Makes background element scrolls slower…").
