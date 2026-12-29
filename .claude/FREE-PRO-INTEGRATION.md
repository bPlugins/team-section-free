# Free and Pro

The Pro source is not in this repository. Statements about Pro's own behaviour are **unverified**; what follows is the free side.

## How the free plugin prepares for Pro

- **It does not.** On 2026-12-28 the owner decided to remove every Pro condition from the free plugin: the check for an active Pro in `index.php` and the `ts_fs()` stand-in. Do not add them back without asking.
- **Consequence:** the free plugin always loads. In a test, activating a stand-in for Pro while free was active stopped with "Cannot declare class TSBPlugin". The real Pro has not been tested. Pro itself must handle this, or users must deactivate free first.
- The free plugin contains no licence check that unlocks features. Pro features are absent, not hidden.

## What must stay the same so both can use one database

- Block names `tsb/team`, `tsb/team-members`, `tsb/team-section-selector`.
- All 126 attributes, including ones the free version ignores: `styles`, `options`, and the member fields `paddingTop`, `userName`, `userNameLink`, `icon`, `state`, `btn`.
- Post type `tsb`, shortcode `[tsb]`, option `tsbBlocks`.

A user who moves from Pro to free and back keeps their data only while the free version leaves these alone.

## What a user sees after going from Pro to free

| Content | Free 3.0.2 |
|---|---|
| Team Section, Default or Theme 1–4 | Works |
| Team Section, Theme 5–11 | Blank on the page; empty canvas without panels in the editor (page confirmed in the browser) |
| `-pro` blocks | Not registered: the page shows nothing for them, the editor shows WordPress's "unsupported block" notice (expected WordPress behaviour, not tested) |

## Pro promotion in the free plugin

- One `ProCard` (`src/components/ProCard.js`) at the end of each block's sidebar, administrators only, `BBlocksAds` at the top of the sidebar, both from bpl-tools.
- Dashboard: Pricing, Feature comparison, and seven Pro blocks on the Blocks page: Orbit Team, Interactive Team Profiles, Our Team Cards, Team Card Flip, Team Card Glass Effect, Team Profile, Team Section With Hover Effect.

## Standalone Team Builder plugin

If that plugin is active (`BPTM_FILE` or `\BPTM\Block` exists), Team Builder in this plugin switches itself off.

## Real Pro, tested 2026-12-29

Source on the owner's computer: `D:/Local/plugins-pro/app/public/wp-content/plugins/team-section-pro` (3.0.0, read only).

- Pro checks `class_exists( 'TSBPlugin' )`, so the free class must keep that name.
- Pro loads before free. Free then sees the class and does nothing.
- When Pro is activated while free runs, Pro loads `TSB_DIR_PATH . 'includes/utils/functions.php'` from the free folder. That file is empty and must stay.
- 3.0.2 was switched off by Pro's activation. 3.0.3 stays active but idle.
- Pro's Filter tab uses `enableMultiSelect` and `multiSelectEllipsis`.
