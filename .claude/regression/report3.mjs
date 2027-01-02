/**
 * Every code card of the third WordPress.org report (31 Dec 2026), on the page, in the editor and in the dashboard:
 *   REG_PHP=report3.php REG_THEN=report3.mjs node capture.mjs <plugin-dir> <out-dir> <port> '^team-default$'
 * Run it on the old version too: there the cards fail, and the lines that start with "old page" must pass on both.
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
const check = (name, ok, extra = '') => { rows.push({ name, ok: !!ok, extra: String(extra).slice(0, 400) }); console.log(ok ? 'PASS' : 'FAIL', name, String(extra).slice(0, 260)); };
const admin = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
{ const p = await admin.newPage(); await p.goto(`${base}/wp-admin/`, { waitUntil: 'load', timeout: 90000 }); await p.close(); }
// The cookie stops the test server from logging the visitor in as the administrator.
const visitor = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
await visitor.addCookies([{ name: 'playground_auto_login_already_happened', value: '1', url: base }]);
const open = async (ctx, url, before) => {
	const p = await ctx.newPage(); p.errs = []; p.outside = [];
	p.on('pageerror', e => p.errs.push(e.message));
	await p.route('**/*', r => { const u = r.request().url(); if (/^(http:\/\/127\.0\.0\.1|data:|blob:)/.test(u)) return r.continue(); if (!/gravatar/.test(u)) p.outside.push(u); return r.abort(); });
	await before?.(p);
	p.answer = await p.goto(base + url, { waitUntil: 'load', timeout: 90000 }); await p.waitForTimeout(600);
	return p;
};
const only = new RegExp(process.env.REG_ONLY || '.');
const step = async (name, run) => only.test(name) && run().catch(e => check(name, false, e.message.split('\n')[0]));
const page = async (slug, run, query = '') => step(slug, async () => { const p = await open(visitor, `/?page_id=${ids[slug]}${query}`); await run(p, await p.answer.text()); await p.close(); });
const text = (p, s) => p.locator(s).first().textContent({ timeout: 2000 }).catch(() => null);
const style = (p, s, k) => p.locator(s).first().evaluate((e, k) => getComputedStyle(e)[k], k, { timeout: 2000 }).catch(() => null);

await page('r-short', async p => { const t = await text(p, '.memberBio'); check('old page: simple shortcodes in a bio still run', 'a YEAR2026 b BOLDTEXT c [unknown x] [reg_year]' === t && 1 === await p.locator('.memberBio b').count(), t); });
await page('r-short-html', async p => { const t = await p.locator('.memberName').allTextContents(); check('a shortcode with quotes in its output does not blank the block', 'NAME,GOODBLOCK' === t.join(), `${t} | ${await text(p, '.memberBio')}`); });
await page('r-short-b', async p => { const t = await text(p, '.bptm-item'); check('the same in Team Builder', /Ada/.test(t) && /YEAR2026/.test(t), t); });
await page('r-null', async p => { const t = await p.locator('.memberName').allTextContents(); check('an empty member entry stops nothing', 'NAME,THIRD,GOODBLOCK' === t.join() && !p.errs.length, t + ' ' + p.errs); });
await page('r-empty', async p => check('old page: a member without fields still has its card', 2 === await p.locator('.tsbMember').count()));
await page('r-list', async p => check('a broken member list stops nothing', /GOODBLOCK/.test(await p.locator('body').innerText()) && !p.errs.length, p.errs));
await page('r-font', async p => check('a font setting of another type stops nothing', 2 === await p.locator('.memberName').count() && !p.errs.length, p.errs));
await page('r-comment', async p => check('a comment sign in a colour does not swallow the next rules', 'rgb(1, 2, 3)' === await style(p, '.memberBio', 'color'), await style(p, '.memberBio', 'color')));
await page('r-none', async (p, h) => check('old page: align "none" keeps its class', 2 === (h.match(/alignnone/g) || []).length, (h.match(/class="[^"]*wp-block-tsb-[^"]*"/g) || []).join()));
await page('r-format-old', async p => check('old page: words that were hidden stay hidden', !/STRIKE|CODE|MARK|SUB/.test(await text(p, '.memberBio')) && /STRONG/.test(await text(p, '.memberBio')), await text(p, '.memberBio')));
await page('r-format-new', async p => { const t = await text(p, '.memberBio'), c = await p.locator('.memberBio span').evaluateAll(e => e.map(x => [getComputedStyle(x).textDecorationLine, getComputedStyle(x).color, getComputedStyle(x).verticalAlign].join()));
	check('text formats of an edited bio are shown', /STRIKE CODE MARK HSUB STRONG/.test(t) && /line-through/.test(c[0]) && /rgb\(207, 46, 46\)/.test(c[2]) && /sub/.test(c[3]), t + ' ' + c.join(' | ')); });
