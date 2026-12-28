# Development rules

**Old users must not experience unexpected changes.** This comes before new features, cleaner code and modern tools. These rules were set by the project owner on 2026-12-28 and apply to every change, fix, feature, optimisation, redesign or refactor.

## Before changing code

1. Read [CURRENT-STATE.md](CURRENT-STATE.md), [OLD-USER-BASELINE.md](OLD-USER-BASELINE.md) and the documents for the area.
2. Read the current source. If it disagrees with these documents, the source is right: fix the document.
3. List the files, functions, attributes and components the change can affect.
4. Decide whether blocks already saved in users' databases are affected. Remember that nothing is saved as HTML, so script, style and default changes reach every old page at once.
5. Write the regression plan: which fixtures, which widths, what should differ and what must not.
6. If old users could be affected, stop. Explain the risk to the owner and propose a compatible way first.

## While changing code

- Keep every feature, attribute, default, class name, control and design as it is unless the request says otherwise.
- Never rename, remove or retype an attribute; never change a default.
- New attributes need a default that gives exactly today's result.
- No refactoring that the task does not need.
- Do not edit `../bpl-tools` without explicit permission.
- Do not change the version, commit, push, tag or release unless asked.
- Do not edit `build/` by hand.

## Places that must change together

| If you change | Also change |
|---|---|
| Theme presets in `General.js` | The same presets in `Settings.js` |
| `addMember` in `General.js` | `addMember` in `Settings.js` |
| Markup in team-section `Edit.js` | `view.js` |
| Link or visibility logic in `model.js` | `utils/logic.js` |
| Anything in team-builder `block.json` | Rebuild, so `view.js` has the same defaults |

## After changing code

Run the steps in [REGRESSION-TESTING.md](REGRESSION-TESTING.md): old saved blocks, layouts, front end, editor, attributes, 1440 / 900 / 390px, interactions, free and Pro data, the new feature, PHP and JavaScript errors, lint and build. Compare screenshots before and after.

Do not say old users are safe unless these tests ran. Say what was not tested.

## Then update the documents

`CURRENT-STATE.md`, the document of the feature, `CHANGELOG.md`, and a new dated entry in `REGRESSION-TESTING.md` (never overwrite older entries). Change `OLD-USER-BASELINE.md` only when the owner accepted a visible change. Do not describe uncommitted work as released.

## Report to the owner

What changed, which files, why, which old-user behaviour was tested, before and after results, visible differences, remaining risks, whether the baseline is preserved, whether the documents were updated.
