/**
 * Style tab — built with bpl-tools controls (see use.md / explore.md):
 * ColorControl, Typography, BoxControl, ShadowControl and BtnGroup, grouped in PanelBody sections.
 *
 * Data formats stay compatible with the renderer (src/Components/Common/Team/css.js):
 * - colors are plain CSS color strings (ColorControl returns rgba(...)),
 * - typography objects use the bpl-tools keys (fontFamily, fontWeight, fontSize{desktop,tablet,mobile},
 *   fontStyle, textTransform, textDecoration, lineHeight, letterSpace) + letterSpacing / color / hoverColor;
 *   older snake_case values (font_family, size, weight …) are converted when first edited,
 * - itemPadding is {top,right,bottom,left}, itemShadow is a CSS box-shadow string
 *   (custom shadows also keep their ShadowControl list in itemShadowList).
 */
import { Button, PanelBody, RangeControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

// bpl-tools components, imported from their own files (the Components barrel would pull every component in).
import { ColorControl } from '../../../../../../../../bpl-tools/Components/ColorControl/ColorControl';
import Typography from '../../../../../../../../bpl-tools/Components/Typography/Typography';
import BoxControl from '../../../../../../../../bpl-tools/Components/BoxControl/BoxControl';
import ShadowControl from '../../../../../../../../bpl-tools/Components/ShadowControl/ShadowControl';
import { getMultiShadowCSS } from '../../../../../../../../bpl-tools/utils/getCSS';

import { Unit } from '../../Controls/Fields';
import { effectiveLinkType } from '../../../../utils/logic';
import { needsModern } from '../../../Common/Team/css';

const CLEAR = '__bptm_clear__';

/**
 * bpl-tools ColorControl for one string attribute, with an inline reset button that clears the value.
 */
const Color = ( { label, value, onChange } ) => (
	<ColorControl
		className="mt15"
		label={ label }
		value={ value || '' }
		defaultColor={ value ? CLEAR : undefined }
		onChange={ ( v ) => onChange( CLEAR === v ? '' : v || '' ) }
	/>
);

const Section = ( { children } ) => <p className="bptm-ed-style__section">{ children }</p>;

/* ---------- Typography: bpl-tools value <-> stored attribute ---------- */

const isSet = ( v ) => undefined !== v && null !== v && '' !== v;
const pxs = ( v ) => ( isSet( v ) && ! Number.isNaN( Number( v ) ) ? `${ Number( v ) }px` : v );

/** Stored typography object → value for the bpl-tools Typography control. */
const toBpl = ( raw ) => {
	const t = raw && 'object' === typeof raw && ! Array.isArray( raw ) ? raw : {};
	const v = { ...t };
	if ( ! isSet( t.fontFamily ) && isSet( t.font_family ) ) {
		v.fontFamily = t.font_family;
	}
	if ( ! isSet( t.fontWeight ) && isSet( t.weight ) ) {
		v.fontWeight = Number( t.weight ) || t.weight;
		v.fontVariant = String( t.weight );
	}
	if ( ! isSet( t.fontStyle ) && isSet( t.style ) ) {
		v.fontStyle = t.style;
	}
	if ( ! isSet( t.textTransform ) && isSet( t.transform ) ) {
		v.textTransform = t.transform;
	}
	if ( ! isSet( t.textDecoration ) && isSet( t.decoration ) ) {
		v.textDecoration = t.decoration;
	}
	if ( ! t.fontSize && isSet( t.size ) ) {
		if ( 'object' === typeof t.size ) {
			v.fontSize = {};
			Object.keys( t.size ).forEach( ( d ) => {
				v.fontSize[ d ] = pxs( t.size[ d ] );
			} );
		} else {
			v.fontSize = { desktop: pxs( t.size ) };
		}
	}
	if ( ! isSet( t.lineHeight ) && isSet( t.line_height ) ) {
		// Unitless multiplier → percent (same visual result, a unit the control offers).
		v.lineHeight = Number.isNaN( Number( t.line_height ) ) ? t.line_height : `${ Math.round( Number( t.line_height ) * 100 ) }%`;
	}
	if ( ! isSet( t.letterSpace ) ) {
		if ( isSet( t.letterSpacing ) ) {
			v.letterSpace = pxs( t.letterSpacing );
		} else if ( isSet( t.letter_spacing ) ) {
			v.letterSpace = pxs( t.letter_spacing );
		}
	}
	return v;
};

const LEGACY_KEYS = [ 'font_family', 'size', 'weight', 'style', 'transform', 'decoration', 'line_height', 'letter_spacing' ];

/** Value from the bpl-tools Typography control → stored typography object (renderer-ready). */
const fromBpl = ( next, prev ) => {
	const out = { ...( next || {} ) };
	LEGACY_KEYS.forEach( ( k ) => delete out[ k ] );
	// The renderer reads letterSpacing; bpl-tools stores letterSpace.
	if ( isSet( out.letterSpace ) ) {
		out.letterSpacing = out.letterSpace;
	} else {
		delete out.letterSpacing;
	}
	// Keep colors that live outside the bpl control.
	const p = prev && 'object' === typeof prev ? prev : {};
	if ( isSet( p.color ) && ! isSet( out.color ) ) {
		out.color = p.color;
	}
	const hover = isSet( p.hoverColor ) ? p.hoverColor : p.hover_color;
	if ( isSet( hover ) && ! isSet( out.hoverColor ) ) {
		out.hoverColor = hover;
	}
	delete out.hover_color;
	return out;
};

/** Read a typography attribute as a plain object. */
const typoOf = ( attributes, name ) => ( attributes[ name ] && 'object' === typeof attributes[ name ] && ! Array.isArray( attributes[ name ] ) ? attributes[ name ] : {} );

/** Set / clear one color key inside a typography attribute (color, hoverColor). */
const setTypoColor = ( attributes, setAttributes, name, key, v ) => {
	const next = { ...typoOf( attributes, name ) };
	delete next.hover_color;
	if ( v ) {
		next[ key ] = v;
	} else {
		delete next[ key ];
	}
	setAttributes( { [ name ]: next } );
};

/** bpl-tools Typography for one typography attribute (font, size, weight, style, transform, decoration, line height, letter spacing). */
const TypoControl = ( { attributes, setAttributes, name, label = __( 'Typography', 'team-section' ) } ) => {
	const raw = typoOf( attributes, name );
	return <Typography className="mt15" label={ label } value={ toBpl( raw ) } onChange={ ( v ) => setAttributes( { [ name ]: fromBpl( v, raw ) } ) } />;
};

/** Hover color stored in a typography attribute. */
const HoverColor = ( { attributes, setAttributes, name, label = __( 'Hover color', 'team-section' ) } ) => {
	const raw = typoOf( attributes, name );
	return <Color label={ label } value={ raw.hoverColor || raw.hover_color || '' } onChange={ ( v ) => setTypoColor( attributes, setAttributes, name, 'hoverColor', v ) } />;
};

/** Text color stored in a typography attribute (elements without a dedicated color attribute). */
const TypoTextColor = ( { attributes, setAttributes, name, label = __( 'Color', 'team-section' ) } ) => (
	<Color label={ label } value={ typoOf( attributes, name ).color || '' } onChange={ ( v ) => setTypoColor( attributes, setAttributes, name, 'color', v ) } />
);

/**
 * Element color stored in its own attribute (nameColor, roleColor …).
 * Also clears an older color kept in the element's typography, so only one color applies.
 */
const ElementColor = ( { attributes, setAttributes, attr, typo, label = __( 'Color', 'team-section' ) } ) => (
	<Color
		label={ label }
		value={ attributes[ attr ] }
		onChange={ ( v ) => {
			const patch = { [ attr ]: v };
			const t = typo ? typoOf( attributes, typo ) : {};
			if ( typo && isSet( t.color ) ) {
				const next = { ...t };
				delete next.color;
				patch[ typo ] = next;
			}
			setAttributes( patch );
		} }
	/>
);

/* ---------- Shadow: presets (BtnGroup) + custom (ShadowControl) ---------- */

const SHADOW_PRESETS = [
	// '' = nothing saved: the theme's own shadow (selected by default, so one button is always active).
	{ value: '', label: __( 'Default', 'team-section' ) },
	{ value: 'none', label: __( 'None', 'team-section' ) },
	{ value: 'sm', label: 'S' },
	{ value: 'md', label: 'M' },
	{ value: 'lg', label: 'L' },
	{ value: 'xl', label: 'XL' },
	{ value: 'custom', label: __( 'Custom', 'team-section' ) },
];
const PRESET_VALUES = [ 'none', 'sm', 'md', 'lg', 'xl' ];
const DEFAULT_CUSTOM = [ { hOffset: '0px', vOffset: '8px', blur: '24px', spreed: '0px', color: 'rgba(15, 23, 42, 0.15)', isInset: false } ];

const ShadowField = ( { attributes, setAttributes } ) => {
	const value = 'string' === typeof attributes.itemShadow ? attributes.itemShadow : '';
	const list = Array.isArray( attributes.itemShadowList ) ? attributes.itemShadowList : [];
	let mode = '';
	if ( PRESET_VALUES.includes( value ) ) {
		mode = value;
	} else if ( value ) {
		mode = 'custom';
	}

	const setList = ( next ) => setAttributes( {
		itemShadowList: next,
		itemShadow: ( getMultiShadowCSS( next, 'box' ) || '' ).replace( /\s+/g, ' ' ).replace( /[;{}<>]/g, '' ).trim(),
	} );

	return (
		<>
			<div className="bptm-ed-presets mt15" role="group" aria-label={ __( 'Box shadow', 'team-section' ) }>
				<span className="bptm-ed-presets__label">{ __( 'Box shadow', 'team-section' ) }</span>
				<div className="bptm-ed-presets__grid">
					{ SHADOW_PRESETS.map( ( o ) => {
						const active = mode === o.value;
						return (
							<Button
								key={ o.value || 'default' }
								className={ 'bptm-ed-presets__btn' + ( active ? ' is-active' : '' ) }
								variant={ active ? 'primary' : 'secondary' }
								size="compact"
								aria-pressed={ active }
								onClick={ () => {
									// Clicking the selected button again goes back to Default (same as before).
									const v = active ? '' : o.value;
									if ( 'custom' === v ) {
										setList( list.length ? list : DEFAULT_CUSTOM );
									} else {
										setAttributes( { itemShadow: v } );
									}
								} }
							>
								{ o.label }
							</Button>
						);
					} ) }
				</div>
			</div>
			{ 'custom' === mode && (
				<ShadowControl className="mt15" label={ __( 'Custom shadow', 'team-section' ) } value={ list.length ? list : DEFAULT_CUSTOM } onChange={ setList } />
			) }
		</>
	);
};

const PADDING_UNITS = [
	{ value: 'px', label: 'px', default: 0 },
	{ value: 'em', label: 'em', default: 0 },
	{ value: 'rem', label: 'rem', default: 0 },
	{ value: '%', label: '%', default: 0 },
];

const Style = ( { attributes, setAttributes: save } ) => {
	// Colours and shadows in a newer CSS format show on the page only in a block that was edited with one: see css.js.
	const setAttributes = ( patch ) => save( Object.values( patch ).some( needsModern ) ? { ...patch, modernColors: true } : patch );
	const f = { attributes, setAttributes };
	const link = effectiveLinkType( attributes );
	const color = ( attr, label ) => <Color label={ label } value={ attributes[ attr ] } onChange={ ( v ) => setAttributes( { [ attr ]: v } ) } />;
	const unit = ( attr, label, units ) => <Unit label={ label } value={ attributes[ attr ] } onChange={ ( v ) => setAttributes( { [ attr ]: v } ) } units={ units } />;
	// Slider for a length attribute that is empty by default (each theme keeps its own design):
	// shows the base default while empty, Reset clears the value again.
	const themeRange = ( attr, label, min, max, def, suffix ) => {
		const n = parseFloat( attributes[ attr ] );
		return (
			<RangeControl
				__nextHasNoMarginBottom
				__next40pxDefaultSize
				className="bptm-ed-field"
				label={ label }
				min={ min }
				max={ max }
				value={ Number.isFinite( n ) ? n : def }
				allowReset
				onChange={ ( v ) => setAttributes( { [ attr ]: undefined === v || null === v || '' === v ? '' : `${ v }${ suffix }` } ) }
			/>
		);
	};
	// Slider for a length attribute stored as "<number><suffix>" (e.g. "20px", "50%"); never shown empty.
	const range = ( attr, label, min, max, def, suffix ) => {
		const n = parseFloat( attributes[ attr ] );
		return (
			<RangeControl
				__nextHasNoMarginBottom
				__next40pxDefaultSize
				className="bptm-ed-field"
				label={ label }
				min={ min }
				max={ max }
				value={ Number.isFinite( n ) ? n : def }
				allowReset
				resetFallbackValue={ def }
				onChange={ ( v ) => setAttributes( { [ attr ]: `${ undefined === v || null === v || '' === v ? def : v }${ suffix }` } ) }
			/>
		);
	};
	// `def` (optional): values shown while nothing is saved (display only; the theme's own padding still applies).
	const box = ( attr, label, def ) => {
		const v = attributes[ attr ] && 'object' === typeof attributes[ attr ] && ! Array.isArray( attributes[ attr ] ) ? attributes[ attr ] : {};
		return (
			<BoxControl
				className="mt10"
				label={ label }
				values={ def && ! Object.keys( v ).length ? def : v }
				units={ PADDING_UNITS }
				onChange={ ( next ) => {
					const out = {};
					Object.keys( next || {} ).forEach( ( k ) => {
						if ( next[ k ] && /^-?[\d.]/.test( String( next[ k ] ) ) ) {
							out[ k ] = next[ k ];
						}
					} );
					setAttributes( { [ attr ]: out } );
				} }
			/>
		);
	};
	const PX = [ { value: 'px', label: 'px', default: 1 } ];

	return (
		<div className="bptm-ed-style">
			<PanelBody className="bPlPanelBody" title="" >
				{ color( 'accentColor', __( 'Accent color', 'team-section' ) ) }
				{ /* Only the Grid 8 theme has a tooltip (the name / designation bubble). */ }
				{ 'grid-8' === attributes.theme && color( 'tooltipBg', __( 'Tooltip background', 'team-section' ) ) }
			</PanelBody>

			{ [ 'popup', 'panel', 'drawer' ].includes( link ) && (
				<PanelBody className="bPlPanelBody" title={ __( 'Popup', 'team-section' ) } initialOpen={ false }>
					{ 'drawer' !== link && color( 'popupBg', __( 'Background color', 'team-section' ) ) }

					<Section>{ __( 'Close icon', 'team-section' ) }</Section>
					{ color( 'popupCloseColor', __( 'Icon color', 'team-section' ) ) }
					{ color( 'popupCloseBg', __( 'Background', 'team-section' ) ) }
					{ color( 'popupCloseHoverColor', __( 'Icon color (hover)', 'team-section' ) ) }
					{ color( 'popupCloseHoverBg', __( 'Background (hover)', 'team-section' ) ) }
					{ range( 'popupCloseIconSize', __( 'Icon size (px)', 'team-section' ), 8, 48, 20, 'px' ) }
					{ range( 'popupCloseSize', __( 'Button size (px)', 'team-section' ), 20, 80, 40, 'px' ) }
					{ range( 'popupCloseRadius', __( 'Border radius (%)', 'team-section' ), 0, 50, 50, '%' ) }
				</PanelBody>
			) }

			{ [ 'popup', 'panel', 'drawer' ].includes( link ) && (
				<PanelBody className="bPlPanelBody" title={ __( 'Popup arrows', 'team-section' ) } initialOpen={ false }>
					<p className="bptm-ed-muted">{ __( 'Prev / Next buttons shown in the member popup, panel and drawer.', 'team-section' ) }</p>
					<Section>{ __( 'Normal', 'team-section' ) }</Section>
					{ color( 'popupArrowColor', __( 'Arrow color', 'team-section' ) ) }
					{ color( 'popupNavBg', __( 'Background', 'team-section' ) ) }
					{ color( 'popupNavBorderColor', __( 'Border color', 'team-section' ) ) }
					<Section>{ __( 'Hover', 'team-section' ) }</Section>
					{ color( 'popupNavHoverColor', __( 'Arrow color', 'team-section' ) ) }
					{ color( 'popupNavHoverBg', __( 'Background', 'team-section' ) ) }
					{ color( 'popupNavHoverBorderColor', __( 'Border color', 'team-section' ) ) }
					<Section>{ __( 'Shape', 'team-section' ) }</Section>
					{ range( 'popupNavRadius', __( 'Border radius (px)', 'team-section' ), 0, 50, 50, 'px' ) }
					{ range( 'popupNavIconSize', __( 'Icon size (px)', 'team-section' ), 8, 32, 14, 'px' ) }

					<Section>{ __( 'Text', 'team-section' ) }</Section>
					<TypoControl { ...f } name="popupNavTypography" label={ __( 'Text typography', 'team-section' ) } />
				</PanelBody>
			) }

			<PanelBody className="bPlPanelBody" title={ __( 'Name', 'team-section' ) } initialOpen={ false }>
				<ElementColor { ...f } attr="nameColor" typo="nameTypography" />
				<HoverColor { ...f } name="nameTypography" />
				{ color( 'nameBg', __( 'Background', 'team-section' ) ) }
				<TypoControl { ...f } name="nameTypography" />
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Designation', 'team-section' ) } initialOpen={ false }>
				<ElementColor { ...f } attr="roleColor" typo="roleTypography" />
				<HoverColor { ...f } name="roleTypography" />
				<TypoControl { ...f } name="roleTypography" />
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Details', 'team-section' ) } initialOpen={ false }>
				<ElementColor { ...f } attr="descriptionColor" typo="detailsTypography" label={ __( 'Text color', 'team-section' ) } />
				<HoverColor { ...f } name="detailsTypography" />
				{ color( 'descriptionLinkColor', __( 'Link color', 'team-section' ) ) }
				<TypoControl { ...f } name="detailsTypography" />
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Info / Contact', 'team-section' ) } initialOpen={ false }>
				<ElementColor { ...f } attr="infoColor" typo="infoTypography" label={ __( 'Text color', 'team-section' ) } />
				<HoverColor { ...f } name="infoTypography" />
				{ color( 'infoLabelColor', __( 'Label color', 'team-section' ) ) }
				{ color( 'infoBg', __( 'Background', 'team-section' ) ) }
				<TypoControl { ...f } name="infoTypography" />
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Social', 'team-section' ) } initialOpen={ false }>
				<p className="bptm-ed-muted">{ __( 'Social icons on the cards and inside the popup, panel and drawer.', 'team-section' ) }</p>
				<Section>{ __( 'Normal', 'team-section' ) }</Section>
				{ color( 'socialIconColor', __( 'Icon color', 'team-section' ) ) }
				{ color( 'socialBg', __( 'Background', 'team-section' ) ) }
				{ color( 'socialBorderColor', __( 'Border color', 'team-section' ) ) }

				<Section>{ __( 'Hover', 'team-section' ) }</Section>
				{ color( 'socialIconHoverColor', __( 'Icon color', 'team-section' ) ) }
				{ color( 'socialHoverBg', __( 'Background', 'team-section' ) ) }
				{ color( 'socialHoverBorderColor', __( 'Border color', 'team-section' ) ) }

				<Section>{ __( 'Size & shape', 'team-section' ) }</Section>
				{ themeRange( 'socialIconSize', __( 'Icon size (px)', 'team-section' ), 8, 40, 14, 'px' ) }
				{ themeRange( 'socialSize', __( 'Button size (px)', 'team-section' ), 16, 80, 34, 'px' ) }
				{ themeRange( 'socialBorderWidth', __( 'Border width (px)', 'team-section' ), 0, 10, 1, 'px' ) }
				{ themeRange( 'socialRadius', __( 'Border radius (%)', 'team-section' ), 0, 50, 50, '%' ) }
				{ themeRange( 'socialGap', __( 'Space between icons (px)', 'team-section' ), 0, 40, 8, 'px' ) }
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Ribbon', 'team-section' ) } initialOpen={ false }>
				<TypoTextColor { ...f } name="ribbonTypography" label={ __( 'Text color', 'team-section' ) } />
				{ color( 'ribbonBg', __( 'Background', 'team-section' ) ) }
				<TypoControl { ...f } name="ribbonTypography" />
			</PanelBody>

			{ !! attributes.enableFeaturing && (
				<PanelBody className="bPlPanelBody" title={ __( 'Featured badge', 'team-section' ) } initialOpen={ false }>
					<p className="bptm-ed-muted">{ __( 'Badge shown on featured members (cards, popup, panel and drawer).', 'team-section' ) }</p>
					<Section>{ __( 'Colors', 'team-section' ) }</Section>
					{ color( 'featuredColor', __( 'Icon color', 'team-section' ) ) }
					{ color( 'featuredBg', __( 'Background', 'team-section' ) ) }
					{ color( 'featuredBorderColor', __( 'Border color', 'team-section' ) ) }

					<Section>{ __( 'Size & shape', 'team-section' ) }</Section>
					{ unit( 'featuredIconSize', __( 'Icon size', 'team-section' ), [ { value: 'px', label: 'px', default: 14 } ] ) }
					{ unit( 'featuredSize', __( 'Badge size', 'team-section' ), [ { value: 'px', label: 'px', default: 32 } ] ) }
					{ unit( 'featuredBorderWidth', __( 'Border width', 'team-section' ), PX ) }
					{ unit( 'featuredRadius', __( 'Border radius', 'team-section' ), [ { value: 'px', label: 'px', default: 0 }, { value: '%', label: '%', default: 50 } ] ) }
				</PanelBody>
			) }

			<PanelBody className="bPlPanelBody" title={ __( 'Read more', 'team-section' ) } initialOpen={ false }>
				<TypoTextColor { ...f } name="readmoreTypography" />
				<HoverColor { ...f } name="readmoreTypography" />
				<TypoControl { ...f } name="readmoreTypography" />
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Card', 'team-section' ) } initialOpen={ false }>
				{ color( 'itemBg', __( 'Background', 'team-section' ) ) }
				{ color( 'itemBgHover', __( 'Background (hover)', 'team-section' ) ) }

				<Section>{ __( 'Border', 'team-section' ) }</Section>
				{ color( 'itemBorderColor', __( 'Border color', 'team-section' ) ) }
				{ themeRange( 'itemBorderWidth', __( 'Border width (px)', 'team-section' ), 0, 10, 1, 'px' ) }
				{ themeRange( 'itemBorderRadius', __( 'Border radius (px)', 'team-section' ), 0, 50, 10, 'px' ) }

				<Section>{ __( 'Spacing & shadow', 'team-section' ) }</Section>
				{ box( 'itemPadding', __( 'Padding', 'team-section' ), { top: '20px', right: '20px', bottom: '20px', left: '20px' } ) }
				<ShadowField { ...f } />
			</PanelBody>

			<PanelBody className="bPlPanelBody" title={ __( 'Image', 'team-section' ) } initialOpen={ false }>
				{ themeRange( 'imageBorderRadius', __( 'Border radius (px)', 'team-section' ), 0, 200, 0, 'px' ) }
			</PanelBody>
		</div>
	);
};

export default Style;
