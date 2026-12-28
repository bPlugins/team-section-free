/**
 * Google Fonts follow the "Load Google Fonts" setting (Team Section > Help And Demo > Settings).
 *
 * includes/class-tsb-settings.php prints window.tsbGoogleFonts ({ enabled, settingsUrl }) before the scripts.
 * While the setting is off, bpl-tools builds no fonts.googleapis.com @import; the chosen font-family stays.
 */
import { setGoogleFonts } from '../../../bpl-tools/utils/googleFonts';

/**
 * Call it before any block CSS is built.
 *
 * @param {boolean} fallback Used when PHP printed no value. The page script passes true: PHP always prints the
 *                           value, so it is missing only on pages that a cache stored before this setting
 *                           existed, and those showed the font.
 */
export const applyGoogleFonts = (fallback = false) => {
	const setting = window.tsbGoogleFonts;

	setGoogleFonts(setting && 'object' === typeof setting ?
		{ enabled: true === setting.enabled, settingsUrl: setting.settingsUrl } :
		{ enabled: fallback });
};
