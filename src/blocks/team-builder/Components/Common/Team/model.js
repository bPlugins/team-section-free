/**
 * Pure data layer (ports of the former PHP Renderer::sanitize, bptm_member_from_item, Query,
 * Visibility and Context link logic). Everything here works on untrusted block attributes.
 */
import metadata from '../../../block.json';
import { getThemeDef, VIS_KEYS, CORE_FIELDS, VIS_GROUPS, VIS_DEVICES } from './registry';
import { pluginUrl } from './bridge';
import * as S from './sanitize';

export const MAX_MEMBERS = 500;

const SCHEMA = metadata.attributes || {};

const ENUMS = {
	linkType: [ 'default', 'popup', 'panel', 'drawer', 'custom', 'none', 'single_page' ],
	linkTarget: [ '_self', '_blank' ],
	popupColumns: [ 'two', 'one' ],
	panelPosition: [ 'right', 'left', 'center' ],
	imageFilter: [ 'none', 'blur', 'brightness', 'contrast', 'grayscale', 'hue_rotate', 'invert', 'opacity', 'saturate', 'sepia' ],
	hoverImageFilter: [ 'none', 'blur', 'brightness', 'contrast', 'grayscale', 'hue_rotate', 'invert', 'opacity', 'saturate', 'sepia' ],
	alignment: [ 'center', 'left', 'right' ],
};

const clone = ( v ) => ( v && 'object' === typeof v ? JSON.parse( JSON.stringify( v ) ) : v );

const isNumeric = ( v ) => ( 'number' === typeof v && isFinite( v ) ) || ( 'string' === typeof v && '' !== v.trim() && isFinite( Number( v ) ) );

const toBool = ( v ) => {
	if ( 'boolean' === typeof v ) {
		return v;
	}
	if ( 'string' === typeof v ) {
		return ! [ 'false', '0', '' ].includes( v.toLowerCase() );
	}
	return !! v;
};

/** bptm_is_on(). */
export const isOn = ( v ) => {
	if ( 'boolean' === typeof v ) {
		return v;
	}
	if ( 'number' === typeof v ) {
		return v > 0;
	}
	if ( 'string' === typeof v ) {
		return isNumeric( v ) ? Number( v ) > 0 : [ 'on', 'yes', 'true', '1' ].includes( v.trim().toLowerCase() );
	}
	return !! v;
};

const cleanKey = ( k ) => String( k ).replace( /[^A-Za-z0-9_-]/g, '' );

/** Structural clean-up of nested values: scalar leaves, max depth (strings sanitized). */
const cleanDeep = ( v, depth = 0 ) => {
	if ( Array.isArray( v ) ) {
		return depth > 4 ? [] : v.map( ( x ) => cleanDeep( x, depth + 1 ) );
	}
	if ( v && 'object' === typeof v ) {
		const out = {};
		if ( depth > 4 ) {
			return out;
		}
		Object.keys( v ).forEach( ( k ) => {
			const ck = cleanKey( k );
			if ( '' !== ck ) {
				out[ ck ] = cleanDeep( v[ k ], depth + 1 );
			}
		} );
		return out;
	}
	if ( 'boolean' === typeof v || 'number' === typeof v || null === v ) {
		return v;
	}
	return S.text( v );
};

/** Members: list of plain objects, string leaves capped at 20000 chars, max 3 levels. */
const cleanRaw = ( obj, depth ) => {
	const out = Array.isArray( obj ) ? [] : {};
	Object.keys( obj ).forEach( ( k ) => {
		const v = obj[ k ];
		const ck = Array.isArray( obj ) ? k : cleanKey( k );
		if ( '' === ck ) {
			return;
		}
		if ( v && 'object' === typeof v ) {
			if ( depth < 3 ) {
				out[ ck ] = cleanRaw( v, depth + 1 );
			}
		} else if ( 'string' === typeof v ) {
			out[ ck ] = v.length > 20000 ? v.slice( 0, 20000 ) : v;
		} else if ( 'boolean' === typeof v || 'number' === typeof v || null === v ) {
			out[ ck ] = v;
		}
	} );
	return Array.isArray( obj ) ? out.filter( ( x ) => undefined !== x ) : out;
};

