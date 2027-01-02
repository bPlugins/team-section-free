/**
 * Harmful saved values on the front end, both blocks in the Widgets editor and the Customizer, the ShortCode editor and
 * list, and the standalone Team Builder beside this plugin:
 *   REG_PHP=attack.php REG_THEN=hardening.mjs node capture.mjs <plugin-dir> <out-dir> <port> '^team-default$'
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
const check = (name, ok, extra = '') => { rows.push({ name, ok: !!ok, extra: String(extra) }); console.log(ok ? 'PASS' : 'FAIL', name, String(extra).slice(0, 300)); };
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, permissions: ['clipboard-read', 'clipboard-write'] });
{ const p = await ctx.newPage(); await p.goto(`${base}/wp-admin/`, { waitUntil: 'load', timeout: 60000 }); await p.close(); }
const open = async () => { const p = await ctx.newPage(); p.errs = []; p.outside = []; p.on('pageerror', e => p.errs.push(e.message)); await p.route('**/*', r => { const u = r.request().url(); if (/^(http:\/\/127\.0\.0\.1|data:|blob:)/.test(u)) return r.continue(); if (!/gravatar\.com/.test(u)) p.outside.push(u); return r.abort(); }); return p; };
const only = new RegExp(process.env.REG_ONLY || '.');
const step = async (name, run) => only.test(name) && run().catch(e => check(name, false, e.message.split('\n')[0]));

