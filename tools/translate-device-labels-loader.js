/**
 * Webpack loader (see webpack.config.js) for the shared bpl-tools Device switcher.
 *
 * Its button names Desktop, Tablet and Mobile are plain English text. This loader translates them where they
 * are shown (aria-label and title). The `label` values stay English on purpose: the switcher passes them to
 * WordPress as the device type. bpl-tools itself is not edited.
 */
const NAMES = `import { __ as tsbTranslate } from '@wordpress/i18n';
const tsbDeviceNames = {
	Desktop: tsbTranslate( 'Desktop', 'team-section' ),
	Tablet: tsbTranslate( 'Tablet', 'team-section' ),
	Mobile: tsbTranslate( 'Mobile', 'team-section' )
};
`;

module.exports = function translateDeviceLabels( source ) {
	let count = 0;
	const out = source.replace( /\b(aria-label|title)=\{label\}/g, ( match, attribute ) => {
		count++;
		return `${ attribute }={tsbDeviceNames[ label ] || label}`;
	} );

	if ( count !== 2 ) {
		this.emitWarning( new Error( 'bpl-tools Device.js has changed: its button names are not translated.' ) );
		return source;
	}

	return NAMES + out;
};