export const cleanMembers = ( val ) => {
	if ( 'string' === typeof val ) {
		try {
			val = JSON.parse( val );
		} catch ( e ) {
			val = [];
		}
	}
	if ( ! Array.isArray( val ) ) {
		return [];
	}
	return val.slice( 0, MAX_MEMBERS ).filter( ( m ) => m && 'object' === typeof m && ! Array.isArray( m ) ).map( ( m ) => cleanRaw( m, 0 ) );
};

/** Default attribute values from block.json. */
export const defaults = () => {
	const out = {};
	Object.keys( SCHEMA ).forEach( ( k ) => {
		const def = SCHEMA[ k ];
		if ( Object.prototype.hasOwnProperty.call( def, 'default' ) ) {
			out[ k ] = clone( def.default );
		} else {
			out[ k ] = { boolean: false, number: 0, integer: 0, array: [], object: {} }[ def.type ] ?? '';
		}
	} );
	return out;
};

/**
 * Merge defaults, coerce types, validate enums and clamp numbers (Renderer::sanitize()).
 *
 * @param {Object} atts Raw attributes.
 * @return {Object} Sanitized attributes.
 */
export const sanitizeAttributes = ( atts ) => {
	atts = atts && 'object' === typeof atts ? atts : {};
	const out = defaults();
	Object.keys( atts ).forEach( ( k ) => {
		const v = atts[ k ];
		if ( 'members' === k ) {
			out.members = cleanMembers( v );
			return;
		}
		if ( ! SCHEMA[ k ] ) {
			if ( [ 'className', 'anchor', 'align' ].includes( k ) && 'string' === typeof v ) {
				out[ k ] = S.text( v );
			}
			return;
		}
		const type = Array.isArray( SCHEMA[ k ].type ) ? SCHEMA[ k ].type[ 0 ] : SCHEMA[ k ].type;
		switch ( type ) {
			case 'boolean':
				out[ k ] = toBool( v );
				break;
			case 'number':
				out[ k ] = isNumeric( v ) ? Number( v ) : out[ k ];
				break;
			case 'integer':
				out[ k ] = isNumeric( v ) ? Math.trunc( Number( v ) ) : out[ k ];
				break;
			case 'array':
				if ( Array.isArray( v ) ) {
					out[ k ] = cleanDeep( v );
				} else {
					out[ k ] = 'string' === typeof v && '' !== v ? v.split( ',' ).map( ( s ) => s.trim() ) : [];
				}
				break;
			case 'object':
				out[ k ] = v && 'object' === typeof v && ! Array.isArray( v ) ? cleanDeep( v ) : out[ k ];
				break;
			default:
				out[ k ] = null !== v && 'object' !== typeof v && undefined !== v ? S.text( v ) : out[ k ];
		}
	} );
	Object.keys( ENUMS ).forEach( ( k ) => {
		if ( ! ENUMS[ k ].includes( out[ k ] ) ) {
			const d = SCHEMA[ k ] && SCHEMA[ k ].default;
			out[ k ] = ENUMS[ k ].includes( d ) ? d : ENUMS[ k ][ 0 ];
		}
	} );
	[ 'popupStyle', 'panelStyle', 'drawerStyle', 'thumbnailSize', 'theme' ].forEach( ( k ) => {
		out[ k ] = S.key( out[ k ] );
	} );
	if ( '' === out.thumbnailSize ) {
		out.thumbnailSize = 'large';
	}
	const clamp = ( v, a, b ) => Math.max( a, Math.min( b, v ) );
	out.detailsLength = Math.max( 0, Math.trunc( Number( out.detailsLength ) ) || 0 );
	out.columnGap = clamp( Number( out.columnGap ) || 0, 0, 200 );
	out.rowGap = clamp( Number( out.rowGap ) || 0, 0, 200 );
	return out;
};

