<?php
/**
 * Plugin settings: "Load Google Fonts".
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

/**
 * Whether the blocks may load Google Fonts (option tsbk_settings), and the dashboard switch for it.
 *
 * They are off on every site, updated ones too, until an administrator turns them on. When a saved block uses a
 * Google font, the plugin's dashboard tells administrators so, until they turn the fonts on or dismiss the note.
 */
class TSBK_Settings {
	const OPTION = 'tsbk_settings';
	const NONCE  = 'tsbk_google_fonts';

	// Typography attributes of the two blocks.
	const TEAM_TYPOS    = [ 'nameTypo', 'titleTypo', 'bioTypo' ];
	const BUILDER_TYPOS = [ 'nameTypography', 'roleTypography', 'detailsTypography', 'infoTypography', 'ribbonTypography', 'readmoreTypography', 'popupNavTypography' ];

	// Families Team Builder never requests from Google (SYSTEM in its css.js).
	const SYSTEM_FONTS = [ 'Arial', 'Tahoma', 'Verdana', 'Helvetica', 'Times New Roman', 'Trebuchet MS', 'Georgia', 'Courier New', 'system-ui', 'sans-serif', 'serif', 'monospace', 'inherit' ];

	public function __construct() {
		add_action( 'init', [ $this, 'maybeAddGoogleFonts' ], 5 );
		// After the blocks are registered (init 10), so that their script handles exist.
		add_action( 'init', [ $this, 'printForScripts' ], 20 );
		add_action( 'wp_ajax_tsbkSaveGoogleFonts', [ $this, 'saveGoogleFonts' ] );
		add_action( 'wp_ajax_tsbkHideGoogleFontsNote', [ $this, 'hideNote' ] );
	}

	/**
	 * Whether the blocks may load Google Fonts.
	 *
	 * @return bool
	 */
	public static function googleFonts() {
		$options = get_option( self::OPTION, [] );

		return is_array( $options ) && ! empty( $options['google_fonts'] );
	}

	private static function setGoogleFonts( $enabled ) {
		self::set( 'google_fonts', (bool) $enabled );
	}

	private static function set( $key, $value ) {
		$options = get_option( self::OPTION, [] );
		$options = is_array( $options ) ? $options : [];

		$options[ $key ] = $value;

		update_option( self::OPTION, $options );
	}

	/**
	 * Whether the dashboard shows the note "Your team uses a Google font". Looks through saved blocks, so it is
	 * called only on the plugin's own dashboard.
	 *
	 * @return bool
	 */
	public static function showNote() {
		$options = get_option( self::OPTION, [] );

		return ! self::googleFonts() && empty( $options['google_fonts_note_hidden'] ) && self::siteShowsGoogleFont();
	}

	/**
	 * Without a saved choice Google Fonts are off. Only an administrator can turn them on.
	 *
	 * @return void
	 */
	public function maybeAddGoogleFonts() {
		$options = get_option( self::OPTION, [] );

		if ( is_array( $options ) && array_key_exists( 'google_fonts', $options ) ) {
			return;
		}

		self::setGoogleFonts( false );
	}

	/**
	 * Tells the block scripts whether Google Fonts may load: src/utils/googleFonts.js reads window.tsbkGoogleFonts.
	 * Team Builder's page script gets the same answer in window.bptmData (TeamBuilder\Block::data()).
	 *
	 * @return void
	 */
	public function printForScripts() {
		$enabled = self::googleFonts();
		$editor  = [
			'enabled'     => $enabled,
			// Only an administrator can change the setting.
			'settingsUrl' => ! $enabled && current_user_can( 'manage_options' ) ? admin_url( 'edit.php?post_type=tsb&page=team-section-dashboard#/settings' ) : '',
		];
		$scripts = [
			'tsb-team-view-script'           => [ 'enabled' => $enabled ],
			'tsb-team-editor-script'         => $editor,
			'tsb-team-members-editor-script' => $editor,
		];

		foreach ( $scripts as $handle => $data ) {
			// A block switched off on the dashboard is not registered.
			if ( wp_script_is( $handle, 'registered' ) ) {
				wp_add_inline_script( $handle, 'window.tsbkGoogleFonts = ' . wp_json_encode( $data ) . ';', 'before' );
			}
		}
	}

	/**
	 * Saves the dashboard switch: reads $_POST['nonce'] and $_POST['enabled'].
	 *
	 * @return void
	 */
	public function saveGoogleFonts() {
		$this->checkRequest();

		$enabled = isset( $_POST['enabled'] ) && 'true' === sanitize_text_field( wp_unslash( $_POST['enabled'] ) );

		self::setGoogleFonts( $enabled );
		// The administrator has made a choice, so the note is not needed any more.
		self::set( 'google_fonts_note_hidden', true );

		wp_send_json_success( [
			'enabled' => $enabled,
			'message' => $enabled
				? __( 'Google Fonts are on. Fonts chosen in a block now load from Google.', 'team-section' )
				: __( 'Google Fonts are off. Nothing is loaded from Google.', 'team-section' ),
		] );
	}

