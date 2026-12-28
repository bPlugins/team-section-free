<?php
/**
 * Plugin Name: Team Section - Block
 * Description: Makes background element scrolls slower than foreground content.
 * Version: 3.0.2
 * Author: bPlugins
 * Author URI: http://bplugins.com
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: team-section
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// Constant
define( 'TSB_VERSION', isset( $_SERVER['HTTP_HOST'] ) && 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '3.0.2' );
define( 'TSB_DIR_URL', plugin_dir_url( __FILE__ ) );
define( 'TSB_DIR_PATH', plugin_dir_path( __FILE__ ) );

require_once TSB_DIR_PATH . 'includes/class-tsb-cleanup.php';
require_once TSB_DIR_PATH . 'includes/class-tsb-settings.php';
require_once TSB_DIR_PATH . 'includes/plugin.php';

function tsbPluginActionLinks( $links, $file ) {
	if ( plugin_basename( __FILE__ ) === $file ) {
		$goProLink = 'https://bplugins.com/products/team-section/pricing/?utm_source=admin&utm_medium=plugins';

		$links['help-and-demos'] = sprintf(
			'<a href="%s" target="_blank" rel="noopener noreferrer" style="%s">%s</a>',
			esc_url( $goProLink ),
			'color:#d63638;font-weight:bold;',
			__( 'Upgrade to Pro', 'team-section' )
		);
	}

	return $links;
}

add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'tsbPluginActionLinks', 10, 2 );
