import blocks from "./blocks";
import pluginIcon from "../images/icon-128x128.png";
import pluginThumbnail from "../images/icon.svg";
import { interactiveTeamProfilesIcon ,orbitTeamIcon,teamCardFlipIcon,teamMembersIcon,teamSectionHoverEffectIcon,teamCardGlassEffectIcon,teamProfileIcon,ourTeamsIcon} from "../../utils/options";

const slug = 'team-section';

export const dashboardInfo = (info) => {
	const { version, action, nonce, startNonce = '', adminUrl, googleFonts = false, googleFontsNote = false, googleFontsNonce = '' } = info;



	return {
		name: `Team Section Block `,
		displayName: `Team Section Block  – Showcase Team Members with Layout Options`,
		description:
			"This block plugin makes the displays fully customizable, so you can create unique team showcases for your site. This is the best WordPress team plugin that displays in a fantastic way of your team members on your site. It is 100% responsive and mobile-friendly, which guarantees the best views across all devices.",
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
			label: "Start Now",
			url: `${adminUrl}post-new.php?post_type=page&title=${encodeURIComponent('Team Section Block')}&content=${encodeURIComponent('<!-- wp:tsb/team /-->')}&nonce=${startNonce}`,
		},
	};
}

export const welcomeInfo = (adminUrl = "") => ({
	// Hero card keyword chips
	keywords: ["Team Grid", "Shortcode", "43+ Themes", "2 Blocks"],
	keywordsLabel: "Features",

	// Getting Started tabbed steps
	gettingStarted: {
		tabs: [
			{
				key: "gutenberg",
				label: "Gutenberg",
				steps: [
					{
						num: 1,
						title: "Add the Block",
						body: "Open the block editor. Click <strong>+</strong> or type <strong>/Team Section</strong>.",
						link: { url: `${adminUrl}post-new.php`, label: "Open Editor" },
					},
					{
						num: 2,
						title: "Pick a Layout",
						body: "Choose one of the five Team Section themes, or a theme of the Team Builder block.",
					},
					{
						num: 3,
						title: "Try Team Builder",
						body: "The <strong>Team Builder</strong> block has 43+ ready-made themes, and shows member details in a popup, side panel or drawer.",
					},
					{
						num: 4,
						title: "Add Team Members",
						body: "Add members and customize photo, name, title, bio, and social links.",
					},
					{
						num: 5,
						title: "Style & Publish",
						body: "Adjust colors, typography, spacing, and hover effects, then publish.",
					},
				],
			},
			{
				key: "shortcode",
				label: "Shortcode",
				steps: [
					{
						num: 1,
						title: "Create a Team Section",
						body: "Go to <strong>Team Section</strong> in your admin menu and click <strong>Add New</strong>.",
						link: { url: `${adminUrl}post-new.php?post_type=tsb`, label: "Add New" },
					},
					{
						num: 2,
						title: "Build & Publish",
						body: "Add your team members, configure the layout, and <strong>Publish</strong> the post.",
					},
					{
						num: 3,
						title: "Copy the Shortcode",
						body: "Go to <strong>Team Section -> All Items</strong> to find and copy the shortcode (e.g. <code>[tsb id=\"123\"]</code>).",
						link: { url: `${adminUrl}edit.php?post_type=tsb`, label: "All Items" },
					},
					{
						num: 4,
						title: "Paste & Display",
						body: "Paste the shortcode into any post, page, widget, or page builder layout.",
					},
				],
			},
			{
				key: "elementor",
				label: "Elementor",
				steps: [
					{
						num: 1,
						title: "Create a Team Section",
						body: "Go to <strong>Team Section -> Add New</strong> to build and publish a team section, then copy its shortcode.",
						link: { url: `${adminUrl}post-new.php?post_type=tsb`, label: "Add New" },
					},
					{
						num: 2,
						title: "Edit with Elementor",
						body: "Open any post or page in the <strong>Elementor</strong> editor.",
					},
					{
						num: 3,
						title: "Add Shortcode Widget",
						body: "Search for the <strong>Shortcode</strong> widget in the Elementor elements panel and drag it into your layout.",
					},
					{
						num: 4,
						title: "Paste Shortcode",
						body: "Paste your shortcode (e.g., <code>[tsb id=\"123\"]</code>) into the widget input field and save your changes.",
					},
				],
			},
			{
				key: "php",
				label: "PHP",
				steps: [
					{
						num: 1,
						title: "Get the ID",
						body: "Go to <strong>Team Section -> All Items</strong> and note the <strong>ID</strong> of the section you want to embed.",
						link: { url: `${adminUrl}edit.php?post_type=tsb`, label: "All Items" },
					},
					{
						num: 2,
						title: "Copy PHP Function",
						body: "Copy the WordPress <code>do_shortcode</code> function: <pre><code>&lt;?php echo do_shortcode('[tsb id=\"YOUR_ID\"]'); ?&gt;</code></pre>",
					},
					{
						num: 3,
						title: "Insert in Template",
						body: "Open your theme or template files (e.g., <code>single.php</code>, <code>page.php</code>) in an editor.",
					},
					{
						num: 4,
						title: "Replace ID & Save",
						body: "Paste the code into your PHP file and replace <code>YOUR_ID</code> with the actual ID of your team section.",
					},
				],
			},
		],
	},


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
				"<strong>New:</strong> 43+ ready-made themes across Grid, Circle, Horizontal, Flip, Table, List, Special and Sidebar layouts.",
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
				"<strong>New:</strong> 11+ ready-made themes.",
			],
		},
	],
	changelogsLimit: 6,
	changelogsReadMoreLabel: "View More Changelogs",

	// Pro upsell bullets (free users only)
	proFeatures: [
		"7 more blocks: Orbit Team, Interactive Team Profiles, Our Team Cards, Team Card Flip, Team Card Glass Effect, Team Profile, Team Section With Hover Effect",
		"Team Section: Themes 5 to 11, with their own settings such as shapes, serials and stats",
		"Team Builder: 21+ more themes: Grid 9–12, Circle 5–6, Horizontal 6–9, Flip 4–6, List 5–7, Grid Slider, Grid Filter Single, Grid Filter with vCard, Grid Panel Slide, Group Filter",
		"Team Builder: carousel view with autoplay, loop, speed, arrows and dots",
		"Team Builder: filter view with group tabs, search, dropdown filters and Ajax filter",
		"Team Builder: query controls for the number of members, order, and included or excluded groups",
		"Team Builder: numbered pages, Load More button and infinite scroll",
	],
});


