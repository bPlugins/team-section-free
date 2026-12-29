<?php

if ( ! defined( 'ABSPATH' ) ) { exit; }

// index.php loads this file only while the class does not exist. Team Section Pro checks for the same name, so it stays.
class TSBPlugin {
	function __construct() {
		$this->loaded_classes();
	}

	function loaded_classes() {
		require_once TSB_DIR_PATH . 'includes/rootPlugin/Init.php';
		require_once TSB_DIR_PATH . 'includes/rootPlugin/Enqueue.php';
		require_once TSB_DIR_PATH . 'includes/rootPlugin/AdminMenu.php';
		require_once TSB_DIR_PATH . 'includes/rootPlugin/ShortCode.php';
		require_once TSB_DIR_PATH . 'includes/rootPlugin/CustomColumn.php';
		require_once TSB_DIR_PATH . 'includes/rootPlugin/BlockCategory.php';
		require_once TSB_DIR_PATH . 'includes/rootPlugin/RestApi.php';
		// Team Builder block (tsb/team-members): PHP glue + shortcodes.
		require_once TSB_DIR_PATH . 'includes/teamBuilder/TeamBuilder.php';

		new TSB\Init();
		new TSB\Enqueue();
		new TSB\AdminMenu();
		new TSB\ShortCode();
		new TSB\CustomColumn();
		new TSB\BlockCategory();
		new TSB\RestApi();
	}
}
new TSBPlugin();