/* ------------------------------------------------------------------ */
/* Link decisions                                                     */
/* ------------------------------------------------------------------ */

/** popup | panel | drawer | custom | none (Context::resolve_link_type()). */
export const resolveLinkType = ( atts, theme ) => {
	if ( ! atts.nameIsLinked ) {
		return 'none';
	}
	let type = String( atts.linkType || '' );
	let forced = String( theme.forced_link || '' );
	if ( 'single_page' === forced ) {
		forced = 'popup';
	}
	if ( forced && ( 'default' === type || [ 'panel', 'drawer' ].includes( forced ) ) ) {
		type = forced;
	}
	if ( 'default' === type || '' === type ) {
		type = 'popup';
	}
	if ( 'single_page' === type ) {
		type = 'custom';
	}
	if ( ! [ 'popup', 'panel', 'drawer', 'custom', 'none' ].includes( type ) ) {
		type = 'popup';
	}
	if ( 'drawer' === type && 'table' === theme.layout ) {
		type = 'popup';
	}
	return type;
};

/* ------------------------------------------------------------------ */
/* Visibility                                                          */
/* ------------------------------------------------------------------ */

/** Default visibility per group for a theme. */
export const visibilityDefaults = ( theme ) => {
	const initial = {};
	VIS_KEYS.forEach( ( k ) => {
		initial[ k ] = CORE_FIELDS.includes( k );
	} );
	const reg = theme.visibility || {};
	if ( Array.isArray( reg ) ) {
		reg.forEach( ( k ) => {
			if ( k in initial ) {
				initial[ k ] = true;
			}
		} );
	} else {
		Object.keys( reg ).forEach( ( k ) => {
			if ( k in initial ) {
				initial[ k ] = !! reg[ k ];
			}
		} );
	}
	const overlay = {};
	VIS_KEYS.forEach( ( k ) => {
		overlay[ k ] = 'read_more' !== k;
	} );
	return { initial, popup: overlay, panel: overlay, drawer: overlay };
};

const deviceMap = ( value, fallback ) => {
	const out = {};
	if ( value && 'object' === typeof value && ! Array.isArray( value ) ) {
		const v = { ...value };
		if ( undefined !== v.mobile_landscape && undefined === v.mobilePortrait ) {
			v.mobilePortrait = v.mobile_landscape;
		}
		VIS_DEVICES.forEach( ( d ) => {
			out[ d ] = undefined !== v[ d ] && null !== v[ d ] ? toBool( v[ d ] ) : fallback;
		} );
		return out;
	}
	VIS_DEVICES.forEach( ( d ) => {
		out[ d ] = null === value || undefined === value ? !! fallback : toBool( value );
	} );
	return out;
};

/** group => field => device => bool (Visibility::resolve()). */
export const resolveVisibility = ( attr, theme ) => {
	const defs = visibilityDefaults( theme );
	attr = attr && 'object' === typeof attr && ! Array.isArray( attr ) ? attr : {};
	const grouped = {};
	VIS_GROUPS.forEach( ( g ) => {
		if ( attr[ g ] && 'object' === typeof attr[ g ] && ! Array.isArray( attr[ g ] ) ) {
			grouped[ g ] = { ...attr[ g ] };
		}
	} );
	Object.keys( attr ).forEach( ( k ) => {
		if ( ! VIS_GROUPS.includes( k ) ) {
			grouped.initial = grouped.initial || {};
			grouped.initial[ k ] = attr[ k ];
		}
	} );
	const out = {};
	VIS_GROUPS.forEach( ( g ) => {
		out[ g ] = {};
		Object.keys( defs[ g ] ).forEach( ( f ) => {
			const rawV = grouped[ g ] ? grouped[ g ][ f ] : undefined;
			out[ g ][ f ] = deviceMap( rawV, defs[ g ][ f ] );
		} );
	} );
	return out;
};