const shadow = p => p.locator('.bptm-name').first().evaluate(e => [getComputedStyle(e).color, getComputedStyle(e).getPropertyValue('--bptm-shadow').trim()].join(' | '));
await page('r-color-old', async p => { const c = await shadow(p); check('old page: new colour formats stay without effect', !/oklch/.test(c), c); });
await page('r-color-new', async p => { const c = await shadow(p); check('new colour formats work in an edited block', /oklch/.test(c) && /color-mix/.test(c), c); });
await page('r-color-bad', async p => { const c = await shadow(p), b = await style(p, 'body', 'backgroundColor'); check('harmful values are refused there too', !p.outside.length && 'rgb(9, 9, 9)' !== b && !/url|\/\*/.test(c), [c, b, p.outside].join(' | ')); });
const contacts = h => ['ada@', 'bcc@', 'cc@', '111-222', '333-444', 'SECRETSTREET', 'Z9999'].filter(x => h.includes(x)).join();
await page('r-mail', async (p, h) => check('CC and BCC are not in the page while e-mail links are off', 'ada@,111-222,333-444,SECRETSTREET,Z9999' === contacts(h), contacts(h)));
await page('r-mail', async (p, h) => check('old page: with e-mail links on, CC and BCC still work', /bcc@/.test(h), contacts(h)), '&reg_mail=1');
await page('r-mail-off', async (p, h) => check('fields that are off everywhere are not in the page', '' === contacts(h), contacts(h)));
await page('r-mail-half', async (p, h) => check('old page: a field that one device shows stays', /ada@/.test(contacts(h)) && !/111-222|SECRET/.test(contacts(h)) || /111-222/.test(contacts(h)), contacts(h)));
await page('r-mail-part', async (p, h) => check('old page: a field without a setting for the popup stays', /ada@.*111-222/.test(contacts(h)), contacts(h)));
await step('rest', async () => {
	const get = (ctx, url, headers) => ctx.request.get(base + url, { headers });
	for (const url of [`/?rest_route=/wp/v2/tsb`, `/?rest_route=/wp/v2/tsb/${ids['r-tsb']}`]) { const r = await get(visitor, url); check(`visitor cannot read ${url.slice(12).replace(/\d+$/, 'ID')}`, 401 === r.status() && !/RESTSECRET|secret\.test/.test(await r.text()), r.status()); }
	const p = await open(admin, '/wp-admin/post-new.php?post_type=page'); const n = await p.evaluate(() => window.wpApiSettings?.nonce || wp.apiFetch.nonceMiddleware?.nonce);
	const r = await get(admin, `/?rest_route=/wp/v2/tsb/${ids['r-tsb']}&context=edit`, { 'X-WP-Nonce': n }); check('the administrator still reads and edits it', 200 === r.status() && /RESTSECRET/.test(await r.text()), r.status()); await p.close();
});
await step('late script', async () => {
	let src; const p = await open(visitor, `/?page_id=${ids['r-theme']}`, p => p.route(/team-section\/build\/blocks\/team-section\/view\.js/, r => { src = r.request().url(); return r.abort(); }));
	await p.unroute(/team-section\/build\/blocks\/team-section\/view\.js/); await p.addScriptTag({ url: src }); await p.waitForTimeout(600); check('Team Section shows when its script comes late', 1 === await p.locator('.tsbMember').count()); await p.close();
});
await page('r-theme', async p => check('social links have a name', 'Facebook' === await p.locator('.memberSocial a').first().getAttribute('aria-label')));
await step('old handle', async () => { const h = await (await visitor.request.get(`${base}/?page_id=${ids['r-theme']}`)).text(); const l = (h.match(/<link[^>]*fontawesome[^>]*>/g) || []); check('old drawings load after the library', 2 === l.length && /all\.min\.css/.test(l[0]) && /compat\.css/.test(l[1]), l.map(x => /href='([^']+)/.exec(x)?.[1]).join()); });

