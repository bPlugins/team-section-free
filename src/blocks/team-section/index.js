import { registerBlockType } from '@wordpress/blocks';
import { InnerBlocks } from '@wordpress/block-editor';

import './editor.scss';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import { teamMembersIcon } from './utils/icons';
import { applyGoogleFonts } from '../../utils/googleFonts';

applyGoogleFonts();

registerBlockType(metadata, {
	icon: teamMembersIcon,
	edit: Edit,

	save: () => <InnerBlocks.Content />
});