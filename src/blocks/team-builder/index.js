import { registerBlockType } from '@wordpress/blocks';

import './editor.scss';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import { blockIcon } from './utils/icons';
import { applyGoogleFonts } from '../../utils/googleFonts';

// For the note in the Typography controls. The block's own fonts follow window.bptmData (css.js).
applyGoogleFonts();

// Dynamic block: markup comes from src/render.php, nothing is saved in post content.
registerBlockType( metadata, {
	icon: blockIcon,
	edit: Edit,
	save: () => null,
} );
