# Database and saved data

The plugin creates no tables and writes no post meta or user meta.

## Post content

| Data | Where |
|---|---|
| Block attributes | Block comment in `post_content` of any post type, widget or template |
| Saved shortcodes | Post type `tsb`: not public, managed by users who can edit pages, block editor, one locked block |

## Options

| Option | Written by | Meaning |
|---|---|---|
| `tsbBlocks` | Dashboard → Blocks | Folder names of disabled blocks |
| `tsbDeleteDataOnUninstall` | Older versions only | No longer written or read; left in the database |
| `bptm_settings` | **Nothing in this plugin** (read only) | Team Builder preferences and text overrides, possibly left by the standalone plugin |
| `fs_lite_accounts`, `team-section-opt_in`, `-info-check`, `-marketing-allowed`, `-redirect` | Freemius Lite, up to 3.0.2 | Opt-in state. The clean-up removes `-redirect` and this plugin's entries in `fs_lite_accounts`; that option and `unique_id` are shared with other bPlugins plugins and must stay |
| `tsbk_cleanup_version` | `TSBK_Cleanup` | Which one-time clean-up has run |

`tsbk_settings['google_fonts']` (bool, not released yet): "Load Google Fonts". Stored once as false by `TSBK_Settings::maybeAddGoogleFonts()`, then changed only by an administrator on the dashboard.

`bptm_settings` keys that are read: `multilingual`, `disable_google_fonts`, `disable_lazy_load`, `lazy_load_class`, `land_phone_link`, `cell_phone_link`, `email_link`, `custom_css`, and 25 text overrides.

Browser storage: `tsb_promo_banner_dismissed_permanent` (up to 3.0.2, no longer read).

## How `tsb/team` data changed between releases

Read from the released packages on WordPress.org. All these forms can still be in users' databases.

| Version | Change |
|---|---|
| 1.0.0–1.0.5 | 25 attributes; had `cId`; font sizes plain numbers; margins without `side` |
| 1.0.7 | Margin defaults gained `side: 4` |
| 1.0.9 | `isLinkNewTab` added; font sizes per device (numbers); `shadow` default `{}` → `[]` |
| 2.0.0 | `cId` removed; `styles` and `options` added; `align` default "" → "wide"; font sizes as "20px" strings; new sample members; server-side `render.php` |
| 2.0.2 → 3.0.2 | Attributes unchanged. 2.0.2 also shipped seven `-pro` blocks, removed again by 2.0.5 |
| 3.0.0 | `tsb/team-members` and its shortcodes added |

Consequences to keep in mind:

- **Defaults that changed in 2.0.0 already changed old blocks.** A 1.0.x block that never set `align` became wide, and a block with untouched members shows the newer samples. That is today's baseline; do not "correct" it.
- **`theme5` to `theme11` content is blank on free 3.x.** Confirmed in the browser. Free 2.0.0 showed it behind an "Upgrade to Pro" overlay; it has been blank since at least 2.0.5. The content is safe in the database and shows again with a version that supports the theme. Never migrate or delete it.
- **Blocks named `…-pro`** saved with 2.0.2 or with Pro are not registered in the free plugin.

## Uninstall

`uninstall.php` deletes nothing: posts and options stay in the database, as before. It must exist, because sites that opted in to Freemius Lite still have its uninstall callback stored, and that class is gone.

## Changed on 2026-12-29 (not released)

`tsbk_settings['google_fonts']` starts as false on every site; only an administrator turns it on. `google_fonts_note_hidden` is set when the dashboard note is dismissed or a choice is saved.
