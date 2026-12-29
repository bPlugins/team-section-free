/**
 * Server side of the plugin in a throwaway WordPress:
 *   node security.mjs html <plugin-dir> <out-dir> [php]     HTML of every fixture page, written to <out>/html.json
 *   node security.mjs diff <out-a> <out-b>                  compares two of them, with the block data as the browser reads it
 *   node security.mjs attack <plugin-dir> <out-dir> [php]   shortcode, render, AJAX and "Start Now" checks (3.0.2 dies on some of them)
 */
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(process.env.REG_DEPS ? path.join(process.env.REG_DEPS, 'x.js') : import.meta.url);
const [mode, a, b, php = '8.3'] = process.argv.slice(2);
if ('diff' === mode) {
	const read = d => JSON.parse(fs.readFileSync(path.join(d, 'html.json'), 'utf8')), A = read(a), B = read(b);
	// The way the JSON of a block is written may change; what the browser reads from it may not.
	const ent = { quot: '"', lt: '<', gt: '>', '#039': "'", '#39': "'", amp: '&', nbsp: '\u00a0' };
	const read1 = h => String(h).replace(/data-attributes=(['"])([\s\S]*?)\1/g, (m, q, v) => { const t = v.replace(/&(#?\w+);/g, (e, n) => ent[n] ?? e); try { return 'DATA ' + JSON.stringify(JSON.parse(t)); } catch (e) { return 'BROKEN ' + t; } });
	for (const o of [A, B]) for (const k in o) o[k] = read1(o[k]);
	const keys = [...new Set([...Object.keys(A), ...Object.keys(B)])], bad = keys.filter(k => A[k] !== B[k]);
	bad.forEach(k => { const x = String(A[k]), y = String(B[k]); let i = 0; while (i < x.length && x[i] === y[i]) i++; console.log('DIFF', k, `\n  a: …${x.slice(Math.max(0, i - 40), i + 80)}\n  b: …${y.slice(Math.max(0, i - 40), i + 80)}`); });
	console.log(`${keys.length} items, ${bad.length} different`); process.exit(bad.length ? 1 : 0);
}
const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
const out = path.resolve(b); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const html = String.raw`<?php
require '/wordpress/wp-load.php'; wp_set_current_user( 0 );
$info = json_decode( file_get_contents( '/out/pages.json' ), true ); $r = array();
foreach ( $info['ids'] as $slug => $id ) { $GLOBALS['post'] = get_post( $id ); setup_postdata( $GLOBALS['post'] ); $r[ $slug ] = preg_replace( '/pwbox-\d+/', 'pwbox', apply_filters( 'the_content', $GLOBALS['post']->post_content ) ); }
$r['(fonts)'] = wp_json_encode( TSB\TeamBuilder\Block::fonts() );
$r['(editor data)'] = wp_json_encode( TSB\TeamBuilder\Block::data( true ) );
$r = array_map( function ( $h ) { return str_replace( array( home_url(), str_replace( '/', '\\/', home_url() ) ), 'HOME', $h ); }, $r ); // The test server gets a new port every time.
file_put_contents( '/out/html.json', json_encode( $r ) );`;
const attack = String.raw`<?php
define( 'DOING_AJAX', true );
require '/wordpress/wp-load.php';
$rows = array(); $php_errors = array();
$save = function () use ( &$rows, &$php_errors ) { $e = error_get_last(); file_put_contents( '/out/rows.json', json_encode( array( 'php' => PHP_VERSION, 'rows' => $rows, 'errors' => $php_errors, 'last' => $e && $e['type'] < 5 ? $e : null ) ) ); };
register_shutdown_function( $save );
set_error_handler( function ( $n, $m, $f, $l ) use ( &$php_errors ) { if ( false !== strpos( $f, 'team-section' ) ) { $php_errors[] = "$m $f:$l"; } return false; } );
$check = function ( $name, $ok, $extra = '' ) use ( &$rows ) { $rows[] = array( $name, (bool) $ok, is_string( $extra ) ? substr( $extra, 0, 160 ) : json_encode( $extra ) ); };
$user = function ( $role ) { $id = username_exists( "u-$role" ); return $id ? $id : wp_insert_user( array( 'user_login' => "u-$role", 'user_pass' => 'x', 'user_email' => "$role@example.com", 'role' => $role ) ); };
$make = function ( $type, $content, $status = 'publish', $x = array() ) { return wp_insert_post( array_merge( array( 'post_type' => $type, 'post_status' => $status, 'post_title' => 't', 'post_content' => wp_slash( $content ) ), $x ) ); };
$team = '<!-- wp:tsb/team {"members":[{"name":"SECRETNAME"}]} /-->';
$has = function ( $s, $n = 'SECRETNAME' ) { return false !== strpos( $s, $n ); };
wp_set_current_user( 1 );
register_post_type( 'hidden_cpt', array( 'public' => false ) );
$tsb = $make( 'tsb', $team ); $page = $make( 'page', $team ); $hidden = $make( 'hidden_cpt', 'SECRETNAME' ); $pattern = $make( 'wp_block', $team ); $plain = $make( 'page', 'SECRETNAME without a team' );
$private = $make( 'tsb', $team, 'private' ); $draft = $make( 'tsb', $team, 'draft' ); $trash = $make( 'tsb', $team, 'publish' ); wp_trash_post( $trash ); $locked = $make( 'tsb', $team, 'publish', array( 'post_password' => 'pw' ) );
$as = function ( $who, $code ) use ( $user ) { wp_set_current_user( $who ? $user( $who ) : 0 ); return do_shortcode( $code ); };

// Shortcode.
$check( 'visitor sees a ShortCode post', $has( $as( '', "[tsb id=$tsb]" ) ) && $has( $as( '', "[tsb id='$tsb']" ) ) && $has( $as( '', "[tsb id=\"$tsb\"]" ) ) );
$check( 'twice on a page shows twice', 2 === substr_count( $as( '', "[tsb id=$tsb][tsb id=$tsb]" ), 'SECRETNAME' ) );
foreach ( array( 'page' => $page, 'hidden type' => $hidden, 'synced pattern' => $pattern, 'private' => $private, 'draft' => $draft, 'trash' => $trash ) as $n => $id ) { $check( "visitor does not see: $n", '' === $as( '', "[tsb id=$id]" ), $as( '', "[tsb id=$id]" ) ); }
$check( 'password post asks for the password', $has( $as( '', "[tsb id=$locked]" ), 'post_password' ) && ! $has( $as( '', "[tsb id=$locked]" ) ) );
foreach ( array( 'subscriber' => false, 'contributor' => false, 'author' => false, 'editor' => true, 'administrator' => true ) as $role => $sees ) { $check( "private ShortCode post, $role: " . ( $sees ? 'shown' : 'hidden' ), $sees === $has( $as( $role, "[tsb id=$private]" ) ) ); $check( "draft ShortCode post, $role: " . ( $sees ? 'shown' : 'hidden' ), $sees === $has( $as( $role, "[tsb id=$draft]" ) ) ); }
$n = $as( 'editor', "[tsb id=$page]" ); $check( 'editor gets a note for a page ID, not the team', $has( $n, 'Only editors see this message' ) && ! $has( $n ), $n );
$check( 'contributor gets nothing for a page ID', '' === $as( 'contributor', "[tsb id=$page]" ) );
$check( 'no note for a page without a team', '' === $as( 'editor', "[tsb id=$plain]" ) );
foreach ( array( '[tsb]', '[tsb id=""]', '[tsb id=0]', '[tsb id=abc]', '[tsb 12]', '[tsb id=999999]', '[tsb id=99999999999999999999]' ) as $code ) { $pid = $make( 'post', "before $code after" ); wp_set_current_user( 0 ); $GLOBALS['post'] = get_post( $pid ); setup_postdata( $GLOBALS['post'] ); $h = apply_filters( 'the_content', $GLOBALS['post']->post_content ); $check( "$code in a published post is empty and does not loop", $has( $h, 'before' ) && $has( $h, 'after' ) && ! $has( $h, '[tsb' ), $h ); }
// A ShortCode post shows only its teams, so a loop is only possible through the text of a member.
$loop = function ( $name, $id ) { return wp_slash( serialize_block( array( 'blockName' => 'tsb/team', 'attrs' => array( 'members' => array( array( 'name' => $name, 'bio' => "[tsb id=$id]" ) ) ), 'innerBlocks' => array(), 'innerContent' => array() ) ) ); };
$self = $make( 'tsb', 'x' ); wp_update_post( array( 'ID' => $self, 'post_content' => $loop( 'SECRETNAME', $self ) ) );
$check( 'post that contains itself is shown once', 1 === substr_count( $as( '', "[tsb id=$self]" ), 'SECRETNAME' ) );
$x = $make( 'tsb', 'x' ); $y = $make( 'tsb', 'x' ); wp_update_post( array( 'ID' => $y, 'post_content' => $loop( 'ONE', $x ) ) ); wp_update_post( array( 'ID' => $x, 'post_content' => $loop( 'SECRETNAME', $y ) ) );
$text = $make( 'tsb', "SECRETNAME text [tsb id=$tsb]" ); $check( 'text and shortcodes beside the team of a ShortCode post are not shown', ! $has( $as( '', "[tsb id=$text]" ) ) );
$check( 'two posts that contain each other end', 1 === substr_count( $as( '', "[tsb id=$x]" ), 'SECRETNAME' ) );
$check( 'and both still work afterwards', $has( $as( '', "[tsb id=$x]" ) ) && $has( $as( '', "[tsb id=$tsb]" ) ) );
$thrower = function ( $c ) { throw new Exception( 'other plugin' ); }; add_filter( 'the_content', $thrower ); try { $as( '', "[tsb id=$tsb]" ); } catch ( Exception $e ) { unset( $e ); } remove_filter( 'the_content', $thrower );
$check( 'an error in another plugin does not block the post', $has( $as( '', "[tsb id=$tsb]" ) ) );

// Block output.
$div = function ( $attrs ) { return do_blocks( '<!-- wp:tsb/team ' . wp_json_encode( $attrs ) . ' /-->' ); };
$check( 'attribute named "this" is harmless', $has( $div( array( 'this' => 1 ) ), 'wp-block-tsb-team' ) );
$h = $div( array( 'id' => 'x{}body{background:red}', 'attributes' => 'gone', 'tsb_id' => 'evil', 'members' => array( array( 'name' => 'SECRETNAME' ) ) ) );
$check( 'saved id does not replace the element id', (bool) preg_match( "/id='tsbTeamMembers-\d+'/", $h ), $h ); $check( 'saved "attributes" does not blank the block', $has( $h ) );
// WordPress itself prints "align" + the saved value for every block; the plugin must not add to that.
preg_match( '/class="([^"]*)"/', $div( array( 'align' => 'wide evil-class' ) ), $m ); $check( 'free text in align adds no class', 0 === substr_count( $m[1], 'evil-class' ), $m[1] ); $check( 'array in align is harmless', $has( $div( array( 'align' => array( 'x' ) ) ), 'wp-block-tsb-team' ) );

// AJAX.
class Reg_Stop extends Exception {}
add_filter( 'wp_die_ajax_handler', function () { return function () { throw new Reg_Stop(); }; } );
$ajax = function ( $action, $who, $data ) use ( $user ) { wp_set_current_user( $who ? $user( $who ) : 0 ); $_POST = $data; if ( isset( $_POST['_wpnonce'] ) && true === $_POST['_wpnonce'] ) { $_POST['_wpnonce'] = wp_create_nonce( 'tsb_admin_nonce' ); } $_REQUEST = $_POST; ob_start(); try { do_action( "wp_ajax_$action" ); } catch ( Reg_Stop $e ) { unset( $e ); } $_POST = array(); return json_decode( ob_get_clean(), true ); };
delete_option( 'tsbBlocks' );
foreach ( array( 'subscriber', 'contributor', 'author', 'editor' ) as $role ) { $r = $ajax( 'tsbGetBlocks', $role, array( '_wpnonce' => true, 'data' => wp_slash( '["team-builder"]' ) ) ); $check( "$role with a valid nonce cannot save blocks", false === $r['success'] && false === get_option( 'tsbBlocks' ), $r ); $r = $ajax( 'tsbGetBlocks', $role, array( '_wpnonce' => true ) ); $check( "$role cannot read blocks", false === $r['success'] ); }
$r = $ajax( 'tsbGetBlocks', 'administrator', array( '_wpnonce' => 'bad', 'data' => '["team-builder"]' ) ); $check( 'administrator with a wrong nonce cannot save', false === $r['success'] && false === get_option( 'tsbBlocks' ) );
$put = function ( $json ) use ( $ajax ) { return $ajax( 'tsbGetBlocks', 'administrator', array( '_wpnonce' => true, 'data' => is_string( $json ) ? wp_slash( $json ) : $json ) ); };
$r = $put( '["team-builder"]' ); $check( 'administrator saves blocks', true === $r['success'] && array( 'team-builder' ) === get_option( 'tsbBlocks' ) && array( 'team-builder' ) === $r['data'], $r );
$r = $ajax( 'tsbGetBlocks', 'administrator', array( '_wpnonce' => true ) ); $check( 'administrator reads blocks', array( 'team-builder' ) === $r['data'] );
foreach ( array( 'data[]=x' => array( 'x' ), 'broken JSON' => '{"a', 'text' => '"team-builder"', 'number' => '5', 'null' => 'null' ) as $n => $bad ) { $r = $put( $bad ); $check( "$n is refused and changes nothing", false === $r['success'] && array( 'team-builder' ) === get_option( 'tsbBlocks' ), $r ); }
$put( '["team-builder","<script>",{"a":1},["x"],7,"../../x","team-builder"]' ); $check( 'unknown names, nested values and doubles are dropped', array( 'team-builder' ) === get_option( 'tsbBlocks' ), get_option( 'tsbBlocks' ) );
$put( '[]' ); $check( 'switching all on saves an empty list', array() === get_option( 'tsbBlocks' ) );
$old = array( 'team-section', 'orbit-team', 'name-of-an-old-version', 'team-builder' ); update_option( 'tsbBlocks', $old ); $put( json_encode( $old ) ); $check( 'names saved by an earlier version are kept', $old === get_option( 'tsbBlocks' ), get_option( 'tsbBlocks' ) );
$put( '["team-section","orbit-team","name-of-an-old-version"]' ); $check( 'and only the switched block leaves the list', array( 'team-section', 'orbit-team', 'name-of-an-old-version' ) === get_option( 'tsbBlocks' ) );
delete_option( 'tsbBlocks' );

// "Start Now".
require_once ABSPATH . 'wp-admin/includes/post.php';
$start = function ( $who, $get, $type = 'page' ) use ( $user ) { wp_set_current_user( $user( $who ) ); if ( isset( $get['nonce'] ) && is_string( $get['nonce'] ) && 0 === strpos( $get['nonce'], 'make:' ) ) { $get['nonce'] = wp_create_nonce( substr( $get['nonce'], 5 ) ); } $_GET = $get; $p = new WP_Post( (object) array( 'ID' => 0, 'post_type' => $type ) ); $r = array( apply_filters( 'default_title', '', $p ), apply_filters( 'default_content', '', $p ) ); $_GET = array(); return $r; };
$ok = array( 'title' => 'Team Section Block', 'content' => '<!-- wp:tsb/team /-->', 'nonce' => 'make:tsbk_start_page' );
$check( 'Start Now fills title and block', array( 'Team Section Block', '<!-- wp:tsb/team /-->' ) === $start( 'administrator', $ok ) );
$check( 'other content is refused', '' === $start( 'administrator', array( 'content' => '<script>1</script>' ) + $ok )[1] );
$check( 'settings nonce does not work for Start Now', array( '', '' ) === $start( 'administrator', array( 'nonce' => 'make:tsb_admin_nonce' ) + $ok ) );
$check( 'arrays in the address are harmless', array( '', '' ) === $start( 'administrator', array( 'title' => array( 'x' ), 'content' => array( 'x' ) ) + $ok ) && array( '', '' ) === $start( 'administrator', array( 'nonce' => array( 'x' ) ) + $ok ) );
$check( 'contributor cannot use it', array( '', '' ) === $start( 'contributor', $ok ) );
wp_set_current_user( 1 ); $r = $ajax( 'tsbGetBlocks', 'administrator', array( '_wpnonce' => wp_create_nonce( 'tsbk_start_page' ), 'data' => '["team-builder"]' ) ); $check( 'nonce of the Start Now address cannot save settings', false === $r['success'] );`;
fs.writeFileSync(path.join(out, 'blueprint.json'), JSON.stringify({ steps: [{ step: 'activatePlugin', pluginPath: 'team-section/index.php' }, ...('html' === mode ? [{ step: 'runPHP', code: "<?php require '/fixtures/seed.php';" }, { step: 'runPHP', code: "<?php require '/wordpress/wp-load.php'; delete_option('tsbk_settings');" }] : []), { step: 'runPHP', code: 'html' === mode ? html : attack }] }));
const cli = path.join(path.dirname(require.resolve('@wp-playground/cli/package.json')), 'wp-playground.js');
const p = spawnSync(process.execPath, [cli, 'run-blueprint', '--php', php, '--wp', process.env.REG_WP || 'latest', '--mount-dir', path.resolve(a), '/wordpress/wp-content/plugins/team-section', '--mount-dir', path.join(here, 'fixtures'), '/fixtures', '--mount-dir', out, '/out', '--blueprint', path.join(out, 'blueprint.json')], { encoding: 'utf8' });
const file = path.join(out, 'html' === mode ? 'html.json' : 'rows.json');
if (!fs.existsSync(file)) { console.log('NOT REACHED', (p.stdout + p.stderr).slice(-1200)); process.exit(1); }
const r = JSON.parse(fs.readFileSync(file, 'utf8'));
if ('html' === mode) { console.log(`${Object.keys(r).length} items, PHP ${php}`); process.exit(0); }
const bad = r.rows.filter(x => !x[1]);
(process.env.REG_VERBOSE ? r.rows : bad).forEach(([n, ok, x]) => console.log(ok ? 'PASS' : 'FAIL', n, ok ? '' : x));
console.log(`PHP ${r.php}: ${r.rows.length - bad.length}/${r.rows.length} passed`, r.errors.length ? 'PHP errors: ' + [...new Set(r.errors)].join('; ') : 'no PHP errors', r.last ? 'DIED: ' + JSON.stringify(r.last) : '');
process.exit(bad.length || r.errors.length || r.last ? 1 : 0);
