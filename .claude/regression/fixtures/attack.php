<?php
// Pages with harmful saved values, a classic theme with a widget area, and a stand-in for the standalone Team Builder plugin.
require_once '/wordpress/wp-load.php';
$info = json_decode( file_get_contents( '/out/pages.json' ), true );
$tag  = function ( $attrs ) { return '<!-- wp:tsb/team ' . str_replace( array( '--', '<', '>', '&' ), array( '\u002d\u002d', '\u003c', '\u003e', '\u0026' ), wp_json_encode( $attrs ) ) . ' /-->'; };
$good = $tag( array( 'members' => array( array( 'name' => 'GOODBLOCK' ) ) ) );
$one  = function ( $m, $x = array() ) use ( $tag ) { return $tag( array_merge( $x, array( 'members' => array( array_merge( array( 'name' => 'BAD', 'title' => 't', 'bio' => 'b', 'social' => array( array( 'link' => '#', 'icon' => array( 'class' => 'fab fa-facebook-f' ) ) ) ), $m ) ) ) ) ); };
$over = "<a href='https://evil.test/' style='position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:99999'>x</a>";
$pages = array(
	'x-quote'   => $one( array( 'name' => 'A&quot;}x' ) ) . $good,
	'x-tab'     => $one( array( 'name' => 'A&#x09;x &#10; y' ) ) . $good,
	'x-inject'  => $one( array( 'name' => 'A&quot;,&quot;nameColor&quot;:&quot;rgb(1, 2, 3)' ) ) . $good,
	'x-overlay' => $one( array( 'name' => $over, 'title' => htmlspecialchars( $over, ENT_QUOTES ), 'bio' => "<span style='background-image:url(https://evil.test/a.png)'>s</span><span style='color:#cc0000;po\\73ition:fixed;inset:0'>c</span>" ) ) . $good,
	'x-script'  => $one( array( 'name' => '<img src=x onerror="window.PWNED=1"><b onclick="window.PWNED=1">n</b>', 'title' => '&lt;img src=x onerror=&quot;window.PWNED=1&quot;&gt;', 'social' => array( array( 'link' => 'javascript:window.PWNED=1', 'icon' => array( 'class' => 'fab fa-x a{} "q' ) ), array( 'link' => 'jav&#x09;ascript:window.PWNED=1', 'icon' => array( 'class' => array( 'x' ) ) ) ) ) ) . $good,
	'x-css'     => $one( array( 'nameColor' => 'red;}body{background:rgb(9, 9, 9)}', 'titleColor' => 'red;background-image:url(https://evil.test/b.png)', 'bioColor' => 'red;background:\75 rl(https://evil.test/c.png)', 'socialIconColors' => array( 'bg' => 'image-set("https://evil.test/d.png" 1x)' ) ), array( 'rowGap' => '1px;}body{background:rgb(9, 9, 9)}', 'columnGap' => '1px</style><script>window.PWNED=1</script>', 'photoWidth' => '1px;background:url(//evil.test/e.png)', 'socialSize' => '1px}*{color:red', 'textAlign' => 'left}body{background:rgb(9, 9, 9)}' ) ) . $good,
	'x-id'      => '<!-- wp:html --><div class="wp-block-tsb-team" id="x{} body{background:rgb(9, 9, 9)} #y" data-attributes=\'{"theme":"default","members":[{"name":"TYPED"}]}\'></div><div class="wp-block-tsb-team" data-attributes="{bad"></div><div class="wp-block-tsb-team"></div><div class="wp-block-tsb-team" data-attributes="null"></div><!-- /wp:html -->' . $good,
	'x-theme-css' => '<!-- wp:html --><style>.outside{display:grid}</style><div id="outside" class="outside columns-3"><i class="dashicons" style="font-family:serif">a</i><b>b</b></div><!-- /wp:html -->' . $good,
	// Found by the review of 2026-12-29: values that break only this block's own CSS, and class names through "align".
	'x-balance' => $one( array( 'nameColor' => 'rgb((1' ) ) . $one( array( 'titleColor' => "red'" ) ) . $one( array(), array( 'padding' => array( 'vertical' => '9px', 'horizontal' => 'calc((1px' ) ) ) . $one( array(), array( 'nameTypo' => array( 'fontFamily' => 'Lobster', 'fontCategory' => "sans-serif'" ) ) ) . $one( array( 'nameColor' => 'rgb(0,0,0/*)' ) ) . $one( array( 'shadow' => array( array( 'hOffset' => '1px', 'color' => 'rgba(0,0' ) ), 'border' => array( 'width' => '1px]', 'color' => '"' ) ) ) . $good,
	'x-align'   => $one( array(), array( 'align' => 'wide tsbx" onmouseover="alert(1)' ) ) . str_replace( 'tsb/team ', 'tsb/team-members ', $tag( array( 'align' => 'full tsbx2' ) ) ) . $good,
	'x-extra'   => '[tsb id=' . wp_insert_post( array( 'post_type' => 'tsb', 'post_status' => 'publish', 'post_title' => 'Extra', 'post_content' => wp_slash( '<!-- wp:paragraph --><p>EXTRA PARAGRAPH</p><!-- /wp:paragraph -->' . "

" . $good . '<!-- wp:group --><div class="wp-block-group"><!-- wp:heading --><h2>EXTRA HEADING</h2><!-- /wp:heading -->' . $good . '</div><!-- /wp:group -->EXTRA CLASSIC' ) ) ) . ']',
);
foreach ( $pages as $slug => $content ) { $info['ids'][ $slug ] = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => $slug, 'post_content' => wp_slash( $content ) ) ); }
$info['ids']['old-shortcode'] = wp_insert_post( array( 'post_type' => 'tsb', 'post_status' => 'publish', 'post_title' => 'Old', 'post_content' => wp_slash( $good ) ) );
file_put_contents( '/out/pages.json', wp_json_encode( $info ) );

// Loads after team-section, like the real one would.
wp_mkdir_p( WP_PLUGIN_DIR . '/zz-team-builder' );
file_put_contents( WP_PLUGIN_DIR . '/zz-team-builder/index.php', "<?php\n/* Plugin Name: Team Builder (stand-in) */\nfunction bptm_is_on() { return true; }\nfunction bptm_get_option() { return true; }\n" );

$dir = get_theme_root() . '/reg-classic'; wp_mkdir_p( $dir );
file_put_contents( "$dir/style.css", "/*\nTheme Name: Reg Classic\n*/" );
file_put_contents( "$dir/functions.php", "<?php\nadd_action( 'widgets_init', function () { register_sidebar( array( 'id' => 'side', 'name' => 'Side' ) ); } );" );
file_put_contents( "$dir/index.php", '<!DOCTYPE html><html><head><?php wp_head(); ?></head><body <?php body_class(); ?>><?php while ( have_posts() ) { the_post(); the_content(); } dynamic_sidebar( "side" ); wp_footer(); ?></body></html>' );
