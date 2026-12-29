# Block attributes

Source: the three `src/blocks/*/block.json` files at v3.0.2 (this file is generated from them; regenerate by reading the JSON, never by memory). Every attribute is stored in the block comment inside `post_content`; none uses post meta or an HTML source.

**Rules that follow from this**

- WordPress saves an attribute only when it differs from the default. A block whose user never touched `columns` has no `columns` in the database, so **changing a default changes every such old block**.
- Never rename, remove or change the type of an attribute. Add new ones with a default that reproduces today's output.
- `.github/baseline/block-contract.json` (branches `development` and `test`) locks all 126 attributes; CI fails when one changes.
- No block has `deprecated` versions or migrations. None are needed today because no block saves its own HTML: `tsb/team` saves only `<InnerBlocks.Content />` and the other two save nothing of their own.

## `tsb/team` — Team Section (27 attributes)

| Attribute | Type | Default | Effect on the page | Control |
|---|---|---|---|---|
| `align` | string | `"wide"` | WordPress block alignment; class `align{value}` on the wrapper (`render.php`) | toolbar (core) |
| `members` | array | `[{"paddingTop": "0px", "userName": "@chriscoyier", "userNameLink": "#", "background": {…` | The people. See "Member shape" below | General → Add or Remove Members, and inline on the canvas |
| `columns` | object | `{"desktop": 3, "tablet": 2, "mobile": 1}` | Classes `columns-N`, `columns-tablet-N`, `columns-mobile-N` | General → Layout → Columns |
| `columnGap` | string | `"30px"` | `grid-gap` (column part) | General → Layout → Column Gap |
| `rowGap` | string | `"30px"` | `grid-gap` (row part) | General → Layout → Row Gap |
| `layout` | string | `"vertical"` | Class `vertical` / `horizontal`; horizontal also forces photo margin `0 20px 0 0` | General → Layout → Layout |
| `theme` | string | `"default"` | Gate only: `default`, `theme1`–`theme4` render, anything else renders nothing | General → Layout → Theme, toolbar |
| `isLinkNewTab` | boolean | `false` | `target` of social links (`_blank` / `_self`) | General → Elements → Open Link in New Tab |
| `textAlign` | string | `"center"` | `text-align` of `.tsbMember`, `justify-content` of `.memberSocial` | Style → Member → Text Align, toolbar |
| `padding` | object | `{"vertical": "50px", "horizontal": "20px"}` | `padding` of `.tsbMember` | Style → Member → Padding |
| `photoWidth` | string | `"170px"` | `width` of `.memberPhoto` | Style → Member Photo → Width |
| `photoMargin` | object | `{"side": 4, "bottom": "20px"}` | `margin` of `.memberPhoto` (vertical layout only) | Style → Member Photo → Margin |
| `nameTypo` | object | `{"fontSize": {"desktop": "20px", "tablet": "18px", "mobile": "16px"}, "fontWeight": 600}` | Font of `.memberName` | Style → Member Name → Typography |
| `nameMargin` | object | `{"side": 4, "bottom": "10px"}` | `margin` of `.memberName` | Style → Member Name → Margin |
| `isTitle` | boolean | `true` | Shows `.memberTitle` | General → Elements → Show Title |
| `titleTypo` | object | `{"fontSize": {"desktop": "16px"}}` | Font of `.memberTitle` | Style → Designation/Title → Typography |
| `titleMargin` | object | `{"side": 4, "bottom": "10px"}` | `margin` of `.memberTitle` | Style → Designation/Title → Margin |
| `isSep` | boolean | `true` | Shows `.memberSeparator` | General → Elements → Show Separator |
| `sepMargin` | object | `{"side": 4, "bottom": "15px"}` | `margin` of `.memberSeparator` | Style → Separator → Margin |
| `isBio` | boolean | `true` | Shows `.memberBio` | General → Elements → Show Bio |
| `bioTypo` | object | `{"fontSize": {"desktop": "15px"}}` | Font of `.memberBio` | Style → Member Bio → Typography |
| `bioMargin` | object | `{"side": 4, "bottom": "15px"}` | `margin` of `.memberBio` | Style → Member Bio → Margin |
| `isSocial` | boolean | `true` | Shows `ul.memberSocial` | General → Elements → Show Social |
| `socialSize` | string | `"22px"` | `font-size` and `width` of the icons | Style → Member Social → Icon Size |
| `socialIconMargin` | object | `{"side": 2, "vertical": "10px", "horizontal": "10px"}` | `margin` of each `li.icon` | Style → Member Social → Icon Margin |
| `styles` | object | `{"bg": {}, "width": "100%", "alignment": "center", "padding": {"top": "0px", "right": "…` | **Not read by the free renderer.** Kept for blocks saved with the Pro themes | none |
| `options` | object | `{"showUserName": true, "hoverOnScale": true, "isShowWaterMark": true, "waterMark": "TEA…` | **Not read by the free renderer.** Kept for blocks saved with the Pro themes | none |

