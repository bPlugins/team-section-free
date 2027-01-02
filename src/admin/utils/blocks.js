import { __ } from '@wordpress/i18n';

import { interactiveTeamProfilesIcon, orbitTeamIcon, ourTeamCardsIcon, teamCardFlipIcon, teamCardGlassEffectIcon, teamMembersIcon, teamProfileIcon, teamSectionHoverEffectIcon } from '../../utils/options';
import { blockIcon as teamBuilderIcon } from '../../blocks/team-builder/utils/icons';

export default [
	{
		name: 'team-section',
		title: __('Team Section', 'team-section'),
		icon: teamMembersIcon,
		demo: 'https://bblockswp.com/demo/team-section-default/',
		isPremium: false,
		required: true,
	},
	{
		name: 'team-builder',
		title: __('Team Builder – Grid, List & Popup', 'team-section'),
		icon: teamBuilderIcon,
		demo: 'https://bblockswp.com/demo/team-section-team-builder/',
		isPremium: false,
		required: false,
	},
	{
		name: 'orbit-team',
		title: __('Orbit Team', 'team-section'),
		icon: orbitTeamIcon,
		demo: 'https://bblockswp.com/demo/team-section-orbit-team/',
		isPremium: true,
		required: false,
	},
	{
		name: 'interactive-team-profiles',
		title: __('Interactive Team Profiles', 'team-section'),
		icon: interactiveTeamProfilesIcon,
		demo: 'https://bblockswp.com/demo/team-section-interactive-team-profiles/',
		isPremium: true,
		required: false,
	},
	{
		name: 'our-team-cards',
		title: __('Our Team Cards', 'team-section'),
		icon: ourTeamCardsIcon,
		demo: 'https://bblockswp.com/demo/team-section-our-teams/',
		isPremium: true,
		required: false,
	},
	{
		name: 'team-card-flip',
		title: __('Team Card Flip', 'team-section'),
		icon: teamCardFlipIcon,
		demo: 'https://bblockswp.com/demo/team-section-team-card-flip/',
		isPremium: true,
		required: false,
	},
	{
		name: 'team-card-glass-effect',
		title: __('Team Card Glass Effect', 'team-section'),
		icon: teamCardGlassEffectIcon,
		demo: 'https://bblockswp.com/demo/team-card-glass-effect/',
		isPremium: true,
		required: false,
	},
	{
		name: 'team-profile',
		title: __('Team Profile', 'team-section'),
		icon: teamProfileIcon,
		demo: 'https://bblockswp.com/demo/team-section-team-profile/',
		isPremium: true,
		required: false,
	},
	{
		name: 'team-section-hover-effect',
		title: __('Team Section With Hover Effect', 'team-section'),
		icon: teamSectionHoverEffectIcon,
		demo: 'https://bblockswp.com/demo/team-section-hover-effect/',
		isPremium: true,
		required: false,
	}

];
