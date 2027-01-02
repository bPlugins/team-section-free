/**
 * Compare two capture folders.   node compare.mjs <before> <after> [slug-regex]
 * REG_IGNORE=<regex>: parts of the HTML that may be new, such as ' tsbk-[\\w-]+'.
 * Reports pixel differences and changed computed styles / DOM. Exit code 1 when anything differs.
 */
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(process.env.REG_DEPS ? path.join(process.env.REG_DEPS, 'x.js') : import.meta.url);
const { PNG } = require('pngjs');
const pm = require('pixelmatch');
const pixelmatch = pm.default || pm;
const [before, after, filter = '.'] = process.argv.slice(2);
const load = d => JSON.parse(fs.readFileSync(path.join(d, 'result.json'), 'utf8')).results;
const A = load(before), B = load(after);
let same = 0; const diffs = [];
for (const key of Object.keys(A).filter(k => k in B && new RegExp(filter).test(k))) {
	const notes = [];
	const ignore = new RegExp(process.env.REG_IGNORE || '(?!)', 'g');
	for (const r of [A, B]) if (r[key].dom?.html) r[key].dom.html = r[key].dom.html.replace(ignore, '');
	const flat = (o, p = '') => Object.entries(o || {}).flatMap(([k, v]) => v && 'object' === typeof v && !Array.isArray(v) ? flat(v, p + k + '.') : [[p + k, JSON.stringify(v)]]);
	const a = Object.fromEntries(flat(A[key].dom)), b = Object.fromEntries(flat(B[key].dom));
	for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) if (a[k] !== b[k]) notes.push('html' === k ? 'html changed' : `${k}: ${a[k]} -> ${b[k]}`);
	if (JSON.stringify([...A[key].outside].sort()) !== JSON.stringify([...B[key].outside].sort())) notes.push(`outside requests: ${A[key].outside} -> ${B[key].outside}`);
	if (B[key].errors.length || B[key].phpNotice) notes.push('errors: ' + (B[key].errors[0] || 'PHP notice'));
	const f = d => path.join(d, key + '.png');
	if (fs.existsSync(f(before)) !== fs.existsSync(f(after))) notes.push('one side is blank');
	else if (fs.existsSync(f(before))) {
		const x = PNG.sync.read(fs.readFileSync(f(before))), y = PNG.sync.read(fs.readFileSync(f(after)));
		if (x.width !== y.width || x.height !== y.height) notes.push(`size ${x.width}x${x.height} -> ${y.width}x${y.height}`);
		else { const n = pixelmatch(x.data, y.data, null, x.width, x.height, { threshold: 0.1 }); if (n > 20) notes.push(`${n} px (${(100 * n / x.width / x.height).toFixed(2)}%)`); }
	}
	if (notes.length) diffs.push([key, notes]); else same++;
}
console.log(`${before} vs ${after}: ${same} identical, ${diffs.length} different`);
diffs.forEach(([k, n]) => console.log(`- ${k}: ${n.join('; ')}`));
process.exit(diffs.length ? 1 : 0);