### Member shape (`members[]`)

| Key | Default of the first member | Used by the free renderer |
|---|---|---|
| `paddingTop` | `"0px"` | no (Pro themes) |
| `userName` | `"@chriscoyier"` | no (Pro themes) |
| `userNameLink` | `"#"` | no (Pro themes) |
| `background` | `{"color": "#0000"}` | yes |
| `border` | `{"radius": "3px"}` | yes |
| `shadow` | `[]` | yes |
| `photo` | `{"id": null, "url": "", "alt": "", "title": ""}` | yes |
| `photoBorder` | `{"radius": "50%"}` | yes |
| `name` | `"Martin"` | yes |
| `nameColor` | `"#333"` | yes |
| `title` | `"Founder"` | yes |
| `titleColor` | `"#333"` | yes |
| `separator` | `{"width": "20%", "height": "3px", "color": "#777"}` | yes |
| `bio` | `"I am a self-motivated and self-taught professional who likes to solve problems."` | yes |
| `bioColor` | `"#333"` | yes |
| `social` | `[{"link": "#", "icon": {"class": "fab fa-facebook-f"}}, {"link": "#", "icon": {"class":…` | yes |
| `socialIconColors` | `{"type": "object", "default": {"color": "#fff", "bg": "#146EF5"}}` | yes |
| `icon` | `"#"` | no (Pro themes) |
| `state` | `{"stateOne": {"icon": "<svg width=\"32\" height=\"32\" stroke=\"currentColor\" fill=\"n…` | no (Pro themes) |
| `btn` | `{"label": "Connect on LinkedIn", "icon": "<svg width=\"20\" height=\"20\" fill=\"none\"…` | no (Pro themes) |

Notes:

- `socialIconColors` is malformed in the defaults: `{type, default:{color,bg}}` instead of `{color,bg}`. The renderer reads `.color` and `.bg`, so untouched default members get no colours of their own. **Fixing the default would change how existing untouched blocks look.** Leave it unless the user approves that visible change.
- `shadow` appears in three saved forms and all must keep working: `{}` (1.0.x), `[]` (1.0.9+), and `{shadow:[…]}` (read as `shadow?.shadow || shadow` in `Components/Common/Style.js`).
- `social[].icon.fontSize` and `.color` are saved but ignored; the block-level `socialSize` and the member's `socialIconColors` apply.
- `nameTypo.fontSize` and the other font sizes exist in three saved forms: a number (`20`), `{desktop:20,…}` and `{desktop:"20px",…}`. `getTypoCSS()` accepts all three.

## `tsb/team-members` — Team Builder (98 attributes)

Values are cleaned in `Components/Common/Team/model.js` before rendering: wrong types are coerced, unknown enum values fall back to the default, gaps are clamped to 0–200, and at most 500 members render. `render.php` sends only attributes that differ from the defaults.

