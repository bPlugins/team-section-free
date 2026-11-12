import { PanelBody } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

import AdvertiseCard from '../../../../../../../../bpl-tools/ProControls/AdvertiseCard';

const Pagination = () => {
	return (
		<PanelBody title={ __( 'Pagination', 'team-section' ) } initialOpen>
					<AdvertiseCard planLink="/wp-admin/edit.php?post_type=tsb&page=team-section-dashboard#/pricing"/>
		</PanelBody>
	);
};

export default Pagination;