export const demoInfo = {
	// allInOneLabel: 'See All Demos',
	// allInOneLink: 'https://apb.bplugins.com/all-demos-in-one-place/',
	demos: [
		{
			icon: teamMembersIcon,
			title: "Team Section",
			children: [
				{
					icon: '',
					title: 'Default',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/team-section-default/'
				},
				{
					icon: '',
					title: 'Theme-1',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-1/'
				},
				{
					icon: '',
					title: 'Theme-2',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-2/'
				},

				{
					icon: '',
					title: 'Theme-3',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-3/'
				},
				{
					icon: '',
					title: 'Theme-4',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-4-2/'
				},
				{
					icon: '',
					title: 'Theme-5 (Pro)',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-5-2/'
				},
				{
					icon: '',
					title: 'Theme-6 (Pro)',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-6-2/'
				},


				{
					icon: '',
					title: 'Theme-7 (Pro)',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-7-2/'
				},
				{
					icon: '',
					title: 'Theme-8 (Pro)',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-8-2/'
				},
				{
					icon: '',
					title: 'Theme-9 (Pro)',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-9/'
				},

				{
					icon: '',
					title: 'Theme-10 (Pro)',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-10/'
				},

				{
					icon: '',
					title: 'Theme-11 (Pro)',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-11/'
				},
			]
		},

		{
			icon: orbitTeamIcon,
			title: "Orbit Team (Pro)",
			type: "iframe",
			category: "basic",
			description: "Clean and minimal default layout design.",
			url: "https://bblockswp.com/demo/team-section-orbit-team/",

		},

		{
			icon: teamCardFlipIcon,
			title: "Team Card Flip (Pro)",
			type: "iframe",
			category: "basic",
			description: "Clean and minimal default layout design.",
			url: "https://bblockswp.com/demo/team-section-team-card-flip/",

		},

		{
			icon: teamSectionHoverEffectIcon,
			title: "Team Section With Hover Effect (Pro)",
			type: "iframe",
			category: "basic",
			description: "Clean and minimal default layout design.",
			url: "https://bblockswp.com/demo/team-section-hover-effect/",

		},

		{
			icon: teamCardGlassEffectIcon,
			title: "Team Card Glass Effect (Pro)",
			type: "iframe",
			category: "basic",
			description: "Clean and minimal default layout design.",
			url: "https://bblockswp.com/demo/team-card-glass-effect/",

		},

		{
			icon: teamProfileIcon,
			title: "Team Profile (Pro)",
			type: "iframe",
			category: "basic",
			description: "Clean and minimal default layout design.",
			url: "https://bblockswp.com/demo/team-section-team-profile/",

		},

		{
			icon: interactiveTeamProfilesIcon,
			title: "Interactive Team Profiles (Pro)",
			type: "iframe",
			category: "basic",
			description: "Clean and minimal default layout design.",
			url: "https://bblockswp.com/demo/team-section-interactive-team-profiles/",

		},

		{
			icon: ourTeamsIcon,
			title: "Our Teams (Pro)",
			type: "iframe",
			category: "basic",
			description: "Clean and minimal default layout design.",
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
			title: "Team Builder",
			type: "iframe",
			category: "basic",
			description: "Build team sections with 43+ ready-made themes and member popups.",
			url: "https://bblockswp.com/demo/team-section-team-builder/",
		}


	]
}


export const pricingInfo = {
	pluginId: 21587,
	planId: 36015,
	licenses: [1, 3, null],
	button: {
		label: "Buy Now ➜",
	},
	featured: {
		selected: 3, // choose from licenses item
	},
};