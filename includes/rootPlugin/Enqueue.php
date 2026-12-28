<?php

namespace TSB;

if ( ! defined( 'ABSPATH' ) ) { exit; }

class Enqueue {
    function __construct() {
        add_action( 'enqueue_block_assets', [$this, 'enqueueBlockAssets'] );
        add_action( 'admin_enqueue_scripts', [$this, 'adminEnqueueScripts'] );
    }

    function enqueueBlockAssets(){
        if ( ! wp_style_is( 'tsb-font-awesome', 'registered' ) ) {
            wp_register_style( 'tsb-font-awesome', TSB_DIR_URL . 'assets/vendor/fontawesome/css/all.min.css', [], '6.5.2' );
        }
        // Handle of 3.0.2 and earlier, for themes that enqueue it.
        wp_register_style( 'fontAwesome', false, [ 'tsb-font-awesome' ], '6.5.2' );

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
