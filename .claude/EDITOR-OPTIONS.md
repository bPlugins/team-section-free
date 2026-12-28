# Editor options

Every control in both blocks, from the source at v3.0.2. "Saved" is always yes: each control writes a block attribute, which is stored in the post when it differs from the default. Attribute defaults are in [BLOCK-ATTRIBUTES.md](BLOCK-ATTRIBUTES.md); the default column here is what a new block shows.

# Team Section (`tsb/team`)

Files are under `src/blocks/team-section/Components/Backend/`. The sidebar has two tabs. All panels are hidden when `theme` is not `default` or `theme1`–`theme4`, so a block saved with a Pro theme shows an empty canvas and no panels; the toolbar theme buttons still work.

## Toolbar (`Settings/Settings.js`)

| Control | Does | Attribute |
|---|---|---|
| Block alignment (core) | None, wide, full | `align` (default wide) |
| Add New Member | Appends "John Smith / Manager", copying colours and borders from the first member | `members` |
| Text alignment | Left, center, right | `textAlign` |
| Theme buttons (`panel/BlockPreview.js`) | Default, Theme-1 … Theme-4; applies the preset below | several |

## General tab (`General/General.js`)

### Panel "Add or Remove Members" (for the member selected on the canvas)

| Option | Default | Values | Key in `members[i]` → page |
|---|---|---|---|
| Background | `#0000` (transparent) | Solid, gradient, image (position, attachment, repeat, size, overlay) | `background` → card background |
| Border | radius 3px | Width, style, colour, side, radius | `border` → card border |
| Shadow | none | One or more: horizontal, vertical, blur, spread, colour, inset; add, duplicate, remove | `shadow` → card `box-shadow` |
| Photo | empty | Media library or URL | `photo.id/url` → `img.memberPhoto` |
| Image data | empty | Alt and title text (`ChangeImageData`) | `photo.alt` → `alt`. `photo.title` is saved but not printed |
| Photo Border | radius 50% | As Border | `photoBorder` → photo border |
| Name Color | #333 | Colour | `nameColor` |
| Designation/Title Color | #333 | Colour | `titleColor` |
| Separator | 20%, 3px, solid, #777 | Width, height, style, colour | `separator` |
| Bio Color | #333 | Colour | `bioColor` |
| Social Icon Colors | shown as #fff on the library's primary colour | Text colour; solid or gradient background | `socialIconColors` → `li a` |
| Remove | – | Only with 2 or more members | removes the member |
| Duplicate | – | – | inserts a copy |
| Add New Member | – | – | as in the toolbar |

### Panel "Layout"

| Option | Default | Values | Attribute |
|---|---|---|---|
| Columns (per device) | 3 / 2 / 1 | 1–6 | `columns.desktop/tablet/mobile` |
| Column Gap | 30px | px, %, em | `columnGap` |
| Row Gap | 30px | px, %, em | `rowGap` |
| Layout | Vertical | Vertical, Horizontal | `layout` |
| Theme | Default | Default, Theme 1–4 | `theme` |

**Choosing a layout also changes other settings.** Vertical: columns 3 (desktop) and 2 (tablet), text centred, vertical padding 50px. Horizontal: columns 2 and 1, text left, vertical padding 30px.

**Choosing a theme overwrites these settings.** The preset is written once; it is not a live style. The same table exists twice, in `General/General.js` and `Settings/Settings.js`; change both or neither.

| | Default | Theme 1 | Theme 2 | Theme 3 | Theme 4 |
|---|---|---|---|---|---|
| Padding (vertical / horizontal) | 50 / 20px | 50 / 20px | 50 / 20px | 50 / 20px | 15 / 15px |
| Photo width | 170px | 190px | 190px | 170px | 100% |
| Name size, case | 20, none | 20, none | 20, none | 24, none | 20, uppercase |
| Title size, case | 16, none | 14, uppercase | 14, uppercase | 18, none | 15, none |
| Separator | on | on | on | off | off |
| Bio | on | on | off | off | off |
| Social size | 22px | 22px | 22px | 28px | 22px |

All five also reset columns to 3/2/1 and both gaps to 30px. Font sizes become one plain number, so per-device sizes are lost.

### Panel "Elements"

