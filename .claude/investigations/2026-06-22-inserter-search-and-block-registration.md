# Investigation — Inserter search + "Error registering block"

- **Date:** 2026-06-22
- **Reporter:** shihab@bplugins.com
- **Status:** Issue 1 fixed (ADR-001); Issue 2 fixed (ADR-002)

## Reported symptoms

1. Searching **"Team Section"** in the WP block inserter returns the **Orbit Team**
   block (and other plugin blocks), not just the Team Section block.
2. After installing the plugin, the editor shows:
   **"Error registering block. Try reloading the page."**

---

## Issue 1 — Orbit Team appears when searching "Team Section"

### Root cause (confirmed against installed WP core)

The Gutenberg inserter's search ranking
(`wp-includes/js/dist/block-editor.js`, function `getItemSearchRank`, ~line 15580)
builds each block's searchable text by joining:

```
[ name, title, description, ...keywords, category, collection ].join(" ")
```

where `category` is the **category TITLE** — resolved via
`getCategory: (item) => categories.find(({slug}) => slug === item.category)?.title`
(block-editor.js:15564).

For a multi-word query, a block is included only if **every** search word is a
substring of some word in that combined text (`removeMatchingTerms`,
block-editor.js:15551 — uses `.includes`, i.e. substring, not whole-word).

Search **"Team Section"** → words `["team", "section"]`.

Every block in this plugin declares `"category": "team-section"`, and that
category's registered title was **"Team Section"** (`BlockCategory.php`). So for
*every* block:
- `"team"` → matched (in its own title, e.g. "Orbit Team").
- `"section"` → matched **via the shared category title "Team Section"**.

→ both words match → **all 9 blocks rank > 0 and appear.** The category title was
the single element supplying the word "section" to blocks that otherwise have
nothing to do with "section". That is why Orbit Team showed up.

### This is NOT caused by

- keywords (Orbit Team's keyword is just "Orbit Team"),
- namespace conflict (names are distinct: `tsb/team` vs `tsb/orbit-team-pro`),
- build files / script dependencies / editor asset loading,
- the block descriptions (none of the Pro descriptions contain "section").

It is purely the **shared block-category title** being part of search text.

### The fix (applied)

`includes/rootPlugin/BlockCategory.php`: category title
`"Team Section"` → `"Team Blocks"` (any label WITHOUT the substring "section").
PHP-only, no rebuild needed. See [ADR-001](../decisions/ADR-001-rename-block-category-title.md).

### Result after fix — who matches "team section" now

"team" still matches all blocks; "section" now only matches a block whose own
name/title/description contains it:

| Block | Still appears for "team section"? | Why |
|-------|-----------------------------------|-----|
| `tsb/team` — **Team Section** | ✅ yes (wanted) | title "Team Section" contains "section" |
| `tsb/team-section-hover-effect-pro` — Team Section With Hover Effect | ⚠️ yes | its NAME, TITLE and DESCRIPTION literally contain "team section" |
| `tsb/orbit-team-pro` — Orbit Team | ❌ no (fixed) | nothing contains "section" |
| our-team-cards / team-card-flip / team-card-glass-effect / team-profile / interactive-team-profiles | ❌ no (fixed) | nothing contains "section" |
| `tsb/team-section-selector` (parent) | ❌ no | `"inserter": false` |

So the fix removes **6 of the 7** spurious results. The remaining one,
"Team Section With Hover Effect", still matches because the words "team section"
are genuinely in its own name/title/description.

### Optional: also exclude "Team Section With Hover Effect"

The inserter matches a block's **registered name** too
(`tsb/team-section-hover-effect-pro` → tokenizes to `team, section, hover, ...`),
so editing only its title/description will NOT remove it — the name alone keeps
matching "section". To fully exclude it you must rename the block, which is a
**breaking change** for any existing content using it and requires a block
`deprecated`/migration path. Options, in order of safety:
1. **Leave it** — arguably correct (it *is* a Team Section variant). (default)
2. Change its **title** to drop "Section" (e.g. "Team Hover Cards") and rewrite
   its description — cosmetic; will NOT stop it matching because of the name.
3. Rename the block `tsb/team-section-hover-effect-pro` →
   `tsb/team-hover-effect-pro` WITH a `deprecated` block migration. Breaking;
   do only with explicit product sign-off.

---

## Issue 2 — "Error registering block. Try reloading the page."

### Root cause (confirmed)

This exact string exists in WordPress core **only** in
`wp-includes/js/dist/block-directory.js` (lines 488–490):

```js
const registeredBlocks = registry.select(blocksStore).getBlockTypes();
if (!registeredBlocks.some((i) => i.name === name)) {
  throw new Error(__("Error registering block. Try reloading the page."));
}
```

It is thrown by `@wordpress/block-directory`'s **inline install** flow
(`installBlockType`). This runs when a user installs a block straight from the
inserter's **"Available to install"** (Block Directory) results — i.e. the same
"Team Section" search surface as Issue 1. After WP downloads + activates the
plugin and loads the block's editor assets, it verifies that a block whose
`name` matches the directory entry is now registered. If none is, it throws.

So this is **not** a plugin-activation/PHP error and **not** in our codebase
(grep of the whole plugin finds the string nowhere). It is the Block Directory
saying: "I installed your plugin but the expected block never registered itself
in the editor."

### Why it fails for THIS plugin (most-likely, ordered)

1. **The Block Directory only supports single-block plugins.** This plugin
   registers up to 9 blocks in one category. The directory indexes/expects ONE
   primary block name; a multi-block plugin reliably trips the post-install
   "is the expected block registered?" check.
2. **Pro blocks' `editorScript` points outside their own folder**
   (`"file:../index.js"` → the shared `build/blocks/index.js`). The Block
   Directory's per-block dynamic asset loader (and WP.org's block validator)
   expect each block's editor script to live **inside that block's directory**.
   A `../` reference means the indexed block's editor script may not load/run in
   the inline-install context, so its `registerBlockType` never fires → the
   verification fails.
