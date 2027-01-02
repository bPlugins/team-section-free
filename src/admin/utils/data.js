import { __ } from '@wordpress/i18n';

import blocks from "./blocks";
import { cleanSteps } from './cleanText';
import pluginIcon from "../images/icon-128x128.png";
import pluginThumbnail from "../images/icon.svg";
import { interactiveTeamProfilesIcon ,orbitTeamIcon,teamCardFlipIcon,teamMembersIcon,teamSectionHoverEffectIcon,teamCardGlassEffectIcon,teamProfileIcon,ourTeamCardsIcon} from "../../utils/options";

const slug = 'team-section';

export const dashboardInfo = (info) => {
	const { version, action, nonce, startNonce = '', adminUrl, googleFonts = false, googleFontsNote = false, googleFontsNonce = '' } = info;



	return {
		name: `Team Section Block `,
		displayName: `Team Section Block  – Showcase Team Members with Layout Options`,
		description:
			__("This block plugin makes the displays fully customizable, so you can create unique team showcases for your site. This is the best WordPress team plugin that displays in a fantastic way of your team members on your site. It is 100% responsive and mobile-friendly, which guarantees the best views across all devices.", 'team-section'),
		slug,
		version,
		allBlocks: blocks,

		displayOurPlugins: false,
		// Bundled with the plugin (src/admin/images), so the dashboard loads nothing from WordPress.org.
		media: {
			logo: pluginIcon,
			thumbnail: pluginThumbnail,
			//   proThumbnail: `https://bplugins.com/wp-content/themes/b-technologies/assets/images/products/parallax-section.png`,
			video: "https://youtu.be/miHnBE7enLk",
			isYoutube: true,
		},
		pages: {
			org: `https://wordpress.org/plugins/${slug}/`,
			// landing: `https://bplugins.com/products/${slug}/`,
			docs: `https://bplugins.com/docs/${slug}/`,
			pricing: `https://bplugins.com/products/${slug}/pricing`,
		},
		freemius: {
			product_id: 21587,
			plan_id: 36015,
			public_key: "pk_3ba5bf1bfe18f86fccd5a5995ae77",
		},
		action,
		nonce,
		adminUrl,
		googleFonts,
		googleFontsNote,
		googleFontsNonce,
		startButton: {
			label: __("Start Now", 'team-section'),
			url: `${adminUrl}post-new.php?post_type=page&title=${encodeURIComponent('Team Section Block')}&content=${encodeURIComponent('<!-- wp:tsb/team /-->')}&nonce=${startNonce}`,
		},
	};
}

