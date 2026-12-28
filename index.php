<?php
/**
 * Plugin Name: Team Section - Block
 * Description: Showcase your team members in various layouts and designs.
 * Version: 3.0.2
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * Author: bPlugins
 * Author URI: http://bplugins.com
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain: team-section
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// Constant
define( 'TSB_VERSION', '3.0.2' );
define( 'TSB_DIR_URL', plugin_dir_url( __FILE__ ) );
define( 'TSB_DIR_PATH', plugin_dir_path( __FILE__ ) );

require_once TSB_DIR_PATH . 'includes/class-tsb-cleanup.php';
require_once TSB_DIR_PATH . 'includes/class-tsb-settings.php';
require_once TSB_DIR_PATH . 'includes/class-tsb-block-data.php';
require_once TSB_DIR_PATH . 'includes/plugin.php';

function tsbPluginActionLinks( $links, $file ) {
	if ( plugin_basename( __FILE__ ) === $file ) {
		$goProLink = 'https://bplugins.com/products/team-section/pricing/?utm_source=admin&utm_medium=plugins';

		$links['help-and-demos'] = sprintf(
			'<a href="%s" target="_blank" rel="noopener noreferrer" class="tsb-upgrade-link">%s</a>',
			esc_url( $goProLink ),
			esc_html__( 'Upgrade to Pro', 'team-section' )
		);
	}

	return $links;
}

add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'tsbPluginActionLinks', 10, 2 );


add_action( 'admin_enqueue_scripts', function ( $hook ) {
	if ( 'plugins.php' === $hook ) {
		wp_add_inline_style( 'common', '.row-actions .tsb-upgrade-link{color:#d63638;font-weight:bold}' );
	}
} );
