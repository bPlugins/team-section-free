/**
 * Capture one plugin folder in a throwaway WordPress (WordPress Playground, SQLite, in memory).
 *   node capture.mjs <plugin-dir> <out-dir> [port] [slug-regex]
 * Writes <out>/<slug>-<width>.png and <out>/result.json (DOM, computed styles, console errors, outside requests).
 */
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(process.env.REG_DEPS ? path.join(process.env.REG_DEPS, 'x.js') : import.meta.url);
const { chromium } = require('playwright');

const [pluginDir, outDir, port = '9410', filter = '.'] = process.argv.slice(2);
const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
const out = path.resolve(outDir);
fs.mkdirSync(out, { recursive: true });
// Left over from an earlier run it would make the server look ready too soon.
if (!process.env.REG_BASE) fs.rmSync(path.join(out, 'pages.json'), { force: true });
const base = `http://127.0.0.1:${port}`;
// REG_BASE=1: a site with these fixtures already runs on that port, and its pages.json is in <out>.
fs.writeFileSync(path.join(out, 'blueprint.json'), JSON.stringify({
	steps: [
		{ step: 'activatePlugin', pluginPath: 'team-section/index.php' },
		{ step: 'runPHP', code: "<?php require '/fixtures/seed.php';" },
		// The fixtures stand for a site that is being updated: it has blocks but no font setting yet, so the next request
		// chooses it. REG_FONTS=new keeps what activation chose on the still empty site (off).
		...[{ step: 'runPHP', code: `<?php require '/wordpress/wp-load.php'; ${'on' === process.env.REG_FONTS ? "update_option('tsbk_settings', ['google_fonts' => true]);" : "delete_option('tsbk_settings');"}` }],
		...(process.env.REG_PHP ? [{ step: 'runPHP', code: `<?php require '/fixtures/${process.env.REG_PHP}';` }] : []),
	],
}));
const cli = path.join(path.dirname(require.resolve('@wp-playground/cli/package.json')), 'wp-playground.js');
const log = fs.openSync(path.join(out, 'server.log'), 'w');
const server = process.env.REG_BASE ? { kill() {}, exitCode: null } : spawn(process.execPath, [cli, 'server', '--port', port, '--workers', '2', '--login', '--wp', process.env.REG_WP || 'latest', '--php', process.env.REG_PHPVER || '8.3',
	'--mount-dir', path.resolve(pluginDir), '/wordpress/wp-content/plugins/team-section',
	'--mount-dir', path.join(here, 'fixtures'), '/fixtures', '--mount-dir', out, '/out',
	'--blueprint', path.join(out, 'blueprint.json')], { stdio: ['ignore', log, log] });
const stop = () => { try { server.kill(); } catch (e) { /* already gone */ } };
process.on('exit', stop);

const until = Date.now() + Number(process.env.REG_WAIT || 150000);
for (;;) {
	if (Date.now() > until || null !== server.exitCode) { console.error('server did not start:\n' + fs.readFileSync(path.join(out, 'server.log'), 'utf8').slice(-1500)); process.exit(1); }
	if (process.env.REG_BASE) break;
	if (fs.existsSync(path.join(out, 'pages.json')) && /ready|running/i.test(fs.readFileSync(path.join(out, 'server.log'), 'utf8'))) break;
	await new Promise(r => setTimeout(r, 500));
}
const info = JSON.parse(fs.readFileSync(path.join(out, 'pages.json'), 'utf8'));
const slugs = Object.keys(info.ids).filter(s => new RegExp(filter).test(s));
const browser = await chromium.launch({ executablePath: process.env.REG_CHROME || undefined });
const results = {};
const VIEWS = { 1440: 1000, 900: 1000, 390: 844 };

