import { __ } from '@wordpress/i18n';

import Button from '../../../bpl-tools/Components/Button/Button';
import '../../../bpl-tools/ProControls/AdvertiseCard/style.scss';

/**
 * One card at the end of a block's sidebar that names what the separate Pro plugin adds.
 * PHP gives the address only to people who can open the dashboard (includes/rootPlugin/Enqueue.php).
 */
const ProCard = ({ text }) => {
	const url = window.TSB_BLOCK_DATA?.pricingUrl;

	return url ? <div className='bPlAdvertiseCard getPro'>
		<div className='badge'>{__('Pro', 'team-section')}</div>

		<h4>{__('Team Section Pro', 'team-section')}</h4>
		<p>{text}</p>

		<Button variant='primary' href={url} target='_blank' rel='noopener noreferrer'>
			{__('See what Pro adds', 'team-section')}
		</Button>
	</div> : null;
};
export default ProCard;
