/**
 * Theme registry, visibility fields and detail styles (single source for the editor and the front end).
 *
 * Ported from the former PHP registries (includes/render/themes/registry-{a,b,c}.php).
 * Each theme: { id, label, group, layout: grid|table|list, forced_link,
 * visibility: { field: bool } (card defaults) }.
 */
import { __ } from '@wordpress/i18n';

export const DEFAULT_THEME = 'grid-5';

export const VIS_KEYS = [
	'thumbnail', 'name', 'designation', 'details', 'social', 'ribbon', 'featured_badge', 'skills', 'company', 'address',
	'land_phone', 'cell_phone', 'email', 'location', 'language', 'specialty', 'gender', 'zip', 'extra_one', 'extra_two',
	'extra_three', 'extra_four', 'extra_five', 'vcard', 'read_more',
];

/** Fields shown on cards by default when a registry entry does not list them. */
export const CORE_FIELDS = [ 'thumbnail', 'name', 'designation', 'details', 'social', 'ribbon', 'featured_badge', 'read_more' ];

export const VIS_GROUPS = [ 'initial', 'popup', 'panel', 'drawer' ];
export const VIS_DEVICES = [ 'desktop', 'tablet', 'mobilePortrait', 'mobile' ];

/** Meta / contact fields in display order. */
export const META_FIELDS = [ 'company', 'address', 'land_phone', 'cell_phone', 'email', 'location', 'language', 'specialty', 'gender', 'zip', 'extra_one', 'extra_two', 'extra_three', 'extra_four', 'extra_five' ];

export const DETAIL_STYLES = {
	popup: [ 'default', 'style-one', 'style-two', 'style-three', 'style-four', 'style-five', 'style-six' ],
	panel: [ 'default', 'style-one', 'style-two', 'style-three', 'style-four', 'style-five' ],
	drawer: [ 'default', 'style-one', 'style-two', 'style-three', 'style-four', 'style-five' ],
};

const visMap = ( on ) => {
	const map = {};
	VIS_KEYS.forEach( ( k ) => {
		map[ k ] = on.includes( k );
	} );
	return map;
};

const labels = () => ( {
	'grid-1': __( 'Grid 1', 'team-section' ),
	'grid-2': __( 'Grid 2', 'team-section' ),
	'grid-3': __( 'Grid 3', 'team-section' ),
	'grid-4': __( 'Grid 4', 'team-section' ),
	'grid-5': __( 'Grid 5', 'team-section' ),
	'grid-6': __( 'Grid 6', 'team-section' ),
	'circle-1': __( 'Circle 1', 'team-section' ),
	'circle-2': __( 'Circle 2', 'team-section' ),
	'circle-3': __( 'Circle 3', 'team-section' ),
	'circle-4': __( 'Circle 4', 'team-section' ),
	'horizontal-1': __( 'Horizontal 1', 'team-section' ),
	'horizontal-2': __( 'Horizontal 2', 'team-section' ),
	'horizontal-3': __( 'Horizontal 3', 'team-section' ),
	'horizontal-4': __( 'Horizontal 4', 'team-section' ),
	'horizontal-5': __( 'Horizontal 5', 'team-section' ),
	'flip-1': __( 'Flip 1', 'team-section' ),
	'flip-2': __( 'Flip 2', 'team-section' ),
	'flip-3': __( 'Flip 3', 'team-section' ),
	'table-1': __( 'Table 1', 'team-section' ),
	'table-2': __( 'Table 2', 'team-section' ),
	'table-3': __( 'Table 3', 'team-section' ),
	'table-4': __( 'Table 4', 'team-section' ),
	'table-5': __( 'Table 5', 'team-section' ),
	'list-1': __( 'List 1', 'team-section' ),
	'list-2': __( 'List 2', 'team-section' ),
	'list-3': __( 'List 3', 'team-section' ),
	'list-4': __( 'List 4', 'team-section' ),
	'grid-7': __( 'Grid 7', 'team-section' ),
	'grid-8': __( 'Grid 8', 'team-section' ),
	'grid-popup': __( 'Grid Popup', 'team-section' ),
	'grid-single': __( 'Grid Single', 'team-section' ),
	'grid-filter-popup': __( 'Grid Filter Popup', 'team-section' ),
	'grid-filter-selected': __( 'Grid Filter - Selected Groups', 'team-section' ),
	'grid-drawer-1': __( 'Grid Drawer 1', 'team-section' ),
	'grid-drawer-2': __( 'Grid Drawer 2', 'team-section' ),
	'table-6': __( 'Table 6 - Underline', 'team-section' ),
	'table-7': __( 'Table 7 - Box Border', 'team-section' ),
	'table-8': __( 'Table 8 - Odd Even', 'team-section' ),
	'table-9': __( 'Table 9 - Filter', 'team-section' ),
	'table-10': __( 'Table 10 - Filter Dense', 'team-section' ),
	'sidebar-1': __( 'Sidebar 1 - Framed Photo', 'team-section' ),
	'sidebar-2': __( 'Sidebar 2 - Round Avatar', 'team-section' ),
	'sidebar-3': __( 'Sidebar 3 - Compact Rows', 'team-section' ),
} );

const B = [ 'thumbnail', 'name', 'designation' ];
const R = [ 'ribbon', 'featured_badge' ];

