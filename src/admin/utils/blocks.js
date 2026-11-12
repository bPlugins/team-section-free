


import { interactiveTeamProfilesIcon, orbitTeamIcon, ourTeamCardsIcon, teamCardFlipIcon, teamCardGlassEffectIcon, teamMembersIcon, teamProfileIcon, teamSectionHoverEffectIcon } from '../../utils/options';
import { blockIcon as teamBuilderIcon } from '../../blocks/team-builder/utils/icons';

export default [
	{
		name: 'team-section',
		title: 'Team Section',
		icon: teamMembersIcon,
		isPremium: false,
		required: true,
	},
	{
		name: 'team-builder',
		title: 'Team Builder – Grid, List, Carousel & Popup',
		icon: teamBuilderIcon,
		isPremium: false,
		required: false,
	},
	{
		name: 'orbit-team',
		title: 'Orbit Team',
		icon: orbitTeamIcon,
		isPremium: true,
		required: false,
	},
	{
		name: 'interactive-team-profiles',
		title: 'Interactive Team Profiles',
		icon: interactiveTeamProfilesIcon,
		isPremium: true,
		required: false,
	},
	{
		name: 'our-team-cards',
		title: 'Our Team Cards',
		icon: ourTeamCardsIcon,
		isPremium: true,
		required: false,
	},
	{
		name: 'team-card-flip',
		title: 'Team Card Flip',
		icon: teamCardFlipIcon,
		isPremium: true,
		required: false,
	},
	{
		name: 'team-card-glass-effect',
		title: 'Team Card Glass Effect',
		icon: teamCardGlassEffectIcon,
		isPremium: true,
		required: false,
	},
	{
		name: 'team-profile',
		title: 'Team Profile',
		icon: teamProfileIcon,
		isPremium: true,
		required: false,
	},
	{
		name: 'team-section-hover-effect',
		title: 'Team Section With Hover Effect',
		icon: teamSectionHoverEffectIcon,
		isPremium: true,
		required: false,
	}

];
