/**
 * Admin dashboard, Plugins page and post list, against a running fixture server:
 *   REG_THEN=dashboard.mjs node capture.mjs <plugin-dir> <out-dir> <port> '^team-default$'
 * REG_NET=<folder with product.json, icon.svg, icon-128x128.png> answers what 3.0.2 loads from other servers.
 */
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(process.env.REG_DEPS ? path.join(process.env.REG_DEPS, 'x.js') : import.meta.url);
const { chromium } = require('playwright');
const [out, base] = process.argv.slice(2);
const net = process.env.REG_NET;
const dash = `${base}/wp-admin/edit.php?post_type=tsb&page=team-section-dashboard`;
const browser = await chromium.launch({ executablePath: process.env.REG_CHROME || undefined });
const result = { tabs: {}, checks: [] };
const check = (name, ok, extra = '') => { result.checks.push({ name, ok: !!ok, extra: String(extra) }); console.log(ok ? 'PASS' : 'FAIL', name, extra); };
// One login for all pages: parallel first visits can race for the session.
const ctx = await browser.newContext({ reducedMotion: 'reduce' });
{ const p = await ctx.newPage(); await p.goto(`${base}/wp-admin/`, { waitUntil: 'load', timeout: 60000 }); await p.close(); }
const open = async width => {
	const page = await ctx.newPage();
	await page.setViewportSize({ width, height: 1000 });
	page.errs = []; page.outside = [];
	page.on('pageerror', e => page.errs.push(e.message));
	await page.route('**/*', r => {
		const u = r.request().url();
		if (/^(http:\/\/127\.0\.0\.1|data:|blob:)/.test(u)) return r.continue();
		if (!/gravatar\.com/.test(u)) page.outside.push(u.split('?')[0]);
		if (/fonts\.g/.test(u)) return r.continue();
		const file = net && (/api\.bplugins\.com.*products/.test(u) ? 'product.json' : /icon\.svg/.test(u) ? 'icon.svg' : /icon-128/.test(u) ? 'icon-128x128.png' : '');
		return file ? r.fulfill({ path: path.join(net, file), headers: { 'access-control-allow-origin': '*' } }) : r.abort();
	});
	return page;
};
const TABS = ['welcome', 'blocks', 'demos', 'pricing', 'feature-comparison', 'settings'];
await Promise.all([1440, 900, 390].map(async width => {
	const page = await open(width);
	for (const tab of TABS) {
		page.errs.length = 0; page.outside.length = 0;
		await page.goto('about:blank');
		await page.goto(`${dash}#/${tab}`, { waitUntil: 'load', timeout: 60000 });
		// The small test server sometimes drops a request under load: reload once.
		await page.waitForSelector('.tsbkDashboardMain > *', { timeout: 15000 }).catch(async () => { page.errs.length = 0; await page.reload({ waitUntil: 'load' }); await page.waitForSelector('.tsbkDashboardMain > *', { timeout: 30000 }).catch(async e => { console.log(`STUCK ${tab}-${width}`, page.url(), page.errs, (await page.content()).replace(/\s+/g, ' ').slice(0, 300)); await page.screenshot({ path: path.join(out, 'stuck.png') }); throw e; }); });
		await page.waitForTimeout(1500);
		await page.evaluate(() => document.fonts.ready);
		const html = await page.content();
		result.tabs[`${tab}-${width}`] = {
			errors: [...page.errs], outside: [...new Set(page.outside)], php: /<b>(Warning|Fatal error|Notice|Deprecated)<\/b>/.test(html),
			...(await page.evaluate(() => ({
				header: [...document.querySelectorAll('.tsbkDashboardHeader a, .tsbkDashboardHeader button')].map(e => e.textContent.trim()).filter(Boolean),
				text: document.querySelector('.tsbkDashboardMain').innerText,
				links: [...document.querySelectorAll('.tsbkDashboardMain a')].map(a => a.getAttribute('href')),
				font: getComputedStyle(document.querySelector('.tsbkDashboardMain h1, .tsbkDashboardMain h2') || document.body).fontFamily,
				loaded: [...document.fonts].filter(f => 'loaded' === f.status).map(f => f.family).filter((f, i, a) => a.indexOf(f) === i).sort(),
				broken: [...document.querySelectorAll('.tsbkDashboard img')].filter(i => i.complete && !i.naturalWidth).length,
			}))),
		};
		await page.locator('.tsbkDashboard').screenshot({ path: path.join(out, `dash-${tab}-${width}.png`) });
	}
	await page.close();
}));
const bad = Object.entries(result.tabs).filter(([, t]) => t.errors.length || t.php || t.broken);
check('all tabs: no JavaScript or PHP error, no broken image', !bad.length, bad.map(([k, t]) => k + ' ' + t.errors[0]).join('; '));
check('header buttons', true, JSON.stringify(result.tabs['welcome-1440'].header));
check('outside requests', true, JSON.stringify([...new Set(Object.values(result.tabs).flatMap(t => t.outside))]));

