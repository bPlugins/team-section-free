# Feature inventory

What v3.0.2 actually does, from the source. Options are listed one by one in [EDITOR-OPTIONS.md](EDITOR-OPTIONS.md).

## Team Section block (`tsb/team`)

- Any number of members, each with photo, name, designation, separator, bio and social links.
- Add, duplicate, remove. There is no reorder control in this block.
- Vertical and horizontal layout; 1–6 columns per device; column and row gaps.
- Five themes: Default, Theme 1–4 (saved presets).
- Per member: card background (colour, gradient, image), border, shadows, photo border, and colours for name, designation, separator, bio and icons.
- For the whole block: text alignment, padding, photo width, margins, typography for name, designation and bio, icon size and margin.
- Show or hide designation, separator, bio, social. Links in the same or a new tab.
- Google Fonts (only while "Load Google Fonts" is on), Font Awesome icons, wide and full alignment.
- Name, designation and bio accept inline formatting; HTML and links are cleaned before output.

Not in this block: hover effects, animations, a custom CSS field, carousel, filters, pagination.

## Team Builder block (`tsb/team-members`)

- 43 themes in 8 groups (`Components/Common/Team/registry.js`):

| Group | Ids | Notes |
|---|---|---|
| Grid | grid-1 … grid-8 | grid-5 is the default and the fallback for unknown ids; grid-8 has a tooltip |
| Circle | circle-1 … circle-4 | |
| Horizontal | horizontal-1 … horizontal-5 | photo beside text |
| Flip | flip-1 … flip-3 | back side can have its own image |
| Table | table-1 … table-10 | no columns |
| List | list-1 … list-4 | no columns |
| Legacy | grid-popup, grid-single, grid-filter-popup, grid-filter-selected, grid-drawer-1, grid-drawer-2 | open as popup or drawer. "Filter" is only in the name: no filter control renders in the free version |
| Sidebar | sidebar-1 … sidebar-3 | narrow columns |

- Member details in a popup (7 styles), side panel (6 styles, left, center or right) or inline drawer (6 styles), or a link to a custom URL. Previous/next buttons, arrow keys, ESC, focus kept inside, page scroll locked.
- 25 fields that can be shown or hidden per device, separately for the card and the popup, panel or drawer.
- Contact details with links, vCard link, skills with percentages, ribbon, featured members first with a badge.
- Image size choice, 9 image filters, separate hover filter.
- Scroll animation, equal heights, trimmed or full details, scrollable description.
- Full styling per element (see the Style tab), including hover colours.
- `<noscript>` list of members for visitors without JavaScript.
- HTML anchor and extra CSS class.

The block title says "Carousel", but the free version has no carousel. Query and Pagination tabs only advertise Pro.

## Shortcodes

| Shortcode | Output | Attributes |
|---|---|---|
| `[tsb id=5]` | A saved `tsb` post (or any post id) | `id` (required) |
| `[bp_team]` | Team Builder with the **built-in sample members** | theme, columns, columns_tablet, columns_mobile, link, popup_style, panel_style, drawer_style, gap, class |
| `[bp_team_sidebar]` | Same, theme sidebar-1, one column, left-aligned, no animation | same |

The two `bp_team` shortcodes cannot show the user's own members unless code uses the `bptm_quick_attributes` filter. Changing the default members or their images changes these pages.

## Admin

- "Shortcodes" post type `tsb` with a block chooser, a copy box in the editor and a shortcode column in the list.
- Dashboard: Welcome, Blocks (list with demo links; only Team Builder can be switched on or off), Demos, Pricing, Feature comparison, Settings. Our Plugins was removed on `development` after 3.0.2, not released.
- Settings has "delete data on uninstall". **It is saved but has no effect**: nothing reads it, and `uninstall.php` deletes nothing.
- 3.0.2 also had a deal page, a promo banner and the Freemius Lite opt-in (removed on `development` after 3.0.2, not released).

Switching a block off on the dashboard also removes it from pages that already use it, because the block is then not registered at all.

## Patterns and templates

The plugin registers no block patterns, no block styles, no variations and no page templates. The only template is the locked one of the `tsb` post type.

## Changed with checklist phases 2 to 4, 2026-12-28 (not released)

- Shortcodes `[tsb_team]` and `[tsb_team_sidebar]`: new names of `[bp_team]` and `[bp_team_sidebar]`, which still work.