export const welcomeInfo = (adminUrl = "") => ({
	// Hero card keyword chips
	keywords: [__("Team Grid", 'team-section'), __("Shortcode", 'team-section'), __("43 Themes", 'team-section'), __("2 Blocks", 'team-section')],
	keywordsLabel: __("Features", 'team-section'),

	// Getting Started tabbed steps
	gettingStarted: cleanSteps({
		tabs: [
			{
				key: "gutenberg",
				label: __("Gutenberg", 'team-section'),
				steps: [
					{
						num: 1,
						title: __("Add the Block", 'team-section'),
						body: __("Open the block editor. Click <strong>+</strong> or type <strong>/Team Section</strong>.", 'team-section'),
						link: { url: `${adminUrl}post-new.php`, label: __("Open Editor", 'team-section') },
					},
					{
						num: 2,
						title: __("Pick a Layout", 'team-section'),
						body: __("Choose one of the five Team Section themes, or a theme of the Team Builder block.", 'team-section'),
					},
					{
						num: 3,
						title: __("Try Team Builder", 'team-section'),
						body: __("The <strong>Team Builder</strong> block has 43 ready-made themes, and shows member details in a popup, side panel or drawer.", 'team-section'),
					},
					{
						num: 4,
						title: __("Add Team Members", 'team-section'),
						body: __("Add members and customize photo, name, title, bio, and social links.", 'team-section'),
					},
					{
						num: 5,
						title: __("Style & Publish", 'team-section'),
						body: __("Adjust colors, typography, spacing, and hover effects, then publish.", 'team-section'),
					},
				],
			},
			{
				key: "shortcode",
				label: __("Shortcode", 'team-section'),
				steps: [
					{
						num: 1,
						title: __("Create a Team Section", 'team-section'),
						body: __("Go to <strong>Team Section</strong> in your admin menu and click <strong>Add New ShortCode</strong>.", 'team-section'),
						link: { url: `${adminUrl}post-new.php?post_type=tsb`, label: __("Add New ShortCode", 'team-section') },
					},
					{
						num: 2,
						title: __("Build & Publish", 'team-section'),
						body: __("Add your team members, configure the layout, and <strong>Publish</strong> the post.", 'team-section'),
					},
					{
						num: 3,
						title: __("Copy the Shortcode", 'team-section'),
						body: __("Open the <strong>Team Section</strong> list to find and copy the shortcode (e.g. <code>[tsb id=\"123\"]</code>).", 'team-section'),
						link: { url: `${adminUrl}edit.php?post_type=tsb`, label: __("Team Section", 'team-section') },
					},
					{
						num: 4,
						title: __("Paste & Display", 'team-section'),
						body: __("Paste the shortcode into any post, page, widget, or page builder layout.", 'team-section'),
					},
				],
			},
			{
				key: "elementor",
				label: __("Elementor", 'team-section'),
				steps: [
					{
						num: 1,
						title: __("Create a Team Section", 'team-section'),
						body: __("Go to <strong>Team Section -> Add New ShortCode</strong> to build and publish a team section, then copy its shortcode.", 'team-section'),
						link: { url: `${adminUrl}post-new.php?post_type=tsb`, label: __("Add New ShortCode", 'team-section') },
					},
					{
						num: 2,
						title: __("Edit with Elementor", 'team-section'),
						body: __("Open any post or page in the <strong>Elementor</strong> editor.", 'team-section'),
					},
					{
						num: 3,
						title: __("Add Shortcode Widget", 'team-section'),
						body: __("Search for the <strong>Shortcode</strong> widget in the Elementor elements panel and drag it into your layout.", 'team-section'),
					},
					{
						num: 4,
						title: __("Paste Shortcode", 'team-section'),
						body: __("Paste your shortcode (e.g., <code>[tsb id=\"123\"]</code>) into the widget input field and save your changes.", 'team-section'),
					},
				],
			},
			{
				key: "php",
				label: __("PHP", 'team-section'),
				steps: [
					{
						num: 1,
						title: __("Get the ID", 'team-section'),
						body: __("Open the <strong>Team Section</strong> list and note the <strong>ID</strong> in the shortcode of the section you want to embed.", 'team-section'),
						link: { url: `${adminUrl}edit.php?post_type=tsb`, label: __("Team Section", 'team-section') },
					},
					{
						num: 2,
						title: __("Copy PHP Function", 'team-section'),
						body: __("Copy the WordPress <code>do_shortcode</code> function: <pre><code>&lt;?php echo do_shortcode('[tsb id=\"YOUR_ID\"]'); ?&gt;</code></pre>", 'team-section'),
					},
					{
						num: 3,
						title: __("Insert in Template", 'team-section'),
						body: __("Open your theme or template files (e.g., <code>single.php</code>, <code>page.php</code>) in an editor.", 'team-section'),
					},
					{
						num: 4,
						title: __("Replace ID & Save", 'team-section'),
						body: __("Paste the code into your PHP file and replace <code>YOUR_ID</code> with the actual ID of your team section.", 'team-section'),
					},
				],
			},
		],
	}),


	changelogs: [
		{
			version: "3.0.3",
			type: "update",
			list: [
				"<strong>Important:</strong> Google Fonts are now off until an administrator turns them on in Settings. Your font choices stay saved.",
				"<strong>New:</strong> “Load Google Fonts” setting, and a note here when a team uses a Google font.",
				"<strong>Security:</strong> Safer shortcode, block data and block styles.",
				"<strong>Fix:</strong> The <code>[tsb]</code> shortcode without an ID no longer stops the page.",
				"<strong>Update:</strong> The shortcode shows only the team blocks of its post.",
				"<strong>Removed:</strong> Opt-in screen, deal page, promotional banner, and the “delete data” switch, which had no effect.",
			],
		},
		{
			version: "3.0.2",
			type: "new",
			list: [
				"<strong>New:</strong> Added a Black Friday deal page with live sale prices; the promotional banner and plugin action link now open it.",
			],
		},
		{
			version: "3.0.1",
			type: "update",
			list: [
				"<strong>New:</strong> Added Black Friday promotional banner and upgrade link.",
			],
		},
		{
			version: "3.0.0",
			type: "new",
			list: [
				"<strong>New:</strong> 43 ready-made themes across Grid, Circle, Horizontal, Flip, Table, List, Special and Sidebar layouts.",
				"<strong>New:</strong> Team Builder block — build beautiful team sections with the new themes.",
				"<strong>New:</strong> Member details in a Popup, Side Panel or Inline Drawer.",
				"<strong>New:</strong> Block selector on “Add New Shortcode” — choose Team Section or Team Builder for each shortcode.",
				"<strong>New:</strong> Shortcode copy box for Team Builder shortcodes (<code>[tsb id=X]</code>).",
				"<strong>New:</strong> Visual theme browser with live thumbnails, plus quick theme switching from the block toolbar.",
				"<strong>New:</strong> New members are added with a sample photo, name and title, ready to edit.",
			],
		},
		{
			version: "2.0.5",
			type: "update",
			list: ["<strong>Fix:</strong> Security fix for a reflected XSS issue in the new page default content."],
		},
		{
			version: "2.0.4",
			type: "new",
			list: ["<strong>New:</strong> 7+ New Built-in Blocks Added (Pro)"],
		},
		{
			version: "2.0.3",
			type: "update",
			list: ["<strong>Update:</strong>Added a Modern Dashboard"],
		},
		{
			version: "2.0.2",
			type: "update",
			list: ["<strong>Fix:</strong> Button link sanitization issue."],
		},
		{
			version: "2.0.0",
			type: "new",
			list: [
				"<strong>New:</strong> Universal Shortcodes — compatible with all page builders.",
				"<strong>New:</strong> Ready-made themes: 5 in the free plugin, 11 in Pro.",
			],
		},
	],
	changelogsLimit: 6,
	changelogsReadMoreLabel: __("View More Changelogs", 'team-section'),

	// Pro upsell bullets (free users only)
	proFeatures: [
		__("7 more blocks: Orbit Team, Interactive Team Profiles, Our Team Cards, Team Card Flip, Team Card Glass Effect, Team Profile, Team Section With Hover Effect", 'team-section'),
		__("Team Section: Themes 5 to 11, with their own settings such as shapes, serials and stats", 'team-section'),
		__("Team Builder: 21 more themes: Grid 9–12, Circle 5–6, Horizontal 6–9, Flip 4–6, List 5–7, Grid Slider, Grid Filter Single, Grid Filter with vCard, Grid Panel Slide, Group Filter", 'team-section'),
		__("Team Builder: carousel view with autoplay, loop, speed, arrows and dots", 'team-section'),
		__("Team Builder: filter view with group tabs, search, dropdown filters and Ajax filter", 'team-section'),
		__("Team Builder: query controls for the number of members, order, and included or excluded groups", 'team-section'),
		__("Team Builder: numbered pages, Load More button and infinite scroll", 'team-section'),
	],
});


