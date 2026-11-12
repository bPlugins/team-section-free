import { useState } from '@wordpress/element';
import { __, sprintf } from '@wordpress/i18n';
import { Button, Modal, SelectControl } from '@wordpress/components';

import AdvertiseCard from '../../../../../../../bpl-tools/ProControls/AdvertiseCard';
import ThemeThumb from './ThemeThumb';
import { getThemesByFamily, FAMILY_LABELS } from '../../../utils/editorData';
import { linkTypeOptions } from '../../../utils/options';

const linkLabel = ( v ) => ( linkTypeOptions.find( ( o ) => o.value === v ) || {} ).label || v;

export const themeBadges = ( theme ) => {
	const badges = [];
	if ( theme.forced_link ) {
		badges.push( linkLabel( theme.forced_link ) );
	}
	return badges;
};

const familyLabel = ( f ) => f.label || FAMILY_LABELS[ f.key ];

const FamilyChips = ( { families, family, setFamily } ) => (
	<div className="bptm-ed-themes__families" role="tablist" aria-label={ __( 'Theme families', 'team-section' ) }>
		{ [ { key: 'all', label: __( 'All', 'team-section' ) } ].concat( families ).map( ( f ) => (
			<button
				key={ f.key }
				type="button"
				role="tab"
				aria-selected={ family === f.key }
				className={ `bptm-ed-chip${ family === f.key ? ' is-active' : '' }` }
				onClick={ () => setFamily( f.key ) }
			>
				{ familyLabel( f ) }
			</button>
		) ) }
	</div>
);

const ThemeSelect = ( { shown, value, onChange } ) => (
	<SelectControl
		__nextHasNoMarginBottom
		__next40pxDefaultSize
		label={ __( 'Select theme', 'team-section' ) }
		hideLabelFromVision
		value={ shown.some( ( f ) => f.themes.some( ( t ) => t.id === value ) ) ? value : '' }
		onChange={ ( v ) => v && onChange( v ) }
	>
		<option value="" disabled>{ __( '— Select theme —', 'team-section' ) }</option>
		{ shown.map( ( f ) => (
			<optgroup key={ f.key } label={ familyLabel( f ) }>
				{ f.themes.map( ( t ) => (
					<option key={ t.id } value={ t.id }>{ t.label }</option>
				) ) }
			</optgroup>
		) ) }
	</SelectControl>
);

/** Families whose Pro themes are replaced by the upgrade card in Browse themes and the toolbar picker. */
const PRO_FAMILIES = [ 'grid', 'circle', 'horizontal', 'flip', 'list', 'legacy' ];

const ThemeGrid = ( { shown, value, onChange } ) => shown.map( ( f ) => (
	<div className="bptm-ed-themes__family" key={ f.key }>
		<div className="bptm-ed-themes__family-title">{ familyLabel( f ) }</div>
		<div className="bptm-ed-themes__grid">
			{ f.themes.map( ( t ) => {
				const badges = themeBadges( t );
				const active = t.id === value;
				return (
					<button
						key={ t.id }
						type="button"
						className={ `bptm-ed-theme${ active ? ' is-active' : '' }` }
						aria-pressed={ active }
						title={ badges.length ? sprintf(
							/* translators: 1: theme name, 2: forced features. */
							__( '%1$s (%2$s)', 'team-section' ),
							t.label,
							badges.join( ', ' )
						) : t.label }
						onClick={ () => onChange( t.id ) }
					>
						<ThemeThumb theme={ t } />
						<span className="bptm-ed-theme__label">{ t.label }</span>
						{ badges.length > 0 && <span className="bptm-ed-theme__badge">{ badges.join( ' · ' ) }</span> }
					</button>
				);
			} ) }
		</div>
		{ PRO_FAMILIES.includes( f.key ) && <AdvertiseCard planLink="/wp-admin/edit.php?post_type=tsb&page=team-section-dashboard#/pricing"/> }
	</div>
) );

const filterFamilies = ( families, family ) => families
	.filter( ( f ) => 'all' === family || f.key === family )
	.filter( ( f ) => f.themes.length );

/**
 * compact = toolbar dropdown (chips + dropdown + thumbnail grid inline).
 * default = sidebar (chips + dropdown + "Browse themes" button that opens the thumbnail grid in a popup).
 */
const ThemePicker = ( { value, onChange, compact = false } ) => {
	const families = getThemesByFamily();
	const [ family, setFamily ] = useState( 'all' );
	const [ isOpen, setIsOpen ] = useState( false );
	const [ modalFamily, setModalFamily ] = useState( 'all' );
	const shown = filterFamilies( families, family );

	if ( compact ) {
		return (
			<div className="bptm-ed-themes is-compact">
				<FamilyChips families={ families } family={ family } setFamily={ setFamily } />
				<ThemeSelect shown={ shown } value={ value } onChange={ onChange } />
				<ThemeGrid shown={ shown } value={ value } onChange={ onChange } />
			</div>
		);
	}

	return (
		<div className="bptm-ed-themes">
			<FamilyChips families={ families } family={ family } setFamily={ setFamily } />
			<ThemeSelect shown={ shown } value={ value } onChange={ onChange } />
			<Button
				variant="secondary"
				icon="screenoptions"
				className="bptm-ed-themes__browse"
				onClick={ () => {
					setModalFamily( family );
					setIsOpen( true );
				} }
			>
				{ __( 'Browse themes', 'team-section' ) }
			</Button>

			{ isOpen && (
				<Modal
					title={ __( 'Choose a theme', 'team-section' ) }
					className="bptm-ed-themes-modal"
					size="large"
					onRequestClose={ () => setIsOpen( false ) }
				>
					<div className="bptm-ed-themes is-modal">
						<FamilyChips families={ families } family={ modalFamily } setFamily={ setModalFamily } />
						<ThemeGrid
							shown={ filterFamilies( families, modalFamily ) }
							value={ value }
							onChange={ ( id ) => {
								onChange( id );
								setIsOpen( false );
							} }
						/>
					</div>
				</Modal>
			) }
		</div>
	);
};

export default ThemePicker;
