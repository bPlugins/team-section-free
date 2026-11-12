	import { __ } from '@wordpress/i18n';
	import * as BE from '@wordpress/block-editor';
	import { TabPanel, ToolbarGroup, ToolbarButton, Dropdown } from '@wordpress/components';

	import Layout from './Tabs/Layout';
	import Query from './Tabs/Query';
	import Pagination from './Tabs/Pagination';
	import Style from './Tabs/Style';
	import ThemePicker from '../Controls/ThemePicker';
	import { getTheme } from '../../../utils/editorData';
	import { themeChange } from '../../../utils/logic';
    import { BBlocksAds } from "../../../../../../../bpl-tools/Components";
	const { InspectorControls, BlockControls } = BE;
	const AlignmentControl = BE.AlignmentControl || BE.AlignmentToolbar;

	const Settings = ( { attributes, setAttributes } ) => {
		const { alignment } = attributes;
		const theme = getTheme( attributes.theme );

		const tabs = [
			{ name: 'layout', title: __( 'General', 'team-section' ) },
			{ name: 'query', title: __( 'Query', 'team-section' ) },
			{ name: 'pagination', title: __( 'Pagination', 'team-section' ) },
			{ name: 'style', title: __( 'Style', 'team-section' ) },
		];

		const props = { attributes, setAttributes };

		return (
			<>
				<InspectorControls>
					<div className="bPlInspectorInfo">
			<BBlocksAds />
			</div>
					<TabPanel className="bptm-ed-tabs " activeClass="is-active" tabs={ tabs }>
						{ ( tab ) => (
							<div className={ `bptm-ed-tab bPlTabPanel bptm-ed-tab--${ tab.name }` }>
								{ 'layout' === tab.name && <Layout { ...props } /> }
								{ 'query' === tab.name && <Query { ...props } /> }
								{ 'pagination' === tab.name && <Pagination { ...props } /> }
								{ 'style' === tab.name && <Style { ...props } /> }
							</div>
						) }
					</TabPanel>
				</InspectorControls>

				<BlockControls group="block">
					<AlignmentControl value={ alignment } onChange={ ( v ) => setAttributes( { alignment: v || 'center' } ) } />
				</BlockControls>

				<BlockControls group="other">
					<ToolbarGroup>
						<Dropdown
							popoverProps={ { placement: 'bottom-start' } }
							contentClassName="bptm-ed-toolbar-themes"
							renderToggle={ ( { isOpen, onToggle } ) => (
								<ToolbarButton icon="admin-appearance" onClick={ onToggle } aria-expanded={ isOpen } label={ __( 'Change theme', 'team-section' ) } showTooltip>
									{ theme.label }
								</ToolbarButton>
							) }
							renderContent={ ( { onClose } ) => (
								<ThemePicker
									compact
									value={ attributes.theme }
									onChange={ ( id ) => {
										setAttributes( themeChange( attributes, id ) );
										onClose();
									} }
								/>
							) }
						/>
					</ToolbarGroup>
				</BlockControls>
			</>
		);
	};

	export default Settings;
