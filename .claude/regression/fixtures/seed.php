<?php
/**
 * Regression fixtures. Each page is written straight to post_content, exactly as older versions saved it,
 * so nothing goes through the current editor first. Run by the blueprint in capture.mjs, in a throwaway WordPress.
 */
require_once '/wordpress/wp-load.php';

wp_set_current_user( 1 );
// Skip the Freemius Lite first-run redirect.
update_option( 'team-section-redirect', true );
update_option( 'permalink_structure', '/%postname%/' );
flush_rewrite_rules();

$photo  = array( 'id' => null, 'url' => '/wp-includes/images/w-logo-blue.png', 'alt' => 'Photo alt', 'title' => '' );
$social = array(
	array( 'link' => 'https://example.com/a', 'icon' => array( 'class' => 'fab fa-facebook-f' ) ),
	array( 'link' => '/about', 'icon' => array( 'class' => 'fab fa-twitter' ) ),
	array( 'link' => 'mailto:a@example.com', 'icon' => array( 'class' => 'fas fa-envelope' ) ),
	array( 'link' => 'javascript:alert(1)', 'icon' => array( 'class' => 'fab fa-linkedin-in' ) ),
);
$member = function ( $name, $extra = array() ) use ( $photo, $social ) {
	return array_merge(
		array(
			'background' => array( 'color' => '#f3f0ff' ), 'border' => array( 'radius' => '3px' ), 'shadow' => array(),
			'photo' => $photo, 'photoBorder' => array( 'radius' => '50%' ),
			'name' => $name, 'nameColor' => '#111111', 'title' => 'Designer', 'titleColor' => '#444444',
			'separator' => array( 'width' => '20%', 'height' => '3px', 'style' => 'solid', 'color' => '#777777' ),
			'bio' => 'Short <strong>bio</strong> text.', 'bioColor' => '#333333',
			'social' => $social, 'socialIconColors' => array( 'color' => '#ffffff', 'bg' => '#4527a4' ),
		),
		$extra
	);
};
$members = array( $member( 'Ada' ), $member( 'Ben' ), $member( 'Cy' ), $member( 'Dee' ) );

// What the theme picker writes together with each theme (General.js / Settings.js).
$theme_atts = array(
	'theme1' => array( 'photoWidth' => '190px', 'titleTypo' => array( 'fontSize' => 14, 'textTransform' => 'uppercase' ) ),
	'theme2' => array( 'photoWidth' => '190px', 'titleTypo' => array( 'fontSize' => 14, 'textTransform' => 'uppercase' ), 'isBio' => false ),
	'theme3' => array( 'nameTypo' => array( 'fontSize' => 24, 'textTransform' => 'none' ), 'titleTypo' => array( 'fontSize' => 18, 'textTransform' => 'none' ), 'isSep' => false, 'isBio' => false, 'socialSize' => '28px' ),
	'theme4' => array( 'padding' => array( 'vertical' => '15px', 'horizontal' => '15px' ), 'photoWidth' => '100%', 'nameTypo' => array( 'fontSize' => 20, 'textTransform' => 'uppercase' ), 'titleTypo' => array( 'fontSize' => 15, 'textTransform' => 'none' ), 'isSep' => false, 'isBio' => false ),
);

$block = function ( $name, $atts = array() ) {
	return serialize_block( array( 'blockName' => $name, 'attrs' => $atts, 'innerBlocks' => array(), 'innerContent' => array() ) );
};
$pages = array(
	'team-default'    => $block( 'tsb/team' ),
	'team-members'    => $block( 'tsb/team', array( 'members' => $members ) ),
	'team-horizontal' => $block( 'tsb/team', array( 'members' => $members, 'layout' => 'horizontal', 'columns' => array( 'desktop' => 2, 'tablet' => 1, 'mobile' => 1 ), 'textAlign' => 'left', 'padding' => array( 'vertical' => '30px', 'horizontal' => '20px' ) ) ),
	'team-custom'     => $block(
		'tsb/team',
		array(
			'align'   => 'full',
			'members' => array(
				$member( 'Gradient', array( 'background' => array( 'type' => 'gradient', 'gradient' => 'linear-gradient(135deg,#ffecd2,#fcb69f)' ), 'border' => array( 'width' => '4px', 'style' => 'dashed', 'color' => '#cc0000', 'side' => 'all', 'radius' => '16px' ) ) ),
				$member( 'Shadow', array( 'shadow' => array( array( 'hOffset' => '0px', 'vOffset' => '8px', 'blur' => '24px', 'spreed' => '0px', 'color' => '#00000055', 'isInset' => false ) ), 'nameColor' => '#0a7d32' ) ),
			),
			'columns' => array( 'desktop' => 2, 'tablet' => 2, 'mobile' => 1 ),
			'columnGap' => '50px', 'rowGap' => '10px', 'isLinkNewTab' => true, 'textAlign' => 'right', 'socialSize' => '30px', 'photoWidth' => '100px',
		)
	),
	'team-googlefont' => $block( 'tsb/team', array( 'members' => $members, 'nameTypo' => array( 'fontFamily' => 'Lobster', 'fontCategory' => 'display', 'fontWeight' => 400, 'fontSize' => array( 'desktop' => '32px', 'tablet' => '26px', 'mobile' => '20px' ) ) ) ),
	// 1.0.x shape: cId, plain-number font sizes, margins without `side`, shadow saved as an object.
	'team-v1'         => $block(
		'tsb/team',
		array(
			'cId' => 'abc123', 'align' => 'wide',
			'members' => array( $member( 'Old One', array( 'shadow' => new stdClass() ) ), $member( 'Old Two', array( 'shadow' => new stdClass() ) ) ),
			'nameTypo' => array( 'fontSize' => 26, 'fontWeight' => 700 ), 'titleTypo' => array( 'fontSize' => 18 ), 'bioTypo' => array( 'fontSize' => 13 ),
			'photoMargin' => array( 'bottom' => '5px' ), 'nameMargin' => array( 'side' => 4, 'bottom' => '25px' ),
		)
	),
);
foreach ( $theme_atts as $t => $a ) {
	$pages[ "team-$t" ] = $block( 'tsb/team', array_merge( array( 'theme' => $t, 'members' => $members ), $a ) );
}
for ( $i = 5; $i <= 11; $i++ ) {
	$pages[ "team-theme$i" ] = $block( 'tsb/team', array( 'theme' => "theme$i", 'members' => $members ) );
}
$sc = wp_insert_post( array( 'post_type' => post_type_exists( 'tsb' ) ? 'tsb' : 'page', 'post_status' => 'publish', 'post_title' => 'Shortcode source', 'post_content' => wp_slash( $pages['team-members'] ) ) );
$pages['shortcode-tsb'] = "<!-- wp:shortcode -->[tsb id=$sc]<!-- /wp:shortcode -->";

