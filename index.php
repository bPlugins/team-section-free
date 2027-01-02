<?php
/**
 * Plugin Name: Team Section Block – Showcase Team Members with Layout Options
 * Description: Showcase your team members in various layouts and designs.
 * Version: 3.0.3
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain: team-section
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// Team Section Pro holds everything in this plugin and loads first. When both are active, this copy stays out of its way.
if ( class_exists( 'TSBPlugin', false ) ) { return; }

// Constant
define( 'TSB_VERSION', '3.0.3' );
define( 'TSB_DIR_URL', plugin_dir_url( __FILE__ ) );
define( 'TSB_DIR_PATH', plugin_dir_path( __FILE__ ) );

// Version 3.0.2 and Team Section Pro step aside when this function exists. Without it, a second copy beside this one
// stops the site or cannot be activated. It is an empty object: no SDK, it sends nothing and unlocks nothing.
if ( ! function_exists( 'ts_fs' ) ) {
	function ts_fs() {
		static $none = null;

		if ( null === $none ) {
			$none = new class {
				public function __call( $name, $args ) { return false; }
			};
		}

		return $none;
	}
}

require_once TSB_DIR_PATH . 'includes/class-tsbk-cleanup.php';
require_once TSB_DIR_PATH . 'includes/class-tsbk-settings.php';
require_once TSB_DIR_PATH . 'includes/class-tsbk-block-data.php';
require_once TSB_DIR_PATH . 'includes/plugin.php';

add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), function ( $links ) {
	$links['help-and-demos'] = sprintf(
		'<a href="%s" target="_blank" rel="noopener noreferrer">%s</a>',
		esc_url( 'https://bplugins.com/products/team-section/pricing/?utm_source=admin&utm_medium=plugins' ),
		esc_html__( 'Upgrade to Pro', 'team-section' )
	);

	return $links;
} );
