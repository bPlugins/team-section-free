# JavaScript architecture

## Entries (webpack, `wp-scripts`)

| Entry | Output in `build/` | Loaded |
|---|---|---|
| `blocks/*/index.js` | `blocks/*/index.js`, `index.css` | Block editor |
| `blocks/team-section/view.js` | `view.js`, `view.css` | Pages with the block |
| `blocks/team-builder/view.js` | `view.js`, `view.css` | Pages with the block |
| `admin/dashboard.js` | `admin-dashboard.*` | Dashboard and deal page |
| `admin/post.js` | `admin-post.*` | `tsb` list and editor |
| (split chunks) | `bpl-icons-*.js` | Icon picker of `tsb/team` |

`src/blocks/index.js` is not an entry. It is dead code with a broken `require`.

## Team Section

- `Edit.js` holds `activeIndex` (selected member) and `selectedSocial`. `updateMember(index, type, value, childIndex, childType)` is the single way members change; it uses `immer`.
- `Settings.js` builds the sidebar tabs and toolbar. The preview device comes from `core/editor`.
- `Style.js` in `Components/Common` is shared by editor and page. **Editing it changes both.**
- `view.js` repeats the markup of `Edit.js` without editing parts. A markup change must be made in both.
- Duplicated code to keep in step: `addMember()` and the theme presets exist in both `Settings.js` and `General.js`.

## Team Builder

`TeamMembers.js` is used by the editor preview and the page, so markup lives in one place.

| Module | Role |
|---|---|
| `model.js` | Clean attributes, merge defaults, link type, visibility, member order |
| `registry.js` | Themes, default fields, detail styles |
| `context.js` | One function per member part |
| `themes.js` | Layout of each theme |
| `details.js`, `modal.js` | Popup, panel and drawer |
| `css.js` | Scoped CSS from attributes |
| `effects.js` | Animation, tap reveal, equal heights, Google Fonts link |
| `sanitize.js` | HTML, URL, phone and text cleaning |
| `bridge.js` | Access to `window.bptmData` |

`utils/logic.js` repeats some decisions of `model.js` for the sidebar (effective link type, visibility). Change them together.

## Admin

React app with hash routes in `src/admin/Components/App.js`. Pages come from bpl-tools; their texts come from `src/admin/utils/data.js`. `hook.js` reads and saves the disabled-block list.

## Global names used by other code

`window.BPTM`, `window.bptmData`, `window.TSB_BLOCK_DATA`, `window.copyBPlAdminShortcode`.
