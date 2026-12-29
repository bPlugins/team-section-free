/**
 * Webpack loader (see webpack.config.js) with small changes to shared bpl-tools files, which are not edited here.
 *
 * - ProAds: a neutral title instead of "Unlock Everything!".
 * - Welcome overview: without the part for a Pro plan, which this plugin never shows.
 * - utils/common.js: marks the SVG sanitizer, which this plugin does not use, so that the build can leave it out.
 *
 * If bpl-tools changes and a text is not found, the build prints a warning.
 */
const CHANGES = {
	'Admin/Welcome/ProAds/index.js': [ [ "'Go %s Pro & Unlock Everything!'", "'What %s Pro adds'" ] ],
	'Admin/Welcome/Overview/index.js': [
		[ /isPremium \? <OverviewBase[\s\S]*?\/> : <FreeOverview/, '<FreeOverview' ],
		[ '({ isPremium, ...props })', '( props )' ],
		[ "import './pro.scss';", '' ]
	],
	'utils/common.js': [ [ '= new SVGSanitizer(', '= /*#__PURE__*/ new SVGSanitizer(' ] ]
};

module.exports = function adjustBplTools( source ) {
	const file = this.resourcePath.split( /[\\/]/ ).join( '/' );
	const key = Object.keys( CHANGES ).find( k => file.endsWith( '/bpl-tools/' + k ) );

	return ( CHANGES[ key ] || [] ).reduce( ( out, [ from, to ] ) => {
		if ( from instanceof RegExp ? ! from.test( out ) : ! out.includes( from ) ) {
			this.emitWarning( new Error( `adjust-bpl-tools-loader: ${ from } not found in ${ key }` ) );
		}
		return out.replace( from, to );
	}, source );
};
