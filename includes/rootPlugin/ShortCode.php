<?php
namespace TSB;

if ( ! defined( 'ABSPATH' ) ) { exit; }

class ShortCode {
    private $post_type = 'tsb';

    // IDs of the ShortCode posts being shown right now, so that one that contains itself is not shown inside itself.
    private $rendering = [];

    function __construct() {
        add_shortcode( 'tsb', [$this, 'onAddShortcode'] );
        add_action( 'use_block_editor_for_post', [$this, 'useBlockEditorForPost'], 999, 2 );
    }

    function onAddShortcode( $atts ) {
		$atts = shortcode_atts( [ 'id' => 0 ], $atts, 'tsb' );
		$post_id = is_scalar( $atts['id'] ) ? absint( $atts['id'] ) : 0;
		// Without an ID get_post() would return the current post, which holds this shortcode.
		$post = $post_id ? get_post( $post_id ) : null;

		if ( !$post ) {
			return '';
		}

		// Only ShortCode posts. Up to 3.0.2 the ID of any other post worked too, also of one that visitors must not see.
		if ( $this->post_type !== $post->post_type ) {
			return $this->wrongIdNotice( $post );
		}

		if ( post_password_required( $post ) ) {
			return $this->passwordForm( $post );
		}

		switch ( $post->post_status ) {
			case 'publish':
				return $this->displayContent( $post );

			case 'private':
				if ( current_user_can( 'read_post', $post_id ) ) {
					return $this->displayContent( $post );
				}
				return '';

			case 'draft':
			case 'pending':
			case 'future':
				if ( current_user_can( 'edit_post', $post_id ) ) {
					return $this->displayContent( $post );
				}
				return '';

			default:
				return '';
		}
	}

	// ShortCode posts have no page of their own, so after the password the visitor comes back to the page with the shortcode.
	function passwordForm( $post ) {
		$form = get_the_password_form( $post );
		$page = is_singular() ? get_queried_object_id() : 0;

		return $page ? str_replace( 'value="' . esc_attr( get_permalink( $post ) ) . '"', 'value="' . esc_attr( get_permalink( $page ) ) . '"', $form ) : $form;
	}

	function displayContent( $post ) {
        if ( isset( $this->rendering[ $post->ID ] ) ) {
            return '';
        }

        $this->rendering[ $post->ID ] = true;

        try {
            return apply_filters( 'the_content', $post->post_content );
        } finally {
            unset( $this->rendering[ $post->ID ] );
        }
    }

    // Tells people who can edit the other post why its team is not shown. Visitors see nothing.
    function wrongIdNotice( $post ) {
        if ( false === strpos( $post->post_content, '<!-- wp:tsb/team' ) || !current_user_can( 'edit_post', $post->ID ) ) {
            return '';
        }

        return '<p><strong>' . esc_html__( 'Team Section: this shortcode has the ID of a page or post. Create a ShortCode under Team Section and use its ID. Only editors see this message.', 'team-section' ) . '</strong></p>';
    }

    function useBlockEditorForPost( $use, $post ){
		if ( is_object( $post ) && isset( $post->post_type ) && $this->post_type === $post->post_type ) {
			return true;
		}
		return $use;
	}
    
}
