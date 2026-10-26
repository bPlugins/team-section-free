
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
			thumbnail: `https://ps.w.org/team-section/assets/icon-128x128.png?rev=2694562`,
			//   proThumbnail: `https://bplugins.com/wp-content/themes/b-technologies/assets/images/products/parallax-section.png`,
			// video: "https://www.youtube.com/watch?v=milYZrqLJsE",
			// isYoutube: false,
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
		"7+ New Built-in Blocks",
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
			url: "https://bblockswp.com/demo/6019/",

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