# Current state

Updated 2026-12-28. Read this first, then [DEVELOPMENT-RULES.md](DEVELOPMENT-RULES.md).

- **Released:** 3.0.2 (git `main` 6206984). The files in `build/`, `includes/`, `vendor/`, `assets/`, `languages/` and `index.php` match the WordPress.org package.
- **Working folder:** `development`, uncommitted: Freemius, Our Plugins, the promo banner and the deal page are removed and tested ([details](CHANGELOG.md)).
- **`build/` is not releasable right now:** the owner's `npm start` rewrote it on 2026-12-28 at 10:14, so it has `.map` files and drops Google Fonts for old users. Before a commit, restore `build/` from `main` and rebuild only the dashboard, or finish the Google Fonts part first.
- **Pro:** the free plugin has no Pro conditions any more ([consequence](FREE-PRO-INTEGRATION.md)).
- **Branches:** `development` and `test` hold the CI files (403a2c6); `main` does not yet.
- **Documentation:** written, not committed.

## Open items for the owner

1. **[Plan](plans/2026-12-28-remove-promos-and-google-fonts-permission.md), part A (removal) is done. Part B (Google Fonts permission) is not started**: wait until the owner says to start. Testing with the real Pro is postponed.
2. Merge `test` into `main` so CI covers it, and require pull requests on `main` and `test`.
3. Decide about Theme 5–11 content, which is blank for visitors.
4. Plugin Check findings listed in [OLD-USER-BASELINE.md](OLD-USER-BASELINE.md).

## Next session

Nothing is half done. Commit the removal when the owner asks. Next planned work is part B of the plan.