| Option | Default | Attribute |
|---|---|---|
| Show Title | on | `isTitle` |
| Show Separator | on | `isSep` |
| Show Bio | on | `isBio` |
| Show Social | on | `isSocial` |
| Open Link in New Tab | off | `isLinkNewTab` |

## Style tab (`Style/Style.js`)

| Panel | Option | Default | Values | Attribute |
|---|---|---|---|---|
| Member | Text Align | center | left, center, right | `textAlign` |
| Member | Padding | 50px / 20px | Two or four sides | `padding` |
| Member Photo | Width | 170px | px, %, em | `photoWidth` |
| Member Photo | Margin | bottom 20px | Two or four sides; ignored in horizontal layout | `photoMargin` |
| Member Name | Typography | 20 / 18 / 16px, 600 | Typography control | `nameTypo` |
| Member Name | Margin | bottom 10px | Two or four sides | `nameMargin` |
| Designation/Title (if Show Title) | Typography, Margin | 16px; bottom 10px | same | `titleTypo`, `titleMargin` |
| Separator (if Show Separator) | Margin | bottom 15px | same | `sepMargin` |
| Member Bio (if Show Bio) | Typography, Margin | 15px; bottom 15px | same | `bioTypo`, `bioMargin` |
| Member Social (if Show Social) | Icon Size | 22px | px, %, em | `socialSize` |
| Member Social | Icon Margin | 10px / 10px | Two or four sides | `socialIconMargin` |

The Typography control (bpl-tools) offers: font family (with a "Load Google Font" switch, replaced by a note while "Load Google Fonts" is off on the dashboard), weight or variant, size per device, style, transform, decoration, line height, letter spacing.

## On the canvas (`Edit.js`)

- Name, title and bio are edited in place as rich text.
- Clicking the photo placeholder opens the media picker.
- Clicking a social icon opens its form: link, icon picker, "Remove this link". "Add new social" adds one.
- The link field cleans the URL while typing, so a partly typed address can change under the cursor.
- With no members the canvas says "Please add a member first!".
- Inside a `tsb` post a box shows the shortcode to copy.

# Team Builder (`tsb/team-members`)

Files are under `src/blocks/team-builder/Components/Backend/`. Four tabs: General, Query, Pagination, Style. **Query and Pagination contain only Pro advertising cards**, no settings.

## Toolbar (`Settings/Settings.js`)

Block alignment (`align`), content alignment left/center/right (`alignment`, default center), theme picker (`theme`).

## General tab (`Settings/Tabs/Layout.js`)

| Panel | Option | Default | Values | Attribute |
|---|---|---|---|---|
| Choose a Theme | Theme picker | grid-5 | 43 themes, listed in [COMPLETE-FEATURE-INVENTORY.md](COMPLETE-FEATURE-INVENTORY.md) | `theme` |
| Team Members | Sortable list: add, duplicate, delete, reorder | 10 samples | – | `members` |
| View & Columns | View type | – | Pro card only | – |
| View & Columns | Columns (per device) | 4 / 3 / 2 / 1 | 1–6; hidden for table and list themes | `columns` |
| View & Columns | Column gap (px) | 30 | 0–120 | `columnGap` |
| View & Columns | Row gap (px) | 30 | 0–120 | `rowGap` |
| Linking | Link members | on | on/off | `nameIsLinked` |
| Linking | Link type | Default (popup) | Default, Popup, Panel, Drawer, Custom URL; locked for grid-drawer-1/2 | `linkType` |
| Linking (Custom URL) | Open in | Same tab | Same tab, New tab | `linkTarget` |
| Linking (popup) | Popup style | Default | Default, Style One–Six | `popupStyle` |
| Linking (popup, style Default or Six) | Popup columns | Two | One, Two | `popupColumns` |
| Linking (panel) | Panel style | Default | Default, Style One–Five | `panelStyle` |
| Linking (panel) | Panel side | Right | Left, Center, Right | `panelPosition` |
| Linking (drawer) | Drawer style | Default | Default, Style One–Five | `drawerStyle` |
| Image | Thumbnail size | Large | The site's image sizes | `thumbnailSize` |
| Image | Link image | off | on/off | `linkPreviewImage` |
| Image | Image filter | None | None, Blur, Brightness, Contrast, Grayscale, Hue Rotate, Invert, Opacity, Saturate, Sepia | `imageFilter` |
| Image | Hover image filter | None | same | `hoverImageFilter` |
| Visibility | 25 fields, each per device, for the card and for the active popup/panel/drawer | by theme | on/off per Desktop, Tablet, Mobile landscape, Mobile; reset one or all | `visibility` |
| Content | Show featured members first | off | on/off; also reveals Style → Featured badge | `enableFeaturing` |
| Content | Scroll animation | on | on/off | `enableScrollAnimation` |
| Content | Allow HTML in details | off | on/off | `allowHtmlDetails` |
| Content (HTML off) | Details length (characters) | 100 | 0–1000 | `detailsLength` |
| Content | Scrollable description | on | on/off | `descScrollControl` |
| Content (scrollable on) | Max scroll height | empty | CSS length | `maxScrollHeight` |
| Content | Equal details area height | off | on/off | `detailsAreaHeight` |

