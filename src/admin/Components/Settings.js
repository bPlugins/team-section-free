import { __ } from '@wordpress/i18n';

import '../../../../bpl-tools/Admin/Settings/style.scss';

import GoogleFontsSetting from './GoogleFontsSetting';

// Settings page, in the style of the bpl-tools one, which always has a "delete data on uninstall" card.
// This plugin never deletes data, so it has no such setting.
const Settings = ({ googleFonts, setGoogleFonts, googleFontsNonce }) => <div className='bPlDashboardSettings'>
	<header className='settingsHero'>
		<span className='settingsEyebrow'>{__('Settings', 'team-section')}</span>
		<h1>{__('Manage plugin preferences', 'team-section')}</h1>
		<p>{__('Control how Team Section Block behaves on your site. Your team sections and settings stay in the database when you deactivate or delete the plugin.', 'team-section')}</p>
	</header>

	<GoogleFontsSetting enabled={googleFonts} onChange={setGoogleFonts} nonce={googleFontsNonce} />
</div>;
export default Settings;
