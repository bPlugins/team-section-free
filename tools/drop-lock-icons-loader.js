/**
 * Webpack loader (see webpack.config.js) for the bpl-tools icons of the dashboard, Admin/utils/icons.js.
 *
 * The padlock, key and crown icons mark locked or Pro features in other bPlugins products. This plugin locks
 * nothing, so each becomes null and the text beside it stays. bpl-tools itself is not edited.
 * The build fails when an icon is no longer found, so the removal cannot stop working unnoticed.
 */
module.exports = function dropLockIcons( source ) {
	return [ 'crownIcon', 'upgradeProIcon', 'lockIcon', 'keyIcon' ].reduce( ( code, name ) => {
		const icon = new RegExp( `export const ${ name } = <svg[\\s\\S]*?</svg>;?` );

		if ( ! icon.test( code ) ) {
			throw new Error( `drop-lock-icons-loader: "${ name }" not found in ${ this.resourcePath }.` );
		}

		return code.replace( icon, `export const ${ name } = null;` );
	}, source );
};
