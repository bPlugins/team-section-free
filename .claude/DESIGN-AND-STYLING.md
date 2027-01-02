# Design and styling

## Team Section

- Static CSS: `src/blocks/team-section/style.scss` → `build/blocks/team-section/view.css`.
- Dynamic CSS: `Components/Common/Style.js` prints a `<style>` element inside each block, scoped by the wrapper id (`#tsbTeamMembers-N`). The editor uses the same component, so editor and page match.
- Helpers come from bpl-tools `utils/getCSS.js`: background, border, colours, multi-shadow, separator, space, typography. **A behaviour change in bpl-tools is a behaviour change here.**
- Icons: Font Awesome 6.7.2 with the 6.5.2 drawings, handle `tsbk-font-awesome` (alias `fontAwesome`). Icons that 6.5.2 draws differently come from `src/blocks/team-section/fonts/` (6.4.2 drawings) through `icons-compat.scss`. Do not remove it: the default Facebook icon would change.
- Themes 1–4 have no CSS of their own. They are saved presets (see [EDITOR-OPTIONS.md](EDITOR-OPTIONS.md)).
- Hover effects and animations: none in the free block's member markup.

Selectors to keep, because users target them in custom CSS: `.wp-block-tsb-team`, `.tsbTeamMembers`, `.vertical`, `.horizontal`, `.columns-*`, `.tsbMember`, `#tsbMember-N`, `.memberPhoto`, `.memberDetails`, `.memberName`, `.memberTitle`, `.memberSeparator`, `.memberBio`, `.memberSocial`, `.icon`, `.icon-M-N`.

Things to know before touching the stylesheet:

- It contains global rules: `:root{--position}`, `.dashicons{font-family … !important}` and the column classes. Other content on a site may rely on them by accident.
- Roughly from `.tsbTeamMembersWrapper` onwards it styles Pro themes 6–11 . The free renderer never prints that markup. Whether the Pro plugin relies on this file is **unverified**, so do not remove it.
- `#tsbMember-0` repeats when a page has several blocks. Styles stay correct because each selector starts with the block's own id.

## Team Builder

- Static CSS: `styles/` partials, one per theme family plus popup, panel and drawer styles.
- Dynamic CSS: `Components/Common/Team/css.js`. It validates every value (colour, length, keyword) and writes CSS variables (`--bptm-*`) plus a few direct rules, scoped to the block **and** to its popup, which is moved to the end of the page.
- Icons: Font Awesome 6.7.2 with the 6.5.2 drawings, `assets/vendor/fontawesome/`, the same file; `bptm-fontawesome` is an alias.
- Shadow presets: `sm`, `md`, `lg`, `xl` are defined in `css.js` (`SHADOWS`).
- Animations: `bptm-fade-up` on scroll, `bptm-modal-swap`, `bptm-drawer-in`, `bptm-dv-skill`, and `bptm-ta-blob` in the circle themes. All are reduced under `prefers-reduced-motion`.
- Extra CSS can come from `bptm_settings['custom_css']`, an option that has no screen in this plugin.

Main classes: `.wp-block-tsb-team-members`, `.bptm-items`, `.bptm-item`, `.bptm-ta-card`, `.bptm-tb-card`, `.bptm-name`, `.bptm-designation`, `.bptm-details`, `.bptm-social`, `.bptm-social-link`, `.bptm-meta`, `.bptm-ribbon`, `.bptm-featured`, `.bptm-img`, `.bptm-table`, `.bptm-modal`, `.bptm-drawer`.

## Google Fonts

| Block | How the font loads | Off switch |
|---|---|---|
| Team Section | `@import` at the top of the block's `<style>`, from `getTypoCSS().googleFontLink` | "Load Google Fonts" on the dashboard, then "Load Google Font" per typography |
| Team Builder | `<link>` added by its own code | "Load Google Fonts" on the dashboard; `bptm_settings['disable_google_fonts']` still turns it off |

Rebuilding with bpl-tools from 2026-12-06 on (3.1.2 included) stops the Team Section import. See [DEPENDENCIES-AND-LIBRARIES.md](DEPENDENCIES-AND-LIBRARIES.md).
