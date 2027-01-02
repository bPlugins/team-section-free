import { __ } from '@wordpress/i18n';

import './post.scss';

// Shortcode column of the ShortCode list (includes/rootPlugin/CustomColumn.php): a click copies the shortcode.
document.addEventListener('click', e => {
	const input = e.target.closest?.('.tsbk-admin-shortcode input');

	if (!input) {
		return;
	}

	const tooltip = input.parentElement.querySelector('.tsbk-tooltip');

	input.select();
	input.setSelectionRange(0, 30);
	document.execCommand('copy');
	tooltip.textContent = __('Copied Successfully!', 'team-section');
	setTimeout(() => {
		tooltip.textContent = __('Copy To Clipboard', 'team-section');
	}, 1500);
});
