/**
 * Webpack loader (see webpack.config.js). It runs on the CSS that sass-loader compiled.
 *
 * The shared bpl-tools stylesheet has short helper classes such as .mt20 and .gap10. In the block editor they
 * would also style elements of other plugins. This loader limits them to elements inside a bPlugins component
 * (a parent, or the element itself, with a class that contains "bPl"). :where() keeps the weight of the selector,
 * so the order of the rules stays the same. bpl-tools itself is not edited.
 */
module.exports = function scopeUtilityClasses( source, sourceMap, meta ) {
	this.callback(
		null,
		source.replace( /(^|[},;]|\*\/)(\s*)\.((?:gap|m[tblr])\d+)(?=\s*\{)/g, "$1$2:where([class*='bPl']) .$3,.$3:where([class*='bPl'])" ),
		sourceMap,
		meta
	);
};
