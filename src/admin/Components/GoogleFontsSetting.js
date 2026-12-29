import { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';

import useWPAjax from '../../../../bpl-tools/hooks/useWPAjax';
import { checkCircleIcon, closeIcon } from '../../../../bpl-tools/Admin/utils/icons';

/**
 * "Load Google Fonts" card on the Settings page, in the style of the bpl-tools Settings page.
 *
 * `enabled` and `onChange` belong to App, so that the switch is still right after visiting another tab.
 * Saved by the AJAX action tsbkSaveGoogleFonts (includes/class-tsbk-settings.php).
 */
const GoogleFontsSetting = ({ enabled, onChange, nonce = '' }) => {
	const [notice, setNotice] = useState(null);

	const { data, saveData, isLoading, error } = useWPAjax('tsbkSaveGoogleFonts', { nonce }, false) || {};

	useEffect(() => {
		if (data) {
			onChange(true === data.enabled);
			setNotice({ type: 'success', text: data.message || '' });
			const timer = setTimeout(() => setNotice(null), 4000);
			return () => clearTimeout(timer);
		}
	}, [data]);

	useEffect(() => {
		if (error) {
			setNotice({ type: 'warning', text: __('Failed to save setting.', 'team-section') });
		}
	}, [error]);

	const toggle = () => {
		if (isLoading || !saveData) {
			return;
		}
		setNotice(null);
		saveData({ enabled: String(!enabled) });
	};

	return <>
		<section className='settingsCard tsbkGoogleFonts'>
			<header className='settingsCardHead'>
				<div>
					<h2>{__('Load Google Fonts', 'team-section')}</h2>
					<p>{__('When this is on, a Google font chosen in a block\'s Typography is loaded from Google Fonts (fonts.googleapis.com and fonts.gstatic.com) on the pages that show the block and in the editor. Each visitor\'s browser then sends its IP address and the requested font to Google. When it is off, nothing is loaded from Google, and the text uses the chosen font only if the theme or the visitor\'s device has it.', 'team-section')}</p>
					<p>{__('If your site uses a cache plugin, clear the cache after changing this.', 'team-section')}</p>
				</div>
			</header>

			<footer className='settingsCardFoot'>
				<div className='toggleRow'>
					<label className='settingsToggle'>
						<input type='checkbox' checked={enabled} onChange={toggle} disabled={isLoading} aria-label={__('Load Google Fonts', 'team-section')} />
						<span className='toggleSlider' />
					</label>

					<div className='toggleLabel'>
						<strong>{enabled ? __('Google Fonts are ON', 'team-section') : __('Google Fonts are OFF', 'team-section')}</strong>
						<span>{enabled ? __('Chosen fonts load from Google', 'team-section') : __('Nothing is loaded from Google', 'team-section')}</span>
					</div>
				</div>

				{isLoading && <span className='settingsSaving'>{__('Saving…', 'team-section')}</span>}
			</footer>
		</section>

		{notice && <div className={`settingsToast ${notice.type}`} role='status'>
			{'success' === notice.type && checkCircleIcon}
			<span>{notice.text}</span>
			<button onClick={() => setNotice(null)} aria-label={__('Dismiss', 'team-section')}>
				{closeIcon}
			</button>
		</div>}
	</>;
};
export default GoogleFontsSetting;
