# Progress Log

Chronological log of work. Newest first.

---

## 2026-12-28 — Full exploration, documentation and old-user baseline

**Prompt:** explore the whole project, document it in `.claude`, establish an old-user baseline, no code changes.

**Done:** documentation set indexed in [README.md](README.md); regression tools in `regression/`; baseline of 3.0.2 in
`baseline/2026-12-28-v3.0.2/`. From here on, work is logged in [CHANGELOG.md](CHANGELOG.md).

---

## 2026-11-10 — Integrate Team Builder block (`tsb/team-members`)

**Done:** added Team Builder as an independent block following the team-section pattern — see
[ADR-003](decisions/ADR-003-integrate-team-builder-block.md) for files, choices and verification.

**Modified existing files (minimal):** `includes/plugin.php` (require loader), `includes/rootPlugin/Init.php`
(register `team-builder`), `src/admin/utils/blocks.js` (Blocks toggle entry). Team Section code untouched.

**Verified:** build 0 errors; Team Section build output byte-identical; 30/30 browser checks; pixel-identical UI
vs the standalone plugin (one bpl popover ~1px residual, pre-existing — see ADR-003).

---

## 2026-06-22 — Inserter search + "Error registering block" investigation

**Prompt:** see `prompts/2026-06-22-search-and-registration.md`.

**Done:**
- Mapped plugin architecture (see `context/project-overview.md`).
- Root-caused **Issue 1** (Orbit Team appears for "Team Section" search):
  shared block-category **title** "Team Section" is part of inserter search text;
  it supplied the word "section" to every block. Verified against installed
  `wp-includes/js/dist/block-editor.js` (`getItemSearchRank`, `searchBlockItems`).
- **Fixed Issue 1:** `BlockCategory.php` category title "Team Section" → "Team Blocks"
  (ADR-001). PHP-only, no rebuild.
- Root-caused **Issue 2** ("Error registering block. Try reloading the page."):
  string lives only in `wp-includes/js/dist/block-directory.js:488–490`; it is the
  Block Directory **inline-install** verification failing — not a plugin/PHP error.
  Most-likely causes: multi-block plugin (directory expects single block) +
  Pro blocks' `editorScript: file:../index.js` (out-of-folder) + free block's
  `editorScript` carrying a `"wp-api"` array entry. Recommendations recorded; no
  breaking change applied.

**Verification status:**
- Issue 1 fix is logically verified against the core search algorithm. Manual
  editor check still recommended: open inserter, search "Team Section", confirm
  only "Team Section" (and the hover-effect variant) appear.

**Open / follow-ups:**
- Decide whether to exclude "Team Section With Hover Effect" (breaking rename).

---

## 2026-06-22 (later) — Fix Issue 2 "Error registering block" (ADR-002)

**Prompt:** follow-up asking to actually fix the Block Directory registration
failure, non-breaking, with backward-compat/migration if any rename needed.

**Root cause confirmed:** the error is core `block-directory.js`'s inline-install
verification (`installBlockType` → `loadAssets()` → `getBlockTypes().some(name)`).
The plugin's primary free block `tsb/team` had two fragilities that could stop it
registering when re-injected by `loadAssets()`:
1. an unused `"wp-api"` legacy handle in its `editorScript` array, and
2. a bare `const tsmbpipecheck` global (read bare in `Edit.js`/`view.js`) that can
   throw ReferenceError/redeclaration SyntaxError in the re-injection flow.

**Done (non-breaking, no rebuild):**
- `src/blocks/team-section/block.json` + `build/blocks/team-section/block.json`:
  `editorScript` → `"file:./index.js"` (dropped `wp-api`; verified unused in src).
- `includes/rootPlugin/Enqueue.php`: `const tsmbpipecheck` → `window.tsmbpipecheck`
  (idempotent, always defined) for both editor and view inline scripts.

**Backward compatibility:** no block renames, no namespace change, no attribute
change → existing saved content/pages render identically; no migration/deprecation
needed. `index.asset.php` deps untouched.

**Deliberately NOT changed (safest option):** Pro blocks' shared
`file:../index.js` bundle (irrelevant on free install; reworking it is
architectural/regression-risky) and the multi-block structure (directory listing
concern, not a runtime code bug).

**Verification status:** static analysis complete. Manual editor check
recommended: install from inserter "Available to install" → no error + block
inserts; open an existing page using the block → renders unchanged.
