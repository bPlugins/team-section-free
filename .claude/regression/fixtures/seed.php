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

// Edge cases (2026-12-28, for the WordPress.org checklist work). New pages only: the ones above stay as they are.
foreach ( array( 'full', 'left', 'center', 'right', '' ) as $a ) {
	$pages[ 'edge-align-' . ( $a ? $a : 'empty' ) ] = $block( 'tsb/team', array( 'align' => $a, 'members' => $members ) );
}
$pages['edge-entities'] = $block( 'tsb/team', array( 'members' => array(
	$member( 'Tom &amp; Jerry', array( 'title' => 'R&D &lt;lead&gt;', 'bio' => 'It\'s "quoted" &nbsp;caf\u00e9 \u{1F600} 5 &lt; 6', 'photo' => array_merge( $photo, array( 'url' => '/wp-includes/images/w-logo-blue.png?a=1&amp;b=2', 'alt' => 'Tom &amp; Jerry' ) ), 'social' => array( array( 'link' => 'https://example.com/?a=1&amp;b=2', 'icon' => array( 'class' => 'fab fa-facebook-f' ) ), array( 'link' => 'https://example.com/?a=1&b=2', 'icon' => array( 'class' => 'fab fa-twitter' ) ) ) ) ),
	$member( '&lt;b&gt;Bold?&lt;/b&gt;' ),
) ) );
$pages['edge-markup'] = $block( 'tsb/team', array( 'members' => array(
	$member( '<span style="color:#cc0000" class="has-inline-color">Red</span> name', array( 'title' => '<em>Lead</em> <a href="/about" target="_blank">link</a>', 'bio' => '<span style="background-color:#ffff00;color:rgb(0,0,120)">Marked</span><br><a href="https://example.com" style="text-decoration:none">more</a>' ) ),
) ) );
$icons = array( 'fab fa-facebook-f', 'fa-brands fa-x-twitter', 'fas fa-envelope', 'fa-solid fa-phone', 'far fa-user', 'fa-regular fa-star', 'fa fa-globe', 'fa-solid fa-arrow-turn-right', 'fa-solid fa-share', 'fab fa-linkedin-in fa-fw', 'fa-brands fa-threads' );
$pages['edge-icons'] = $block( 'tsb/team', array( 'columns' => array( 'desktop' => 1, 'tablet' => 1, 'mobile' => 1 ), 'members' => array( $member( 'Icons', array( 'social' => array_map( function ( $c ) { return array( 'link' => '#', 'icon' => array( 'class' => $c ) ); }, $icons ) ) ) ) ) );
$pages['edge-css'] = $block( 'tsb/team', array(
	'rowGap' => '2em', 'columnGap' => 'calc(10px + 1vw)', 'photoWidth' => '40%', 'socialSize' => '1.5rem', 'padding' => array( 'side' => 4, 'top' => '1em', 'right' => '5%', 'bottom' => '2vw', 'left' => '12px' ),
	'members' => array(
		$member( 'Rgba', array( 'nameColor' => 'rgba(200,0,0,.8)', 'titleColor' => 'hsl(200, 80%, 30%)', 'bioColor' => 'var(--wp--preset--color--contrast, #123456)', 'socialIconColors' => array( 'color' => 'white', 'bgType' => 'gradient', 'gradient' => 'linear-gradient(45deg, #f00, #00f)' ) ) ),
		$member( 'Named', array( 'nameColor' => 'rebeccapurple', 'titleColor' => '#0a08', 'bioColor' => '', 'socialIconColors' => array( 'color' => '#fff', 'bg' => 'rgb(0 100 0 / 60%)' ) ) ),
	),
) );
$pages['edge-two-blocks'] = $pages['team-custom'] . "\n\n" . $block( 'tsb/team-members', array( 'theme' => 'grid-1' ) ) . "\n\n" . $pages['team-theme2'];
// ShortCode posts: a wrapping block, more than one block, and one that shows another one.
$tsb = function ( $content, $extra = array() ) { return wp_insert_post( array_merge( array( 'post_type' => post_type_exists( 'tsb' ) ? 'tsb' : 'page', 'post_status' => 'publish', 'post_title' => 'Source', 'post_content' => wp_slash( $content ) ), $extra ) ); };
$group = '<!-- wp:group --><div class="wp-block-group"><!-- wp:heading --><h2 class="wp-block-heading">Our team</h2><!-- /wp:heading -->' . $pages['team-members'] . '</div><!-- /wp:group -->';
$sc_group   = $tsb( $group );
$sc_builder = $tsb( $block( 'tsb/team-members', array( 'theme' => 'grid-1' ) ) );
$sc_nested  = $tsb( "<!-- wp:shortcode -->[tsb id=$sc_builder]<!-- /wp:shortcode -->" );
$sc_code    = function ( $s ) { return "<!-- wp:shortcode -->$s<!-- /wp:shortcode -->"; };
$pages['edge-sc-group']   = $sc_code( "[tsb id=$sc_group]" );
$pages['edge-sc-builder'] = $sc_code( "[tsb id=\"$sc_builder\"]" );
$pages['edge-sc-nested']  = $sc_code( "[tsb id='$sc_nested']" );
$pages['edge-sc-twice']   = $sc_code( "[tsb id=$sc]" ) . $sc_code( "[tsb id=$sc]" );
$pages['edge-sc-classic'] = "Text before [tsb id=$sc] and after.";
$pages['edge-sc-locked']  = $sc_code( '[tsb id=' . $tsb( $pages['team-members'], array( 'post_password' => 'pw' ) ) . ']' );
$pages['edge-sc-missing'] = $sc_code( '[tsb id=999999]' ) . '<p>End</p>';
// Every icon that was redrawn between Font Awesome 6.4.2 (3.0.2) and 6.5.2 (one copy since 2026-12-28).
$redrawn = explode( ',', 'fab fa-8,fab fa-b,fab fa-arrow-turn-right,fab fa-hooli,fab fa-js-square,fab fa-invision,fab fa-css3-alt,fab fa-reddit-square,fab fa-contao,fab fa-square-font-awesome,fab fa-instagram-square,fab fa-hacker-news-square,fab fa-snapchat-square,fab fa-red-river,fab fa-font-awesome-alt,fab fa-adversal,fab fa-square-viadeo,fab fa-dribbble-square,fab fa-debian,fab fa-instalod,fab fa-sellcast,fab fa-r-project,fab fa-vuejs,fab fa-ioxhost,fab fa-kickstarter,fab fa-square-youtube,fab fa-laravel,fab fa-reddit,fab fa-app-store-ios,fab fa-cc-discover,fab fa-mdb,fab fa-dochub,fab fa-unsplash,fab fa-square-steam,fab fa-square-vimeo,fab fa-font-awesome-flag,fab fa-github-square,fab fa-gitlab-square,fab fa-odnoklassniki-square,fab fa-cc-stripe,fab fa-ubuntu,fab fa-pinterest-square,fab fa-reddit-alien,fab fa-patreon,fab fa-avianex,fab fa-bimobject,fab fa-facebook-f,fab fa-google-plus-square,fab fa-fulcrum,fab fa-square-xing,fab fa-magento,fab fa-itunes,fab fa-flickr,fab fa-facebook-square,fab fa-linkedin,fab fa-lastfm-square,fab fa-vimeo,fab fa-uniregistry,fab fa-facebook,fab fa-ussunnah,fab fa-docker,fab fa-cc-diners-club,fab fa-kickstarter-k,fab fa-html5,fab fa-wirsindhandwerk,fab fa-fort-awesome,fab fa-fantasy-flight-games,fab fa-behance-square,fab fa-git-square,fab fa-square-tumblr,fab fa-trello,fab fa-perbyte,fab fa-ideal,fab fa-dev,fab fa-cc-amex,fab fa-uber,fab fa-alipay,fab fa-suse,fab fa-square-whatsapp,fab fa-viacoin,fab fa-intercom,far fa-calendar-alt,far fa-file-clipboard,far fa-folder-open,far fa-folder-closed,far fa-registered,far fa-file-word,far fa-star-half-alt,far fa-file-excel,far fa-h,far fa-face-sad-cry,far fa-window-maximize,far fa-calendar-times,far fa-file-pdf,far fa-calendar-plus,far fa-drivers-license,far fa-credit-card-alt,far fa-bell,far fa-star-half,far fa-share-from-square,far fa-bell-slash,far fa-arrow-turn-right,far fa-calendar-minus,far fa-thumbs-up,far fa-square-full,far fa-hand-point-left,far fa-font-awesome-flag,fas fa-8,fas fa-building-un,fas fa-arrows-up-to-line,fas fa-envelopes-bulk,fas fa-circle-h,fas fa-address-book,fas fa-file-clipboard,fas fa-scroll-torah,fas fa-tent-arrow-left-right,fas fa-house-fire,fas fa-circle-dollar-to-slot,fas fa-memory,fas fa-fire-burner,fas fa-peseta-sign,fas fa-list-squares,fas fa-car-side,fas fa-bag-shopping,fas fa-om,fas fa-road-barrier,fas fa-folder-blank,fas fa-dumpster,fas fa-building-user,fas fa-building-lock,fas fa-money-bill-wave,fas fa-area-chart,fas fa-box,fas fa-expand-arrows-alt,fas fa-person-running,fas fa-spell-check,fas fa-arrow-right-to-bracket,fas fa-shop-lock,fas fa-microchip,fas fa-chess-knight,fas fa-city,fas fa-building-ngo,fas fa-chess-board,fas fa-building-circle-check,fas fa-snowplow,fas fa-circle-stop,fas fa-helicopter-symbol,fas fa-user-tie,fas fa-tent-arrow-down-to-line,fas fa-address-card,fas fa-money-bills,fas fa-arrows-rotate,fas fa-road-lock,fas fa-temperature-arrow-down,fas fa-vector-square,fas fa-money-check,fas fa-star-half-alt,fas fa-building-circle-exclamation,fas fa-krw,fas fa-austral-sign,fas fa-road,fas fa-sack-xmark,fas fa-fish-fins,fas fa-building-flag,fas fa-map-signs,fas fa-dumpster-fire,fas fa-bottle-water,fas fa-shield-dog,fas fa-user-astronaut,fas fa-teeth-open,fas fa-bars-progress,fas fa-window-maximize,fas fa-prescription,fas fa-arrow-right-rotate,fas fa-calendar-times,fas fa-user-cog,fas fa-person-booth,fas fa-hands-holding,fas fa-users-viewfinder,fas fa-table-cells,fas fa-medkit,fas fa-user-secret,fas fa-briefcase-clock,fas fa-table-cells-large,fas fa-car-on,fas fa-truck,fas fa-tent,fas fa-face-grin-squint-tears,fas fa-calendar-plus,fas fa-subway,fas fa-chess,fas fa-keyboard,fas fa-mountain-city,fas fa-building-circle-xmark,fas fa-arrows-down-to-line,fas fa-drivers-license,fas fa-b,fas fa-redo-alt,fas fa-arrow-up-wide-short,fas fa-toilet-portable,fas fa-angle-down,fas fa-toolbox,fas fa-credit-card-alt,fas fa-dice-d20,fas fa-temperature-arrow-up,fas fa-h-square,fas fa-phone-slash,fas fa-hands-helping,fas fa-eraser,fas fa-person-burst,fas fa-inbox,fas fa-walkie-talkie,fas fa-file-edit,fas fa-suitcase-rolling,fas fa-person-harassing,fas fa-clapperboard,fas fa-computer,fas fa-users-line,fas fa-bell-slash,fas fa-car-alt,fas fa-rotate,fas fa-building,fas fa-face-grin-beam-sweat,fas fa-tent-arrow-turn-left,fas fa-tents,fas fa-person-arrow-down-to-line,fas fa-sd-card,fas fa-clone,fas fa-border-all,fas fa-comment-sms,fas fa-briefcase,fas fa-baht-sign,fas fa-arrow-turn-right,fas fa-dungeon,fas fa-money-bill-1-wave,fas fa-band-aid,fas fa-calendar-minus,fas fa-file-invoice,fas fa-note-sticky,fas fa-tent-arrows-down,fas fa-arrows-spin,fas fa-users-cog,fas fa-bank,fas fa-font-awesome-flag' );
$pages['edge-icons-redrawn'] = $block( 'tsb/team', array( 'columns' => array( 'desktop' => 1, 'tablet' => 1, 'mobile' => 1 ), 'members' => array( $member( 'Redrawn icons', array( 'social' => array_map( function ( $c ) { return array( 'link' => '#', 'icon' => array( 'class' => $c ) ); }, $redrawn ) ) ) ) ) );

$ids = array();
foreach ( $pages as $slug => $content ) {
	$ids[ $slug ] = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => $slug, 'post_name' => $slug, 'post_content' => wp_slash( $content ) ) );
}
file_put_contents( '/out/pages.json', wp_json_encode( array( 'ids' => $ids, 'content' => $pages, 'wp' => get_bloginfo( 'version' ), 'php' => PHP_VERSION, 'theme' => wp_get_theme()->get( 'Name' ) . ' ' . wp_get_theme()->get( 'Version' ) ) ) );
