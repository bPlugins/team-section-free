import { __, sprintf } from '@wordpress/i18n';

import blocks from "./blocks";
import { interactiveTeamProfilesIcon ,orbitTeamIcon,teamCardFlipIcon,teamMembersIcon,teamSectionHoverEffectIcon,teamCardGlassEffectIcon,teamProfileIcon,ourTeamsIcon} from "../../utils/options";

const slug = 'team-section';

export const dashboardInfo = (info) => {
	const { version,  licenseActiveNonce, action, nonce, adminUrl, deleteDataOnUninstall, uninstallNonce } = info;



	return {
		name: `Team Section Block `,
		displayName: `Team Section Block  – Showcase Team Members with Layout Options`,
		description:
			"This block plugin makes the displays fully customizable, so you can create unique team showcases for your site. This is the best WordPress team plugin that displays in a fantastic way of your team members on your site. It is 100% responsive and mobile-friendly, which guarantees the best views across all devices.",
		slug,
		version,
		allBlocks: blocks,

		displayOurPlugins: true,
		media: {
			logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`,
			banner: `https://ps.w.org/${slug}/assets/banner-772x250.png`,
			thumbnail: `https://ps.w.org/team-section/assets/icon.svg?rev=3623373`,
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
		licenseActiveNonce,
		action,
		nonce,
		adminUrl,
		deleteDataOnUninstall,
		uninstallNonce,
		startButton: {
			label: "Start Now",
			url: `wp-admin/post-new.php?post_type=page&title=Team Section Block&content=<!-- wp:tsb/team /-->&nonce=${nonce}`,
		},
	};
}

// Sale page (the "Black Friday" submenu). Dates, discount and coupon come from PHP (TSB\Deal).
export const dealPageInfo = (info) => {
	const { version, endTime = 0, discount = 0, upTo = 0, coupon = '', dashboardUrl = '' } = info;
	const { media, freemius } = dashboardInfo({ version });
	const utm = 'utm_source=admin&utm_medium=deal-page&utm_campaign=bfcm2026';

	const endDate = new Date(endTime).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

	return {
		name: 'Team Section',
		version,
		media,
		freemius,
		deal: {
			endTime,
			discount,
			upTo,
			coupon,
			label: __('Black Friday · Cyber Monday', 'team-section'),
			licenses: [1, 3, null],
			featured: 'unlimited',
			cycles: ['lifetime'],
			hero: {
				description: __('You are on the free version. Upgrade at our lowest price of the year and unlock ready-made templates, advanced typography and colors, and hover effects for your team members.', 'team-section')
			},
			spotlight: {
				licenses: 1,
				cycle: 'lifetime',
				items: [
					{ title: __('11+ Ready-Made Templates', 'team-section'), description: __('Responsive team layouts, ready to drop in', 'team-section') },
					{ title: __('Member Photo & Text Styling', 'team-section'), description: __('Style each member\'s photo, name, title and bio', 'team-section') },
					{ title: __('Advanced Typography & Colors', 'team-section'), description: __('Full font and color control for every text', 'team-section') },
					{ title: __('Photo Size, Filter & Hover Effects', 'team-section'), description: __('Resize photos, add filters and hover effects', 'team-section') },
					{ title: __('Custom Social Icon Styling', 'team-section'), description: __('Restyle social icons to match your brand', 'team-section') },
					{ title: __('Hover Effects & Animations', 'team-section'), description: __('Smooth interactive effects on member cards', 'team-section') }
				]
			},
			pricingUrl: `https://bplugins.com/products/team-section/pricing/?${utm}`,
			supportUrl: 'https://bplugins.com/support/',
			dashboardUrl,
			terms: sprintf(
				/* translators: %s: Last day of the sale. */
				__('Sale ends %s. Prices are in USD.', 'team-section'),
				endDate
			)
		}
	};
};

export const welcomeInfo = (adminUrl = "") => ({
	// Hero card keyword chips
	keywords: ["Team Grid", "Shortcode", "11+ Themes","7+ Blocks"],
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
						body: "Choose a team layout or one of the <strong>11+ ready-made themes</strong>.",
					},
					{
						num: 3,
						title: "7+ New Built-in Blocks Added",
						body: "Unlock 7+ new built-in blocks to create engaging and professional layouts with ease.",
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

	// Changelogs — each list item starts with <strong>Type:</strong> for badges
	changelogs: [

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
			list: ["<strong>New:</strong> 7+ New Built-in Blocks Added"],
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
		"Universal Shortcodes – Works with all page builders",
		"Includes 11+ ready-to-use templates",
		"Multiple Team Layouts – Modern and creative designs",
		"Fully Responsive – Looks great on all devices",
		"Member Styling – Customize photo, name, title, and bio",
		"Typography & Color Controls – Full text and color customization",
		"Photo Effects – Size, filter, and hover effects",
		"Social Icons – Add and style social media links",
		"Element Visibility – Show or hide any member content",
		"Hover Effects & Animations – Smooth interactive effects",
		"Layout Controls – Width, alignment, spacing options",
		"Theme-Specific Features – Shapes, serials, stats, and more",
		"Beginner Friendly – No coding required",
		"7+ New Built-in Blocks – Orbit Team, Interactive Team Profiles, Our Team Cards, Team Card Flip, Team Card Glass Effect, Team Profile, Team Section With Hover Effect",
		"Team Builder: 21+ Pro Themes – Grid 9–12, Circle 5–6, Horizontal 6–9, Flip 4–6, List 5–7, Grid Slider, Grid Filter Single, Grid Filter with vCard, Grid Panel Slide, Group Filter",
		"Team Builder: Carousel View – Autoplay, loop, speed, arrows and dots",
		"Team Builder: Filter View – Group tabs, search, dropdown filters and Ajax filter",
		"Team Builder: Query Controls – Number of members, order by, include and exclude groups",
		"Team Builder: Pagination – Numbered pages, Load More button and infinite scroll",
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
					title: 'Theme-5 ',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-5-2/'
				},
				{
					icon: '',
					title: 'Theme-6',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-6-2/'
				},


				{
					icon: '',
					title: 'Theme-7',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-7-2/'
				},
				{
					icon: '',
					title: 'Theme-8',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-8-2/'
				},
				{
					icon: '',
					title: 'Theme-9',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-9/'
				},

				{
					icon: '',
					title: 'Theme-10',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-10/'
				},

				{
					icon: '',
					title: 'Theme-11',
					description: '',
					category: '',
					type: 'iframe',
					url: 'https://bblockswp.com/demo/theme-11/'
				},
			]
		},

		{
			icon: orbitTeamIcon,
			title: "Orbit Team",
			type: "iframe",
			category: "basic",
			description: "Clean and minimal default layout design.",
			url: "https://bblockswp.com/demo/team-section-orbit-team/",

		},

		{
			icon: teamCardFlipIcon,
			title: "Team Card Flip",
			type: "iframe",
			category: "basic",
			description: "Clean and minimal default layout design.",
			url: "https://bblockswp.com/demo/team-section-team-card-flip/",

		},

		{
			icon: teamSectionHoverEffectIcon,
			title: "Team Section With Hover Effect",
			type: "iframe",
			category: "basic",
			description: "Clean and minimal default layout design.",
			url: "https://bblockswp.com/demo/team-section-hover-effect/",

		},

		{
			icon: teamCardGlassEffectIcon,
			title: "Team Card Glass Effect",
			type: "iframe",
			category: "basic",
			description: "Clean and minimal default layout design.",
			url: "https://bblockswp.com/demo/team-card-glass-effect/",

		},

		{
			icon: teamProfileIcon,
			title: "Team Profile",
			type: "iframe",
			category: "basic",
			description: "Clean and minimal default layout design.",
			url: "https://bblockswp.com/demo/team-section-team-profile/",

		},

		{
			icon: interactiveTeamProfilesIcon,
			title: "Interactive Team Profiles",
			type: "iframe",
			category: "basic",
			description: "Clean and minimal default layout design.",
			url: "https://bblockswp.com/demo/team-section-interactive-team-profiles/",

		},

		{
			icon: ourTeamsIcon,
			title: "Our Teams",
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
	logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`,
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