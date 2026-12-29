import { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';

import useWPAjax from '../../../../bpl-tools/hooks/useWPAjax';

/**
 * Shown on the plugin's dashboard only, while Google Fonts are off and a saved block uses one, until an
 * administrator turns the fonts on or dismisses it (TSBK_Settings::showNote() in includes/class-tsbk-settings.php).
 */
const GoogleFontsNote = ({ nonce = '', onEnable }) => {
	const [isHidden, setIsHidden] = useState(false);
	const { data, saveData, isLoading, error } = useWPAjax('tsbkSaveGoogleFonts', { nonce }, false) || {};
	const { saveData: hide } = useWPAjax('tsbkHideGoogleFontsNote', { nonce }, false) || {};

	useEffect(() => {
		if (data?.enabled) {
			onEnable();
		}
	}, [data]);

	const dismiss = () => {
		setIsHidden(true);
		hide?.({});
	};

	return isHidden ? null : <section className='tsbkFontsNote' aria-label={__('Google Fonts', 'team-section')}>
		<div>
			<h2>{__('Your team uses a Google font', 'team-section')}</h2>
			<p>{__('Google Fonts are off, so visitors see the font of your theme instead. Your font choice is still saved. If you turn them on, each visitor\'s browser loads the font from Google and sends Google its IP address.', 'team-section')}</p>
			{error && <p role='alert'>{__('Failed to save setting.', 'team-section')}</p>}
		</div>

		<div className='noteActions'>
			<button type='button' className='button button-primary' disabled={isLoading} onClick={() => saveData?.({ enabled: 'true' })}>{__('Turn on Google Fonts', 'team-section')}</button>
			<button type='button' className='button' disabled={isLoading} onClick={dismiss}>{__('Keep them off', 'team-section')}</button>
		</div>
	</section>;
};
export default GoogleFontsNote;