// Team Builder (3.0.0+).
$themes = array( 'grid-1', 'grid-2', 'grid-3', 'grid-4', 'grid-5', 'grid-6', 'grid-7', 'grid-8', 'circle-1', 'circle-2', 'circle-3', 'circle-4', 'horizontal-1', 'horizontal-2', 'horizontal-3', 'horizontal-4', 'horizontal-5', 'flip-1', 'flip-2', 'flip-3', 'table-1', 'table-2', 'table-3', 'table-4', 'table-5', 'table-6', 'table-7', 'table-8', 'table-9', 'table-10', 'list-1', 'list-2', 'list-3', 'list-4', 'grid-popup', 'grid-single', 'grid-filter-popup', 'grid-filter-selected', 'grid-drawer-1', 'grid-drawer-2', 'sidebar-1', 'sidebar-2', 'sidebar-3' );
foreach ( $themes as $t ) {
	$pages[ "builder-$t" ] = $block( 'tsb/team-members', array( 'theme' => $t ) );
}
$pages['builder-default'] = $block( 'tsb/team-members' );
$pages['builder-custom']  = $block( 'tsb/team-members', array(
	'theme' => 'grid-2', 'columns' => array( 'desktop' => 3, 'tablet' => 2, 'mobilePortrait' => 2, 'mobile' => 1 ), 'columnGap' => 12, 'rowGap' => 40,
	'nameColor' => 'rgba(200,0,0,1)', 'itemBg' => '#eef6ff', 'itemBorderColor' => '#003366', 'itemBorderWidth' => '3px', 'itemBorderRadius' => '18px', 'itemShadow' => 'lg',
	'socialBg' => '#222222', 'socialSize' => '44px', 'imageFilter' => 'grayscale', 'enableFeaturing' => true, 'visibility' => array( 'details' => array( 'desktop' => true, 'tablet' => true, 'mobilePortrait' => false, 'mobile' => false ), 'email' => true ),
	'nameTypography' => array( 'font_family' => 'Lobster', 'size' => array( 'desktop' => 28, 'mobile' => 18 ), 'weight' => '400' ),
) );
$pages['builder-popup']  = $block( 'tsb/team-members', array( 'linkType' => 'popup' ) );
$pages['builder-panel']  = $block( 'tsb/team-members', array( 'linkType' => 'panel' ) );
$pages['builder-drawer'] = $block( 'tsb/team-members', array( 'linkType' => 'drawer' ) );
$pages['shortcode-bp-team'] = '<!-- wp:shortcode -->[bp_team theme="grid-1" columns="3"]<!-- /wp:shortcode -->';
$pages['shortcode-bp-team-sidebar'] = '<!-- wp:shortcode -->[bp_team_sidebar]<!-- /wp:shortcode -->';

$ids = array();
foreach ( $pages as $slug => $content ) {
	$ids[ $slug ] = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => $slug, 'post_name' => $slug, 'post_content' => wp_slash( $content ) ) );
}
file_put_contents( '/out/pages.json', wp_json_encode( array( 'ids' => $ids, 'content' => $pages, 'wp' => get_bloginfo( 'version' ), 'php' => PHP_VERSION, 'theme' => wp_get_theme()->get( 'Name' ) . ' ' . wp_get_theme()->get( 'Version' ) ) ) );