| Attribute | Type | Default | Where it is set / effect |
|---|---|---|---|
| `align` | string | `"wide"` | core toolbar |
| `alignment` | string | `"center"` | toolbar; `--bptm-align` |
| `purposeType` | string | `"test"` | **No control, not rendered.** Legacy; keep so saved blocks stay unchanged |
| `colors` | object | `{"color": "black", "bg": "#B1C5A4"}` | **No control, not rendered.** Legacy; keep so saved blocks stay unchanged |
| `members` | array | 10 sample members | General → Team Members |
| `theme` | string | `"grid-5"` | General → Choose a Theme, toolbar |
| `columns` | object | `{"desktop": 4, "tablet": 3, "mobilePortrait": 2, "mobile": 1}` | General → View & Columns; `--bptm-cols-d/t/mp/m` |
| `columnGap` | number | `30` | General → View & Columns; `--bptm-gap` |
| `rowGap` | number | `30` | General → View & Columns; `--bptm-row-gap` |
| `linkType` | string | `"default"` | General → Linking |
| `nameIsLinked` | boolean | `true` | General → Linking → Link members |
| `linkPreviewImage` | boolean | `false` | General → Image → Link image |
| `linkTarget` | string | `"_self"` | General → Linking (Custom URL only) |
| `popupStyle` | string | `"default"` | General → Linking (popup) |
| `popupColumns` | string | `"two"` | General → Linking (popup, styles default and six) |
| `panelStyle` | string | `"default"` | General → Linking (panel) |
| `panelPosition` | string | `"right"` | General → Linking (panel) |
| `drawerStyle` | string | `"default"` | General → Linking (drawer) |
| `thumbnailSize` | string | `"large"` | General → Image |
| `imageFilter` | string | `"none"` | General → Image |
| `hoverImageFilter` | string | `"none"` | General → Image |
| `visibility` | object | `{}` | General → Visibility |
| `detailsLength` | number | `100` | General → Content |
| `allowHtmlDetails` | boolean | `false` | General → Content |
| `descScrollControl` | boolean | `true` | General → Content |
| `maxScrollHeight` | string | `""` | General → Content; `--bptm-desc-max-h` |
| `detailsAreaHeight` | boolean | `false` | General → Content |
| `enableScrollAnimation` | boolean | `true` | General → Content |
| `enableFeaturing` | boolean | `false` | General → Content |
| `showAcfFields` | boolean | `false` | **No control, not rendered.** Legacy; keep so saved blocks stay unchanged |
| `acfFieldsPosition` | string | `"after_skills"` | **No control, not rendered.** Legacy; keep so saved blocks stay unchanged |
| `taxonomyHideEmpty` | boolean | `false` | **No control, not rendered.** Legacy; keep so saved blocks stay unchanged |
| `enableMultiSelect` | boolean | `false` | **No control, not rendered.** Legacy; keep so saved blocks stay unchanged |
| `multiSelectEllipsis` | boolean | `false` | **No control, not rendered.** Legacy; keep so saved blocks stay unchanged |
| `enableChildCats` | boolean | `false` | **No control, not rendered.** Legacy; keep so saved blocks stay unchanged |
| `nameColor` | string | `""` | Style → Name |
| `nameBg` | string | `""` | Style → Name |
| `roleColor` | string | `""` | Style → Designation |
| `descriptionColor` | string | `""` | Style → Details |
| `descriptionLinkColor` | string | `""` | Style → Details |
| `infoColor` | string | `""` | Style → Info / Contact |
| `infoIconColor` | string | `""` | **No control**, but still rendered if saved |
| `infoLabelColor` | string | `""` | Style → Info / Contact |
| `infoBg` | string | `""` | Style → Info / Contact |
| `itemBg` | string | `""` | Style → Card |
| `itemBgHover` | string | `""` | Style → Card |
| `tooltipBg` | string | `""` | Style (grid-8 only) |
| `hoverIconBg` | string | `""` | **No control**, but still rendered if saved |
| `ribbonBg` | string | `""` | Style → Ribbon |
| `popupBg` | string | `""` | Style → Popup |
| `popupCloseColor` | string | `""` | Style → Popup |
| `popupCloseBg` | string | `""` | Style → Popup |
| `popupCloseHoverColor` | string | `""` | Style → Popup |
| `popupCloseHoverBg` | string | `""` | Style → Popup |
| `popupCloseIconSize` | string | `"20px"` | Style → Popup |
| `popupCloseSize` | string | `"40px"` | Style → Popup |
| `popupCloseRadius` | string | `"50%"` | Style → Popup |
| `popupArrowColor` | string | `""` | Style → Popup arrows |
| `popupNavBg` | string | `""` | Style → Popup arrows |
| `popupNavBorderColor` | string | `""` | Style → Popup arrows |
| `popupNavHoverColor` | string | `""` | Style → Popup arrows |
| `popupNavHoverBg` | string | `""` | Style → Popup arrows |
| `popupNavHoverBorderColor` | string | `""` | Style → Popup arrows |
| `popupNavRadius` | string | `"50px"` | Style → Popup arrows |
| `popupNavIconSize` | string | `"14px"` | Style → Popup arrows |
| `popupNavTypography` | object | `{}` | Style → Popup arrows |
| `accentColor` | string | `""` | Style |
| `nameTypography` | object | `{}` | Style → Name |
| `roleTypography` | object | `{}` | Style → Designation |
| `detailsTypography` | object | `{}` | Style → Details |
| `infoTypography` | object | `{}` | Style → Info / Contact |
| `ribbonTypography` | object | `{}` | Style → Ribbon |
| `readmoreTypography` | object | `{}` | Style → Read more |
| `itemPadding` | object | `{}` | Style → Card |
| `itemBorderRadius` | string | `""` | Style → Card |
| `itemShadow` | string | `""` | Style → Card |
| `itemShadowList` | array | `[]` | Style → Card; editor copy of the custom shadow, the front end reads `itemShadow` |
| `itemBorderColor` | string | `""` | Style → Card |
| `itemBorderWidth` | string | `""` | Style → Card |
| `imageBorderRadius` | string | `""` | Style → Image |
| `socialIconColor` | string | `""` | Style → Social |
| `socialIconHoverColor` | string | `""` | Style → Social |
| `socialBg` | string | `""` | Style → Social |
| `socialHoverBg` | string | `""` | Style → Social |
| `socialBorderColor` | string | `""` | Style → Social |
| `socialHoverBorderColor` | string | `""` | Style → Social |
| `socialIconSize` | string | `""` | Style → Social |
| `socialSize` | string | `""` | Style → Social |
| `socialBorderWidth` | string | `""` | Style → Social |
| `socialRadius` | string | `""` | Style → Social |
| `socialGap` | string | `""` | Style → Social |
| `featuredColor` | string | `""` | Style → Featured badge |
| `featuredBg` | string | `""` | Style → Featured badge |
| `featuredBorderColor` | string | `""` | Style → Featured badge |
| `featuredBorderWidth` | string | `""` | Style → Featured badge |
| `featuredSize` | string | `""` | Style → Featured badge |
| `featuredIconSize` | string | `""` | Style → Featured badge |
| `featuredRadius` | string | `""` | Style → Featured badge |

