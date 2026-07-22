# ADR-002 — Fix "Error registering block" on Block Directory inline install

- **Date:** 2026-06-22
- **Status:** Accepted & implemented
- **Related:** [Investigation](../investigations/2026-06-22-inserter-search-and-block-registration.md) · [ADR-001](ADR-001-rename-block-category-title.md)

## Context

The string **"Error registering block. Try reloading the page."** is thrown ONLY
by WordPress core `wp-includes/js/dist/block-directory.js` (line 488), inside
`@wordpress/block-directory`'s `installBlockType()` — the flow that runs when a
user installs a block straight from the inserter's "Available to install"
results. After install + activate, core does:

```js
await loadAssets();                 // re-fetch the editor page, inject NEW <script>/<link> by id
const registered = registry.select(blocksStore).getBlockTypes();
if (!registered.some((i) => i.name === name))   // expected name comes from api.wordpress.org index
    throw new Error(__("Error registering block. Try reloading the page."));
```

`loadAssets()` re-fetches the current editor URL, parses its HTML, and injects any
script/style whose `id` is not already in the DOM. So the freshly-activated
plugin's **primary free block** must (a) be enqueued on that page and (b) execute
its `registerBlockType` cleanly when injected. If anything in that script chain
throws, the block never registers and the check fails.

The plugin's only block that registers on a plain (free, unlicensed) WP.org
activation is **`tsb/team`** (plus the `inserter:false` selector). So `tsb/team`
is what must register flawlessly through `loadAssets()`.

### Two concrete fragilities found in the `tsb/team` editor-script chain

1. **`editorScript: ["file:./index.js", "wp-api"]`** — `wp-api` (the legacy
   Backbone REST client) was appended as an extra script handle. The block's JS
   never uses `wp.api` (verified by grep across `src/`). It is dead weight that
   forces `loadAssets()` to also locate, inject, and re-run `wp-api` + its own
   dependency chain (backbone/underscore/wp-api-request + the `wpApiSettings`
   localization) in the right order. Any hiccup there can break execution of
   `index.js`, so `registerBlockType('tsb/team')` never runs.

2. **`const tsmbpipecheck = …`** inline script (Enqueue.php) attached `before`
   the editor/view handles. The bundles read `tsmbpipecheck` as a **bare global**
   (`Edit.js:52`, `view.js:19`). A bare top-level `const`:
   - throws **ReferenceError** on a bare read if the bundle ever runs without the
     inline having declared it (ordering/injection edge cases in `loadAssets()`),
     crashing `Edit` and aborting registration; and
   - throws a **redeclaration SyntaxError** if the same inline is printed/injected
     twice (it is added to two handles, and `loadAssets()` re-injects scripts).

## Decision

Two minimal, non-breaking changes that make `tsb/team`'s editor registration
self-contained and crash-proof:

1. **Drop the unused `wp-api` handle.** `editorScript` is now just
   `"file:./index.js"` in both `src/blocks/team-section/block.json` and the
   shipped `build/blocks/team-section/block.json`. Real dependencies are still
   declared automatically via `build/blocks/team-section/index.asset.php`
   (react, wp-blocks, wp-block-editor, wp-components, wp-data, wp-element, …),
   which is untouched.

2. **Make the global definition idempotent & always-defined.** In
   `includes/rootPlugin/Enqueue.php`, the inline went from
   `const tsmbpipecheck = …;` to `window.tsmbpipecheck = …;`. Bare reads of
   `tsmbpipecheck` resolve to `window.tsmbpipecheck`, which is now always defined
   (even when the value is `false`) and can be assigned any number of times
   without error.

## Files changed

| File | Change |
|------|--------|
| `src/blocks/team-section/block.json` | `editorScript` array `["file:./index.js","wp-api"]` → `"file:./index.js"` |
| `build/blocks/team-section/block.json` | same (this is the file actually read by `register_block_type`) |
| `includes/rootPlugin/Enqueue.php` | `const tsmbpipecheck` → `window.tsmbpipecheck` (editor + view inline) |

No rebuild required: `block.json` is read directly by PHP, and the
`.asset.php` dependency list is unchanged. (Source `block.json` is also updated so
the next `wp-scripts` build stays in sync.)

## Why this fixes the registration

- `tsb/team`'s editor script is now a single, self-contained handle whose
  dependencies all come from `index.asset.php`. When `loadAssets()` injects it
  after install, there is no extra legacy `wp-api` chain to reconstruct, so
  `index.js` runs and calls `registerBlockType('tsb/team', …)` → the post-install
  `getBlockTypes().some(name === 'tsb/team')` check passes.
- `window.tsmbpipecheck` is always defined, so `Edit` never throws a
  ReferenceError and re-injection never throws a redeclaration SyntaxError — the
  block component mounts and the type registers.

## Backward compatibility (explicitly preserved)

- **No block renamed**, no namespace change: `tsb/team` and all `*-pro` names are
  unchanged → existing pages/posts and saved block markup load identically.
- **No attributes changed** → no content migration / no `deprecated` needed.
- `wp-api` removal is safe because nothing references `wp.api`; if any future
  code needs it, declare it as a real dependency or enqueue it on its own handle.
- `window.tsmbpipecheck` is read-compatible with the previous `const`
  (bare `tsmbpipecheck` reads still work); premium/free behavior is unchanged.
- Normal install paths (upload-zip + Activate, auto-update) are unaffected and
  keep working exactly as before.

## Scope / what was deliberately NOT changed (safest option — req. #11)

- **Pro blocks' shared bundle (`editorScript: file:../index.js`)** was left as-is.
  On a free WP.org install the Pro blocks are not registered and the shared
  `tsb-pro-blocks` bundle is not enqueued, so it plays **no part** in the
  free-install Block Directory error. Reworking it into per-block self-contained
  bundles would be an architectural change (build + `Init.php` registration
  rewrite) with real regression risk — out of scope for a non-breaking fix.
- **Multi-block nature of the plugin.** The WordPress.org Block Directory targets
  single-block plugins; the verified `name` it checks comes from api.wordpress.org's
  index, not our PHP. Our fix guarantees the primary free block (`tsb/team`)
  registers cleanly, which is the block the directory keys on for the
  "team-section" plugin. If WP.org ever indexes a different/premium block name,
  that is a directory-listing/submission concern, not a runtime code bug, and
  would be addressed at submission time — without breaking changes here.

## Risks considered

- *Risk:* something actually relied on `wp-api`. → Mitigated: grep of `src/`
  shows zero `wp.api`/`wp-api` usage; deps remain in `index.asset.php`.
- *Risk:* `window.tsmbpipecheck` not visible to the bundle's bare reference. →
  In a classic `<script>` (non-module) context a bare free identifier resolves to
  the global object property, so `window.tsmbpipecheck` is read as `tsmbpipecheck`.
- *Risk:* hidden behavioral change for premium detection. → Value and semantics
  are identical; only the declaration form changed.

## Verification

- Static: confirmed against core `block-directory.js` (install flow) and
  `block-editor.js`. Confirmed `wp-api` unused; confirmed `tsmbpipecheck` read as
  bare global.
- Manual (recommended): on a clean site without the plugin, search the term in
  the inserter, click install from "Available to install", confirm no error and
  the block inserts; then load an existing page using the old block and confirm
  it renders unchanged.
