/**
 * Google Fonts follow the "Load Google Fonts" setting (Team Section > Help And Demo > Settings).
 *
 * includes/class-tsbk-settings.php prints window.tsbkGoogleFonts ({ enabled, settingsUrl }) before the scripts.
 * While the setting is off, bpl-tools builds no fonts.googleapis.com @import; the chosen font-family stays.
 */
import { setGoogleFonts } from '../../../bpl-tools/utils/googleFonts';

/**
 * Call it before any block CSS is built. Without a value from PHP, for example on a page that a cache stored
 * before this setting existed, nothing is loaded from Google.
 */
export const applyGoogleFonts = () => {
	const setting = window.tsbkGoogleFonts;

	setGoogleFonts(setting && 'object' === typeof setting ?
		{ enabled: true === setting.enabled, settingsUrl: setting.settingsUrl } :
		{ enabled: false });
};
