#!/usr/bin/env node
/**
 * Release integrity checks (no build required):
 *  - every block's block.json and render.php are the same in src/ and build/
 *  - the build files that block.json / PHP load exist
 *  - build/ has no source maps (a map means `npm start` output was committed)
 *  - plugin header Version == TSB_VERSION == readme.txt Stable tag
 *  - readme.txt has a changelog entry for the Stable tag
 */
const fs = require('fs');
const path = require('path');
const { isDeepStrictEqual } = require('util');

const root = path.resolve(__dirname, '..', '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(root, p));
const norm = (s) => s.replace(/\r\n/g, '\n').trimEnd();
const errors = [];

const required = [
	'build/admin-dashboard.js', 'build/admin-dashboard.css', 'build/admin-dashboard.asset.php',
	'build/admin-post.js', 'build/admin-post.css', 'build/admin-post.asset.php',
];

const folders = fs.readdirSync(path.join(root, 'src/blocks')).filter((f) => exists(`src/blocks/${f}/block.json`));

for (const folder of folders) {
	const src = `src/blocks/${folder}`;
	const build = `build/blocks/${folder}`;
	const meta = JSON.parse(read(`${src}/block.json`));

	if (!exists(`${build}/block.json`)) {
		errors.push(`missing ${build}/block.json`);
	} else if (!isDeepStrictEqual(meta, JSON.parse(read(`${build}/block.json`)))) {
		errors.push(`${src}/block.json and ${build}/block.json differ: rebuild, or src was changed without building`);
	}

	if (exists(`${src}/render.php`) && exists(`${build}/render.php`) && norm(read(`${src}/render.php`)) !== norm(read(`${build}/render.php`))) {
		errors.push(`${src}/render.php and ${build}/render.php differ: rebuild with --webpack-copy-php`);
	}

	for (const key of ['editorScript', 'script', 'viewScript', 'editorStyle', 'style', 'render']) {
		for (const value of [].concat(meta[key] || [])) {
			if (!value.startsWith('file:./')) continue;
			const file = `${build}/${value.slice('file:./'.length)}`;
			required.push(file);
			if (file.endsWith('.js')) required.push(file.replace(/\.js$/, '.asset.php'));
		}
	}
}

required.filter((f) => !exists(f)).forEach((f) => errors.push(`missing ${f}`));

const walk = (dir) => fs.readdirSync(path.join(root, dir), { withFileTypes: true })
	.flatMap((e) => e.isDirectory() ? walk(`${dir}/${e.name}`) : [`${dir}/${e.name}`]);
walk('build').filter((f) => f.endsWith('.map'))
	.forEach((f) => errors.push(`${f}: source map from a dev build (run npm run build)`));

// version consistency
const readme = read('readme.txt');
const main = read('index.php');
const header = main.match(/^\s*\*\s*Version:\s*([^\s]+)/m)?.[1];
const constant = main.match(/define\(\s*'TSB_VERSION'\s*,.*'([^']+)'\s*\)/)?.[1];
const stable = readme.match(/^Stable tag:\s*([^\s]+)/m)?.[1];

if (!header || !constant || !stable) {
	errors.push(`could not read versions (header=${header}, TSB_VERSION=${constant}, Stable tag=${stable})`);
} else if (header !== constant || header !== stable) {
	errors.push(`version mismatch: header=${header}, TSB_VERSION=${constant}, readme Stable tag=${stable}`);
} else if (!new RegExp(`^=\\s*${stable.replace(/\./g, '\\.')}(?![\\w.])`, 'm').test(readme)) {
	errors.push(`readme.txt has no changelog entry "= ${stable} ..."`);
}

if (errors.length) {
	console.error('Integrity check FAILED:\n');
	errors.forEach((e) => console.error(`  ✖ ${e}`));
	process.exit(1);
}
console.log(`Integrity OK (version ${header}; ${folders.length} blocks in sync; build files present; no source maps).`);
