const TAGS = ['STRONG', 'CODE', 'PRE'];

// Translated texts are printed as HTML on the Welcome page. A translation may hold only these tags, without attributes.
const cleanText = html => {
	const { body } = new DOMParser().parseFromString(html, 'text/html');

	body.querySelectorAll('*').forEach(node => {
		if (TAGS.includes(node.tagName)) {
			[...node.attributes].forEach(({ name }) => node.removeAttribute(name));
		} else {
			node.replaceWith(...node.childNodes);
		}
	});

	return body.innerHTML;
};

export const cleanSteps = ({ tabs }) => ({
	tabs: tabs.map(tab => ({ ...tab, steps: tab.steps.map(step => ({ ...step, body: cleanText(step.body) })) }))
});
