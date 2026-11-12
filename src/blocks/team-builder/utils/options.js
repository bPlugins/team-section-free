import { __ } from '@wordpress/i18n';

const s = ( value, label ) => ( { value, label } );

export const styleNames = ( count ) => {
	const names = [ 'one', 'two', 'three', 'four', 'five', 'six' ];
	return [ s( 'default', __( 'Default', 'team-section' ) ) ].concat(
		names.slice( 0, count ).map( ( n ) => s( `style-${ n }`, `${ __( 'Style', 'team-section' ) } ${ n.charAt( 0 ).toUpperCase() + n.slice( 1 ) }` ) )
	);
};

export const linkTypeOptions = [
	s( 'default', __( 'Default (popup)', 'team-section' ) ),
	s( 'popup', __( 'Popup', 'team-section' ) ),
	s( 'panel', __( 'Panel', 'team-section' ) ),
	s( 'drawer', __( 'Drawer', 'team-section' ) ),
	s( 'custom', __( 'Custom URL', 'team-section' ) ),
];

export const linkTargetOptions = [
	s( '_self', __( 'Same tab', 'team-section' ) ),
	s( '_blank', __( 'New tab', 'team-section' ) ),
];

export const popupStyleOptions = styleNames( 6 );
export const panelStyleOptions = styleNames( 5 );
export const drawerStyleOptions = styleNames( 5 );

export const popupColumnOptions = [ s( 'one', __( 'One', 'team-section' ) ), s( 'two', __( 'Two', 'team-section' ) ) ];

export const panelPositionOptions = [
	s( 'left', __( 'Left', 'team-section' ) ),
	s( 'center', __( 'Center', 'team-section' ) ),
	s( 'right', __( 'Right', 'team-section' ) ),
];

export const imageFilterOptions = [
	s( 'none', __( 'None', 'team-section' ) ),
	s( 'blur', __( 'Blur', 'team-section' ) ),
	s( 'brightness', __( 'Brightness', 'team-section' ) ),
	s( 'contrast', __( 'Contrast', 'team-section' ) ),
	s( 'grayscale', __( 'Grayscale', 'team-section' ) ),
	s( 'hue_rotate', __( 'Hue Rotate', 'team-section' ) ),
	s( 'invert', __( 'Invert', 'team-section' ) ),
	s( 'opacity', __( 'Opacity', 'team-section' ) ),
	s( 'saturate', __( 'Saturate', 'team-section' ) ),
	s( 'sepia', __( 'Sepia', 'team-section' ) ),
];

export const DEVICES = [
	{ key: 'desktop', label: __( 'Desktop', 'team-section' ), icon: 'desktop' },
	{ key: 'tablet', label: __( 'Tablet', 'team-section' ), icon: 'tablet' },
	{ key: 'mobilePortrait', label: __( 'Mobile landscape', 'team-section' ), icon: 'smartphone' },
	{ key: 'mobile', label: __( 'Mobile', 'team-section' ), icon: 'smartphone' },
];
