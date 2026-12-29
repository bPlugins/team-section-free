/**
 * Gives the shared bpl-tools names in the editor and dashboard files this plugin's own prefix:
 * class and animation names `bPlPanelBody` -> `tsbkPanelBody`, `bplHamburger` -> `tsbkHamburger`, and the CSS
 * variables `--bpl-dashboard-*` -> `--tsbk-dashboard-*`, `--accent` -> `--tsbk-accent`.
 *
 * Every bPlugins product ships the same components, so with two of them active each one also styled the panels of
 * the other. The script and the stylesheet of an entry are changed together, so markup, styles and lookups agree.
 * "bPlugins" (small u after bPl) is not touched. Nothing on the front end or in saved content has these names.
 * src/ keeps the bpl-tools names; bpl-tools itself is not edited. Model: recent-products-block.
 */
const ENTRIES = [ 'blocks/parent/index', 'blocks/team-section/index', 'blocks/team-builder/index', 'admin-dashboard' ];

const NAME = /\b(?:bPl|bpl)(?=[A-Z]|-(?:previewBtn|activeBtn)\b)/g;
const VARIABLE = /--(?:bpl-(?=dashboard-)|(?=accent(?![\w-])))/g;

const prefix = ( code ) => code.replace( VARIABLE, '--tsbk-' ).replace( NAME, 'tsbk' );

class PrefixClassesPlugin {
	apply( compiler ) {
		const { Compilation, sources, WebpackError } = compiler.webpack;

		compiler.hooks.thisCompilation.tap( 'PrefixClassesPlugin', ( compilation ) => {
			compilation.hooks.processAssets.tap(
				{ name: 'PrefixClassesPlugin', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_INLINE + 1 },
				( assets ) => {
					ENTRIES.forEach( ( entry ) => {
						const files = [ `${ entry }.js`, `${ entry }.css` ].filter( ( file ) => assets[ file ] );
						const code = files.map( ( file ) => assets[ file ].source().toString() );

						// Two names that become one would mix their styles.
						const names = [ ...new Set( code.join( '\n' ).match( /\b(?:bPl|bpl)[A-Z]\w*/g ) ) ];
						const next = names.map( prefix );
						const taken = next.filter( ( name, i ) => next.indexOf( name ) !== i || new RegExp( `\\b${ name }\\b` ).test( code.join( '\n' ) ) );

						if ( taken.length ) {
							compilation.errors.push( new WebpackError( `PrefixClassesPlugin: names clash in ${ entry }: ${ taken.join( ', ' ) }` ) );
							return;
						}

						files.forEach( ( file, i ) => compilation.updateAsset( file, new sources.RawSource( prefix( code[ i ] ) ) ) );
					} );
				}
			);
		} );
	}
}

module.exports = PrefixClassesPlugin;
