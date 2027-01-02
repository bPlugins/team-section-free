/**
 * Webpack loader (see webpack.config.js) for the bpl-tools icons, utils/icons.js.
 *
 * The crown belongs to a notice about Pro features, which this plugin does not show. It becomes null, so the
 * drawing is not shipped. bpl-tools itself is not edited.
 */
module.exports = function dropUnusedCrown( source ) {
	const icon = /export const crownIcon = <svg[\s\S]*?<\/svg>;?/;

	if ( ! icon.test( source ) ) {
		throw new Error( `drop-unused-crown-loader: "crownIcon" not found in ${ this.resourcePath }.` );
	}

	return source.replace( icon, 'export const crownIcon = null;' );
};
