<?php
/**
 * One-time removal of data that version 3.0.2 and earlier stored and nothing reads any more.
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

/**
 * Version 3.0.2 and earlier loaded an SDK that stored:
 *
 * - option `team-section-redirect`: whether the opt-in page had already been opened;
 * - this plugin's entries in option `fs_lite_accounts`: `fs_lite_accounts[ <section> ]['team-section']`.
 *
 * `fs_lite_accounts` is shared by every bPlugins plugin that uses the same SDK: only the `team-section` entries
 * go. The shared `users` section and option `unique_id`, all content and all plugin settings are never touched.
 */
class TSBK_Cleanup {
	// Records which cleanup ran. Raise VERSION to run a new cleanup once more.
	const OPTION  = 'tsbk_cleanup_version';
	const VERSION = 1;

	// Key of this plugin in fs_lite_accounts.
	const SLUG = 'team-section';

	public function __construct() {
		add_action( 'admin_init', [ $this, 'maybeCleanUp' ] );
	}

	/**
	 * Runs once per site, for an administrator on a normal wp-admin page.
	 *
	 * @return void
	 */
	public function maybeCleanUp() {
		if ( wp_doing_ajax() || ! current_user_can( 'manage_options' ) ) {
			return;
		}

		if ( (int) get_option( self::OPTION, 0 ) >= self::VERSION ) {
			return;
		}

		delete_option( self::SLUG . '-redirect' );
		$this->removeSharedEntries();

		update_option( self::OPTION, self::VERSION );
	}

	private function removeSharedEntries() {
		$accounts = get_option( 'fs_lite_accounts' );

		if ( ! is_array( $accounts ) ) {
			return;
		}

		$changed = false;

		foreach ( $accounts as $section => $entries ) {
			// "users" is keyed by user id and shared by all plugins.
			if ( 'users' === $section || ! is_array( $entries ) || ! array_key_exists( self::SLUG, $entries ) ) {
				continue;
			}

			unset( $accounts[ $section ][ self::SLUG ] );
			$changed = true;
		}

		if ( $changed ) {
			update_option( 'fs_lite_accounts', $accounts );
		}
	}
}
new TSBK_Cleanup();
