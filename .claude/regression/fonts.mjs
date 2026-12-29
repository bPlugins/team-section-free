/**
 * "Load Google Fonts" on an updated site, end to end:
 *   REG_PHP=roles.php REG_THEN=fonts.mjs node capture.mjs <plugin-dir> <out-dir> <port> '^team-default$'
 */
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(process.env.REG_DEPS ? path.join(process.env.REG_DEPS, 'x.js') : import.meta.url);
const { chromium } = require('playwright');
const [out, base] = process.argv.slice(2);
const { ids } = JSON.parse(fs.readFileSync(path.join(out, 'pages.json'), 'utf8'));
const browser = await chromium.launch({ executablePath: process.env.REG_CHROME || undefined });
const rows = [];
const check = (name, ok, extra = '') => { rows.push({ name, ok: !!ok, extra: String(extra) }); console.log(ok ? 'PASS' : 'FAIL', name, extra); };
const context = async role => {
	const c = await browser.newContext({ viewport: { width: 1440, height: 1000 } }), p = await c.newPage();
	// Without this cookie the test server logs every new visitor in as the administrator.
	if (role) await c.addCookies([{ name: 'playground_auto_login_already_happened', value: '1', url: base }]);
	await p.goto(role ? `${base}/wp-login.php` : `${base}/wp-admin/`, { waitUntil: 'load', timeout: 60000 });
	if (role) { await p.fill('#user_login', 'reg-editor'); await p.fill('#user_pass', 'reg-pass'); await Promise.all([p.waitForURL(/wp-admin/), p.click('#wp-submit')]); }
	await p.close(); return c;
};
const admin = await context(), editor = await context('editor');
const open = async (ctx = admin) => {
	const page = await ctx.newPage(); page.errs = []; page.google = [];
	page.on('pageerror', e => page.errs.push(e.message));
	await page.route('**/*', r => { const u = r.request().url(); if (/fonts\.(googleapis|gstatic)\.com/.test(u)) page.google.push(u); return /^(http:\/\/127\.0\.0\.1|data:|blob:)/.test(u) ? r.continue() : r.abort(); });
	return page;
};
// The two pages of the fixture with a Google font, old (font_family) and new (fontFamily) format.
const FONT = { 'team-googlefont': '.memberName', 'builder-custom': '.bptm-name' };
const visit = async (slug, rewrite) => {
	const page = await open(); const url = `${base}/?page_id=${ids[slug]}`;
	if (rewrite) await page.route(u => 'document' && u.href.startsWith(url), async r => { const res = await r.fetch(); const body = await res.text(); const next = rewrite(body); if (next === body) check('rewrite applied', false, slug); return r.fulfill({ response: res, body: next }); });
	await page.goto(url, { waitUntil: 'load' }); await page.waitForSelector(FONT[slug]); await page.waitForTimeout(500);
	const r = { google: page.google.length, errs: page.errs, family: await page.locator(FONT[slug]).first().evaluate(e => getComputedStyle(e).fontFamily), html: await page.locator('.wp-block-tsb-team, .wp-block-tsb-team-members').first().evaluate(e => e.innerHTML.replace(/<style[\s\S]*?<\/style>/g, '').replace(/tsbTeamMembers-\d+/g, 'ID')) };
	await page.close(); return r;
};
const pages = async (label, want) => {
	const r = {};
	for (const slug of Object.keys(FONT)) { r[slug] = await visit(slug); check(`${label}: ${slug} ${want ? 'loads' : 'does not load'} from Google, chosen family kept`, want === r[slug].google > 0 && /Lobster/.test(r[slug].family) && !r[slug].errs.length, `${r[slug].google} requests, ${r[slug].family} ${r[slug].errs}`); }
	return r;
};
const dash = `${base}/wp-admin/edit.php?post_type=tsb&page=team-section-dashboard`;
const card = page => page.locator('.settingsCard', { hasText: 'Load Google Fonts' });
const settings = async () => { const page = await open(); await page.goto(`${dash}#/settings`, { waitUntil: 'load', timeout: 60000 }); await card(page).waitFor(); return page; };
const box = page => card(page).locator('input[type=checkbox]');
const flip = async page => { await box(page).evaluate(e => e.click()); await page.locator('.settingsToast').waitFor({ timeout: 15000 }); return page.locator('.settingsToast').innerText(); };
const edit = async (slug, ctx) => {
	const page = await open(ctx);
	await page.goto(`${base}/wp-admin/post.php?post=${ids[slug]}&action=edit`, { waitUntil: 'load', timeout: 60000 });
	// Someone else had this page open a moment ago, so WordPress may ask the next person to take over.
	{ await page.getByRole('link', { name: 'Take over' }).or(page.getByRole('button', { name: 'Take over' })).first().click({ timeout: 4000 }).catch(() => {}); await page.waitForLoadState('load'); }
	await page.waitForFunction(() => (document.querySelector('iframe[name="editor-canvas"]')?.contentDocument || document).querySelector('.tsbMember, .bptm-item'), null, { timeout: 60000 });
	await page.waitForTimeout(2000);
	const r = await page.evaluate(() => { const s = wp.data.select('core/block-editor'); return { valid: s.getBlocks()[0].isValid, dirty: wp.data.select('core/editor').isEditedPostDirty(), setting: window.tsbkGoogleFonts }; });
	// Open every Typography control of the block and look for the note about Google Fonts.
	await page.evaluate(() => { const d = wp.data; d.dispatch('core/preferences')?.set('core/edit-post', 'welcomeGuide', false); d.dispatch('core/block-editor').selectBlock(d.select('core/block-editor').getBlocks()[0].clientId); d.dispatch('core/edit-post')?.openGeneralSidebar?.('edit-post/block'); });
	await page.waitForTimeout(1000);
	const side = page.locator('.interface-complementary-area, .editor-sidebar').last();
	const style = side.locator('[role=tab], .components-tab-panel__tabs-item').filter({ hasText: /^Style$/ }); if (await style.count()) await style.first().click();
	await page.waitForTimeout(400);
	const closed = side.locator('button.components-panel__body-toggle[aria-expanded=false]');
	for (let i = 0; i < 25 && await closed.count(); i++) await closed.first().click();
	// The control whose text has the Google font.
	const typo = side.locator('.tsbkDropdown .tsbkDropdownContainer button:has(.dashicons-admin-customizer)'), family = page.locator('.tsbkDropdownPopover .tsbkTypoFontSelect input');
	r.typo = 0;
	for (let i = 0; i < await typo.count() && !r.typo; i++) { await typo.nth(i).click(); await page.waitForTimeout(300); if (/Lobster/.test(await family.first().getAttribute('placeholder').catch(() => ''))) r.typo = 1; else { await typo.nth(i).click(); await page.waitForTimeout(200); } }
	r.note = await page.evaluate(() => [...document.querySelectorAll('.components-popover, .interface-complementary-area')].map(e => e.innerText).join(' ').match(/[^\n]*Google Fonts[^\n]*/)?.[0] || '');
	r.link = await page.locator('a[href*="team-section-dashboard#/settings"]').count();
	await page.screenshot({ path: path.join(out, `editor-${slug}-${ctx === editor ? 'editor' : 'admin'}-${r.setting?.enabled}.png`) });
	r.google = page.google.length; r.errs = page.errs; await page.close(); return r;
};
const editorCheck = async (on) => { for (const [slug, ctx, who] of [['team-googlefont', admin, 'admin'], ['builder-custom', admin, 'admin'], ['team-googlefont', editor, 'editor']]) {
	const r = await edit(slug, ctx).catch(e => ({ errs: [e.message.slice(0, 300)] }));
	check(`editor ${on ? 'on' : 'off'} ${slug} (${who}): valid, unchanged, ${on ? 'font loads, no note' : 'no Google request, note shown'}`, r.valid && !r.dirty && !r.errs.length && r.typo && on === r.google > 0 && on === !r.note && (r.link > 0) === (!on && 'admin' === who), JSON.stringify(r));
} };