const probe = () => {
	const el = document.querySelector('.wp-block-tsb-team, .wp-block-tsb-team-members');
	if (!el) return null;
	const pick = (sel, props) => { const n = el.querySelector(sel); if (!n) return null; const c = getComputedStyle(n); return Object.fromEntries(props.map(p => [p, c[p]])); };
	const box = ['color', 'backgroundColor', 'borderTopWidth', 'borderTopLeftRadius', 'boxShadow', 'padding', 'textAlign'];
	const text = ['color', 'fontFamily', 'fontSize', 'fontWeight', 'textTransform', 'margin'];
	const grid = el.querySelector('.tsbTeamMembers, .bptm-items');
	return {
		className: el.className, height: Math.round(el.getBoundingClientRect().height), width: Math.round(el.getBoundingClientRect().width),
		items: el.querySelectorAll('.tsbMember, .bptm-item').length,
		columns: grid ? getComputedStyle(grid).gridTemplateColumns.split(' ').length : 0,
		item: pick('.tsbMember, .bptm-item', box), name: pick('.memberName, .bptm-name', text), role: pick('.memberTitle, .bptm-designation', text),
		photo: pick('.memberPhoto, .bptm-img', ['width', 'height', 'borderTopLeftRadius', 'margin', 'filter']),
		icon: pick('.memberSocial a, .bptm-social-link', ['color', 'backgroundColor', 'width', 'height']),
		links: [...el.querySelectorAll('a')].slice(0, 6).map(a => [a.getAttribute('href'), a.target]),
		html: el.innerHTML.replace(/ (loading|decoding)="\w+"/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/tsbTeamMembers-\d+/g, 'ID').replaceAll(location.origin, '').slice(0, 200000),
		brokenImages: [...el.querySelectorAll('img')].filter(i => !i.naturalWidth).length,
		overflowX: document.documentElement.scrollWidth > innerWidth + 1,
	};
};
const queue = slugs.flatMap(s => Object.keys(VIEWS).map(w => [s, Number(w)]));
const worker = async () => {
	const ctx = await browser.newContext({ reducedMotion: 'reduce', deviceScaleFactor: 1 });
	const page = await ctx.newPage();
	let rec;
	await page.route('**/*', r => {
		const u = r.request().url();
		if (/gravatar\.com/.test(u)) return r.abort();
		if (u.startsWith(base) || u.startsWith('data:') || u.startsWith('blob:')) return r.continue();
		rec?.outside.push(u.split('&ver')[0]);
		return r.abort();
	});
	page.on('pageerror', e => rec?.errors.push(String(e.message).slice(0, 300)));
	page.on('response', r => { if (r.status() >= 400 && r.url().startsWith(base)) rec?.errors.push(`${r.status()} ${r.url().replace(base, '')}`); });
	page.on('requestfailed', r => { if (r.url().startsWith(base) && !/ERR_ABORTED/.test(r.failure()?.errorText)) rec?.errors.push(`${r.failure()?.errorText} ${r.url().replace(base, '')}`); });
	for (let job; (job = queue.shift());) {
		const [slug, width, firstErrors] = job;
		rec = results[`${slug}-${width}`] = { errors: [], outside: [], ...(firstErrors ? { retriedAfter: firstErrors } : {}) };
		try {
			await page.setViewportSize({ width, height: VIEWS[width] });
			await page.goto(`${base}/?page_id=${info.ids[slug]}`, { waitUntil: 'load', timeout: 45000 });
			await page.addStyleTag({ content: '#wpadminbar{display:none!important}html{margin-top:0!important}header.wp-block-template-part,footer.wp-block-template-part,.wp-block-search{display:none!important}' });
			await page.evaluate(async () => { const imgs = [...document.querySelectorAll('img')];
				imgs.forEach(i => { i.loading = 'eager'; i.decoding = 'sync'; });
				await Promise.race([Promise.all(imgs.map(i => i.complete || new Promise(r => { i.onload = i.onerror = r; }))), new Promise(r => setTimeout(r, 15000))]);
				// Photos use decoding="async": without this some are not painted yet.
				await Promise.all(imgs.map(i => i.decode().catch(() => {})));
				await document.fonts.ready; });
			await page.waitForTimeout(250);
			rec.phpNotice = /<b>(Warning|Fatal error|Notice|Deprecated)<\/b>/.test(await page.content());
			rec.dom = await page.evaluate(probe);
			const el = page.locator('.wp-block-tsb-team, .wp-block-tsb-team-members').first();
			const shot = { path: path.join(out, `${slug}-${width}.png`) };
			// A blank block has no height to photograph; that itself is recorded in rec.dom.
			if (rec.dom && rec.dom.height > 0) {
				// Large photos can be painted late: keep shooting until two shots are identical.
				let last = await el.screenshot(), stable = false;
				for (let i = 0; i < 8 && !stable; i++) {
					await page.waitForTimeout(120);
					const next = await el.screenshot();
					stable = next.equals(last);
					last = next;
				}
				if (!stable) rec.unstable = true;
				fs.writeFileSync(shot.path, last);
			}
		} catch (e) { rec.errors.push('CAPTURE ' + String(e.message).split('\n')[0]); }
		// One retry separates a hiccup of the small test server from a real fault. The first error stays in the record.
		if (rec.errors.length && !firstErrors) queue.push([slug, width, rec.errors]);
	}
	await ctx.close();
};
await Promise.all(Array.from({ length: 4 }, worker));
await browser.close();
fs.writeFileSync(path.join(out, 'result.json'), JSON.stringify({ env: { wp: info.wp, php: info.php, theme: info.theme }, results }, null, 1));
const bad = Object.entries(results).filter(([, r]) => r.errors.length || r.phpNotice);
console.log(`${path.basename(out)}: ${Object.keys(results).length} captures, ${bad.length} with errors, WP ${info.wp} PHP ${info.php} theme ${info.theme}`);
Object.entries(results).filter(([, r]) => r.retriedAfter).forEach(([k, r]) => console.log('   retried', k, r.retriedAfter[0]));
Object.entries(results).filter(([, r]) => r.unstable).forEach(([k]) => console.log('   never settled', k));
bad.slice(0, 8).forEach(([k, r]) => console.log('  ', k, r.phpNotice ? 'PHP notice' : '', r.errors[0] || ''));
if (process.env.REG_THEN) {
	// Run a second script against the same server: node <script> <out> <base-url>
	const { spawnSync } = await import('node:child_process');
	spawnSync(process.execPath, [path.join(here, process.env.REG_THEN), out, base], { stdio: 'inherit' });
}
stop();
process.exit(0);
