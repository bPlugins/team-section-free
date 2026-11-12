/**
 * Settings of one member (ItemSettings for bpl-tools ItemsPanel).
 * Receives { attributes, setAttributes, arrKey, index } from ItemsPanel.
 */
import { PanelBody, TextControl, TextareaControl, ToggleControl } from '@wordpress/components';
import { Fragment } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

import ImageControl from './ImageControl';
import { SocialLinks, Skills } from './Repeaters';
import { termLabel } from '../../../utils/editorData';
import { TERM_FIELDS } from '../../../utils/members';

const common = { __nextHasNoMarginBottom: true, __next40pxDefaultSize: true };

const MemberSettings = ( { attributes, setAttributes, arrKey = 'members', index } ) => {
	const items = Array.isArray( attributes && attributes[ arrKey ] ) ? attributes[ arrKey ] : [];
	const member = items[ index ];
	if ( ! member || 'object' !== typeof member ) {
		return null;
	}

	const update = ( patch ) => setAttributes( { [ arrKey ]: items.map( ( m, i ) => ( i === index ? { ...m, ...patch } : m ) ) } );

	const text = ( field, label, props = {} ) => (
		<TextControl
			{ ...common }
			className="bptm-ed-field"
			label={ label }
			value={ 'string' === typeof member[ field ] ? member[ field ] : String( member[ field ] ?? '' ) }
			onChange={ ( v ) => update( { [ field ]: v } ) }
			{ ...props }
		/>
	);

	const htmlOn = !! attributes.allowHtmlDetails;

	return (
		<div className="bptm-ed-member">
			<PanelBody className="bptm-ed-subpanel" title={ __( 'Basic', 'team-section' ) } initialOpen>
				{ text( 'name', __( 'Name', 'team-section' ) ) }
				{ text( 'designation', __( 'Designation', 'team-section' ) ) }
				<TextareaControl
					__nextHasNoMarginBottom
					className="bptm-ed-field"
					label={ __( 'Details', 'team-section' ) }
					rows={ 6 }
					value={ member.details || '' }
					onChange={ ( v ) => update( { details: v } ) }
					help={ htmlOn ? __( 'Blank lines start new paragraphs. HTML is allowed (General → Content → Allow HTML in details is on).', 'team-section' ) : __( 'Blank lines start new paragraphs.', 'team-section' ) }
				/>
				<ImageControl
					label={ __( 'Image', 'team-section' ) }
					value={ member.image }
					defaultAlt={ member.name }
					onChange={ ( image ) => update( { image } ) }
				/>
				<ToggleControl
					__nextHasNoMarginBottom
					className="bptm-ed-field"
					label={ __( 'Featured member', 'team-section' ) }
					checked={ !! member.featured }
					onChange={ ( v ) => update( { featured: !! v } ) }
				/>
				{ text( 'ribbon', __( 'Ribbon', 'team-section' ), { help: __( 'Short label shown on the card ribbon, e.g. “CEO”.', 'team-section' ) } ) }
			</PanelBody>

			<PanelBody className="bptm-ed-subpanel" title={ __( 'Contact', 'team-section' ) } initialOpen={ false }>
				{ text( 'company', __( 'Company', 'team-section' ) ) }
				{ text( 'companyWebsite', __( 'Company website', 'team-section' ), { type: 'url', placeholder: 'https://' } ) }
				{ text( 'landPhone', __( 'Land phone', 'team-section' ), { type: 'tel' } ) }
				{ text( 'cellPhone', __( 'Cell phone', 'team-section' ), { type: 'tel' } ) }
				{ text( 'email', __( 'Email', 'team-section' ), { type: 'email' } ) }
				{ text( 'emailCc', __( 'Email CC', 'team-section' ) ) }
				{ text( 'emailBcc', __( 'Email BCC', 'team-section' ) ) }
				{ text( 'address', __( 'Address', 'team-section' ) ) }
				{ text( 'zipCode', __( 'Zip code', 'team-section' ) ) }
				{ text( 'vcard', __( 'vCard URL', 'team-section' ), { type: 'url', placeholder: 'https://' } ) }
				{ text( 'customUrl', __( 'Custom URL', 'team-section' ), { type: 'url', placeholder: 'https://', help: __( 'Used when the link type is “Custom URL”.', 'team-section' ) } ) }
			</PanelBody>

			<PanelBody className="bptm-ed-subpanel" title={ __( 'Social links', 'team-section' ) } initialOpen={ false }>
				<SocialLinks value={ member.social } onChange={ ( social ) => update( { social } ) } />
			</PanelBody>

			<PanelBody className="bptm-ed-subpanel" title={ __( 'Skills', 'team-section' ) } initialOpen={ false }>
				<Skills value={ member.skills } onChange={ ( skills ) => update( { skills } ) } />
			</PanelBody>

			<PanelBody className="bptm-ed-subpanel" title={ __( 'Groups & filters', 'team-section' ) } initialOpen={ false }>
				<p className="bptm-ed-muted">{ __( 'Comma-separated values, e.g. “Design, Marketing”. Used by filters, category tabs and the Query include/exclude settings.', 'team-section' ) }</p>
				{ TERM_FIELDS.map( ( t ) => <Fragment key={ t.field }>{ text( t.field, termLabel( t.key ) ) }</Fragment> ) }
			</PanelBody>

			<PanelBody className="bptm-ed-subpanel" title={ __( 'Flip image', 'team-section' ) } initialOpen={ false }>
				<ImageControl
					label={ __( 'Back side image', 'team-section' ) }
					help={ __( 'Shown on the back of the card in flip themes.', 'team-section' ) }
					value={ member.flipImage }
					defaultAlt={ member.name }
					onChange={ ( flipImage ) => update( { flipImage } ) }
				/>
			</PanelBody>
		</div>
	);
};

export default MemberSettings;
