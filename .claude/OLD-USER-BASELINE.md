# Old-user baseline: v3.0.2

What existing users have today. Every later change is compared with this.

| | |
|---|---|
| Plugin | 3.0.2, git 6206984, committed `build/` (not the working folder, which held uncommitted build files) |
| Recorded | 2026-12-28 |
| Environment | WordPress Playground (throwaway, SQLite), WordPress 7.2, PHP 8.3.37, theme Ipsum 1.0, Chromium headless |
| Widths | 1440, 900, 390px |
| Evidence | [baseline/2026-12-28-v3.0.2/](baseline/2026-12-28-v3.0.2/): screenshot sheets, and `*.json` with DOM, computed styles, links, errors and outside requests for each page and width |
| Test pages | [regression/fixtures/seed.php](regression/fixtures/seed.php): 68 pages, content written straight to the database in old and new formats |

## What was confirmed

| Area | Result |
|---|---|
| Errors | 204 page views (68 pages × 3 widths): no JavaScript error, no missing file, no visible PHP notice, no broken image, no sideways scrolling |
| Block from 1.0.x (`cId`, number font sizes, margins without `side`, object shadow) | Renders with its own sizes and margins; looks as in 1.0.9 |
| Default, Theme 1–4, horizontal, custom colours, borders, shadows, gradient | Render as saved. 33 captures compared with free 2.0.0 and 2.0.5: same HTML, computed styles and design. The only plugin difference is link cleaning (`mailto:` became `#` in 2.0.5 and works in 3.0.2; `javascript:` was still printed in 2.0.0) |
| Theme 5–11 | Blank. Same in 2.0.5 (checked with 5, 6, 10, 11); free 2.0.0 showed them behind an upgrade overlay |
| Social links | `https`, relative and `mailto` kept; `javascript:` becomes `#` |
| Google font | Requested for `tsb/team` and `tsb/team-members` when chosen |
| `[tsb id]`, `[bp_team]`, `[bp_team_sidebar]` | Render |
| Team Builder | All 43 themes render 10 members at each width |
| Popup, panel, drawer | Open on click, arrow key moves to the next member, ESC closes; popup also at 390px |
| Editor (7 fixtures) | Blocks valid, panels present, no errors, and opening a post does not change its content |

### Measured values, `tsb/team` with default settings

| | 1440 | 900 | 390 |
|---|---|---|---|
| Columns | 3 | 2 | 1 |
| Name font size | 20px | 18px | 16px |
| Block height | 333px | 693px | 1120px |

## Differences from 1.0.9 that are now normal

Blocks that never set an alignment became wide, and unset sizes follow the defaults of 2.0.0. Users have lived with this since 2.0.0. Do not reverse it.

## Known bugs (present in 3.0.2; do not fix silently)

1. Theme 5–11 content shows nothing to visitors and gives the author no explanation.
2. Default members have malformed icon colours, so icons show without the intended colours.
3. "Delete data on uninstall" has no effect.
4. The link field cleans URLs while typing.
5. `[tsb]` without an id runs without end and takes the page down (run on 2026-12-28). Fixed on `development`, not released.
6. `tsbGetBlocks` has no capability check; its nonce is only given to administrators. Fixed on `development`, not released.
7. Choosing a theme again overwrites the user's sizes, columns and gaps.
8. The plugin header description describes another plugin.
9. Plugin Check: "Tested up to" 7.1 while 7.2 is out; missing `ABSPATH` check in `team-section/render.php`; banner icon loaded from `ps.w.org`.

## Not verified

- The Pro plugin with this data (its source is not here), and switching between free and Pro.
- Page builders (Elementor and others), widget areas, the Site Editor, multisite, RTL, translations.
- Themes other than the default one; other browsers; real phones and touch.
- WordPress 6.5–7.1 and PHP 7.4 at run time. Syntax passes on PHP 8.2 here and on 7.4–8.4 in CI.
- Editing and saving through the controls: panels were opened, not every control was used.
- Hover states, scroll animation (captures use reduced motion) and popup styles other than the default.
- The dashboard and deal page in the browser.
- Whether real Google font files display: outside requests were blocked, so only the request was checked.
- Updating a live site from an older version. Old content was tested, the update process was not.

## After checklist phases 1 to 4, 2026-12-28 (not released)

The tested pages still match this baseline ([results](REGRESSION-TESTING.md)). Intended differences: `[tsb]` crash fixed; `[tsb id]` of another post type hidden from visitors; layout styles such as `position` in a name, title or bio are dropped; `.columns-*` no longer reaches elements outside the block.

## Intended difference from 2026-12-29 (not released)

By the owner's decision, a team with a Google font shows the theme's font after the update until an administrator turns Google Fonts on. The saved choice stays.