export const anyDevice = ( map ) => !! map && VIS_DEVICES.some( ( d ) => true === map[ d ] );

const HIDE = { desktop: 'bptm-hide-desktop', tablet: 'bptm-hide-tablet', mobilePortrait: 'bptm-hide-mobile-portrait', mobile: 'bptm-hide-mobile' };

export const hideClasses = ( map ) => ( map ? VIS_DEVICES.filter( ( d ) => false === map[ d ] ).map( ( d ) => HIDE[ d ] ).join( ' ' ) : '' );

/* ------------------------------------------------------------------ */
/* Members                                                             */
/* ------------------------------------------------------------------ */

export const TERM_FIELDS = {
	group: 'group',
	tags: 'tag',
	language: 'language',
	location: 'location',
	gender: 'gender',
	specialty: 'specialty',
	extraOne: 'extra_one',
	extraTwo: 'extra_two',
	extraThree: 'extra_three',
	extraFour: 'extra_four',
	extraFive: 'extra_five',
};

/** bptm_split_terms(). */
export const splitTerms = ( value ) => {
	if ( Array.isArray( value ) ) {
		value = value.filter( ( x ) => 'string' === typeof x || 'number' === typeof x ).join( ',' );
	}
	if ( 'string' !== typeof value && 'number' !== typeof value ) {
		return [];
	}
	const seen = new Map();
	String( value ).split( ',' ).forEach( ( part ) => {
		const name = S.text( part );
		if ( '' === name ) {
			return;
		}
		const slug = S.termSlug( name );
		if ( ! seen.has( slug ) ) {
			seen.set( slug, { id: slug, name, slug, parent: 0 } );
		}
	} );
	return [ ...seen.values() ];
};

/**
 * Resolve an image value for a size: { id, url, alt } (+ optional sizes map stored by the editor).
 * Relative URLs (no scheme, no leading "/") are relative to the plugin root.
 *
 * @param {Object} image Raw image.
 * @param {string} size  Image size.
 * @return {Object} { id, url, alt }.
 */
