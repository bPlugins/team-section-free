<?php

namespace TSB;

if ( ! defined( 'ABSPATH' ) ) { exit; }

class Enqueue {
    const FA_VERSION = '6.7.2';

    function __construct() {
        add_action( 'enqueue_block_assets', [$this, 'enqueueBlockAssets'] );
        add_action( 'admin_enqueue_scripts', [$this, 'adminEnqueueScripts'] );
        // Late, so that a theme with its own "fontAwesome" style keeps its own file.
        add_action( 'wp_enqueue_scripts', [$this, 'registerOldHandle'], 999 );
        add_action( 'admin_enqueue_scripts', [$this, 'registerOldHandle'], 999 );
    }

    /**
     * Font Awesome for both blocks. Newer versions redraw some icons, so the second file, which is the handle to use,
     * keeps the 6.5.2 drawing of those (tools/build-icon-compat.py).
     */
    static function registerFontAwesome() {
        if ( ! wp_style_is( 'tsbk-font-awesome-library', 'registered' ) ) {
            wp_register_style( 'tsbk-font-awesome-library', TSB_DIR_URL . 'assets/vendor/fontawesome/css/all.min.css', [], self::FA_VERSION );
        }
        if ( ! wp_style_is( 'tsbk-font-awesome', 'registered' ) ) {
            wp_register_style( 'tsbk-font-awesome', TSB_DIR_URL . 'assets/vendor/fontawesome-compat/css/compat.css', [ 'tsbk-font-awesome-library' ], self::FA_VERSION );
        }
    }

    // Handle of 3.0.2 and earlier, for themes that enqueue it without a file of their own.
    function registerOldHandle() {
        if ( ! wp_style_is( 'fontAwesome', 'registered' ) ) {
            wp_register_style( 'fontAwesome', false, [ 'tsbk-font-awesome' ], self::FA_VERSION );
        }
    }

    function enqueueBlockAssets(){
        self::registerFontAwesome();

        $disabled_blocks = get_option( 'tsbBlocks', [] );
		if ( ! is_array( $disabled_blocks ) ) {
			$disabled_blocks = [];
		}

		wp_localize_script(
			'wp-blocks',
			'TSB_BLOCK_DATA',
			[
				'disabledBlocks' => $disabled_blocks,
				// Pricing page of the dashboard, which only administrators can open.
				'pricingUrl'     => current_user_can( 'manage_options' ) ? admin_url( 'edit.php?post_type=tsb&page=team-section-dashboard#/pricing' ) : '',
			]
		);
    }

    function adminEnqueueScripts( $hook ){
        global $typenow;

        if ( 'tsb' === $typenow ) {
            if( 'edit.php' === $hook || 'post.php' === $hook ){
                wp_enqueue_style( 'tsb-admin-post', TSB_DIR_URL . 'build/admin-post.css', [], TSB_VERSION );
                wp_enqueue_script( 'tsb-admin-post', TSB_DIR_URL . 'build/admin-post.js', [ 'wp-i18n' ], TSB_VERSION, true );
                wp_set_script_translations( 'tsb-admin-post', 'team-section', TSB_DIR_PATH . 'languages' );
            }
        }
    }
  
}
