# Team Section: project knowledge

For anyone, human or AI, who works on this plugin. Start with [CURRENT-STATE.md](CURRENT-STATE.md) and [DEVELOPMENT-RULES.md](DEVELOPMENT-RULES.md). **Old users must not experience unexpected changes.**

| Question | Document |
|---|---|
| Where are we now? | [CURRENT-STATE.md](CURRENT-STATE.md) |
| What must I do before and after a change? | [DEVELOPMENT-RULES.md](DEVELOPMENT-RULES.md) |
| What do users have today? | [OLD-USER-BASELINE.md](OLD-USER-BASELINE.md) |
| How do I test against it? | [REGRESSION-TESTING.md](REGRESSION-TESTING.md) |
| What is this plugin? | [PROJECT-OVERVIEW.md](PROJECT-OVERVIEW.md) |
| What does it do? | [COMPLETE-FEATURE-INVENTORY.md](COMPLETE-FEATURE-INVENTORY.md) |
| What does each editor option do? | [EDITOR-OPTIONS.md](EDITOR-OPTIONS.md) |
| What is saved in a block? | [BLOCK-ATTRIBUTES.md](BLOCK-ATTRIBUTES.md) |
| What is in the database, and what did old versions save? | [DATABASE-AND-SAVED-DATA.md](DATABASE-AND-SAVED-DATA.md) |
| How does it reach the page? | [FRONTEND-RENDERING.md](FRONTEND-RENDERING.md) |
| CSS, fonts, icons, animations | [DESIGN-AND-STYLING.md](DESIGN-AND-STYLING.md) |
| Breakpoints | [RESPONSIVE-BEHAVIOR.md](RESPONSIVE-BEHAVIOR.md) |
| Code structure | [PHP-ARCHITECTURE.md](PHP-ARCHITECTURE.md), [JAVASCRIPT-ARCHITECTURE.md](JAVASCRIPT-ARCHITECTURE.md), [COMPLETE-FILE-STRUCTURE.md](COMPLETE-FILE-STRUCTURE.md) |
| Free and Pro | [FREE-PRO-INTEGRATION.md](FREE-PRO-INTEGRATION.md) |
| Libraries and the build | [DEPENDENCIES-AND-LIBRARIES.md](DEPENDENCIES-AND-LIBRARIES.md) |
| What is planned but not done? | [Plan: WordPress.org checklist fails](plans/2026-12-28-fix-wporg-checklist-fails.md) |
| What was planned and decided? | [Plan: removals and Google Fonts permission](plans/2026-12-28-remove-promos-and-google-fonts-permission.md) |
| What was done when? | [CHANGELOG.md](CHANGELOG.md), older: [progress-log.md](progress-log.md) |

## Older notes, kept as history

`context/project-overview.md` describes 2.0.2 and is out of date (it mentions Pro blocks and constants that are gone). `decisions/` (ADR-001 to 003) still applies. `investigations/` and `prompts/` record the work of 2026-06-22.

## Conventions

- Dates are written YYYY-MM-DD.
- The source code wins over these documents. If they disagree, fix the document.
- Mark what was not checked as unverified. Never overwrite old test results.
- `regression/` and `baseline/` are for development only and are not shipped.