	/**
	 * Hides the note on the dashboard for good, without changing the setting.
	 *
	 * @return void
	 */
	public function hideNote() {
		$this->checkRequest();
		self::set( 'google_fonts_note_hidden', true );
		wp_send_json_success();
	}

	private function checkRequest() {
		check_ajax_referer( self::NONCE, 'nonce' );

		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( [ 'message' => __( 'You do not have permission to perform this action.', 'team-section' ) ], 403 );
		}
	}

	/**
	 * Whether a saved block (post, page, shortcode, pattern, template or widget) loads a Google font.
	 *
	 * @return bool
	 */
	private static function siteShowsGoogleFont() {
		global $wpdb;

		// "tsb/team" also finds "tsb/team-members". Without one of the two keys no font was chosen.
		// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- runs only on the plugin's dashboard, until the note is dismissed.
		$ids = $wpdb->get_col(
			$wpdb->prepare(
				"SELECT ID FROM {$wpdb->posts} WHERE post_content LIKE %s AND ( post_content LIKE %s OR post_content LIKE %s ) AND post_type <> 'revision' AND post_status IN ( 'publish', 'private', 'future' )",
				'%' . $wpdb->esc_like( '<!-- wp:tsb/team' ) . '%',
				'%' . $wpdb->esc_like( '"fontFamily"' ) . '%',
				'%' . $wpdb->esc_like( '"font_family"' ) . '%'
			)
		);

		foreach ( $ids as $id ) {
			$post = get_post( $id );

			if ( $post && self::blocksShowGoogleFont( parse_blocks( $post->post_content ) ) ) {
				return true;
			}
		}

		foreach ( (array) get_option( 'widget_block', [] ) as $widget ) {
			if ( is_array( $widget ) && isset( $widget['content'] ) && is_string( $widget['content'] ) && false !== strpos( $widget['content'], '<!-- wp:tsb/team' ) && self::blocksShowGoogleFont( parse_blocks( $widget['content'] ) ) ) {
				return true;
			}
		}

		return false;
	}

	private static function blocksShowGoogleFont( $blocks ) {
		foreach ( (array) $blocks as $block ) {
			$name  = $block['blockName'] ?? '';
			$attrs = isset( $block['attrs'] ) && is_array( $block['attrs'] ) ? $block['attrs'] : [];

			if ( 'tsb/team' === $name && self::teamShowsGoogleFont( $attrs ) ) {
				return true;
			}

			if ( 'tsb/team-members' === $name && self::builderShowsGoogleFont( $attrs ) ) {
				return true;
			}

			if ( ! empty( $block['innerBlocks'] ) && self::blocksShowGoogleFont( $block['innerBlocks'] ) ) {
				return true;
			}
		}

		return false;
	}

	/**
	 * Same rule as getTypoCSS() in bpl-tools, which Team Section uses.
	 */
	private static function teamShowsGoogleFont( $attrs ) {
		foreach ( self::TEAM_TYPOS as $key ) {
			$typo   = isset( $attrs[ $key ] ) && is_array( $attrs[ $key ] ) ? $attrs[ $key ] : [];
			$family = $typo['fontFamily'] ?? '';
			$upload = array_key_exists( 'isUploadFont', $typo ) ? $typo['isUploadFont'] : true;

			if ( $upload && is_string( $family ) && '' !== $family && 'Default' !== $family ) {
				return true;
			}
		}

		return false;
	}

	/**
	 * Same rule as usedFonts() and googleFontsUrl() in Team Builder's css.js.
	 */
	private static function builderShowsGoogleFont( $attrs ) {
		// This older preference already keeps the block from loading Google Fonts.
		if ( function_exists( '\TSB\TeamBuilder\bptm_is_on' ) && \TSB\TeamBuilder\bptm_is_on( \TSB\TeamBuilder\bptm_get_option( 'disable_google_fonts', false ) ) ) {
			return false;
		}

		foreach ( self::BUILDER_TYPOS as $key ) {
			$typo = isset( $attrs[ $key ] ) && is_array( $attrs[ $key ] ) ? $attrs[ $key ] : [];

			if ( false === ( $typo['isUploadFont'] ?? null ) ) {
				continue;
			}

			$family = $typo['fontFamily'] ?? '';
			$family = '' === $family ? ( $typo['font_family'] ?? '' ) : $family;
			$family = is_scalar( $family ) ? trim( preg_replace( '/[^a-zA-Z0-9 _-]/', '', (string) $family ) ) : '';

			if ( '' !== $family && 'default' !== strtolower( $family ) && ! in_array( $family, self::SYSTEM_FONTS, true ) ) {
				return true;
			}
		}

		return false;
	}
}
new TSBK_Settings();