for (const slug of Object.keys(ids).filter(s => s.startsWith('x-'))) await step(slug, async () => {
	const p = await open(); await p.goto(`${base}/?page_id=${ids[slug]}`, { waitUntil: 'load' }); await p.waitForTimeout(500);
	const r = await p.evaluate(() => { const B = [...document.querySelectorAll('.wp-block-tsb-team')]; const cs = e => e && getComputedStyle(e);
		return { good: B.some(b => b.textContent.includes('GOODBLOCK')), text: B.map(b => b.querySelector('.memberName')?.textContent), color: cs(B[0]?.querySelector('.memberName'))?.color, body: cs(document.body).backgroundColor, pwned: !!window.PWNED,
			fixed: B.flatMap(b => [...b.querySelectorAll('*')]).filter(e => 'fixed' === cs(e).position).length, links: B.flatMap(b => [...b.querySelectorAll('a')].map(a => a.getAttribute('href'))), styles: B.flatMap(b => [...b.querySelectorAll('.memberDetails [style]')].map(e => e.getAttribute('style'))), icons: B.flatMap(b => [...b.querySelectorAll('.memberSocial i')].map(e => e.className)),
			grid: cs(document.querySelector('#outside'))?.gridTemplateColumns.split(' ').length, dash: cs(document.querySelector('#outside i'))?.fontFamily, lists: [...document.querySelectorAll('[data-bptm-uid]')].map(e => e.querySelectorAll('.bptm-item').length + ' ' + e.offsetHeight) }; });
	check(`${slug}: the good block beside it is shown`, r.good, JSON.stringify(r.text));
	check(`${slug}: no script, no outside request, page not restyled, nothing laid over it`, !r.pwned && !p.outside.length && 'rgb(9, 9, 9)' !== r.body && !r.fixed && !r.links.some(l => /script:/i.test(l || '')), JSON.stringify([p.outside, r.body, r.fixed]));
	check(`${slug}: no JS error`, !p.errs.length, p.errs[0] || '');
	if ('x-quote' === slug) check('a quote is shown as text', 'A"}x' === r.text[0], r.text[0]);
	if ('x-inject' === slug) check('no value can be added through a name', r.text[0]?.includes('nameColor') && 'rgb(1, 2, 3)' !== r.color, r.color);
	if ('x-overlay' === slug) check('only text styling is kept', r.styles.every(s => /^color:#cc0000$/.test(s)) && r.styles.length === 1, JSON.stringify(r.styles));
	if ('x-script' === slug) check('icon classes are plain names', r.icons.every(c => !/[^\w\s-]/.test(c)), JSON.stringify(r.icons));
	if ('x-theme-css' === slug) check('a .columns-3 or .dashicons outside the block is left alone', 1 === r.grid && 'serif' === r.dash, `${r.grid} ${r.dash}`);
	if ('x-balance' === slug) { const n = await p.evaluate(() => [...document.querySelectorAll('.wp-block-tsb-team style')].map(e => e.sheet.cssRules.length)); check('a broken bracket or quote drops only its own value', 7 === n.length && n.every(c => c === n[6]), n.join(' ')); check('the other half of the padding is kept', '9px 0px' === await p.locator('.wp-block-tsb-team').nth(2).locator('.tsbMember').evaluate(e => getComputedStyle(e).padding), ''); }
	if ('x-align' === slug) { const c = await p.evaluate(() => [...document.querySelectorAll('.wp-block-tsb-team, .wp-block-tsb-team-members')].map(e => e.className)); check('align adds no class of its own', 4 === c.length && !/tsbx|onmouse/.test(c.join()) && /alignwide/.test(c[0]) && /alignwide/.test(c[1]), c.join(' | ')); }
	if ('x-extra' === slug) { const t = await p.locator('body').innerText(); check('the shortcode shows only the teams of its post', !/EXTRA/.test(t) && 2 === (t.match(/GOODBLOCK/g) || []).length, (t.match(/EXTRA \w+/g) || []).join()); }
	await p.close();
});

await step('password', async () => {
	// A visitor without the administrator's session.
	const c = await browser.newContext(); await c.addCookies([{ name: 'playground_auto_login_already_happened', value: '1', url: base }]); const p = await c.newPage(); await p.goto(`${base}/?page_id=${ids['edge-sc-locked']}`, { waitUntil: 'load' });
	const from = p.url(), before = await p.locator('.tsbMember').count(); await p.fill('input[name=post_password]', 'pw'); await Promise.all([p.waitForNavigation({ waitUntil: 'load' }), p.click('.post-password-form [type=submit]')]); await p.waitForTimeout(800);
	const after = await p.locator('.tsbMember').count(); check('password of a ShortCode post: back on the same page, team shown', 0 === before && after > 0 && new URL(from).pathname === new URL(p.url()).pathname, `${from} -> ${p.url()}, ${after} members, title ${await p.title()}`); await c.close();
});

const wait = p => p.waitForFunction(() => window.wp?.data?.select('core/block-editor') && window.wp?.blocks?.getBlockType('tsb/team'), null, { timeout: 60000 });
await step('old shortcode post', async () => {
	const p = await open(); await p.goto(`${base}/wp-admin/post.php?post=${ids['old-shortcode']}&action=edit`, { waitUntil: 'load' }); await wait(p); await p.waitForTimeout(3000);
	const r = await p.evaluate(() => { const s = wp.data.select('core/block-editor'), e = wp.data.select('core/editor'); return { n: s.getBlocks().map(b => b.name), dirty: e.isEditedPostDirty(), lock: s.getTemplateLock(), can: s.canInsertBlockType('core/heading'), same: e.getEditedPostContent().trim() === (e.getCurrentPost().content.raw ?? e.getCurrentPost().content).trim() }; });
	check('old ShortCode post opens unchanged', 'tsb/team' === r.n.join() && !r.dirty && r.same && !p.errs.length, JSON.stringify(r) + (p.errs[0] || ''));
	check('a heading can be added to it', r.can && !r.lock);
	await p.evaluate(() => wp.data.dispatch('core/block-editor').insertBlock(wp.blocks.createBlock('core/heading', { content: 'HEADINGTEXT' }), 0)); await p.evaluate(() => wp.data.dispatch('core/editor').savePost());
	await p.waitForTimeout(1500); const saved = await p.evaluate(() => { const e = wp.data.select('core/editor'); return e.didPostSaveRequestSucceed() && e.getCurrentPost().content; });
	check('and is saved with the block', /HEADINGTEXT/.test(saved?.raw ?? saved) && /wp:tsb\/team /.test(saved?.raw ?? saved)); await p.close();
});
await step('new shortcode post', async () => {
	const p = await open(); await p.goto(`${base}/wp-admin/post-new.php?post_type=tsb`, { waitUntil: 'load' }); await wait(p);
	const f = () => p.frames().find(x => 'editor-canvas' === x.name()) || p.mainFrame(); await p.waitForTimeout(3000);
	await p.evaluate(() => wp.data.dispatch('core/preferences')?.set('core/edit-post', 'welcomeGuide', false)); await f().waitForSelector('.tsb-block-selector'); await p.waitForTimeout(500);
	const names = await f().locator('.tsb-block-selector button .text').allInnerTexts(); await p.screenshot({ path: path.join(out, 'selector.png') });
	check('selector offers the two blocks', 'Team Section,Team Builder' === names.join(), names.join());
	await f().locator('.tsb-block-selector button').first().click({ force: true }); await p.waitForTimeout(1500);
	const b = await p.evaluate(() => wp.data.select('core/block-editor').getBlocks().map(x => x.name)); check('a click inserts the block', 'tsb/team' === b.join() && !p.errs.length, b.join() + (p.errs[0] || '')); await p.close();
});
await step('shortcode list', async () => {
	const p = await open(); await p.goto(`${base}/wp-admin/edit.php?post_type=tsb`, { waitUntil: 'load' }); const i = p.locator('.tsbk-admin-shortcode input').first(); const v = await i.inputValue(); await i.click(); await p.waitForTimeout(200);
	const t = await p.locator('.tsbk-admin-shortcode .tsbk-tooltip').first().textContent(), clip = await p.evaluate(() => navigator.clipboard.readText()).catch(() => 'n/a'); check('a click in the list copies the shortcode', /Copied/.test(t) && !p.errs.length && ('n/a' === clip || v === clip), `${v} | ${t} | ${clip}`); await p.close();
});
const admin = async (name, url) => { const p = await open(); await p.goto(`${base}${url}`, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(1000); const h = await p.content(); check(name, !/critical error|Fatal error/i.test(h) && !p.errs.length, p.errs[0] || ''); return p; };
await step('standalone Team Builder', async () => {
	let p = await admin('Plugins page', '/wp-admin/plugins.php'); const link = p.locator('tr[data-plugin="team-section/index.php"] .row-actions a', { hasText: /upgrade/i }); check('one plain upgrade link', 1 === await link.count() && !(await link.getAttribute('style')), await link.count());
	await p.locator('tr[data-plugin="zz-team-builder/index.php"] .activate a').click(); await p.waitForLoadState('load'); const h = await p.content(); check('activating a standalone Team Builder: no fatal error', /Plugin activated/.test(h) && !/fatal error/i.test(h)); await p.close();
	p = await admin('site works with both', `/?page_id=${ids['builder-default']}`); check('Team Builder still shows', await p.locator('.bptm-item').count() > 0); await p.close();
});
await step('widgets', async () => {
	let p = await open(); await p.goto(`${base}/wp-admin/themes.php`, { waitUntil: 'load' }); const href = await p.locator('a.activate[href*="reg-classic"]').first().getAttribute('href'); await p.goto(new URL(href, `${base}/wp-admin/`).href, { waitUntil: 'load' }); await p.close();
	p = await open(); await p.goto(`${base}/wp-admin/widgets.php`, { waitUntil: 'load' }); await wait(p); await p.waitForFunction(() => wp.data.select('core/block-editor').getBlocks().length, null, { timeout: 30000 }); await p.waitForTimeout(3000);
	const add = await p.evaluate(async () => { const s = wp.data.select('core/block-editor'), d = wp.data.dispatch('core/block-editor'); wp.data.dispatch('core/preferences')?.set('core/edit-widgets', 'welcomeGuide', false); const area = s.getBlocks().find(b => 'core/widget-area' === b.name && 'side' === b.attributes.id) || s.getBlocks()[0]; d.updateBlockAttributes(area.clientId, { open: true }); await new Promise(r => setTimeout(r, 800));
		const inner = s.getBlocks(area.clientId); return { area: area.name, id: area.clientId, ok: !!inner }; });
	for (const name of ['tsb/team', 'tsb/team-members']) {
		await p.evaluate(({ name, id }) => { const b = wp.blocks.createBlock(name); wp.data.dispatch('core/block-editor').insertBlock(b, 0, id); window.LAST = b.clientId; }, { name, id: add.id }); await p.waitForTimeout(2500);
		await p.evaluate(() => { wp.data.dispatch('core/block-editor').selectBlock(window.LAST); wp.data.dispatch('core/interface')?.enableComplementaryArea?.('core/edit-widgets', 'edit-widgets/block-inspector'); }); await p.waitForTimeout(1500);
		const r = await p.evaluate(() => { const e = document.querySelector(`[data-block="${window.LAST}"]`); return { shown: e?.querySelectorAll('.tsbMember, .bptm-item').length, crash: !!document.querySelector('.block-editor-warning'), panels: document.querySelectorAll('.interface-complementary-area .components-panel__body').length }; });
		check(`Widgets editor: ${name} works with its settings`, r.shown > 0 && !r.crash && r.panels > 0 && !p.errs.length, JSON.stringify(r) + (p.errs[0] || ''));
	}
	await p.screenshot({ path: path.join(out, 'widgets.png') }); await p.close();
	p = await open(); await p.goto(`${base}/wp-admin/customize.php`, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(6000); check('Customizer opens without a JS error', !p.errs.length, p.errs[0] || ''); await p.close();
});
await browser.close();
fs.writeFileSync(path.join(out, 'hardening.json'), JSON.stringify(rows, null, 1));
console.log(`${rows.filter(r => r.ok).length}/${rows.length} passed`);
