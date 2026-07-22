# ADR-001 — Rename the block-category title to remove "section"

- **Date:** 2026-06-22
- **Status:** Accepted & implemented
- **File changed:** `includes/rootPlugin/BlockCategory.php`

## Context

All plugin blocks share the block category `slug: team-section`. The category was
registered with `title: "Team Section"`. The Gutenberg inserter includes the
category **title** in every block's searchable text, so searching "Team Section"
matched all blocks in the category (see investigation
`2026-06-22-inserter-search-and-block-registration.md`).

## Decision

Change the registered category **title** from `"Team Section"` to `"Team Blocks"`.
The slug stays `team-section` (no migration; block `category` values unchanged).

## Why this option

- One-line, PHP-only change; **no rebuild** of JS bundles required.
- Removes the only element supplying the word "section" to unrelated blocks.
- Non-breaking: slug, block names, and saved content are untouched. Only the
  inserter category heading label changes.

## Alternatives rejected

- **Editing each block's keywords** — wouldn't help; the category title is the
  shared culprit, and keywords aren't where "section" was coming from.
- **Splitting blocks into multiple categories** — defeats the grouped UX.
- **Renaming block slugs** — breaking for existing content; unnecessary for the
  reported problem.

## Constraints for future edits

- The category title may be renamed to anything, but it MUST NOT contain the
  substring **"section"** (substring match, case-insensitive), or Issue 1
  returns. A code comment in `BlockCategory.php` records this.

## Known residual

"Team Section With Hover Effect" (`tsb/team-section-hover-effect-pro`) still
matches "team section" because its own name/title/description contain those
words. Removing it is a breaking block rename — out of scope for this ADR.
