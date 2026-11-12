import { PanelBody } from '@wordpress/components';
import { useEffect, useState } from '@wordpress/element';
import { __, sprintf } from '@wordpress/i18n';

import ThemePicker from '../../Controls/ThemePicker';
import VisibilityControl from '../../Controls/VisibilityControl';
import { Toggle, Select, Text, Range, ColumnsControl, Notice } from '../../Controls/Fields';
// bpl-tools ItemsPanel, imported from its own file so the bundle does not pull in every bpl-tools component.
import ItemsPanel from '../../../../../../../../bpl-tools/Components/ItemsPanel/ItemsPanel';
import MemberSettings from '../../Members/MemberSettings';
import { blankMember, duplicateMember, getMembers } from '../../../../utils/members';
import { ensureFontAwesome } from '../../../../utils/fontAwesome';
import { getTheme, getThumbnailSizes } from '../../../../utils/editorData';
import { effectiveLinkType, linkTypeLocked, themeChange, themeForcedLink } from '../../../../utils/logic';
import {
	linkTypeOptions, linkTargetOptions, popupStyleOptions, popupColumnOptions,
	panelStyleOptions, panelPositionOptions, drawerStyleOptions, imageFilterOptions,
} from '../../../../utils/options';
import AdvertiseCard from '../../../../../../../../bpl-tools/ProControls/AdvertiseCard';

const optLabel = ( opts, v ) => ( opts.find( ( o ) => o.value === v ) || {} ).label || v;

