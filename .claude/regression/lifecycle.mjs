/**
 * Update, clean-up, uninstall and hand-over to Pro, in a throwaway WordPress:  node lifecycle.mjs <plugin-dir> <out-dir> [php-version]
 * Each step is a separate PHP request. "Pro" is a stand-in that follows the usual start of a bPlugins Pro plugin, not the real one.
 */
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(process.env.REG_DEPS ? path.join(process.env.REG_DEPS, 'x.js') : import.meta.url);
const [plugin, outDir, php = '8.3'] = process.argv.slice(2);
const out = path.resolve(outDir); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(path.join(out, 'pro'), { recursive: true });
fs.writeFileSync(path.join(out, 'pro/index.php'), `<?php
/* Plugin Name: Team Section Pro (stand-in) */
if ( function_exists( 'ts_fs' ) ) { ts_fs()->set_basename( true, __FILE__ ); } else {
	define( 'TSB_VERSION', 'pro' ); define( 'TSB_DIR_PATH', plugin_dir_path( __FILE__ ) ); define( 'TSB_DIR_URL', plugin_dir_url( __FILE__ ) );
	function ts_fs() { return new class { function set_basename() {} function can_use_premium_code() { return true; } }; }
	class TSBPlugin {}
}`);
const FREE = 'team-section/index.php', PRO = 'team-section-pro/index.php';
const load = "define('WP_ADMIN',true); require '/wordpress/wp-load.php'; require_once ABSPATH.'wp-admin/includes/plugin.php'; wp_set_current_user(1);";
const step = (name, code, pre = '') => ({ step: 'runPHP', code: `<?php ini_set('display_errors','0'); $r=[]; register_shutdown_function(function(){ global $r; $e=error_get_last(); if($e && false===strpos($e['file'],'sqlite')) $r['error']=$e['message'].' '.$e['file']; file_put_contents('/out/${name}.json', json_encode($r)); }); ${pre} ${load} ${code}` });
const state = "$r['active']=array_values(get_option('active_plugins')); $r['dir']=defined('TSB_DIR_PATH')?basename(TSB_DIR_PATH):null; $r['shortcode']=shortcode_exists('tsb'); $r['block']=WP_Block_Type_Registry::get_instance()->is_registered('tsb/team');";
const steps = [
	{ step: 'runPHP', code: `<?php require '/wordpress/wp-load.php'; $bad=[]; $n=0; foreach(new RecursiveIteratorIterator(new RecursiveDirectoryIterator('/wordpress/wp-content/plugins/team-section',FilesystemIterator::SKIP_DOTS)) as $f){ if('php'===$f->getExtension()){ $n++; try{ token_get_all(file_get_contents($f),TOKEN_PARSE);}catch(Throwable $e){$bad[]=$f.' '.$e->getMessage();} } } file_put_contents('/out/lint.json',json_encode(['php'=>PHP_VERSION,'files'=>$n,'bad'=>$bad]));` },
	step('seed', `$s=['team-section'=>['k'=>1],'other-plugin'=>['k'=>2]]; update_option('fs_lite_accounts',['plugin_data'=>$s,'sites'=>$s,'users'=>['7'=>['email'=>'x'],'team-section'=>'keep'],'admin_notices'=>$s]); update_option('unique_id','abc'); update_option('team-section-redirect',true); update_option('tsbBlocks',['parent']); update_option('tsbDeleteDataOnUninstall',true); update_option('bptm_settings',['email_link'=>true]);
	update_option('uninstall_plugins',['${FREE}'=>['FSActivate','_uninstall_plugin']]); $r['post']=wp_insert_post(['post_type'=>'tsb','post_title'=>'Keep','post_status'=>'publish','post_content'=>'<!-- wp:tsb/team /-->']); $r['activate']=activate_plugin('${FREE}'); update_option('fixture_post',$r['post']);`),
	step('cleanup-visitor', "wp_set_current_user(0); if(class_exists('TSBK_Cleanup')) (new TSBK_Cleanup())->maybeCleanUp(); $r['redirect']=get_option('team-section-redirect','gone');"),
	step('cleanup', "if(class_exists('TSBK_Cleanup')) (new TSBK_Cleanup())->maybeCleanUp(); foreach(['fs_lite_accounts','unique_id','team-section-redirect','tsbBlocks','tsbDeleteDataOnUninstall','bptm_settings','tsbk_cleanup_version'] as $o) $r[$o]=get_option($o,'gone');"),
	step('free', state),
	step('pro-activate', `$e=activate_plugin('${PRO}'); $r['result']=is_wp_error($e)?$e->get_error_message().' '.$e->get_error_data():'ok'; ${state}`),
	step('pro-next', state),
	step('both-set', `update_option('active_plugins',['${FREE}','${PRO}']); $r['ok']=1;`),
	step('both', state),
	step('pro-gone-set', `update_option('active_plugins',['${FREE}','team-section-pro/missing.php']); $r['ok']=1;`),
	step('pro-gone', state),
	step('uninstall', `deactivate_plugins('${FREE}'); uninstall_plugin('${FREE}'); $r['callback']=get_option('uninstall_plugins'); $p=get_post(get_option('fixture_post')); $r['content']=$p?$p->post_content:null; $r['tsbBlocks']=get_option('tsbBlocks','gone'); $r['done']=true;`),
];
// REG_NOPRO=1 leaves the Pro steps out.
if (process.env.REG_NOPRO) steps.splice(0, steps.length, ...steps.filter(s => !/\/out\/(pro|both)/.test(s.code)));
fs.writeFileSync(path.join(out, 'blueprint.json'), JSON.stringify({ steps }));
const cli = path.join(path.dirname(require.resolve('@wp-playground/cli/package.json')), 'wp-playground.js');
const p = spawnSync(process.execPath, [cli, 'run-blueprint', '--php', php, '--wp', process.env.REG_WP || 'latest', '--mount-dir', path.resolve(plugin), '/wordpress/wp-content/plugins/team-section', '--mount-dir', path.join(out, 'pro'), '/wordpress/wp-content/plugins/team-section-pro', '--mount-dir', out, '/out', '--blueprint', path.join(out, 'blueprint.json')], { encoding: 'utf8' });
fs.writeFileSync(path.join(out, 'run.log'), p.stdout + p.stderr);
for (const n of ['lint', ...steps.map(s => /\/out\/([\w-]+)\.json/.exec(s.code)[1]).slice(1)]) { const f = path.join(out, n + '.json'); console.log(n.padEnd(16), fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : 'NOT REACHED'); }
if (p.status) console.log('exit', p.status, (p.stdout + p.stderr).slice(-600));