check('no setting that promises to delete data', !/Danger Zone|Delete plugin data/i.test(result.tabs['settings-1440'].text), result.tabs['settings-1440'].text.length);

const page = await open(1440);
await page.goto(`${dash}#/our-plugins`, { waitUntil: 'load' }); await page.waitForTimeout(1200);
check('old #/our-plugins address', !page.errs.length, new URL(page.url()).hash);
for (const [tab, name] of [['settings', 'Google Fonts setting'], ['blocks', 'block switch']]) {
	// On the Blocks page only Team Builder has a switch.
	// Settings has only the Google Fonts switch (its effect is tested in fonts.mjs).
	const boxes = page.locator('.tsbkDashboardMain input[type=checkbox]'), box = 'settings' === tab ? boxes.last() : boxes.first();
	const go = async () => { await page.goto('about:blank'); await page.goto(`${dash}#/${tab}`, { waitUntil: 'load' }); await box.waitFor({ state: 'attached' }); await page.waitForTimeout(1200); };
	// Leaves the page only after the server has answered; a fixed pause was too short on a busy computer.
	const flip = async () => { const saved = page.waitForResponse(r => r.url().includes('admin-ajax.php') && 'POST' === r.request().method(), { timeout: 30000 }).then(async r => `${r.status()} ${(await r.text()).slice(0, 80)}`, () => 'no save request'); await box.evaluate(e => e.click()); answers.push(await saved); await page.waitForTimeout(300); };
	const answers = [];
	await go(); const a = await box.isChecked(); await flip(); await go(); const b = await box.isChecked(); await flip(); await go();
	check(`${name} saves and restores`, a !== b && a === await box.isChecked(), `${a} -> ${b} -> ${await box.isChecked()} ${answers.join(' | ')}`);
}
page.errs.length = 0; page.outside.length = 0;
await page.goto(`${base}/wp-admin/plugins.php`, { waitUntil: 'load' });
result.pluginRow = await page.locator('tr[data-plugin="team-section/index.php"] .row-actions a').evaluateAll(a => a.map(e => [e.textContent, e.getAttribute('href').replace(/_wpnonce=\w+/, '')]));
check('Plugins page', !page.errs.length, JSON.stringify(result.pluginRow.map(r => r[0])));
result.assets = await page.locator('script[src*="team-section"], link[href*="team-section"]').evaluateAll(e => e.map(x => (x.src || x.href).replace(/.*team-section\//, '').split('?')[0]));
check('plugin files loaded on the Plugins page', true, JSON.stringify(result.assets));
await page.goto(`${base}/wp-admin/edit.php?post_type=tsb`, { waitUntil: 'load' });
result.menu = await page.locator('#menu-posts-tsb li a').allInnerTexts();
check('menu', !page.errs.length, JSON.stringify(result.menu));
await page.screenshot({ path: path.join(out, 'dash-list.png') });
fs.writeFileSync(path.join(out, 'dashboard.json'), JSON.stringify(result, null, 1));
await browser.close();
