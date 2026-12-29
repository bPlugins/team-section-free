/**
 * "Load Google Fonts" must start off for every kind of saved content, and the dashboard note must show for the right ones:  node fonts-scan.mjs <plugin-dir> <out-dir> [php-version]
 * Every case starts from an empty site without the setting. Also checks that the scan runs once and changes no post.
 */
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(process.env.REG_DEPS ? path.join(process.env.REG_DEPS, 'x.js') : import.meta.url);
const [plugin, outDir, php = '8.3'] = process.argv.slice(2);
const out = path.resolve(outDir); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const code = String.raw`<?php
require '/wordpress/wp-load.php';
set_error_handler( function ( $n, $m, $f, $l ) { global $php_errors; if ( false !== strpos( $f, 'team-section' ) ) { $php_errors[] = "$m $f:$l"; } return false; } );
global $wpdb, $php_errors; $php_errors = array();
$t = function ( $a ) { return serialize_block( array( 'blockName' => 'tsb/team', 'attrs' => $a, 'innerBlocks' => array(), 'innerContent' => array() ) ); };
$b = function ( $a ) { return serialize_block( array( 'blockName' => 'tsb/team-members', 'attrs' => $a, 'innerBlocks' => array(), 'innerContent' => array() ) ); };
$font = $t( array( 'nameTypo' => array( 'fontFamily' => 'Lobster' ) ) );
$p = function ( $c, $x = array() ) { return array( array_merge( array( 'post_content' => $c, 'post_type' => 'page', 'post_status' => 'publish' ), $x ) ); };
$cases = array(
	'new site, nothing saved' => array( false, array() ),
	'block without attributes' => array( false, $p( $t( array() ) ) ),
	'team: font on name' => array( true, $p( $font ) ),
	'team: font on title' => array( true, $p( $t( array( 'titleTypo' => array( 'fontFamily' => 'Open Sans' ) ) ) ) ),
	'team: font on bio' => array( true, $p( $t( array( 'bioTypo' => array( 'fontFamily' => 'Noto Sans JP' ) ) ) ) ),
	'team: family Default' => array( false, $p( $t( array( 'nameTypo' => array( 'fontFamily' => 'Default', 'fontSize' => 20 ) ) ) ) ),
	'team: empty family' => array( false, $p( $t( array( 'nameTypo' => array( 'fontFamily' => '' ) ) ) ) ),
	'team: isUploadFont false' => array( false, $p( $t( array( 'nameTypo' => array( 'fontFamily' => 'Lobster', 'isUploadFont' => false ) ) ) ) ),
	'team: broken typo values' => array( false, $p( $t( array( 'nameTypo' => 'x', 'titleTypo' => null, 'bioTypo' => array( 'fontFamily' => array( 'a' ) ) ) ) ) ),
	'builder: fontFamily' => array( true, $p( $b( array( 'roleTypography' => array( 'fontFamily' => 'Roboto' ) ) ) ) ),
	'builder: old font_family' => array( true, $p( $b( array( 'nameTypography' => array( 'font_family' => 'Lobster' ) ) ) ) ),
	'builder: popup font only' => array( true, $p( $b( array( 'popupNavTypography' => array( 'fontFamily' => 'Lato' ) ) ) ) ),
	'builder: system font' => array( false, $p( $b( array( 'nameTypography' => array( 'fontFamily' => 'Georgia' ) ) ) ) ),
	'builder: isUploadFont false' => array( false, $p( $b( array( 'nameTypography' => array( 'fontFamily' => 'Lobster', 'isUploadFont' => false ) ) ) ) ),
	'builder: broken values' => array( false, $p( $b( array( 'nameTypography' => array( 'fontFamily' => array( 1 ) ), 'infoTypography' => 'x' ) ) ) ),
	'builder: old "disable Google fonts" on' => array( false, $p( $b( array( 'nameTypography' => array( 'fontFamily' => 'Lobster' ) ) ) ), array( 'bptm_settings' => array( 'disable_google_fonts' => true ) ) ),
	'team font, builder preference on' => array( true, $p( $font ), array( 'bptm_settings' => array( 'disable_google_fonts' => true ) ) ),
	'inside columns' => array( true, $p( '<!-- wp:columns --><div class="wp-block-columns"><!-- wp:column --><div class="wp-block-column">' . $font . '</div><!-- /wp:column --></div><!-- /wp:columns -->' ) ),
	'second block of the page' => array( true, $p( $t( array() ) . "\n\n" . $font ) ),
	'shortcode post (tsb)' => array( true, $p( $font, array( 'post_type' => 'tsb' ) ) ),
	'synced pattern' => array( true, $p( $font, array( 'post_type' => 'wp_block' ) ) ),
	'site editor template' => array( true, $p( $font, array( 'post_type' => 'wp_template' ) ) ),
	'draft' => array( false, $p( $font, array( 'post_status' => 'draft' ) ) ),
	'private page' => array( true, $p( $font, array( 'post_status' => 'private' ) ) ),
	'scheduled post' => array( true, $p( $font, array( 'post_type' => 'post', 'post_status' => 'future', 'post_date' => '2099-01-01 00:00:00' ) ) ),
	'trash only' => array( false, $p( $font, array( 'post_status' => 'trash' ) ) ),
	'revision only' => array( false, $p( $font, array( 'post_type' => 'revision', 'post_status' => 'inherit' ) ) ),
	'block widget' => array( true, array(), array( 'widget_block' => array( 2 => array( 'content' => $font ), '_multiwidget' => 1 ) ) ),
	'block widget without font' => array( false, array(), array( 'widget_block' => array( 2 => array( 'content' => $t( array() ) ), '_multiwidget' => 1 ) ) ),
	'another plugin\'s font next to our block' => array( false, $p( $t( array() ) . '<!-- wp:other/x {"nameTypo":{"fontFamily":"Lobster"}} /-->' ) ),
	'font name only in text' => array( false, $p( $t( array() ) . '<p>"fontFamily":"Lobster"</p>' ) ),
	'last of 300 pages' => array( true, array_merge( array_fill( 0, 299, $p( $t( array( 'nameTypo' => array( 'fontFamily' => 'Default' ) ) ) )[0] ), $p( $font ) ) ),
);
$rows = array();
$s = new TSBK_Settings();
foreach ( $cases as $name => $case ) {
	$wpdb->query( "DELETE FROM {$wpdb->posts}" );
	foreach ( array( 'tsbk_settings', 'bptm_settings', 'widget_block' ) as $o ) { delete_option( $o ); }
	foreach ( $case[1] as $post ) { $wpdb->insert( $wpdb->posts, $post ); }
	foreach ( $case[2] ?? array() as $o => $v ) { update_option( $o, $v ); }
	wp_cache_flush();
	$sum = md5( serialize( $wpdb->get_results( "SELECT * FROM {$wpdb->posts}" ) ) );
	$start = microtime( true );
	$s->maybeAddGoogleFonts();
	$note = TSBK_Settings::showNote();
	$ms = round( 1000 * ( microtime( true ) - $start ) );
	$rows[] = array( $name, $case[0], TSBK_Settings::googleFonts() ? 'ON BY ITSELF' : $note, $sum === md5( serialize( $wpdb->get_results( "SELECT * FROM {$wpdb->posts}" ) ) ), $ms );
}
update_option( 'tsbk_settings', array( 'google_fonts' => false, 'google_fonts_note_hidden' => true ) );
$rows[] = array( 'no note once it was dismissed', false, TSBK_Settings::showNote(), true, 0 );
update_option( 'tsbk_settings', array( 'google_fonts' => true ) ); $s->maybeAddGoogleFonts();
$rows[] = array( 'a saved ON stays on, without a note', true, TSBK_Settings::googleFonts() && ! TSBK_Settings::showNote(), true, 0 );
// The administrator's choice is final.
update_option( 'tsbk_settings', array( 'google_fonts' => false ) ); $s->maybeAddGoogleFonts();
$rows[] = array( 'switched off by hand stays off', false, TSBK_Settings::googleFonts(), true, 0 );
update_option( 'tsbk_settings', array( 'other' => 5 ) ); $s->maybeAddGoogleFonts();
$rows[] = array( 'other keys of the option are kept', 5, get_option( 'tsbk_settings' )['other'] ?? null, true, 0 );
file_put_contents( '/out/rows.json', json_encode( array( 'php' => PHP_VERSION, 'rows' => $rows, 'errors' => $php_errors ) ) );`;
fs.writeFileSync(path.join(out, 'blueprint.json'), JSON.stringify({ steps: [{ step: 'activatePlugin', pluginPath: 'team-section/index.php' }, { step: 'runPHP', code }] }));
const cli = path.join(path.dirname(require.resolve('@wp-playground/cli/package.json')), 'wp-playground.js');
const p = spawnSync(process.execPath, [cli, 'run-blueprint', '--php', php, '--wp', process.env.REG_WP || 'latest', '--mount-dir', path.resolve(plugin), '/wordpress/wp-content/plugins/team-section', '--mount-dir', out, '/out', '--blueprint', path.join(out, 'blueprint.json')], { encoding: 'utf8' });
if (!fs.existsSync(path.join(out, 'rows.json'))) { console.log('NOT REACHED', (p.stdout + p.stderr).slice(-1500)); process.exit(1); }
const r = JSON.parse(fs.readFileSync(path.join(out, 'rows.json'), 'utf8'));
let bad = r.errors.length;
for (const [name, want, got, untouched, ms] of r.rows) { const ok = want === got && untouched; if (!ok) bad++; console.log(ok ? 'PASS' : 'FAIL', name, '->', got, untouched ? '' : 'POSTS CHANGED', ms > 200 ? `${ms} ms` : ''); }
console.log(`PHP ${r.php}: ${r.rows.length} cases, ${bad} bad`, r.errors.join('; '));
process.exit(bad ? 1 : 0);