const note = page => page.locator('.tsbkFontsNote');
let page = await settings();
check('updated site with a Google font starts OFF, with the note', !(await box(page).isChecked()) && 1 === await note(page).count());
for (const width of [390, 900, 1440]) { await page.setViewportSize({ width, height: 1000 }); await page.waitForTimeout(300); check(`note fits @${width}`, await note(page).evaluate(e => e.getBoundingClientRect().right <= innerWidth && e.scrollWidth <= e.clientWidth)); await page.screenshot({ path: path.join(out, `note-${width}.png`) }); }
const first = await pages('updated, untouched', false);
let hideForm = '';
await page.route('**/admin-ajax.php', r => { hideForm = r.request().postData(); return r.fulfill({ json: { success: true } }); });
await note(page).getByRole('button', { name: 'Keep them off' }).click(); await page.waitForTimeout(300);
check('"Keep them off" hides the note and sends its own request', 0 === await note(page).count() && /tsbkHideGoogleFontsNote/.test(hideForm), hideForm.replace(/nonce=\w+/, 'nonce'));
await page.close(); page = await settings();
await note(page).getByRole('button', { name: 'Turn on Google Fonts' }).click(); await note(page).waitFor({ state: 'detached', timeout: 15000 });
check('"Turn on" in the note turns the switch on', await box(page).isChecked());
await page.close(); page = await settings();
check('on after reload, no note', await box(page).isChecked() && 0 === await note(page).count());
const before = await pages('on', true);
check('member HTML is the same before and after turning on', Object.keys(FONT).every(k => first[k].html === before[k].html));
await editorCheck(true);

