/**
 * Editor data accessors. Themes, visibility fields and social icons come from the shared JS modules
 * (src/Components/Common/Team/*, the same ones the front end renders with); fonts, image sizes, plugin URL,
 * translations and admin URLs come from the PHP data bridge `window.bptmData` (fallback: the former
 * `window.bptmEditor`), with static fallbacks so the inspector stays usable without it.
 */
import { __ } from '@wordpress/i18n';

import { getThemeList, getThemeDef, VIS_KEYS } from '../Components/Common/Team/registry';
import { bridge, pluginUrl, termLabel as bridgeTermLabel } from '../Components/Common/Team/bridge';
import socialIconMap from '../Components/Common/Team/socialIcons.json';

export const FAMILY_LABELS = {
	grid: __( 'Grid', 'team-section' ),
	circle: __( 'Circle', 'team-section' ),
	horizontal: __( 'Horizontal', 'team-section' ),
	flip: __( 'Flip', 'team-section' ),
	table: __( 'Table', 'team-section' ),
	list: __( 'List', 'team-section' ),
	legacy: __( 'Special layouts', 'team-section' ),
	sidebar: __( 'Sidebar / Widget', 'team-section' ),
};

export const FAMILY_ORDER = [ 'grid', 'circle', 'horizontal', 'flip', 'table', 'list', 'legacy', 'sidebar' ];

/** Theme list: [{id,label,group,layout,forced_link,visibility}]. */
export const getThemes = () => getThemeList();

export const getTheme = ( id ) => getThemeDef( id );

export const getThemesByFamily = () => {
	const families = {};
	getThemes().forEach( ( t ) => {
		( families[ t.group ] = families[ t.group ] || [] ).push( t );
	} );
	return FAMILY_ORDER.filter( ( f ) => families[ f ] ).map( ( f ) => ( { key: f, label: FAMILY_LABELS[ f ], themes: families[ f ] } ) );
};

export const getThumbnailSizes = () => {
	const sizes = bridge().thumbnailSizes;
	if ( Array.isArray( sizes ) && sizes.length ) {
		return sizes.map( ( s ) => ( 'object' === typeof s ? { label: s.label || s.value, value: s.value } : { label: s, value: s } ) );
	}
	return [
		{ label: __( 'Thumbnail', 'team-section' ), value: 'thumbnail' },
		{ label: __( 'Medium', 'team-section' ), value: 'medium' },
		{ label: __( 'Medium Large', 'team-section' ), value: 'medium_large' },
		{ label: __( 'Large', 'team-section' ), value: 'large' },
		{ label: __( 'Full', 'team-section' ), value: 'full' },
	];
};

const FIELD_LABELS = () => ( {
	thumbnail: __( 'Thumbnail', 'team-section' ),
	name: __( 'Name', 'team-section' ),
	designation: __( 'Designation', 'team-section' ),
	details: __( 'Details', 'team-section' ),
	social: __( 'Social Links', 'team-section' ),
	ribbon: __( 'Ribbon', 'team-section' ),
	featured_badge: __( 'Featured Badge', 'team-section' ),
	skills: __( 'Skills', 'team-section' ),
	company: __( 'Company', 'team-section' ),
	address: __( 'Address', 'team-section' ),
	land_phone: __( 'Land Phone', 'team-section' ),
	cell_phone: __( 'Cell Phone', 'team-section' ),
	email: __( 'Email', 'team-section' ),
	zip: __( 'Zip Code', 'team-section' ),
	vcard: __( 'vCard', 'team-section' ),
	read_more: __( 'Read More', 'team-section' ),
} );

/** Visibility fields [{key,label}] (term fields use the Translations labels). */
export const getVisibilityFields = () => {
	const labels = FIELD_LABELS();
	return VIS_KEYS.map( ( key ) => ( { key, label: labels[ key ] || bridgeTermLabel( key ) } ) );
};

/** One replaceable string from Settings → Translations ('' when not set). */
export const translation = ( key ) => {
	const tr = bridge().translations;
	let v = tr && 'object' === typeof tr ? tr[ key ] : undefined;
	if ( v && 'object' === typeof v ) {
		v = v.value || v.label;
	}
	return 'string' === typeof v && v.trim() ? v : '';
};

const FALLBACK_TERM_LABELS = {
	group: __( 'Group', 'team-section' ),
	tag: __( 'Tags', 'team-section' ),
};

/** Label of a taxonomy-like member field (group, tag, location, …, extra_five). */
export const termLabel = ( key ) => translation( key ) || FALLBACK_TERM_LABELS[ key ] || bridgeTermLabel( key );

/** Plugin root URL (with trailing slash) used to resolve relative member image URLs. */
export const getPluginUrl = () => pluginUrl();

let socialCache = null;

/** Social icon choices: [{value: 'fab fa-…', label}]. */
export const getSocialIcons = () => {
	if ( ! socialCache ) {
		socialCache = Object.keys( socialIconMap ).map( ( value ) => ( { value, label: String( socialIconMap[ value ] || value ) } ) );
	}
	return socialCache;
};