3. The free block's `editorScript` is `["file:./index.js", "wp-api"]`. The extra
   `wp-api` dependency is unusual; if it fails to resolve in the dynamic
   install context it can prevent `index.js` from executing (so `tsb/team` never
   registers). Worth removing/replacing with a proper declared dependency.

> Certainty note: that the error is the Block Directory inline-install check is
> **confirmed**. The precise reason the post-install check fails depends on what
> api.wordpress.org indexed as the plugin's primary block name, which can't be
> read from the local repo — items 1–3 are the actionable, high-probability
> causes.

### Fix applied for Issue 2 (2026-06-22) — see ADR-002

Hardened the primary free block (`tsb/team`) so it registers cleanly through the
Block Directory's `loadAssets()` re-injection:
1. `editorScript` `["file:./index.js","wp-api"]` → `"file:./index.js"` (the
   `wp-api` legacy handle is unused; removing it makes the editor script
   self-contained — deps still come from `index.asset.php`). Changed in both
   `src/` and `build/` `block.json`.
2. `Enqueue.php`: inline `const tsmbpipecheck = …` → `window.tsmbpipecheck = …`
   so the global is always defined and idempotent (no ReferenceError on bare
   read, no redeclaration SyntaxError on re-injection). `Edit` therefore always
   mounts and `registerBlockType('tsb/team')` runs.

No block renames/attribute changes → fully backward compatible; no rebuild
needed. Full rationale, risks, and backward-compat analysis in
[ADR-002](../decisions/ADR-002-fix-block-directory-registration.md).

### Further recommendations (not required for the fix)

- Treat the Block Directory inline-install path as unsupported for this
  multi-block plugin, OR restructure so the **free** block is fully
  self-contained and is the single indexed block:
  - Keep `tsb/team`'s `editorScript` inside its own folder (it already is:
    `file:./index.js`) and **drop the `"wp-api"` array entry** (declare real
    deps through the generated `*.asset.php` instead).
  - Avoid `file:../index.js` parent-dir references for any block that WP.org
    might index; give each block an editor script within its own directory.
    (Trade-off: this breaks the current single-shared-bundle architecture in
    `Init.php`/`src/blocks/index.js`; needs a build + registration rework — do
    deliberately, not as a drive-by.)
- Users installing via **upload-zip + Activate** do NOT hit this code path; the
  error is specific to inline Block Directory installs.

---

## How the two issues connect

Both are triggered by the same action: typing **"Team Section"** in the inserter.
- The shared **category title** made all installed plugin blocks match (Issue 1).
- The inserter simultaneously queries the **Block Directory**, offering the
  published plugin for inline install; doing so triggers the registration
  verification error (Issue 2).

## Evidence / files inspected

- `includes/rootPlugin/BlockCategory.php` — category slug/title.
- `includes/rootPlugin/Init.php` — `tsb_register_blocks()` model.
- `includes/rootPlugin/Enqueue.php` — asset enqueue + `TSB_BLOCK_DATA`.
- `src/blocks/index.js`, `src/blocks/*/index.js` — JS registration.
- `build/blocks/*/block.json` — registered names/titles/categories.
- `wp-includes/js/dist/block-editor.js:15545–15625` — search ranking algorithm.
- `wp-includes/js/dist/block-directory.js:486–490` — the error string source.
