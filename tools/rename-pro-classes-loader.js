/**
 * Webpack loader (see webpack.config.js) for the shared bpl-tools Feature Comparison table.
 *
 * Its class names isProCol and isProOnly only colour the Pro column. They look like names of a lock in the
 * package, so they are built as proCol and proOnly, in the script and the stylesheet alike. bpl-tools
 * itself is not edited.
 */
module.exports = function renameProClasses( source ) {
	return source.replace( /\bisPro(Col|Only)\b/g, 'pro$1' );
};
