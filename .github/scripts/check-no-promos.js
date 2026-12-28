#!/usr/bin/env node
/**
 * Fails when removed code comes back into the shipped files: the Freemius SDK, the promo banner, the deal
 * page, "Our Plugins", or the dashboard loading data, images or fonts from another server.
 *
 * Allowed: links that open when clicked (checkout, docs, demos) and changelog lines about past versions.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..', '..');
const walk = (p) => !fs.existsSync(path.join(root, p)) ? [] : fs.statSync(path.join(root, p)).isDirectory()
	? fs.readdirSync(path.join(root, p)).flatMap((f) => walk(`${p}/${f}`)) : [p];

const rules = [
	[/\.php$/, /freemius|fs_lite_dynamic_init|BPluginsFSLite|PromoBanner|TSB\\Deal|bfcm/i, 'SDK, banner or deal code'],
	[/^build\/admin-.*\.js$/, /api\.bplugins\.com/, 'dashboard fetches from api.bplugins.com (use the bundled data)'],
	[/^build\/admin-.*\.js$/, /ps\.w\.org|api\.wordpress\.org/, 'dashboard loads from WordPress.org (bundle it)'],
	[/^build\/admin-.*\.js$/, /tsbDeal|bfcm|bPlDashboardOurPlugins/, 'deal page or Our Plugins page'],
	[/^build\/admin-.*\.css$/, /@import[^;]*https?:/, 'dashboard CSS loads from another server'],
];

const errors = [];
if (fs.existsSync(path.join(root, 'vendor'))) errors.push('vendor/: the SDK folder is back');
if (!fs.existsSync(path.join(root, 'uninstall.php'))) errors.push('uninstall.php is missing: deleting the plugin fails on sites that opted in to the old SDK');

for (const file of ['index.php', 'uninstall.php', 'includes', 'build'].flatMap(walk)) {
	for (const [name, re, why] of rules) {
		if (name.test(file) && re.test(fs.readFileSync(path.join(root, file), 'utf8'))) errors.push(`${file}: ${why}`);
	}
}

if (errors.length) {
	console.error('Removed code found:\n');
	errors.forEach((e) => console.error(`  ✖ ${e}`));
	process.exit(1);
}
console.log('No SDK, promo or outside dashboard requests in the shipped files.');