const Layout = ( { attributes, setAttributes } ) => {
	const f = { attributes, setAttributes };
	const members = getMembers( attributes );
	const [ activeMember, setActiveMember ] = useState( 0 );

	// Font Awesome for the social icon picker inside each member's settings.
	useEffect( () => {
		ensureFontAwesome();
	}, [] );

	// New / duplicated members always get a fresh unique id.
	const setMembers = ( next ) => setAttributes( { members: next } );
	const handleAdd = () => {
		setMembers( [ ...members, blankMember( members ) ] );
		setActiveMember( members.length );
	};
	const handleCopy = ( index ) => {
		const next = [ ...members ];
		next.splice( index + 1, 0, duplicateMember( members[ index ], members ) );
		setMembers( next );
		setActiveMember( index + 1 );
	};
	const handleDelete = ( index ) => {
		setMembers( members.filter( ( _, i ) => i !== index ) );
		setActiveMember( Math.max( 0, index - 1 ) );
	};
	const theme = getTheme( attributes.theme );
	const link = effectiveLinkType( attributes );
	const linkOn = !! attributes.nameIsLinked;
	const locked = linkTypeLocked( attributes );
	const forcedLink = themeForcedLink( theme );
	const selectedLink = 'single_page' === attributes.linkType ? 'custom' : attributes.linkType || 'default';

	return (
		<>
		<PanelBody title={ __( 'Choose a Theme', 'team-section' ) } initialOpen={ false }>
				<p className="bptm-ed-current">
					{ __( 'Current:', 'team-section' ) } <strong>{ theme.label }</strong>
				</p>
				<ThemePicker value={ attributes.theme } onChange={ ( id ) => setAttributes( themeChange( attributes, id ) ) } />
			</PanelBody>
			<PanelBody title={ __( 'Team Members', 'team-section' ) } className="bptm-ed-members-panel" initialOpen>
				<ItemsPanel
					attributes={ { ...attributes, members } }
					setAttributes={ setAttributes }
					arrKey="members"
					design="sortable"
					title="name"
					itemLabel={ __( 'Member', 'team-section' ) }
					newItem={ blankMember( members ) }
					ItemSettings={ MemberSettings }
					activeIndex={ activeMember }
					setActiveIndex={ setActiveMember }
					handleAdd={ handleAdd }
					handleCopy={ handleCopy }
					handleDelete={ handleDelete }
					minItem={ 0 }
				/>
			</PanelBody>

			

			<PanelBody title={ __( 'View & Columns', 'team-section' ) } initialOpen={ false }>
				<label>
					{ __( 'View type', 'team-section' ) }
					
				</label>
				
			<AdvertiseCard planLink="/wp-admin/edit.php?post_type=tsb&page=team-section-dashboard#/pricing"/>

				{ 'table' === theme.layout || 'list' === theme.layout ? (
					<Notice>{ __( 'Table and list themes use one row per member; columns do not apply.', 'team-section' ) }</Notice>
				) : (
					<ColumnsControl value={ attributes.columns } onChange={ ( v ) => setAttributes( { columns: v } ) } />
				) }
				<Range { ...f } name="columnGap" label={ __( 'Column gap (px)', 'team-section' ) } min={ 0 } max={ 120 } />
				<Range { ...f } name="rowGap" label={ __( 'Row gap (px)', 'team-section' ) } min={ 0 } max={ 120 } />
			</PanelBody>

			<PanelBody title={ __( 'Linking', 'team-section' ) } initialOpen={ false }>
				<Toggle { ...f } name="nameIsLinked" label={ __( 'Link members', 'team-section' ) } help={ __( 'Make the name (and image) open the member detail.', 'team-section' ) } />
				{ linkOn && forcedLink && (
					<Notice>
						{ sprintf(
							/* translators: 1: theme, 2: link type */
							locked ? __( '%1$s always opens members as: %2$s.', 'team-section' ) : __( '%1$s opens members as %2$s unless you choose another link type.', 'team-section' ),
							theme.label,
							optLabel( linkTypeOptions, forcedLink )
						) }
					</Notice>
				) }
				{ linkOn && (
					<>
						<Select { ...f } name="linkType" label={ __( 'Link type', 'team-section' ) } options={ linkTypeOptions } disabled={ locked } value={ locked ? forcedLink : selectedLink } />
						{ 'popup' === link && selectedLink === 'drawer' && (
							<Notice status="warning">{ __( 'Drawers cannot open inside tables; the popup is used instead.', 'team-section' ) }</Notice>
						) }
						{ 'custom' === link && (
							<Select { ...f } name="linkTarget" label={ __( 'Open in', 'team-section' ) } options={ linkTargetOptions } />
						) }
						{ 'popup' === link && (
							<>
								<Select { ...f } name="popupStyle" label={ __( 'Popup style', 'team-section' ) } options={ popupStyleOptions } />
								{ [ 'default', 'style-six' ].includes( attributes.popupStyle ) && (
									<Select { ...f } name="popupColumns" label={ __( 'Popup columns', 'team-section' ) } options={ popupColumnOptions } />
								) }
							</>
						) }
						{ 'panel' === link && (
							<>
								<Select { ...f } name="panelStyle" label={ __( 'Panel style', 'team-section' ) } options={ panelStyleOptions } />
								<Select { ...f } name="panelPosition" label={ __( 'Panel side', 'team-section' ) } options={ panelPositionOptions } />
							</>
						) }
						{ 'drawer' === link && (
							<Select { ...f } name="drawerStyle" label={ __( 'Drawer style', 'team-section' ) } options={ drawerStyleOptions } />
						) }
						{ 'custom' === link && (
							<p className="bptm-ed-muted">{ __( 'Uses each member’s “Custom URL” field (Team Members → Contact). Members without one are not linked.', 'team-section' ) }</p>
						) }
					</>
				) }
			</PanelBody>

			<PanelBody title={ __( 'Image', 'team-section' ) } initialOpen={ false }>
				<Select { ...f } name="thumbnailSize" label={ __( 'Thumbnail size', 'team-section' ) } options={ getThumbnailSizes() } />
				<Toggle { ...f } name="linkPreviewImage" label={ __( 'Link image', 'team-section' ) } help={ __( 'Clicking the image opens the member like the name does.', 'team-section' ) } />
				<Select { ...f } name="imageFilter" label={ __( 'Image filter', 'team-section' ) } options={ imageFilterOptions } />
				<Select { ...f } name="hoverImageFilter" label={ __( 'Hover image filter', 'team-section' ) } options={ imageFilterOptions } />
			</PanelBody>

			<PanelBody title={ __( 'Visibility', 'team-section' ) } initialOpen={ false }>
				<VisibilityControl { ...f } />
			</PanelBody>

			<PanelBody title={ __( 'Content', 'team-section' ) } initialOpen={ false }>
				<Toggle { ...f } name="enableFeaturing" label={ __( 'Show featured members first', 'team-section' ) } />
				<Toggle { ...f } name="enableScrollAnimation" label={ __( 'Scroll animation', 'team-section' ) } />
				<Toggle { ...f } name="allowHtmlDetails" label={ __( 'Allow HTML in details', 'team-section' ) } help={ __( 'Show the full formatted description instead of a trimmed text.', 'team-section' ) } />
				{ ! attributes.allowHtmlDetails && (
					<Range { ...f } name="detailsLength" label={ __( 'Details length (characters)', 'team-section' ) } min={ 0 } max={ 1000 } />
				) }
				<Toggle { ...f } name="descScrollControl" label={ __( 'Scrollable description', 'team-section' ) } />
				{ attributes.descScrollControl && (
					<Text { ...f } name="maxScrollHeight" label={ __( 'Max scroll height', 'team-section' ) } placeholder="200px" help={ __( 'CSS length, e.g. 200px. Empty = theme default.', 'team-section' ) } />
				) }
				<Toggle { ...f } name="detailsAreaHeight" label={ __( 'Equal details area height', 'team-section' ) } />
			</PanelBody>
			

		</>
	);
};

export default Layout;
