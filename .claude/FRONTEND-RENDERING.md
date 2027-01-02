# Front-end rendering

## Team Section

Path: `src/blocks/team-section/render.php` → `view.js` → `Components/Common/Style.js`.

PHP prints:

```html
<div class="alignwide wp-block-tsb-team" id="tsbTeamMembers-1" data-attributes="{…all attributes as JSON…}"></div>
```

On `DOMContentLoaded`, `view.js` finds every `.wp-block-tsb-team`, renders into it and removes `data-attributes`:

```html
<style>…scoped CSS…</style>
<div class="tsbTeamMembers vertical columns-3 columns-tablet-2 columns-mobile-1">
  <div class="tsbMember" id="tsbMember-0">
    <img class="memberPhoto" src alt>
    <div class="memberDetails">
      <h4 class="memberName">…</h4>
      <p class="memberTitle">…</p>
      <span class="memberSeparator"></span>
      <p class="memberBio">…</p>
      <ul class="memberSocial">
        <li class="icon icon-0-0"><a href target rel="noreferrer"><i class="fab fa-…"></i></a></li>
      </ul>
    </div>
  </div>
</div>
```

- A part is left out when empty or switched off. The separator and the social list appear whenever their switch is on, even with no links.
- An unsafe or empty link becomes `#`. Checked in the browser: `javascript:` became `#`; `https:`, `/path` and `mailto:` stayed.
- If `theme` is not `default` or `theme1`–`theme4`, only the `<style>` is printed and the block is invisible.
- It runs once on page load. Blocks added later by AJAX (page builders, infinite scroll) are not rendered.
- Without JavaScript nothing is shown; there is no `<noscript>`.

Assets, loaded by WordPress when the block is present: `view.js` (needs `react`, `react-dom`), `view.css`, `font-awesome.min.css` 6.4.2.

## Team Builder

Path: `render.php` → `TSB\TeamBuilder\Block::render()` → `view.js` → `TeamMembers.js`.

- PHP prints nothing when there are no members. Otherwise a wrapper with `data-bptm-uid`, `data-attributes` holding **only changed attributes**, and a `<noscript>` list.
- The browser merges the defaults back from its own copy of `block.json`. So `build/blocks/team-builder/block.json` and `view.js` must always come from the same build.
- Library photos saved without size URLs get them at render time (`fill_image_sizes`); the post is not changed.
- Rendering order: clean attributes (`model.js`), pick theme (`registry.js`), build cards (`themes.js`, `context.js`), scoped CSS (`css.js`), effects (`effects.js`), details (`details.js`, `modal.js`).

```html
<div id="bptm-ab12cd34" class="wp-block-tsb-team-members …" data-bptm-uid="ab12cd34">
  <style class="bptm-dynamic-css">…</style>
  <div class="bptm-stage"><div class="bptm-items"><… class="bptm-item">…</…></div></div>
</div>
```

Table themes use `div.bptm-table-wrap > table.bptm-table > tbody.bptm-items > tr.bptm-item`. Popups and panels are placed at the end of the page (`.bptm-portal`); drawers open inline.

Public JavaScript, which other code may use: `window.BPTM.init(root)`, `window.BPTM.get(el)`, events `bptm:open` and `bptm:close`, and the data object `window.bptmData`.

Assets: `view.js` (needs `wp-element`, `wp-i18n`), `view.css`, Font Awesome 6.7.2 (old drawings kept), a Google Fonts `<link>` when a Google font is chosen, and optional custom CSS.

## Shortcode `[tsb id=…]`

`ShortCode.php` runs the post's content through `the_content`. Published posts show to all; private to users with `read_private_posts`; draft, pending and scheduled to users who can edit the post; password-protected posts show the password form.