export const resolveImage = ( image, size ) => {
	image = image && 'object' === typeof image && ! Array.isArray( image ) ? image : {};
	let id = isNumeric( image.id ) ? Math.max( 0, Math.trunc( Number( image.id ) ) ) : 0;
	let u = 'string' === typeof image.url ? image.url.trim() : '';
	const alt = 'string' === typeof image.alt || 'number' === typeof image.alt ? S.text( image.alt ) : '';
	let sizes = image.sizes && 'object' === typeof image.sizes && ! Array.isArray( image.sizes ) ? image.sizes : null;
	// Bundled sample photos (assets/img/team/name.jpg) ship -150x150 / -300x300 copies; blocks saved
	// before the sizes map existed get it derived here.
	if ( ! sizes && /^assets\/img\/team\/[a-z0-9-]+\.jpg$/i.test( u ) ) {
		const base = u.replace( /\.jpg$/i, '' );
		sizes = { thumbnail: { url: base + '-150x150.jpg' }, medium: { url: base + '-300x300.jpg' } };
	}
	if ( sizes ) {
		const s = sizes[ size ] || ( 'full' !== size ? null : sizes.full );
		const su = s && 'object' === typeof s ? s.url : s;
		if ( 'string' === typeof su && '' !== su.trim() ) {
			u = su.trim();
		}
	}
	if ( '' !== u && ! /^(?:[a-z][a-z0-9+.-]*:|\/)/i.test( u ) ) {
		const parts = u.replace( /\\/g, '/' ).split( '/' ).filter( ( seg ) => '' !== seg && '.' !== seg && '..' !== seg ).map( ( seg ) => {
			let dec = seg;
			try {
				dec = decodeURIComponent( seg );
			} catch ( e ) {
				dec = seg;
			}
			return encodeURIComponent( dec ).replace( /[!'()*]/g, ( c ) => '%' + c.charCodeAt( 0 ).toString( 16 ).toUpperCase() );
		} );
		u = parts.length ? pluginUrl() + parts.join( '/' ) : '';
		id = 0;
	}
	u = '' !== u ? S.url( u, S.WEB ) : '';
	if ( '' === u ) {
		id = 0;
	}
	return { id, url: u, alt };
};

export const placeholderUrl = () => pluginUrl() + 'assets/img/placeholder.svg';

/**
 * Member object used by every template (bptm_member_from_item()).
 *
 * @param {Object}  item      Raw item.
 * @param {string}  size      Image size.
 * @param {boolean} allowHtml Rich details.
 * @param {number}  index     Position.
 * @return {Object|null} Member.
 */
export const memberFromItem = ( item, size, allowHtml, index ) => {
	if ( ! item || 'object' !== typeof item || Array.isArray( item ) ) {
		return null;
	}
	const txt = ( k ) => ( 'string' === typeof item[ k ] || 'number' === typeof item[ k ] ? S.text( item[ k ] ) : '' );
	const lnk = ( k ) => ( 'string' === typeof item[ k ] && '' !== item[ k ].trim() ? S.url( item[ k ].trim() ) : '' );

	let id = S.itemId( item.id );
	if ( '' === id ) {
		id = 'm' + ( index + 1 );
	}
	const name = txt( 'name' );
	const rawDetails = 'string' === typeof item.details ? item.details.replace( /\r\n?/g, '\n' ) : '';
	let content = null; // Clean node list (paragraphs).
	if ( allowHtml ) {
		content = '' !== rawDetails.trim() ? S.cleanHtml( rawDetails ) : [];
	} else {
		const plain = S.decodeEntities( S.stripTags( rawDetails ) );
		content = '' !== plain.trim() ? S.textParagraphs( plain ) : [];
	}
	const excerpt = S.decodeEntities( S.stripTags( rawDetails ) ).replace( /\s+/g, ' ' ).trim();

	const image = resolveImage( item.image, size );
	const flip = resolveImage( item.flipImage, size );

	const terms = {};
	Object.keys( TERM_FIELDS ).forEach( ( f ) => {
		terms[ TERM_FIELDS[ f ] ] = splitTerms( item[ f ] );
	} );

	const social = [];
	( Array.isArray( item.social ) ? item.social : [] ).forEach( ( row ) => {
		if ( ! row || 'object' !== typeof row ) {
			return;
		}
		const icon = S.iconClass( row.icon );
		const link = socialLink( 'string' === typeof row.link || 'number' === typeof row.link ? String( row.link ) : '', icon );
		if ( icon && link ) {
			social.push( { icon, link } );
		}
	} );
	const skills = [];
	( Array.isArray( item.skills ) ? item.skills : [] ).forEach( ( row ) => {
		if ( ! row || 'object' !== typeof row ) {
			return;
		}
		const skill = 'string' === typeof row.skill || 'number' === typeof row.skill ? S.text( row.skill ) : '';
		if ( '' === skill ) {
			return;
		}
		const pct = isNumeric( row.percent ) ? Math.round( Number( row.percent ) ) : 0;
		skills.push( { skill, percent: Math.max( 0, Math.min( 100, pct ) ) } );
	} );

	return {
		id,
		name,
		slug: S.termSlug( name ),
		content,
		excerpt,
		designation: txt( 'designation' ),
		company: txt( 'company' ),
		company_website: lnk( 'companyWebsite' ),
		land_phone: txt( 'landPhone' ),
		cell_phone: txt( 'cellPhone' ),
		email: S.email( item.email ),
		email_cc: S.emailList( item.emailCc ),
		email_bcc: S.emailList( item.emailBcc ),
		address: txt( 'address' ),
		ribbon: txt( 'ribbon' ),
		zip_code: txt( 'zipCode' ),
		vcard: lnk( 'vcard' ),
		custom_page: lnk( 'customUrl' ),
		featured: isOn( item.featured ),
		image_id: image.id,
		image_url: '' !== image.url ? image.url : placeholderUrl(),
		image_alt: '' !== image.alt ? image.alt : name,
		flip_image_id: flip.id,
		flip_image_url: flip.url,
		social,
		skills,
		terms,
		menu_order: index,
	};
};

const isPhoneIcon = ( icon ) => /(?:^|\s)fa-(?:phone(?:-[a-z0-9-]+)?|square-phone(?:-[a-z0-9-]+)?|mobile(?:-[a-z0-9-]+)?)(?:\s|$)/.test( String( icon ).toLowerCase() );

/** bptm_sanitize_social_link(). */
export const socialLink = ( link, icon ) => {
	link = String( link || '' ).trim();
	if ( '' === link ) {
		return '';
	}
	if ( S.isEmail( link ) ) {
		link = 'mailto:' + link;
	} else if ( /^\+?[0-9 ().-]{5,}$/.test( link ) && isPhoneIcon( icon ) ) {
		link = 'tel:' + link.replace( /[^0-9+]/g, '' );
	}
	return S.url( link, [ 'http', 'https', 'ftp', 'ftps', 'mailto', 'news', 'irc', 'irc6', 'ircs', 'gopher', 'nntp', 'feed', 'telnet', 'mms', 'rtsp', 'sms', 'svn', 'tel', 'fax', 'xmpp', 'webcal', 'urn', 'skype', 'whatsapp', 'viber', 'tg', 'callto' ] );
};

/** Href for a social entry (Context::social_href()). */
export const socialHref = ( s ) => {
	const icon = s.icon || '';
	let link = String( s.link || '' ).trim();
	if ( '' === link ) {
		return '';
	}
	if ( -1 !== icon.indexOf( 'envelope' ) && S.isEmail( link ) ) {
		return 'mailto:' + link;
	}
	if ( /fa-(phone|mobile)/.test( icon ) && /^[+\d][\d\s().-]+$/.test( link ) ) {
		return 'tel:' + link.replace( /[^\d+]/g, '' );
	}
	if ( -1 !== icon.indexOf( 'whatsapp' ) && /^[+\d][\d\s().-]+$/.test( link ) ) {
		return 'https://wa.me/' + link.replace( /\D/g, '' );
	}
	if ( -1 !== icon.indexOf( 'skype' ) && ! /^[a-z]+:/i.test( link ) ) {
		return 'skype:' + link + '?chat';
	}
	if ( ! /^[a-z][a-z0-9+.-]*:/i.test( link ) ) {
		link = 'https://' + link.replace( /^\/+/, '' );
	}
	return link;
};

/** All member objects of the block (ids made unique). */
export const buildMembers = ( atts ) => {
	const items = Array.isArray( atts.members ) ? atts.members.slice( 0, MAX_MEMBERS ) : [];
	const size = atts.thumbnailSize || 'large';
	const html = !! atts.allowHtmlDetails;
	const seen = new Set();
	const out = [];
	items.forEach( ( item, index ) => {
		const m = memberFromItem( item, size, html, index );
		if ( ! m ) {
			return;
		}
		const base = m.id;
		let id = base;
		let n = 1;
		while ( seen.has( id ) ) {
			n++;
			id = base + '-' + n;
		}
		seen.add( id );
		m.id = id;
		out.push( m );
	} );
	return out;
};

export const termNames = ( m, k, sep = ', ' ) => ( m.terms[ k ] || [] ).map( ( t ) => t.name ).join( sep );

/* ------------------------------------------------------------------ */
/* Query                                                               */
/* ------------------------------------------------------------------ */

/**
 * Members in list order, featured members first when enabled.
 *
 * @param {Object}   atts    Sanitized attributes.
 * @param {Object[]} members All members.
 * @return {Object[]} Members.
 */
export const queryPool = ( atts, members ) => {
	if ( atts.enableFeaturing ) {
		return [ ...members.filter( ( m ) => m.featured ), ...members.filter( ( m ) => ! m.featured ) ];
	}
	return members.slice();
};

export { getThemeDef };
