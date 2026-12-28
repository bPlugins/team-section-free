/**
 * Click-through and editor checks against a running fixture server:  node interact.mjs <out-dir> <base-url>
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
const open = async (width = 1440) => {
	const page = await (await browser.newContext({ viewport: { width, height: 1000 } })).newPage();
	page.errs = []; page.on('pageerror', e => page.errs.push(e.message));
	await page.route('**/*', r => (/^(http:\/\/127\.0\.0\.1|data:|blob:)/.test(r.request().url()) ? r.continue() : r.abort()));
	return page;
};
const layer = async (kind, width) => {
	const page = await open(width);
	await page.goto(`${base}/?page_id=${ids['builder-' + kind]}`, { waitUntil: 'load' });
	const dialogs = page.locator('drawer' === kind ? '.bptm-drawer.is-open' : '[role=dialog]:visible');
	const before = await dialogs.count();
	await page.locator('.wp-block-tsb-team-members .bptm-name').first().click();
	await page.waitForTimeout(600);
	check(`${kind} opens on click @${width}`, before === 0 && await dialogs.count() === 1);
	const shot = path.join(out, `open-${kind}-${width}.png`);
	await page.screenshot({ path: shot });
	const first = await dialogs.first().innerText().catch(() => '');
	await page.keyboard.press('ArrowRight'); await page.waitForTimeout(600);
	const second = await dialogs.first().innerText().catch(() => '');
	check(`${kind} arrow key moves to next member @${width}`, first && second && first !== second);
	await page.keyboard.press('Escape'); await page.waitForTimeout(600);
	check(`${kind} closes with ESC @${width}`, await dialogs.count() === 0);
	check(`${kind} no JS errors @${width}`, !page.errs.length, page.errs[0] || '');
	await page.context().close();
};
if (!process.env.REG_NOLAYERS) await Promise.all([layer('popup', 1440), layer('panel', 1440), layer('drawer', 1440), layer('popup', 390)]).catch(e => check('layers', false, e.message.split('\n')[0]));

const editor = async slug => {
	const page = await open();
	await page.goto(`${base}/wp-admin/post.php?post=${ids[slug]}&action=edit`, { waitUntil: 'load', timeout: 60000 });
	await page.waitForFunction(() => window.wp?.data?.select('core/block-editor')?.getBlocks().length > 0, null, { timeout: 60000 });
	// theme6 is expected to show no members; every other fixture must show some.
	if (!/theme([5-9]|1\d)/.test(slug)) await page.waitForFunction(() => (document.querySelector('iframe[name="editor-canvas"]')?.contentDocument || document).querySelector('.tsbMember, .bptm-item'), null, { timeout: 30000 });
	await page.waitForTimeout(2500);
	const r = await page.evaluate(() => {
		const s = wp.data.select('core/block-editor'), b = s.getBlocks()[0];
		const frame = document.querySelector('iframe[name="editor-canvas"]')?.contentDocument || document;
		return { name: b.name, valid: b.isValid, dirty: wp.data.select('core/editor').isEditedPostDirty(), content: wp.data.select('core/editor').getEditedPostContent(), saved: wp.data.select('core/editor').getCurrentPost().content,
			items: frame.querySelectorAll('.tsbMember, .bptm-item').length, crash: !!frame.querySelector('.block-editor-warning') };
	});
	check(`editor ${slug}: valid, no crash`, r.valid && !r.crash && r.name.startsWith('tsb/'), `${r.name}, ${r.items} members`);
	check(`editor ${slug}: opening does not change saved content`, !r.dirty && r.content.trim() === String(r.saved.raw ?? r.saved).trim(), r.dirty ? 'post became dirty' : '');
	await page.evaluate(() => { const d = wp.data; d.dispatch('core/preferences')?.set('core/edit-post', 'welcomeGuide', false); d.dispatch('core/block-editor').selectBlock(d.select('core/block-editor').getBlocks()[0].clientId); d.dispatch('core/edit-post')?.openGeneralSidebar?.('edit-post/block'); });
	await page.waitForTimeout(1200);
	const side = page.locator('.interface-complementary-area, .editor-sidebar').last();
	const grab = async () => (await side.locator('button.components-panel__body-toggle, [role=tab], .components-tab-panel__tabs-item').allInnerTexts()).map(t => t.trim()).filter(Boolean);
	const general = await grab();
	await page.screenshot({ path: path.join(out, `editor-${slug}.png`) });
	const style = side.getByRole('tab', { name: 'Style', exact: true }).or(side.locator('button', { hasText: /^Style$/ })).first();
	let styled = []; if (await style.count()) { await style.click(); await page.waitForTimeout(700); styled = await grab(); await page.screenshot({ path: path.join(out, `editor-${slug}-style.png`) }); }
	check(`editor ${slug}: settings panels shown`, general.length > 1, `General: ${[...new Set(general)].join(' | ')} -- Style: ${styled.join(' | ')}`);
	check(`editor ${slug}: no JS errors`, !page.errs.length, page.errs[0] || '');
	await page.context().close();
};
// One editor at a time: two at once can exhaust the memory of a small machine. REG_EDIT picks a subset.
const slugs = (process.env.REG_EDIT || 'team-default,team-custom,team-v1,team-theme6,builder-default,builder-custom,builder-table-1').split(',').filter(Boolean);
for (const s of slugs) await editor(s).catch(e => check(`editor ${s}`, false, e.message.split('\n')[0]));
await browser.close();
fs.writeFileSync(path.join(out, 'interact.json'), JSON.stringify(rows, null, 1));
console.log(`${rows.filter(r => r.ok).length}/${rows.length} passed`);
