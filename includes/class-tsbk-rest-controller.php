<?php
/**
 * REST API of the ShortCode posts, for users who can edit them. Visitors see a post only through [tsb]: its content
 * holds every contact field of every member, also those that are switched off.
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

class TSBK_REST_Controller extends WP_REST_Posts_Controller {

	public function get_items_permissions_check( $request ) {
		return $this->canRead() ? parent::get_items_permissions_check( $request ) : $this->denied();
	}

	public function get_item_permissions_check( $request ) {
		return $this->canRead() ? parent::get_item_permissions_check( $request ) : $this->denied();
	}

	private function canRead() {
		return current_user_can( get_post_type_object( $this->post_type )->cap->edit_posts );
	}

	private function denied() {
		return new WP_Error( 'rest_forbidden', __( 'Sorry, you are not allowed to do that.', 'team-section' ), [ 'status' => rest_authorization_required_code() ] );
	}
}
