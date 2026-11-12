/**
 * Helpers for the `members` block attribute (v2 data model: members live in the block).
 * Item shape: see docs/ARCHITECTURE.md → "v2 data model".
 */
import { getPluginUrl } from './editorData';

export const IMAGE_BLANK = { id: 0, url: '', alt: '' };

/** Taxonomy-like text fields: render key => member field. */
export const TERM_FIELDS = [
	{ key: 'group', field: 'group' },
	{ key: 'tag', field: 'tags' },
	{ key: 'location', field: 'location' },
	{ key: 'language', field: 'language' },
	{ key: 'specialty', field: 'specialty' },
	{ key: 'gender', field: 'gender' },
	{ key: 'extra_one', field: 'extraOne' },
	{ key: 'extra_two', field: 'extraTwo' },
	{ key: 'extra_three', field: 'extraThree' },
	{ key: 'extra_four', field: 'extraFour' },
	{ key: 'extra_five', field: 'extraFive' },
];

/** A new id that is not used by any of the given members. */
export const newMemberId = ( members = [] ) => {
	const used = new Set( ( Array.isArray( members ) ? members : [] ).map( ( m ) => m && m.id ) );
	let id;
	do {
		id = `m${ Date.now().toString( 36 ) }${ Math.random().toString( 36 ).slice( 2, 6 ) }`;
	} while ( used.has( id ) );
	return id;
};

/** A complete blank member. */
export const blankMember = ( members = [] ) => ( {
	id: newMemberId( members ),
	name: 'New Member',
	designation: 'Team Member',
	details: '',
	image: {
		id: 0,
		url: 'assets/img/team/sophia-nguyen.jpg',
		alt: 'New Member',
		sizes: {
			thumbnail: { url: 'assets/img/team/sophia-nguyen-150x150.jpg', width: 150, height: 150 },
			medium: { url: 'assets/img/team/sophia-nguyen-300x300.jpg', width: 300, height: 300 },
			large: { url: 'assets/img/team/sophia-nguyen.jpg', width: 600, height: 600 },
			full: { url: 'assets/img/team/sophia-nguyen.jpg', width: 600, height: 600 },
		},
	},
	flipImage: { ...IMAGE_BLANK },
	company: '',
	companyWebsite: '',
	landPhone: '',
	cellPhone: '',
	email: '',
	emailCc: '',
	emailBcc: '',
	address: '',
	ribbon: '',
	zipCode: '',
	vcard: '',
	customUrl: '',
	featured: false,
	social: [],
	skills: [],
	group: '',
	tags: '',
	language: '',
	location: '',
	gender: '',
	specialty: '',
	extraOne: '',
	extraTwo: '',
	extraThree: '',
	extraFour: '',
	extraFive: '',
} );

/** Deep copy of a member with a fresh id (for "Duplicate"). */
export const duplicateMember = ( member, members = [] ) => ( {
	...JSON.parse( JSON.stringify( member || {} ) ),
	id: newMemberId( members ),
} );

export const getMembers = ( attributes ) => ( Array.isArray( attributes && attributes.members ) ? attributes.members : [] );

/** Move an array item; returns a new array (or the same one when the move is impossible). */
export const moveItem = ( arr, from, to ) => {
	if ( ! Array.isArray( arr ) || to < 0 || to >= arr.length || from === to ) {
		return arr;
	}
	const next = [ ...arr ];
	const [ item ] = next.splice( from, 1 );
	next.splice( to, 0, item );
	return next;
};

/** Absolute URL for a stored image url (relative URLs are relative to the plugin root). */
export const resolveUrl = ( url ) => {
	if ( ! url || 'string' !== typeof url ) {
		return '';
	}
	if ( /^([a-z][a-z0-9+.-]*:|\/)/i.test( url ) ) {
		return url;
	}
	const base = getPluginUrl();
	return base ? base.replace( /\/?$/, '/' ) + url.replace( /^\.?\//, '' ) : url;
};

