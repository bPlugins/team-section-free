/**
 * <TeamMembers />: the whole block, rendered in the browser from the block attributes.
 * Used by the editor preview (isEditor) and the front end (src/view.js, `host` = the server wrapper div).
 *
 * Markup and class names match the former PHP renderer, so build/view.css applies unchanged.
 */
import { cloneElement, createElement as h, Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, createPortal } from '@wordpress/element';

import { getThemeDef } from './registry';
import {
	sanitizeAttributes, buildMembers, resolveLinkType, resolveVisibility, queryPool,
} from './model';
import { makeContext, cx } from './context';
import { itemRenderer, TableHead } from './themes';
import { DetailPayload, detailStyle } from './details';
import { dynamicCss, googleFontsUrl } from './css';
import { useModal, usePortal, ModalShell } from './modal';
import { useScrollAnimation, useTapReveal, useLayoutHelpers, useFontLink } from './effects';
import { t } from './bridge';
import { htmlClass } from './sanitize';

const TeamMembers = ( { attributes, uid, domId, isEditor = false, host = null, wrapperClass = '' } ) => {
	const ownRef = useRef( null );
	const hostRef = useRef( host );
	hostRef.current = host;
	const rootRef = host ? hostRef : ownRef;
	const seen = useRef( new Set() );

	/* ---------------- Data ---------------- */
	const atts = useMemo( () => sanitizeAttributes( attributes ), [ attributes ] );
	const theme = useMemo( () => getThemeDef( atts.theme ), [ atts.theme ] );
	const linkType = resolveLinkType( atts, theme );
	const vis = useMemo( () => resolveVisibility( atts.visibility, theme ), [ atts.visibility, theme ] );
	const members = useMemo( () => buildMembers( atts ), [ atts ] );
	const pool = useMemo( () => queryPool( atts, members ), [ atts, members ] );

	const baseCtx = useMemo( () => makeContext( { atts, theme, uid, linkType, vis, isEditor } ), [ atts, theme, uid, linkType, vis, isEditor ] );
	const renderItem = useMemo( () => itemRenderer( theme ), [ theme ] );

	/* ---------------- Modal ---------------- */
	const modalOn = [ 'popup', 'panel', 'drawer' ].includes( linkType );
	const modal = useModal( { type: linkType, rootRef } );
	const openId = modal.state.visible ? modal.state.id : null;
	const openable = pool.filter( ( m ) => [ 'popup', 'panel', 'drawer' ].includes( baseCtx.memberLinkType( m ) ) ).map( ( m ) => m.id );
	const [ drawerAt, setDrawerAt ] = useState( -1 );
	const drawerItemRef = useRef( null );

	/* ---------------- Classes ---------------- */
	const baseClass = String( wrapperClass || cx( 'wp-block-tsb-team-members', atts.className ) )
		.split( /\s+/ )
		.map( htmlClass )
		.filter( Boolean )
		.join( ' ' );
	const rootClass = cx(
		baseClass,
		'bptm-wrap',
		'bptm-theme-' + theme.id,
		'bptm-group-' + htmlClass( theme.group ),
		'bptm-layout-' + theme.layout,
		'bptm-view-grid',
		'bptm-link-' + linkType,
		'bptm-align-' + htmlClass( atts.alignment ),
		'none' !== atts.imageFilter ? 'bptm-imgfx-' + atts.imageFilter : '',
		'none' !== atts.hoverImageFilter ? 'bptm-imghfx-' + atts.hoverImageFilter : '',
		atts.enableScrollAnimation ? 'bptm-has-anim' : '',
		atts.detailsAreaHeight ? 'bptm-equal-details' : '',
		'bptm-js',
		modalOn && 'drawer' !== linkType && openId && ! modal.state.closing ? 'bptm-modal-open-host' : ''
	);

	useLayoutEffect( () => {
		if ( host ) {
			if ( host.className !== rootClass ) {
				host.className = rootClass;
			}
			host.setAttribute( 'data-bptm-uid', uid );
			if ( domId && host.id !== domId ) {
				host.id = domId;
			}
		}
	} );

	/* ---------------- Effects ---------------- */
	const css = useMemo( () => dynamicCss( atts, domId, uid ), [ atts, domId, uid ] );
	useFontLink( rootRef, googleFontsUrl( atts ) );
	useScrollAnimation( rootRef, seen.current );
	useTapReveal( rootRef );

	/* ---------------- Drawer placement ---------------- */
	const containerEl = () => ( rootRef.current ? rootRef.current.querySelector( '.bptm-stage .bptm-items' ) || rootRef.current.querySelector( '.bptm-items' ) : null );
	const placeDrawer = useCallback( ( item ) => {
		const c = item ? item.parentElement : null;
		if ( ! c ) {
			return;
		}
		const top = item.offsetTop;
		let last = item;
		let n = item.nextElementSibling;
		while ( n ) {
			if ( n.classList.contains( 'bptm-item' ) && ! n.classList.contains( 'bptm-drawer' ) ) {
				if ( Math.abs( n.offsetTop - top ) > 2 ) {
					break;
				}
				last = n;
			}
			n = n.nextElementSibling;
		}
		const kids = Array.from( c.children ).filter( ( k ) => ! k.classList.contains( 'bptm-drawer' ) );
		drawerItemRef.current = item;
		setDrawerAt( kids.indexOf( last ) );
	}, [] );

	const step = ( dir ) => {
		if ( openable.length < 2 ) {
			return;
		}
		let i = openable.indexOf( modal.state.id );
		i = ( i + dir + openable.length ) % openable.length;
		const id = openable[ i ];
		const c = containerEl();
		const item = c ? c.querySelector( ':scope > .bptm-item[data-bptm-id="' + id + '"]' ) : null;
		if ( 'drawer' === linkType && item ) {
			placeDrawer( item );
		}
		modal.open( id, null );
		const root = rootRef.current;
		if ( root ) {
			root.dispatchEvent( new ( root.ownerDocument.defaultView || window ).CustomEvent( 'bptm:open', { bubbles: true, detail: { id, type: linkType } } ) );
		}
	};

	// Open triggers (native listener so it also works when React renders into the server wrapper).
	const latest = useRef();
	latest.current = { modal, linkType, placeDrawer };
	useEffect( () => {
		const root = rootRef.current;
		if ( ! root ) {
			return undefined;
		}
		const onClick = ( e ) => {
			const a = e.target.closest && e.target.closest( '[data-bptm-open]' );
			if ( ! a || ! root.contains( a ) || a.closest( '.bptm-modal, .bptm-drawer' ) ) {
				return;
			}
			const L = latest.current;
			const id = a.getAttribute( 'data-bptm-id' );
			if ( ! id || a.getAttribute( 'data-bptm-open' ) !== L.linkType ) {
				return;
			}
			e.preventDefault();
			const item = a.closest( '.bptm-item' );
			if ( 'drawer' === L.linkType && L.modal.state.id === id && L.modal.state.visible && ! L.modal.state.closing ) {
				L.modal.close();
				root.dispatchEvent( new ( root.ownerDocument.defaultView || window ).CustomEvent( 'bptm:close', { bubbles: true } ) );
				return;
			}
			if ( 'drawer' === L.linkType && item ) {
				L.placeDrawer( item );
			}
			L.modal.open( id, a );
			root.dispatchEvent( new ( root.ownerDocument.defaultView || window ).CustomEvent( 'bptm:open', { bubbles: true, detail: { id, type: L.linkType } } ) );
		};
		root.addEventListener( 'click', onClick );
		return () => root.removeEventListener( 'click', onClick );
	}, [ host ] );

	// Close the detail when its member disappears (paging, editor changes).
	useEffect( () => {
		if ( openId && ! openable.includes( openId ) && ! modal.state.closing ) {
			modal.close();
		}
	} );

	// Drawer arrow position + re-placement after layout changes.
	useLayoutEffect( () => {
		if ( 'drawer' !== linkType || ! openId ) {
			return;
		}
		const c = containerEl();
		const shell = modal.shellRef.current;
		const item = c ? c.querySelector( ':scope > .bptm-item[data-bptm-id="' + openId + '"]' ) : null;
		if ( ! c || ! shell || ! item ) {
			return;
		}
		const cr = c.getBoundingClientRect();
		const ir = item.getBoundingClientRect();
		shell.style.setProperty( '--bptm-drawer-arrow', Math.round( ir.left + ir.width / 2 - cr.left ) + 'px' );
	} );
	useLayoutHelpers( rootRef, () => {
		if ( 'drawer' === linkType && openId && drawerItemRef.current ) {
			if ( ! drawerItemRef.current.isConnected ) {
				modal.close();
			} else {
				placeDrawer( drawerItemRef.current );
			}
		}
	} );

	/* ---------------- Render: items ---------------- */
	const curId = openId && ! modal.state.closing ? openId : null;
	const decorate = ( el, m ) =>
		cloneElement( el, {
			key: m.id,
			className: cx( el.props.className, seen.current.has( m.id ) && el.props.className.indexOf( 'bptm-anim' ) !== -1 ? 'bptm-in' : '', curId === m.id ? 'is-current' : '' ),
		} );

	const itemEls = [];
	pool.forEach( ( m, i ) => {
		baseCtx.index = i;
		itemEls.push( decorate( renderItem( baseCtx, m ), m ) );
	} );

	const showDrawerInline = 'drawer' === linkType && modal.state.visible && drawerAt >= 0 && drawerAt < itemEls.length;
	const detailMember = modal.state.id ? pool.find( ( m ) => m.id === modal.state.id ) : null;
	const shell = modalOn
		? h( ModalShell, {
			key: 'shell',
			type: linkType,
			uid,
			panelPosition: atts.panelPosition,
			drawerStyle: atts.drawerStyle,
			modal,
			navHidden: !! modal.state.visible && openable.length < 2,
			onStep: step,
			detailStyle: detailStyle( atts, linkType ),
			content: detailMember ? h( DetailPayload, { ctx: baseCtx, m: detailMember, type: linkType } ) : null,
		} )
		: null;
	if ( showDrawerInline ) {
		itemEls.splice( drawerAt + 1, 0, shell );
	}

	let itemsBlock;
	if ( ! pool.length ) {
		itemsBlock = h( 'div', { className: 'bptm-stage' }, h( 'div', { className: 'bptm-no-members', role: 'status' }, t( 'no_members' ) ) );
	} else if ( 'table' === theme.layout ) {
		itemsBlock = h(
			'div',
			{ className: 'bptm-stage bptm-table-wrap' },
			h( 'table', { className: 'bptm-table' }, h( TableHead, { ctx: baseCtx, id: theme.id } ), h( 'tbody', { className: 'bptm-items', 'aria-live': 'polite' }, itemEls ) )
		);
	} else {
		itemsBlock = h(
			'div',
			{ className: 'bptm-stage' },
			h( 'div', { className: cx( 'bptm-items', 'list' === theme.layout ? 'bptm-items--list' : '' ), 'aria-live': 'polite' }, itemEls )
		);
	}

	/* ---------------- Render: modal ---------------- */
	const portalEl = usePortal( rootRef, modalOn && 'drawer' !== linkType, rootClass, uid, isEditor );
	let modalEl = null;
	if ( modalOn && 'drawer' !== linkType ) {
		modalEl = portalEl ? createPortal( shell, portalEl ) : null;
	} else if ( 'drawer' === linkType && ! showDrawerInline ) {
		modalEl = shell;
	}

	const children = h(
		Fragment,
		null,
		css ? h( 'style', { className: 'bptm-dynamic-css' }, css ) : null,
		itemsBlock,
		modalEl
	);

	if ( host ) {
		return children;
	}
	return h( 'div', { id: domId, className: rootClass, 'data-bptm-uid': uid, ref: ownRef }, children );
};

export default TeamMembers;