/** Raw definitions: id => [ group, layout, visible fields, overrides ]. */
const DEFS = [
	// Registry A: grid / circle / horizontal / flip (layout grid).
	[ 'grid-1', 'grid', 'grid', [ ...B, 'social' ] ],
	[ 'grid-2', 'grid', 'grid', [ ...B, 'details', 'social', 'ribbon', 'featured_badge', 'cell_phone' ] ],
	[ 'grid-3', 'grid', 'grid', [ ...B, 'social', ...R ] ],
	[ 'grid-4', 'grid', 'grid', [ ...B, 'social', ...R ] ],
	[ 'grid-5', 'grid', 'grid', [ ...B, 'social', ...R ] ],
	[ 'grid-6', 'grid', 'grid', [ ...B, 'social', ...R ] ],
	[ 'circle-1', 'circle', 'grid', [ ...B, 'details', 'social' ] ],
	[ 'circle-2', 'circle', 'grid', [ ...B, 'details', 'social', 'cell_phone' ] ],
	[ 'circle-3', 'circle', 'grid', [ ...B, 'social' ] ],
	[ 'circle-4', 'circle', 'grid', [ ...B, 'details', 'social', 'cell_phone' ] ],
	[ 'horizontal-1', 'horizontal', 'grid', [ ...B, 'details', 'social' ] ],
	[ 'horizontal-2', 'horizontal', 'grid', [ ...B, 'details', 'cell_phone' ] ],
	[ 'horizontal-3', 'horizontal', 'grid', [ ...B, 'details', ...R, 'address' ] ],
	[ 'horizontal-4', 'horizontal', 'grid', [ ...B, 'details', 'social' ] ],
	[ 'horizontal-5', 'horizontal', 'grid', [ ...B, 'details', 'email' ] ],
	[ 'flip-1', 'flip', 'grid', [ ...B, 'details', 'social', ...R, 'cell_phone' ] ],
	[ 'flip-2', 'flip', 'grid', [ ...B, 'details', 'social', 'email' ] ],
	[ 'flip-3', 'flip', 'grid', [ ...B, 'details', 'social', ...R, 'address' ] ],
	// Registry B: tables, lists, legacy grids.
	[ 'table-1', 'table', 'table', [ ...B, 'details', 'social' ] ],
	[ 'table-2', 'table', 'table', [ ...B, 'details', 'social' ] ],
	[ 'table-3', 'table', 'table', [ ...B, 'details', 'social' ] ],
	[ 'table-4', 'table', 'table', [ ...B, 'details', 'social' ] ],
	[ 'table-5', 'table', 'table', [ ...B, 'details', 'social' ] ],
	[ 'list-1', 'list', 'list', [ ...B, 'details', 'social' ] ],
	[ 'list-2', 'list', 'list', [ ...B, 'details', 'cell_phone' ] ],
	[ 'list-3', 'list', 'list', [ ...B, 'details', 'email' ] ],
	[ 'list-4', 'list', 'list', [ ...B, 'details', 'email', 'address' ] ],
	[ 'grid-7', 'grid', 'grid', [ ...B, 'details', 'social', ...R ] ],
	[ 'grid-8', 'grid', 'grid', [ ...B ] ],
	[ 'grid-popup', 'legacy', 'grid', [ ...B, ...R ], { forced_link: 'popup' } ],
	[ 'grid-single', 'legacy', 'grid', [ ...B, ...R ], { forced_link: 'popup' } ],
	[ 'grid-filter-popup', 'legacy', 'grid', [ ...B, ...R ], { forced_link: 'popup' } ],
	[ 'grid-filter-selected', 'legacy', 'grid', [ ...B, ...R ], { forced_link: 'popup' } ],
	[ 'grid-drawer-1', 'legacy', 'grid', [ ...B, ...R ], { forced_link: 'drawer' } ],
	[ 'grid-drawer-2', 'legacy', 'grid', [ ...B, ...R ], { forced_link: 'drawer' } ],
	[ 'table-6', 'table', 'table', [ ...B, 'details', 'social' ] ],
	[ 'table-7', 'table', 'table', [ ...B, 'details', 'social' ] ],
	[ 'table-8', 'table', 'table', [ ...B, 'details', 'social' ] ],
	[ 'table-9', 'table', 'table', [ 'name', 'designation', 'cell_phone', 'email' ] ],
	[ 'table-10', 'table', 'table', [ 'name', 'cell_phone', 'email' ] ],
	// Registry C: sidebar.
	[ 'sidebar-1', 'sidebar', 'list', [ ...B, 'social' ] ],
	[ 'sidebar-2', 'sidebar', 'list', [ ...B, 'social' ] ],
	[ 'sidebar-3', 'sidebar', 'list', [ ...B, 'social' ] ],
];

/** Which item renderer family a theme uses: ta (registry A), tb (registry B) or sidebar. */
export const themeFamily = ( id ) => {
	if ( /^(grid-[1-6]|circle-\d|horizontal-\d|flip-\d)$/.test( id ) ) {
		return 'ta';
	}
	if ( /^sidebar-\d$/.test( id ) ) {
		return 'sidebar';
	}
	return 'tb';
};

let cache = null;

/**
 * All themes, normalised (array, registry order).
 *
 * @return {Object[]} Themes.
 */
export const getThemeList = () => {
	if ( cache ) {
		return cache;
	}
	const L = labels();
	cache = DEFS.map( ( [ id, group, layout, vis, over = {} ] ) => {
		return {
			id,
			value: id,
			label: L[ id ] || id,
			group,
			layout,
			forced_link: null,
			visibility: visMap( vis ),
			...over,
		};
	} );
	return cache;
};

/**
 * One theme (falls back to the default theme).
 *
 * @param {string} id Theme id.
 * @return {Object} Theme.
 */
export const getThemeDef = ( id ) => {
	const list = getThemeList();
	const key = String( id || '' ).toLowerCase().replace( /[^a-z0-9_-]/g, '' );
	return list.find( ( t ) => t.id === key ) || list.find( ( t ) => t.id === DEFAULT_THEME );
};
