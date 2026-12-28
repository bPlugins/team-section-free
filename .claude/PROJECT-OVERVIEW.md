# Project overview

**Team Section Block** is a WordPress plugin (WordPress.org slug `team-section`, text domain `team-section`) for showing team members. Documented version: **3.0.2**, git `main` at 6206984. It needs WordPress 6.5+ and PHP 7.4+.

## What it consists of

| Part | Name | Where |
|---|---|---|
| Team Section block | `tsb/team` | `src/blocks/team-section/` |
| Team Builder block | `tsb/team-members` | `src/blocks/team-builder/`, `includes/teamBuilder/` |
| Block chooser (only in shortcode posts) | `tsb/team-section-selector` | `src/blocks/parent/` |
| Saved shortcodes | post type `tsb`, `[tsb id=…]` | `includes/rootPlugin/Init.php`, `ShortCode.php` |
| Quick shortcodes | `[bp_team]`, `[bp_team_sidebar]` | `includes/teamBuilder/Quick.php` |
| Admin dashboard | `team-section-dashboard` | `src/admin/`, `includes/rootPlugin/AdminMenu.php` |

Team Section is the original block (since 1.0.0) and has the most old users. Team Builder was added in 3.0.0 as an integrated copy of a separate plugin, which is why its prefixes are `bptm` / `BPTM`.

## How a block reaches the page

1. The editor saves only a block comment with attributes in `post_content`. No HTML is saved.
2. PHP (`render.php`) prints an empty wrapper with those attributes as JSON in `data-attributes`.
3. `view.js` reads the JSON in the browser and renders everything with React, including a `<style>` element built from the attributes.

So the visible result depends on the **current** JavaScript, CSS and attribute defaults. Any change there reaches every existing page immediately, without the user touching anything. There is no saved HTML to fall back on.

## Build

`npm run build` compiles `src/` to `build/`, which is committed and shipped. `src/` imports from `../bpl-tools`, a separate shared repository that must sit beside the plugin folder. See [DEPENDENCIES-AND-LIBRARIES.md](DEPENDENCIES-AND-LIBRARIES.md), including how Google Fonts depend on a call in `src/`.

## Branches

`development` → `test` → `main`. The CI workflows live in `.github/` on `development` and `test`; as of 2026-12-28 they are not on `main`.
