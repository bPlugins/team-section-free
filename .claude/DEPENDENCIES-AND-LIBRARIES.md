# Dependencies and libraries

| Library | Version | Used for |
|---|---|---|
| WordPress packages, React | supplied by WordPress | Editor and rendering |
| `@wordpress/scripts` | ^27.9 | Build |
| `immer` | ^10.1 | Updating members in the editor |
| `react-router-dom` | ^7.9 | Dashboard routes |
| bpl-tools | shared repository, not in `package.json` | Controls, CSS helpers, dashboard pages |
| Font Awesome Free | 6.4.2 (`tsb/team`), 6.5.2 (Team Builder) | Icons |
| Lato, Roboto | bundled in `src/admin/fonts` | Dashboard text |

## bpl-tools

`src/` imports it by relative path, so it must be cloned next to the plugin folder and have its own packages installed (`npm install --omit=dev` inside it). **Do not edit it** without the user's explicit permission: other plugins use it.

The build does not record which bpl-tools version was used. Rebuilding with another version can change the plugin for users even when `src/` is untouched.

### Open risk: Google Fonts stop loading after a rebuild

- The released 3.0.2 `view.js` loads a Google font whenever the user chose one.
- bpl-tools commit `7e21f18` (2026-12-06, "Google Fonts off by default") came after 3.0.2 was built (2026-12-02). Since then `getTypoCSS()` returns the font link only after the plugin has called `setGoogleFonts()`. `src/` never calls it.
- `build/` on `development` avoids this: `build/blocks/` is the released 3.0.2 output and only `build/admin-dashboard.*`, `fonts/` and `images/` are new. **A full `npm run build` or `npm start` overwrites it and brings the problem back.**
- So building with any version from that commit on, including 3.1.2, makes every old Team Section block with a Google font fall back to a generic font. See the measured result in [REGRESSION-TESTING.md](REGRESSION-TESTING.md).
- Before the next release, either build with a bpl-tools version from before that commit, or turn Google Fonts on in this plugin's own code, then run the comparison again. The fixture `team-googlefont` catches this.
- Planned fix, not implemented: [Google Fonts permission](plans/2026-12-28-remove-promos-and-google-fonts-permission.md), part B.

## Outside addresses contacted

| Address | When |
|---|---|
| `fonts.googleapis.com` | A Google font is chosen |
| `checkout.freemius.com`, `bblockswp.com`, `bplugins.com` | An administrator clicks a link |

The dashboard itself loads nothing from other servers. CI checks this (`check-no-promos.js`).

## Build output and git

`build/` is committed. Use `npm run build`, never the output of `npm start`: the development build is larger and adds `.map` files, which CI rejects.
