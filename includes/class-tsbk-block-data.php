<?php
/**
 * Block attributes as JSON for the data-attributes attribute, which view.js reads in the browser.
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

class TSBK_Block_Data {

	/**
	 * JSON without <, >, &, ' and ", so that no saved value can end or extend it.
	 *
	 * Up to 3.0.2 those characters were printed as they are, and the browser decoded a saved "&amp;" once while
	 * reading the attribute. Saved photo addresses and texts rely on that, so it is done here now.
	 */
	public static function json( $attributes ) {
		$attributes = map_deep( $attributes, [ __CLASS__, 'decodeEntities' ] );
		$json       = wp_json_encode( $attributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT );

		return false === $json ? '{}' : $json;
	}

	// esc_attr() leaves only the entities that WordPress knows, exactly those that the browser used to decode.
	public static function decodeEntities( $value ) {
		if ( ! is_string( $value ) || false === strpos( $value, '&' ) ) {
			return $value;
		}

		return html_entity_decode( esc_attr( $value ), ENT_QUOTES | ENT_HTML5, 'UTF-8' );
	}
}