const editor = async slug => {
	const p = await open(admin, `/wp-admin/post.php?post=${ids[slug]}&action=edit`);
	await p.waitForFunction(() => window.wp?.data?.select('core/block-editor')?.getBlocks().length > 0, null, { timeout: 60000 });
	await p.evaluate(() => { const d = wp.data; d.dispatch('core/preferences').set('core/edit-post', 'welcomeGuide', false); d.dispatch('core/block-editor').selectBlock(d.select('core/block-editor').getBlocks()[0].clientId); d.dispatch('core/edit-post').openGeneralSidebar('edit-post/block'); });
	await p.waitForTimeout(3000); p.att = () => p.evaluate(() => wp.data.select('core/block-editor').getBlocks()[0].attributes); p.canvas = p.frames().find(f => 'editor-canvas' === f.name()) || p.mainFrame();
	return p;
};
await step('editor theme', async () => {
	const p = await editor('r-theme'); const b = n => p.locator('.block-editor-block-toolbar, .editor-document-tools').getByRole('button', { name: n, exact: true }).first();
	await b('Theme-1').click(); await p.waitForTimeout(500); let a = await p.att(); check('a click on the active theme keeps its settings', '77px' === a.photoWidth && 'theme1' === a.theme, a.photoWidth);
	await b('Theme-4').click(); await p.waitForTimeout(500); a = await p.att(); check('another theme still sets its own values', 'theme4' === a.theme && '100%' === a.photoWidth, a.theme + ' ' + a.photoWidth); await p.close();
});
await step('editor format', async () => {
	const p = await editor('r-theme'); const bio = p.canvas.locator('.memberName').first(); await bio.click(); await p.keyboard.press('Control+A'); await p.keyboard.type('Plain '); let a = await p.att();
	check('plain typing adds nothing to the block', 'Plain ' === String(a.members[0].name) && !('shownFormats' in a.members[0]), JSON.stringify(a.members[0]).slice(0, 120));
	await p.evaluate(() => { const s = wp.data.select('core/block-editor'); }); await p.keyboard.type('`code`'); await p.waitForTimeout(400); a = await p.att();
	check('a format typed in the editor is marked as shown', /<code>/.test(String(a.members[0].name)) && 'name' === a.members[0].shownFormats?.join(), JSON.stringify(a.members[0]).slice(0, 160) + p.errs); await p.close();
});
await step('editor old bio', async () => { const p = await editor('r-format-old'); const d = await p.evaluate(() => wp.data.select('core/editor').isEditedPostDirty()); check('old page: opening it in the editor changes nothing', !d && !p.errs.length, p.errs); await p.close(); });
await step('dashboard', async () => {
	const p = await open(admin, '/wp-admin/edit.php?post_type=tsb&page=team-section-dashboard#/blocks'); const box = p.locator('input[type=checkbox][aria-label*="Team Builder"]').first(); await box.waitFor({ state: 'attached', timeout: 20000 }); await p.waitForTimeout(1500);
	await p.route('**/admin-ajax.php', r => /data=/.test(r.request().postData() || '') ? r.fulfill({ status: 500, body: 'x' }) : r.continue());
	const toast = () => p.locator('[class*="BlocksToast"]').innerText().catch(() => '');
	await box.evaluate(e => e.click()); await p.waitForTimeout(900); check('a failed save is reported, and the switch goes back', /Failed/.test(await toast()) && await box.isChecked(), `${await toast()} checked=${await box.isChecked()}`);
	await p.unroute('**/admin-ajax.php'); await p.waitForTimeout(3200);
	await box.evaluate(e => e.click()); await p.waitForTimeout(2500); check('a good save is reported', /Saved/.test(await toast()) && !await box.isChecked(), await toast()); await p.reload(); await p.waitForTimeout(3000); check('and is there after a reload', !await box.isChecked());
	await box.evaluate(e => e.click()); await p.waitForTimeout(2500); await p.reload(); await p.waitForTimeout(3000); check('and can be switched back', await box.isChecked() && !p.errs.length, p.errs);
	await p.evaluate(() => { location.hash = '#/demos'; }); await p.waitForTimeout(1500); await p.screenshot({ path: path.join(out, 'demos.png') });
	await p.evaluate(() => { location.hash = '#/welcome'; }); await p.waitForTimeout(1500); await p.getByText('Shortcode', { exact: true }).nth(1).click().catch(() => {}); await p.waitForTimeout(400); const t = await p.locator('#tsm_team_section_block').innerText(); check('the help names the menu as it is', /Add New ShortCode/.test(t) && !/All Items/.test(t)); await p.screenshot({ path: path.join(out, 'welcome.png'), fullPage: true });
	const menu = await p.locator('#menu-posts-tsb').innerText(); check('menu', /Team Section/.test(menu), menu.replace(/\s*\n\s*/g, ' > ')); await p.close();
});
await browser.close();
fs.writeFileSync(path.join(out, 'report3.json'), JSON.stringify(rows, null, 1));
console.log(`${rows.filter(r => r.ok).length}/${rows.length} passed`);
