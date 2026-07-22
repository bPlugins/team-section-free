# Prompt — 2026-06-22

**User:** shihab@bplugins.com

> Overall, everything is working correctly. However, when searching for "Team
> Section" from the WordPress site/page editor, the Orbit Team block also appears
> in the search results.
>
> Additionally, when installing the plugin, it shows the following error:
> "Error registering block. Try reloading the page."
>
> I want the search results for "Team Section" to display only the Team Section
> block and not any other blocks.
>
> Please investigate this issue in detail and explain the root cause, including:
> 1. Why the Orbit Team block appears when searching for "Team Section".
> 2. Why the "Error registering block. Try reloading the page." message appears after installation.
> 3. Whether the issue is related to block registration, block.json configuration,
>    keywords, namespace conflicts, build files, script dependencies, or editor asset loading.
> 4. What needs to be changed so that only Team Section blocks appear in search results.
> 5. Any potential WordPress block registration or plugin architecture issues that could cause this behavior.
>
> Also, create a `.claude` folder and persist all project-related context there.
> Store all prompts, research findings, implementation notes, debugging steps,
> architectural decisions, and progress logs so future sessions can continue from
> the same state without losing context.

**Outcome:** see `../investigations/2026-06-22-inserter-search-and-block-registration.md`.
