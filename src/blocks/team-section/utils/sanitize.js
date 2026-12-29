import { sanitizeHTML, sanitizeCSSValue } from '../../../../../bpl-tools/utils/common';

// Text styling that old content may have (WordPress before 5.9 saved coloured text as <span style="color:…">).
// Nothing here can move an element out of its place or lay it over the page.
const TEXT_STYLES = [
	'color', 'background', 'background-color', 'font-family', 'font-size', 'font-style', 'font-weight', 'letter-spacing', 'line-height',
	'text-decoration', 'text-decoration-color', 'text-decoration-line', 'text-decoration-style', 'text-transform', 'vertical-align', 'white-space'
];

const isTextStyle = declaration => {
	const at = declaration.indexOf(':');
	const value = declaration.slice(at + 1).trim();

	return 0 < at && TEXT_STYLES.includes(declaration.slice(0, at).trim().toLowerCase()) && '' !== value && value === sanitizeCSSValue(value);
};

/**
 * Name, title and bio of a member. The markup is cleaned by bpl-tools; of the inline styles only text styling is kept.
 */
export const sanitizeText = input => {
	const html = sanitizeHTML(input);

	if (!/\sstyle=/i.test(html)) {
		return html;
	}

	const doc = new DOMParser().parseFromString(html, 'text/html');

	doc.body.querySelectorAll('[style]').forEach(node => {
		const declarations = node.getAttribute('style').split(';').filter(d => d.trim());
		const kept = declarations.filter(isTextStyle);

		if (!kept.length) {
			node.removeAttribute('style');
		} else if (kept.length < declarations.length) {
			node.setAttribute('style', kept.join(';'));
		}
	});

	return doc.body.innerHTML;
};

// Icon classes: only plain class names. Old blocks may hold them in any order, so there is no fixed pattern.
export const sanitizeClass = value => 'string' === typeof value ? value.split(/\s+/).filter(name => /^[\w-]+$/.test(name)).join(' ') : undefined;

// Whether every bracket and quote is closed. One that is not would swallow the rules that follow it in <style>.
const isBalanced = value => {
	const open = [];
	let quote = '';

	for (const char of value) {
		if (quote) {
			quote = char === quote ? '' : quote;
		} else if ('"' === char || "'" === char) {
			quote = char;
		} else if ('(' === char || '[' === char) {
			open.push('(' === char ? ')' : ']');
		} else if ((')' === char || ']' === char) && char !== open.pop()) {
			return false;
		}
	}

	return !quote && !open.length;
};

// A value printed in <style>. null and undefined stay as they are, so a missing value still makes the rule invalid.
export const cssValue = value => null === value || undefined === value ? value : sanitizeCSSValue(value);

// Text, addresses and font names: never printed as a bare CSS value (bpl-tools quotes a font name and an image address).
const NOT_CSS = ['name', 'title', 'bio', 'photo', 'social', 'url', 'link', 'alt', 'fontFamily'];

/**
 * The style settings of the block without values that would break its CSS: such a value is left out, and the default
 * applies. The saved attributes are not changed.
 */
export const cleanStyles = (value, key = '') => {
	if (NOT_CSS.includes(key)) {
		return value;
	}
	if ('string' === typeof value) {
		const isBad = !isBalanced(sanitizeCSSValue(value)) || ('fontCategory' === key && /[^\w\s,-]/.test(value));

		return isBad ? undefined : value;
	}
	if (Array.isArray(value)) {
		return value.map(item => cleanStyles(item));
	}
	if (value && 'object' === typeof value) {
		return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, cleanStyles(v, k)]));
	}

	return value;
};
