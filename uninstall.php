<?php
/**
 * WordPress runs this file (instead of an uninstall callback) when the plugin is deleted. Version 3.0.2 and
 * earlier registered an uninstall callback of their SDK on sites that had opted in. That class is no longer
 * shipped, so the callback would make deleting the plugin fail. When this file exists, WordPress drops the
 * stale callback itself and runs this file instead.
 *
 * No data is deleted: team sections, shortcodes and settings stay, as in every earlier version.
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}
