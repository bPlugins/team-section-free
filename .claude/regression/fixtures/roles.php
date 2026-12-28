<?php
/**
 * For fonts.mjs: a user with the "editor" role (reg-editor / reg-pass).
 */
require_once '/wordpress/wp-load.php';
wp_insert_user( array( 'user_login' => 'reg-editor', 'user_pass' => 'reg-pass', 'user_email' => 'reg-editor@example.com', 'role' => 'editor' ) );
