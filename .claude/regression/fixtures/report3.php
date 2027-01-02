<?php
// Cases of the third WordPress.org report (31 Dec 2026), for report3.mjs. Same texts as an old site could have saved.
require_once '/wordpress/wp-load.php';
file_put_contents( WPMU_PLUGIN_DIR . '/reg-shortcodes.php', '<?php
add_shortcode( "reg_year", function () { return "YEAR2026"; } );
add_shortcode( "reg_bold", function () { return "<b>BOLDTEXT</b>"; } );
add_shortcode( "reg_link", function () { return "<a href=\"https://example.com/x\">LINKTEXT</a>"; } );
if ( isset( $_GET["reg_mail"] ) ) { add_filter( "pre_option_bptm_settings", function () { return array( "email_link" => true ); } ); }
' );
$info = json_decode( file_get_contents( '/out/pages.json' ), true );
$raw  = function ( $name, $attrs ) { return serialize_block( array( 'blockName' => $name, 'attrs' => $attrs, 'innerBlocks' => array(), 'innerContent' => array() ) ); };
$m    = function ( $x = array() ) { return array_merge( array( 'name' => 'NAME', 'title' => 'TITLE', 'bio' => 'BIO', 'social' => array( array( 'link' => '#', 'icon' => array( 'class' => 'fab fa-facebook-f' ) ) ) ), $x ); };
$good = $raw( 'tsb/team', array( 'members' => array( $m( array( 'name' => 'GOODBLOCK' ) ) ) ) );
$b    = function ( $x = array(), $more = array() ) { return array_merge( array( 'members' => array( array_merge( array( 'id' => 'a1', 'name' => 'Ada', 'designation' => 'Dev', 'email' => 'ada@secret.test', 'emailCc' => 'cc@secret.test', 'emailBcc' => 'bcc@secret.test', 'landPhone' => '111-222', 'cellPhone' => '333-444', 'address' => 'SECRETSTREET', 'zipCode' => 'Z9999' ), $more ) ) ), $x ); };
$off  = array_fill_keys( array( 'email', 'land_phone', 'cell_phone', 'address', 'zip' ), false );
$half = $off; $half['email'] = array( 'desktop' => true, 'tablet' => false, 'mobilePortrait' => false, 'mobile' => false );
$formats = 'plain <s>STRIKE</s> <code>CODE</code> <mark style="background-color:rgba(0, 0, 0, 0);color:#cf2e2e" class="has-inline-color">MARK</mark> H<sub>SUB</sub> <strong>STRONG</strong>';
$pages = array(
	'r-short'      => $raw( 'tsb/team', array( 'members' => array( $m( array( 'bio' => 'a [reg_year] b [reg_bold] c [unknown x] [[reg_year]]' ) ) ) ) ),
	'r-short-html' => $raw( 'tsb/team', array( 'members' => array( $m( array( 'bio' => 'a [reg_link] b' ) ) ) ) ) . $good,
	'r-short-b'    => $raw( 'tsb/team-members', array( 'members' => array( array( 'id' => 'a1', 'name' => 'Ada [reg_link]', 'designation' => '[reg_year]' ) ) ) ),
	'r-null'       => $raw( 'tsb/team', array( 'members' => array( $m(), null, $m( array( 'name' => 'THIRD', 'social' => 'x', 'title' => 'T' ) ) ) ) ) . $good,
	'r-empty'      => $raw( 'tsb/team', array( 'members' => array( $m(), new stdClass() ) ) ),
	'r-list'       => $raw( 'tsb/team', array( 'members' => 'text' ) ) . $good,
	'r-font'       => $raw( 'tsb/team', array( 'members' => array( $m() ), 'nameTypo' => array( 'fontFamily' => 'Lobster', 'fontVariant' => 700 ), 'titleTypo' => array( 'fontFamily' => array( 'x' ) ) ) ) . $good,
	'r-comment'    => $raw( 'tsb/team', array( 'members' => array( $m( array( 'nameColor' => 'red /<*', 'bioColor' => 'rgb(1, 2, 3)' ) ) ) ) ),
	'r-none'       => $raw( 'tsb/team', array( 'align' => 'none', 'members' => array( $m() ) ) ) . $raw( 'tsb/team-members', array( 'align' => 'none' ) ),
	'r-format-old' => $raw( 'tsb/team', array( 'members' => array( $m( array( 'bio' => $formats ) ) ) ) ),
	'r-format-new' => $raw( 'tsb/team', array( 'members' => array( $m( array( 'bio' => $formats, 'shownFormats' => array( 'bio' ) ) ) ) ) ),
	'r-color-old'  => $raw( 'tsb/team-members', $b( array( 'nameColor' => 'oklch(60% 0.2 30)', 'itemShadow' => '0 0 9px color-mix(in srgb, red 50%, blue)' ) ) ),
	'r-color-new'  => $raw( 'tsb/team-members', $b( array( 'nameColor' => 'oklch(60% 0.2 30)', 'itemShadow' => '0 0 9px color-mix(in srgb, red 50%, var(--a_b, blue))', 'modernColors' => true ) ) ),
	'r-color-bad'  => $raw( 'tsb/team-members', $b( array( 'nameColor' => 'var(--x);}body{background:rgb(9,9,9)', 'roleColor' => 'color-mix(url(//evil.test/x))', 'itemBg' => 'oklch(1 1 1)/*', 'itemShadow' => '0 0 9px image-set(x)', 'modernColors' => true ) ) ),
	'r-mail'       => $raw( 'tsb/team-members', $b() ),
	'r-mail-off'   => $raw( 'tsb/team-members', $b( array( 'visibility' => array( 'initial' => $off, 'popup' => $off, 'panel' => $off, 'drawer' => $off ) ) ) ),
	'r-mail-half'  => $raw( 'tsb/team-members', $b( array( 'visibility' => array( 'initial' => $off, 'popup' => $half, 'panel' => $off, 'drawer' => $off ) ) ) ),
	'r-mail-part'  => $raw( 'tsb/team-members', $b( array( 'visibility' => array( 'initial' => $off ) ) ) ),
	'r-theme'      => $raw( 'tsb/team', array( 'theme' => 'theme1', 'photoWidth' => '77px', 'members' => array( $m() ) ) ),
);
foreach ( $pages as $slug => $content ) {
	$info['ids'][ $slug ] = wp_insert_post( wp_slash( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => $slug, 'post_name' => $slug, 'post_content' => $content ) ) );
}
$info['ids']['r-tsb'] = wp_insert_post( wp_slash( array( 'post_type' => 'tsb', 'post_status' => 'publish', 'post_title' => 'RESTSECRET', 'post_content' => $pages['r-mail'] ) ) );
file_put_contents( '/out/pages.json', wp_json_encode( $info ) );