### Member shape (`members[]`)

`id`, `name`, `designation`, `details`, `image`, `flipImage`, `company`, `companyWebsite`, `landPhone`, `cellPhone`, `email`, `emailCc`, `emailBcc`, `address`, `ribbon`, `zipCode`, `vcard`, `customUrl`, `featured`, `social`, `skills`, `group`, `tags`, `language`, `location`, `gender`, `specialty`, `extraOne`, `extraTwo`, `extraThree`, `extraFour`, `extraFive`

- `image` / `flipImage`: `{id, url, alt, sizes:{thumbnail,medium,large,full:{url,width,height}}}`. A relative `url` is resolved against the plugin folder (`resolveUrl()` in `utils/members.js`), so **the files in `assets/img/team/` must never be moved or renamed**: saved blocks point at them.
- `social[]`: `{icon:"fab fa-…", link}`. `skills[]`: `{skill, percent 0–100}`. Group fields are comma-separated text.

### Enum values accepted by the renderer

| Attribute | Values |
|---|---|
| `linkType` | default, popup, panel, drawer, custom, none, single_page (last two: no longer offered; `single_page` behaves as `custom`) |
| `linkTarget` | _self, _blank |
| `popupStyle` | default, style-one … style-six |
| `panelStyle`, `drawerStyle` | default, style-one … style-five |
| `popupColumns` | two, one |
| `panelPosition` | right, left, center |
| `imageFilter`, `hoverImageFilter` | none, blur, brightness, contrast, grayscale, hue_rotate, invert, opacity, saturate, sepia |
| `alignment` | center, left, right |
| `itemShadow` | empty (theme shadow), none, sm, md, lg, xl, or a CSS box-shadow string |
| `theme` | the 43 ids in `registry.js`; an unknown id renders as `grid-5` |

### Typography objects

New keys: `fontFamily, fontWeight, fontVariant, fontSize{desktop,tablet,mobile}, fontStyle, textTransform, textDecoration, lineHeight, letterSpace, letterSpacing, color, hoverColor`. Older snake_case keys (`font_family, size, weight, style, transform, decoration, line_height, letter_spacing, hover_color`) are still rendered by `css.js` and converted only when the user edits that typography. Both must keep working.

## `tsb/team-section-selector`

One attribute added by WordPress through `supports.align`. It is a chooser that replaces itself with one of the two real blocks, only inside the `tsb` post type, and is hidden from the inserter.

## Do not remove or change defaults in `tsb/team-members`

`Block::uid()` hashes all attributes with their defaults. Removing one, adding one with a default, or reordering them changes the id of every saved block.
