/**
 * Webpack loader (see webpack.config.js). It runs on the CSS that sass-loader compiled.
 *
 * The shared bpl-tools stylesheet has short helper classes such as .mt20 and .gap10. In the block editor they
 * would also style elements of other plugins. This loader limits them to elements inside this plugin's components
 * (a parent, or the element itself, with a class that contains "tsbk": see prefix-classes-plugin.js). :where() keeps the weight of the selector,
 * so the order of the rules stays the same. It also drops the .onSale and .editImageHolder
 * rules, which nothing here uses, and three rules for the whole editor (canvas width, full-width blocks, icons in
 * buttons); the editor.scss files have them for this plugin's own parts.
 * bpl-tools itself is not edited.
 */
const EDITOR_WIDE = /(?:\.edit-post-visual-editor \.editor-styles-wrapper|\.block-editor-block-list__block\[data-align=['"]?full['"]?\],\s*\.wp-block\[data-align=['"]?full['"]?\]|(?<=[}/]\s*)\.components-button\.has-icon \.dashicon)\s*\{[^{}]*\}/g;

module.exports = function scopeUtilityClasses( source, sourceMap, meta ) {
	this.callback(
		null,
		source.replace( EDITOR_WIDE, '' ).replace( /[^{},;]*\.(?:onSale|editImageHolder)\b[^{}]*\{[^{}]*\}/g, '' ).replace( /(^|[},;]|\*\/)(\s*)\.((?:gap|m[tblr])\d+)(?=\s*\{)/g, "$1$2:where([class*='tsbk']) .$3,.$3:where([class*='tsbk'])" ),
		sourceMap,
		meta
	);
};
