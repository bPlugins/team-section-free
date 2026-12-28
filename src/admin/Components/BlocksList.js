import { useState } from 'react';
import { __, sprintf } from '@wordpress/i18n';

import Toast from '../../../../bpl-tools/Admin/Blocks/Toast';
import useBlockToggles from '../../../../bpl-tools/Admin/Blocks/useBlockToggles';
import { closeIcon, demoIcon, searchIcon } from '../../../../bpl-tools/utils/icons';

// The same styles as the bpl-tools Blocks page, so the list keeps its look.
import '../../../../bpl-tools/Admin/Blocks/style.scss';

// One block: icon, name and demo link. onToggle is passed only for a block that can be switched on or off.
const BlockRow = ({ block, isActive = true, isSaving = false, onToggle }) => {
	const { name, title, icon, demo } = block;

	return <div className={`block ${isActive ? '' : 'disabled'}`}>
		<div className='icon'>{icon}</div>

		<div className='name'>
			<p className='blockTitle'>{title}</p>
		</div>

		{demo && <a className='actionBtn' href={demo} target='_blank' rel='noopener noreferrer' aria-label={sprintf(
			// translators: %s: block name
			__('%s demo', 'team-section'),
			title
		)}>
			{demoIcon}
		</a>}

		{onToggle && <label className='toggleSwitch'>
			<input type='checkbox' checked={isActive} onChange={e => onToggle(name, e.target.checked)} disabled={isSaving} aria-label={title} />
			<span className='slider'></span>
		</label>}
	</div>;
};

/**
 * Blocks page: the blocks of this plugin, then those that come with the separate Pro plugin.
 *
 * Only a free block that is not `required` can be switched on or off (Team Builder). A required block shows its
 * switch only while it is saved as off, so that it can be switched on again.
 */
const BlocksList = ({ allBlocks = [], disabledBlocks, status, onChange }) => {
	const [searchTerm, setSearchTerm] = useState('');
	const { disableBlockName, isSaving, toast, toggle } = useBlockToggles(disabledBlocks, status, onChange);

	const query = searchTerm.trim().toLowerCase();
	const found = allBlocks.filter(block => block.title.toLowerCase().includes(query));
	const freeBlocks = found.filter(block => !block.isPremium);
	const proBlocks = found.filter(block => block.isPremium);

	return <div className='bPlDashboardBlocks'>
		{toast && <Toast message={toast.message} type={toast.type} />}

		<div className='blocksTop'>
			<h2>{__('All Blocks', 'team-section')}</h2>

			<div className='blocksSearch'>
				{searchIcon}

				<input type='text' className='search-input' placeholder={__('Search...', 'team-section')} value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />

				{searchTerm && <span onClick={() => setSearchTerm('')}>{closeIcon}</span>}
			</div>
		</div>

		{found.length ? <div className='blocksContent'>
			{freeBlocks.length > 0 && <section className='tsbBlocksGroup'>
				<div className='groupHeader'>
					<h4>{__('In this plugin', 'team-section')}</h4>
				</div>

				<div className='dashboardBlocks'>
					{freeBlocks.map(block => {
						const isActive = !disableBlockName.includes(block.name);

						return <BlockRow key={block.name} block={block} isActive={isActive} isSaving={isSaving} onToggle={!block.required || !isActive ? toggle : undefined} />;
					})}
				</div>
			</section>}

			{proBlocks.length > 0 && <section className='tsbBlocksGroup'>
				<div className='groupHeader'>
					<h4>{sprintf(
						// translators: %d: number of blocks
						__('%d more blocks in Team Section Pro', 'team-section'),
						allBlocks.filter(block => block.isPremium).length
					)}</h4>

					<a href='#/pricing'>{__('View pricing', 'team-section')}</a>
				</div>

				<div className='dashboardBlocks'>
					{proBlocks.map(block => <BlockRow key={block.name} block={block} />)}
				</div>
			</section>}
		</div> : <h3 className='noBlocksFound'>{__('No blocks found matching your search...', 'team-section')}</h3>}
	</div>;
};
export default BlocksList;
