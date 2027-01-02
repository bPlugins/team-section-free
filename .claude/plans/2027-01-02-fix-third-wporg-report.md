# Plan: third WordPress.org report (31 Dec 2026, commit 74e2691)

Source: https://claude.ai/artifact/5Rhvhfzk4HeWDGziyvA6dH (20 cards: 10 rules, 10 bugs).

**Limits set by the owner:** old pages, the editor and the menu stay exactly as they are; the version stays 3.0.3; no SVN.
Where the report's own patch breaks a limit, a compatible fix is used instead.

Base: 74e2691 with bpl-tools v3.1.2. The uncommitted move to bpl-tools 3.2.1 in the working folder is not part of this work.

| Card | Root cause | Fix | Report's patch used? |
|---|---|---|---|
| SEC-5 | Post type `tsb` has `show_in_rest` and no read check | Own REST controller: reading needs `edit_pages` | Yes |
| Hidden contact data | Visibility is applied in the browser only | Leave out CC/BCC and fields that are off everywhere, on the server | Yes, device keys checked by name |
| Second copy | 3.0.2 and Pro step aside only when `ts_fs()` exists | Empty `ts_fs()` object | Yes |
| TRL-7 text formats | `sanitizeHTML` removes `<s>`, `<code>`, `<mark>`… with their words | Show them only for texts edited from now on (`shownFormats` on the member) | No: it would change old pages |
| TRL-7 colours, shadows | The colour check knows only old formats | Accept new formats only after a colour is chosen from now on (`modernColors`, no default) | No: it would change old pages |
| TRL-7 fields without effect | Group, Tags, CC, BCC, second image help | Not changed: hiding or renaming a control changes the editor | No |
| STD-4 | Plain strings | `__()`, steps cleaned before they are printed as HTML | Yes, the empty panel title stays empty |
| STD-7 | Three editor-wide rules of bpl-tools; class names; `fontAwesome` handle | Rules limited to our blocks; prefixed names beside the old ones; handle registered last | Yes, plus the limited rules |
| STD-8 | `tsb-` names new in 3.0.3 | `tsbk` | Yes |
| LIB-1 | Font Awesome 6.5.2 | 6.7.2, with the 6.5.2 drawing of every icon that was redrawn | No patch in the report |
| LIB-4 | Styles of Pro themes, crown drawing | Removed | Yes |
| RDM-1 | Untrue texts | Readme and dashboard texts. Theme names in the editor stay; the readme explains them | Partly |
| RDM-6 | Two plugin names | Header gets the readme name | Yes |
| RDM-5 | Changed SVN tags | Ignored (SVN) | – |
| Shortcode in a text | `do_shortcode` runs over the block data | Simple shortcodes still run; one that would break the block stays text | Partly: hiding all would change old pages |
| Late script, broken member | Waits for an event that is over; no check of the list | Start at once when the page is ready; skip empty entries | Yes, only entries that crashed are skipped |
| False "Saved" | The answer is not awaited | Wait for it | Yes |
| Active theme resets | No check | Do nothing | Yes |
| Menu names in the help | Help differs from the menu | The help changes, **not the menu** | No |
| Align "none" | Not in the list | Allowed again | Yes |
| Comment sign in a style | Removed once only | Value ignored | Yes |
| Smaller points | – | Only what no old page shows: names for social links, font name that is no text, missing Demos icon | – |

## Tests

Before = 3.0.3 (74e2691). Pages at 1440, 900, 390px: pixels, HTML, computed styles. Editor: pictures of canvas and sidebar,
saved content. Dashboard, menu, lifecycle, security, real Pro (copy), WordPress 6.5 with PHP 7.4, and a check for each card.