export const demoInfo = {
	// allInOneLabel: 'See All Demos',
	// allInOneLink: 'https://apb.bplugins.com/all-demos-in-one-place/',
	demos: [
		{
			icon: teamMembersIcon,
			title: __("Team Section", 'team-section'),
			children: [
				{
					icon: '',
					title: __('Default', 'team-section'),
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/team-section-default/'
				},
				{
					icon: '',
					title: __('Theme-1', 'team-section'),
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-1/'
				},
				{
					icon: '',
					title: __('Theme-2', 'team-section'),
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-2/'
				},

				{
					icon: '',
					title: __('Theme-3', 'team-section'),
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-3/'
				},
				{
					icon: '',
					title: __('Theme-4', 'team-section'),
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-4-2/'
				},
				{
					icon: '',
					title: __('Theme-5 (Pro)', 'team-section'),
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-5-2/'
				},
				{
					icon: '',
					title: __('Theme-6 (Pro)', 'team-section'),
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-6-2/'
				},


				{
					icon: '',
					title: __('Theme-7 (Pro)', 'team-section'),
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-7-2/'
				},
				{
					icon: '',
					title: __('Theme-8 (Pro)', 'team-section'),
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-8-2/'
				},
				{
					icon: '',
					title: __('Theme-9 (Pro)', 'team-section'),
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-9/'
				},

				{
					icon: '',
					title: __('Theme-10 (Pro)', 'team-section'),
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-10/'
				},

				{
					icon: '',
					title: __('Theme-11 (Pro)', 'team-section'),
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-11/'
				},
			]
		},

		{
			icon: orbitTeamIcon,
			title: __("Orbit Team (Pro)", 'team-section'),
			type: "iframe",
			category: "basic",
			description: __("Clean and minimal default layout design.", 'team-section'),
			url: "https://bblockswp.com/demo/team-section-orbit-team/",

		},

		{
			icon: teamCardFlipIcon,
			title: __("Team Card Flip (Pro)", 'team-section'),
			type: "iframe",
			category: "basic",
			description: __("Clean and minimal default layout design.", 'team-section'),
			url: "https://bblockswp.com/demo/team-section-team-card-flip/",

		},

		{
			icon: teamSectionHoverEffectIcon,
			title: __("Team Section With Hover Effect (Pro)", 'team-section'),
			type: "iframe",
			category: "basic",
			description: __("Clean and minimal default layout design.", 'team-section'),
			url: "https://bblockswp.com/demo/team-section-hover-effect/",

		},

		{
			icon: teamCardGlassEffectIcon,
			title: __("Team Card Glass Effect (Pro)", 'team-section'),
			type: "iframe",
			category: "basic",
			description: __("Clean and minimal default layout design.", 'team-section'),
			url: "https://bblockswp.com/demo/team-card-glass-effect/",

		},

		{
			icon: teamProfileIcon,
			title: __("Team Profile (Pro)", 'team-section'),
			type: "iframe",
			category: "basic",
			description: __("Clean and minimal default layout design.", 'team-section'),
			url: "https://bblockswp.com/demo/team-section-team-profile/",

		},

		{
			icon: interactiveTeamProfilesIcon,
			title: __("Interactive Team Profiles (Pro)", 'team-section'),
			type: "iframe",
			category: "basic",
			description: __("Clean and minimal default layout design.", 'team-section'),
			url: "https://bblockswp.com/demo/team-section-interactive-team-profiles/",

		},

		{
			icon: ourTeamCardsIcon,
			title: __("Our Teams (Pro)", 'team-section'),
			type: "iframe",
			category: "basic",
			description: __("Clean and minimal default layout design.", 'team-section'),
			url: "https://bblockswp.com/demo/team-section-our-teams/",

		},
		{
			icon: <svg xmlns='http://www.w3.org/2000/svg' width={ 24 } height={ 24 } viewBox='0 0 24 24' fill='#4527a4' aria-hidden='true' focusable='false'>
				<circle cx='12' cy='7.5' r='3.5' />
				<path d='M5.5 19.5c0-3.59 2.91-6.5 6.5-6.5s6.5 2.91 6.5 6.5c0 .55-.45 1-1 1h-11c-.55 0-1-.45-1-1z' />
				<circle cx='5.25' cy='9.25' r='2.5' opacity='0.6' />
				<circle cx='18.75' cy='9.25' r='2.5' opacity='0.6' />
				<path d='M1 17.75c0-2.62 1.9-4.75 4.25-4.75.97 0 1.86.36 2.57.97A8.04 8.04 0 0 0 4.06 18.75H2c-.55 0-1-.45-1-1z' opacity='0.6' />
				<path d='M23 17.75c0-2.62-1.9-4.75-4.25-4.75-.97 0-1.86.36-2.57.97a8.04 8.04 0 0 1 3.76 4.78H22c.55 0 1-.45 1-1z' opacity='0.6' />
			</svg>,
			title: __("Team Builder", 'team-section'),
			type: "iframe",
			category: "basic",
			description: __("Build team sections with 43 ready-made themes and member popups.", 'team-section'),
			url: "https://bblockswp.com/demo/team-section-team-builder/",
		}


	]
}


export const pricingInfo = {
	pluginId: 21587,
	planId: 36015,
	licenses: [1, 3, null],
	button: {
		label: __("Buy Now ➜", 'team-section'),
	},
	featured: {
		selected: 3, // choose from licenses item
	},
};