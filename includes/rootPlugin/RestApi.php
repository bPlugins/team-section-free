<?php

/**
 * RestApi.php — AJAX handler for block toggle management.
 * Mirrors: info-cards/inc/RestApi.php (tsbGetBlocks action only)
 */

namespace TSB;

if ( ! defined( 'ABSPATH' ) ) { exit; }

class RestApi {

    // Blocks of the dashboard's Blocks page (src/admin/utils/blocks.js), free and Pro.
    const BLOCKS = [ 'team-section', 'team-builder', 'orbit-team', 'interactive-team-profiles', 'our-team-cards', 'team-card-flip', 'team-card-glass-effect', 'team-profile', 'team-section-hover-effect' ];

    function __construct() {
        add_action( 'wp_ajax_tsbGetBlocks', [ $this, 'tsbGetBlocks_callback' ] );
    }

    // -------------------------------------------------------------------------
    // tsbGetBlocks (AJAX)
    // -------------------------------------------------------------------------

    public function tsbGetBlocks_callback() {
        $nonce = sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ?? '' ) );

        if ( ! wp_verify_nonce( $nonce, 'tsb_admin_nonce' ) ) {
            wp_send_json_error( __( 'Invalid request. Reload the page and try again.', 'team-section' ), 403 );
        }

        if ( ! current_user_can( 'manage_options' ) ) {
            wp_send_json_error( __( 'You do not have permission to perform this action.', 'team-section' ), 403 );
        }

        $db_data = get_option( 'tsbBlocks', [] );

        if ( ! isset( $_POST['data'] ) ) {
            wp_send_json_success( $db_data );
        }

        // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- JSON; every name is checked below.
        $data = is_string( $_POST['data'] ) ? json_decode( wp_unslash( $_POST['data'] ), true ) : null;

        if ( ! is_array( $data ) ) {
            wp_send_json_error( __( 'Invalid data.', 'team-section' ), 400 );
        }

        // Known blocks, and names that an earlier version has already saved.
        $allowed = array_merge( self::BLOCKS, is_array( $db_data ) ? $db_data : [] );
        $data    = array_values( array_unique( array_filter( $data, function ( $name ) use ( $allowed ) {
            return is_string( $name ) && in_array( $name, $allowed, true );
        } ) ) );

        update_option( 'tsbBlocks', $data );

        wp_send_json_success( $data );
    }
}
