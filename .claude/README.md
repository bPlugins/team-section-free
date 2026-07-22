# Team Section — Project Context (.claude)

This folder is the persistent knowledge base for the **Team Section** WordPress
block plugin. It exists so any future session (human or AI) can resume work with
full context — no re-investigation required.

## How this folder is organized

| Path | Purpose |
|------|---------|
| `context/project-overview.md` | Architecture, file map, block registration model, premium/free gating. |
| `investigations/` | Detailed, dated root-cause investigations. One file per problem. |
| `decisions/` | Architectural Decision Records (ADRs) — what we changed and why. |
| `progress-log.md` | Chronological log of every task, finding, and change. |
| `prompts/` | Verbatim user prompts that drove each work session. |

## Conventions

- **Dates** are absolute (`YYYY-MM-DD`), never relative.
- Each investigation file is self-contained: symptom → evidence → root cause → fix → verification.
- When you change code, add an entry to `progress-log.md` AND update/append the relevant investigation/ADR.
- Link related notes with relative markdown links.

## Current state (last updated 2026-06-22)

- **Issue 1 (inserter search shows wrong blocks)** — ROOT-CAUSED & FIXED.
  See [investigations/2026-06-22-inserter-search-and-block-registration.md](investigations/2026-06-22-inserter-search-and-block-registration.md)
  and [decisions/ADR-001-rename-block-category-title.md](decisions/ADR-001-rename-block-category-title.md).
- **Issue 2 ("Error registering block. Try reloading the page.")** — ROOT-CAUSED & FIXED.
  It is a WordPress **Block Directory** inline-install error, not a plugin
  activation error. Hardened the primary free block (`tsb/team`) so it registers
  cleanly when re-injected by the directory's `loadAssets()`: dropped the unused
  `wp-api` editorScript handle and made the `tsmbpipecheck` global idempotent.
  Non-breaking, no rebuild. See ADR-002 and the investigation's "Issue 2" section.