let text = await flip(page);
check('switch off saves', !(await box(page).isChecked()) && /off/i.test(text), text);
await page.evaluate(() => { location.hash = '#/welcome'; }); await page.waitForTimeout(500); await page.evaluate(() => { location.hash = '#/settings'; }); await card(page).waitFor();
check('still off after visiting another tab', !(await box(page).isChecked()));
await page.close(); page = await settings();
check('still off after reload, and the note stays away', 0 === await note(page).count() && !(await box(page).isChecked()) && !page.errs.length, page.errs);
await card(page).screenshot({ path: path.join(out, 'card-off.png') });

const off = await pages('off', false);
check('off: member HTML is the same as on', Object.keys(FONT).every(s => off[s].html === before[s].html));
await editorCheck(false);

// Pages stored by a cache before the update have no window.tsbkGoogleFonts, but load the new script.
const tag = /<script[^>]*>\s*window\.tsbkGoogleFonts[\s\S]*?<\/script>/;
const old = await visit('team-googlefont', h => h.replace(tag, ''));
check('old cached page (Team Section): nothing from Google', 0 === old.google && !old.errs.length, old.google);
const oldB = await visit('builder-custom', h => h.replace(/"google_fonts":(true|false),?/, ''));
check('old cached page (Team Builder): nothing from Google', 0 === oldB.google && !oldB.errs.length, oldB.google);
const late = await visit('team-googlefont', h => { const m = h.match(tag); return m ? h.replace(tag, '').replace('</body>', m[0] + '</body>') : h; });
check('inline script moved to the end of the page: setting still obeyed', 0 === late.google && !late.errs.length, late.google);

// Saving is refused without a valid nonce and for people who are not administrators.
const post = (ctx, form) => ctx.request.post(`${base}/wp-admin/admin-ajax.php`, { form: { action: 'tsbkSaveGoogleFonts', ...form } });
const a = await post(admin, { enabled: 'true' }), b = await post(admin, { enabled: 'true', nonce: 'bad' });
check('save without / with a wrong nonce refused', 403 === a.status() && 403 === b.status(), `${a.status()} ${b.status()}`);
const own = await open(editor); await own.goto(`${dash}`, { waitUntil: 'load' });
check('editor role cannot open the dashboard switch', 0 === await own.locator('.settingsCard').count()); await own.close();
const nonceOf = (await (await admin.request.get(dash)).text()).match(/googleFontsNonce&quot;:&quot;(\w+)/)[1];
const c = await post(editor, { enabled: 'true', nonce: nonceOf }); check('editor role cannot save', 403 === c.status(), c.status());
// The administrator can with that nonce, so the refusals above are about the person and not a broken request.
const d = await post(admin, { enabled: 'false', nonce: nonceOf }); check('administrator can save with that nonce', d.ok() && false === (await d.json()).data.enabled, d.status());
await page.close(); page = await settings(); check('setting unchanged by refused saves', !(await box(page).isChecked()));

await page.route('**/admin-ajax.php', r => r.abort());
await box(page).evaluate(e => e.click()); await page.locator('.settingsToast').waitFor();
check('failed save says so and keeps the switch', await page.locator('.settingsToast.warning').count() === 1 && !(await box(page).isChecked()), await page.locator('.settingsToast').innerText());
await page.close(); page = await settings();
await flip(page); check('switch on again saves', await box(page).isChecked());
await pages('on again', true);
{ const r = await admin.request.post(`${base}/wp-admin/admin-ajax.php`, { headers: { 'content-type': 'application/x-www-form-urlencoded' }, data: hideForm }), e = await editor.request.post(`${base}/wp-admin/admin-ajax.php`, { headers: { 'content-type': 'application/x-www-form-urlencoded' }, data: hideForm }); check('hiding the note: administrator yes, editor no', r.ok() && (await r.json()).success && 403 === e.status(), `${r.status()} ${e.status()}`); }
for (const width of [1440, 900, 390]) { await page.setViewportSize({ width, height: 1000 }); await page.waitForTimeout(300); check(`settings page fits @${width}`, await card(page).evaluate(e => e.getBoundingClientRect().right <= innerWidth && e.scrollWidth <= e.clientWidth), await page.evaluate(() => `page ${document.documentElement.scrollWidth}, cards ${[...document.querySelectorAll('.settingsCard')].map(e => Math.round(e.getBoundingClientRect().left) + '-' + Math.round(e.getBoundingClientRect().right))}, wide ${[...document.querySelectorAll('.tsbkDashboard *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).slice(0, 4).map(e => e.className)}`)); await page.screenshot({ path: path.join(out, `settings-${width}.png`), fullPage: true }); }
fs.writeFileSync(path.join(out, 'fonts.json'), JSON.stringify(rows, null, 1));
console.log(`${rows.filter(r => r.ok).length}/${rows.length} passed`);
await browser.close();
