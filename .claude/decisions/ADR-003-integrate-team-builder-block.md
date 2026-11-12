# ADR-003 — Integrate the Team Builder block (`tsb/team-members`)

- **Date:** 2026-11-10
- **Status:** Accepted & implemented
- **Source project:** `wp-content/plugins/bp-team-member` (standalone "Team Builder – Grid, List, Carousel & Popup"; not modified)

## Decision

Ship Team Builder as a second, independent block, wired exactly like `team-section`:

| Piece | Where |
|---|---|
| Block source (block.json, index.js, view.js, render.php, editor/style SCSS, Components, styles, utils) | `src/blocks/team-builder/` → built by wp-scripts' block.json discovery into `build/blocks/team-builder/` |
| Registration | `includes/rootPlugin/Init.php` — `team-builder` folder registered only if `\TSB\TeamBuilder\Block` exists; honours the `tsbBlocks` toggle |
| PHP glue (mount wrapper, `window.bptmData` bridge, Font Awesome, script translations) | `includes/teamBuilder/Block.php` (namespace `TSB\TeamBuilder`) |
| Shortcodes `[bp_team]`, `[bp_team_sidebar]` | `includes/teamBuilder/Quick.php` |
| Helpers (`bptm_*`) + Google font list | `includes/teamBuilder/functions.php`, `includes/teamBuilder/data/google-fonts.php` |
| Loader | `includes/teamBuilder/TeamBuilder.php`, required from `includes/plugin.php` |
| Assets | `assets/img/team/*` (sample photos), `assets/img/placeholder.svg`, `assets/vendor/fontawesome/` (6.5.2) |
| Admin Blocks toggle | `src/admin/utils/blocks.js` entry `team-builder` (free, optional) |

## Key choices

- **Block name kept `tsb/team-members`** so content saved with the standalone plugin renders unchanged. Asset handles
  are derived from it (`tsb-team-members-*`) and never collide with `tsb/team` (`tsb-team-*`).
- **Standalone plugin active → integrated copy stays off** (`TeamBuilder.php` returns early when `BPTM_FILE` /
  `\BPTM\Block` exist). Avoids duplicate block registration, `bptm_*` redeclaration and handle clashes.
- **Font Awesome 6.5.2 bundled separately** (handle `bptm-fontawesome`): the plugin's existing 6.4.2 lacks 18 brand
  icons offered by Team Builder's social icon picker (bluesky, upwork, signal-messenger, webflow, …). The shared
  `fontAwesome` 6.4.2 used by Team Section is untouched.
- **Editor CSS scoping:** Team Builder's editor.scss carried global tweaks for bpl-tools controls (`.mt*`,
  `.bPlDropdownPopover`, `.bPlPanelBody label`). They are wrapped in `:where(body:has(.bptm-ed-tab))` — active only
  while Team Builder's inspector is open, zero added specificity (same cascade as the standalone plugin).
- Text domain switched to `team-section`; category to `team-section`; `bpl-tools` imports +2 levels; the
  plugin-URL fallback in `bridge.js` also matches `build/blocks/<block>/`.

## Verification (local site gs-team-member.local)

- `npm run build`: 0 errors. Team Section's built files are byte-identical to a pre-integration build.
- Integrated-only: 30/30 browser checks (editor + front end, all 64 themes, carousel, filter, search, pagination,
  popup, panel, shortcode, mobile), 0 JS/HTTP errors, no new PHP log entries.
- Pixel comparison integrated vs standalone: 7 front-end blocks, mobile, editor General tab, social links → identical.
- Team Section editor (inspector, Style tab, popover) with Team Builder on vs off → identical.

## Known residual

Team Section's editor bundle includes the full bpl-tools stylesheet unscoped, so with this plugin active Team
Builder's typography popover sits ~1px differently than in the standalone plugin (same effect occurs with the
standalone plugin + Team Section, i.e. pre-existing). Fixing it would require scoping Team Section's bpl-tools CSS.