Side effect (`utils/logic.js`, `themeChange`): moving from another family to a horizontal theme with untouched 4/3 columns sets columns to 2/2/1/1. Drawers cannot open inside tables, so the popup is used there.

### One member (`Members/MemberSettings.js`, `Repeaters.js`, `ImageControl.js`)

| Section | Fields |
|---|---|
| Basic | Name, Designation, Details, Image (library or URL, alt text), Featured member, Ribbon |
| Contact | Company, Company website, Land phone, Cell phone, Email, Email CC, Email BCC, Address, Zip code, vCard URL, Custom URL |
| Social links | Rows of icon and link; move, remove, add |
| Skills | Rows of name and percent 0–100 (new rows start at 80); move, remove, add |
| Groups & filters | Group, tag, location, language, specialty, gender, extra one–five; comma-separated |
| Flip image | Back side image, used by flip themes |

A new member starts as "New Member / Team Member" with the sample portrait `sophia-nguyen.jpg`.

## Style tab (`Settings/Tabs/Style.js`)

Empty means "use the theme's own design". Sliders show the number in the default column while empty.

| Panel | Options (default; range) | Attributes |
|---|---|---|
| (untitled) | Accent color; Tooltip background (grid-8 only) | `accentColor`, `tooltipBg` |
| Popup (when members open in a popup, panel or drawer) | Background color (not for drawer); close icon: color, background, both on hover; icon size (20; 8–48px), button size (40; 20–80px), radius (50; 0–50%) | `popupBg`, `popupClose*` |
| Popup arrows (same condition) | Arrow color, background, border color, each also on hover; radius (50; 0–50px); icon size (14; 8–32px); text typography | `popupArrowColor`, `popupNav*` |
| Name | Color, hover color, background, typography | `nameColor`, `nameBg`, `nameTypography` |
| Designation | Color, hover color, typography | `roleColor`, `roleTypography` |
| Details | Text color, hover color, link color, typography | `descriptionColor`, `descriptionLinkColor`, `detailsTypography` |
| Info / Contact | Text color, hover color, label color, background, typography | `infoColor`, `infoLabelColor`, `infoBg`, `infoTypography` |
| Social | Icon color, background, border color, each also on hover; icon size (14; 8–40px), button size (34; 16–80px), border width (1; 0–10px), radius (50; 0–50%), gap (8; 0–40px) | `social*` |
| Ribbon | Text color, background, typography | `ribbonBg`, `ribbonTypography` |
| Featured badge (when "Show featured members first" is on) | Icon color, background, border color; icon size, badge size, border width (px), radius (px or %) | `featured*` |
| Read more | Color, hover color, typography | `readmoreTypography` |
| Card | Background, hover background, border color; border width (1; 0–10px), radius (10; 0–50px); padding (shows 20px; px, em, rem, %); box shadow Default, None, S, M, L, XL, Custom | `item*` |
| Image | Border radius (0; 0–200px) | `imageBorderRadius` |

# Block chooser (`tsb/team-section-selector`)

Two buttons, Team Section and Team Builder. A block switched off on the dashboard is not offered.

## Changed with checklist phases 2 to 4, 2026-12-28 (not released)

- Team Builder: the Query and Pagination tabs (Pro cards only) and the "View type" label are gone. Saved attributes stay.
- All Pro cards inside panels are replaced by one card at the end of the sidebar, shown to administrators.
- ShortCode posts are not locked any more: other blocks can be added beside the team block.
