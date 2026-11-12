import { PanelBody } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

import AdvertiseCard from '../../../../../../../../bpl-tools/ProControls/AdvertiseCard';

const Query = () => {
	return (
		<>
			<PanelBody title={ __( 'Members', 'team-section' ) } initialOpen>
				<AdvertiseCard planLink="/wp-admin/edit.php?post_type=tsb&page=team-section-dashboard#/pricing"/>

			</PanelBody>

			<PanelBody title={ __( 'Include', 'team-section' ) } initialOpen={ false }>
						<AdvertiseCard planLink="/wp-admin/edit.php?post_type=tsb&page=team-section-dashboard#/pricing"/>
			</PanelBody>

			<PanelBody title={ __( 'Exclude', 'team-section' ) } initialOpen={ false }>
						<AdvertiseCard planLink="/wp-admin/edit.php?post_type=tsb&page=team-section-dashboard#/pricing"/>
			</PanelBody>
		</>
	);
};

export default Query;
