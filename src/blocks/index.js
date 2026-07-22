// Shared editor bundle for ALL Pro blocks.
// Each Pro block's block.json references this file via "editorScript": "file:../index.js",
// so wp-scripts dedupes them into a single entry -> build/blocks/index.js (+ index.css).
// The free "team-section" (tsb/team) and the "parent" selector keep their own standalone bundles.
const disabledBlocks = window?.TSB_BLOCK_DATA?.disabledBlocks || [];

const proBlocks = {
	'team-section': () => require('./team-section/index.js')
	
};

Object.entries(proBlocks).forEach(([name, load]) => {
	if (!disabledBlocks.includes(name)) {
		load();
	}
});
