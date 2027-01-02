# Current state

Updated 2027-01-02. Read this first, then [DEVELOPMENT-RULES.md](DEVELOPMENT-RULES.md).

- **Released:** 3.0.2 (git `main` 6206984). The files in `build/`, `includes/`, `vendor/`, `assets/`, `languages/` and `index.php` match the WordPress.org package.
- **On `development`** (the owner committed and pushed it as 867d60b, not released): Freemius, Our Plugins, the promo banner and the deal page are removed, the dashboard has a new Blocks page, and Google Fonts follow the new "Load Google Fonts" setting. All tested ([details](CHANGELOG.md)).
- **`build/`** is a complete production build of the current `src/` with bpl-tools 3.1.2, and passes the CI guards. `npm start` overwrites it with development files: run `npm run build` before a commit.
- **Pro:** the free plugin has no Pro conditions any more ([consequence](FREE-PRO-INTEGRATION.md)).
- **Uncommitted:** phases 1 to 4 of the checklist plan, the blue colour of the Google Fonts switch, tests and these documents.
- **Branches:** `development` and `test` hold the CI files (403a2c6); `main` does not yet.

## Since 2027-01-02 (newest)

- **Third WordPress.org report:** fixed on `development`, version still 3.0.3, tag `v3.0.3` moved ([log](CHANGELOG.md)). `test` and `main` do not have it yet. SVN is the owner's.
- Built with bpl-tools v3.1.2. The move to 3.2.1 is separate, uncommitted work.
- **Open:** member fields without effect and "Filter" theme names (editor must not change), menu position 14, rights for the sample portraits, title of the YouTube video, SVN tags (RDM-5).

## Since 2026-12-29

- `development`, `test` and `main` are at 1d7e79f; tag `v3.0.2` is on the released commit 6206984.
- **Uncommitted:** the fixes for the second report, as 3.0.3 ([log](CHANGELOG.md), [results](REGRESSION-TESTING.md)). No commit, push, tag or SVN without the owner's request.
- **Google Fonts are off by default everywhere.** Statements elsewhere that updated sites keep them on are out of date.
- **Open on purpose:** ADM-5 (menu position 14, owner), LIC-3 and RDM-5 (tag and SVN at release), LIB-1 (Font Awesome 6.5.2 stays, reason in the readme), LIB-4 (unused attributes stay, see the log), STD-8 for shipped names.

## Checklist of WordPress.org

Phases 1 to 4 of [the plan](plans/2026-12-28-fix-wporg-checklist-fails.md) are done and tested locally: 36 rules fixed, 4 partly, 4 open. What is left is listed at the top of the plan. Phase 5 (release) is the owner's. Released 3.0.2 still has the `[tsb]` crash.

## Open items for the owner

1. **[Plan](plans/2026-12-28-remove-promos-and-google-fonts-permission.md), part A (removal) and part B (Google Fonts permission) are done and on `development`, not released.** Testing with the real Pro is postponed.
2. Merge `test` into `main` so CI covers it, and require pull requests on `main` and `test`.
3. Decide about Theme 5–11 content, which is blank for visitors.
4. Plugin Check findings listed in [OLD-USER-BASELINE.md](OLD-USER-BASELINE.md).

## Next session

Nothing is half done. Commit when the owner asks. Parts A and B must ship in the same release.
