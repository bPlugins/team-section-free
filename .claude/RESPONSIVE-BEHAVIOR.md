# Responsive behaviour

The two blocks use **different breakpoints**. Do not unify them: existing layouts would shift.

## Team Section (`src/blocks/team-section/style.scss`, bpl-tools `utils/data.js`)

| Width | Columns class | Font sizes |
|---|---|---|
| 1025px and up | `columns-N` | `fontSize.desktop` |
| up to 1024px | `columns-tablet-N` | `fontSize.tablet`, else desktop |
| up to 640px | `columns-mobile-N` | `fontSize.mobile`, else tablet, else desktop |

- Defaults: 3 / 2 / 1 columns.
- Only columns and font sizes are per device. Padding, margins, gaps, photo width and icon size are the same everywhere.
- A theme preset stores one number as font size, so every device then gets that size.
- Horizontal layout keeps photo and text side by side on phones too (photo at most 38%).
- The column classes `.columns-1` … `.columns-12`, `.columns-tablet-*` and `.columns-mobile-*` are **global**, not scoped to the block, and can affect other elements with those names.

## Team Builder (`styles/_base.scss`, `css.js`)

| Device | Width | Default columns |
|---|---|---|
| Desktop | 1025px and up | 4 |
| Tablet | 768–1024px | 3 |
| Mobile landscape (`mobilePortrait` in code) | 576–767px | 2 |
| Mobile | up to 575px | 1 |

- Columns, field visibility and font sizes are per device. The typography control offers three devices; `fontSize.mobilePortrait` (or the older `mobile_landscape`) still renders when saved.
- Table, horizontal and flip themes also adapt to the width of their container, not only the screen, using container queries.
- On touch screens (`hover: none`) hover-only content appears without hovering or on tap.

## Recorded widths

Regression captures use 1440, 900 and 390px. That gives desktop, tablet and mobile in both blocks. The 576–767px range of Team Builder and the 641–767px range, where the blocks disagree, are **not** covered by the stored baseline.
