const path = require('path');
const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const AssetPhpGuardPlugin = require('./tools/asset-php-guard-plugin');
const PrefixClassesPlugin = require('./tools/prefix-classes-plugin');

const tool = name => path.resolve(__dirname, 'tools', name);
const bplTools = path.resolve(__dirname, '../bpl-tools');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

// A loader that changes bpl-tools files while building. bpl-tools itself is not edited. See the comment in each tool.
const bplToolsRule = (name, dir = '', test = /\.js$/) => ({
	test,
	include: path.join(bplTools, dir),
	exclude: /node_modules/,
	enforce: 'pre',
	use: [tool(name)]
});

module.exports = {
	...defaultConfig,

	entry: {
		...defaultConfig.entry(),
		'admin-dashboard': './src/admin/dashboard.js',
		'admin-post': './src/admin/post.js'
	},

	resolve: {
		...defaultConfig.resolve,
		// bpl-tools (../bpl-tools) resolves its packages from this plugin's node_modules, so package-lock.json fixes their versions.
		modules: [path.resolve(__dirname, 'node_modules'), 'node_modules'],
		alias: {
			...defaultConfig.resolve?.alias,
			immer: path.resolve(__dirname, 'node_modules/immer')
		}
	},

	module: {
		...defaultConfig.module,
		rules: [
			...defaultConfig.module.rules.map(rule => {
				if (String(rule.test) !== String(/\.(sc|sa)ss$/) || !Array.isArray(rule.use)) {
					return rule;
				}
				// Runs on the compiled CSS: helper classes such as .mt20 only inside this plugin's components.
				const use = [...rule.use];
				use.splice(use.length - 1, 0, tool('scope-utility-classes-loader.js'));
				return { ...rule, use };
			}),
			bplToolsRule('rename-pro-classes-loader.js', 'Admin/FeatureCompare', /\.(js|scss)$/),
			bplToolsRule('drop-lock-icons-loader.js', 'Admin/utils/icons.js'),
			bplToolsRule('drop-unused-crown-loader.js', 'utils/icons.js'),
			bplToolsRule('translate-device-labels-loader.js', 'Components/Device'),
			bplToolsRule('adjust-bpl-tools-loader.js'),
			bplToolsRule('add-text-domain-loader.js')
		]
	},

	plugins: [
		...plugins,
		new ESLintPlugin(),
		// ABSPATH guard in every generated *.asset.php.
		new AssetPhpGuardPlugin(),
		// bpl-tools class names get this plugin's prefix, in the scripts and the styles together.
		new PrefixClassesPlugin(),
		// Licence texts of the bundled fonts, next to the font files.
		new CopyWebpackPlugin({ patterns: [
			{ from: 'src/admin/fonts/OFL-*.txt', to: 'fonts/[name][ext]' },
			{ from: 'src/blocks/team-section/fonts/OFL-*.txt', to: 'fonts/[name][ext]' }
		] })
	],
	optimization: {}
};
