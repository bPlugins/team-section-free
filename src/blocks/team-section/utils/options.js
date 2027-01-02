import { __ } from '@wordpress/i18n';

import { horizontalLineIcon, verticalLineIcon } from './icons';

export const themes = [
	{ label: __('Default', 'team-section'), value: 'default' },
	{ label: __('Theme 1', 'team-section'), value: 'theme1' },
	{ label: __('Theme 2', 'team-section'), value: 'theme2' },
	{ label: __('Theme 3', 'team-section'), value: 'theme3' },
	{ label: __('Theme 4', 'team-section'), value: 'theme4' }

];

export const layouts = [
	{ label: __('Vertical', 'team-section'), value: 'vertical', icon: verticalLineIcon },
	{ label: __('Horizontal', 'team-section'), value: 'horizontal', icon: horizontalLineIcon },
];

export const aligns = [
	{ label: __('Left', 'team-section'), value: 'left', icon: 'editor-alignleft' },
	{ label: __('Center', 'team-section'), value: 'center', icon: 'editor-aligncenter' },
	{ label: __('Right', 'team-section'), value: 'right', icon: 'editor-alignright' },
];

export const generalStyleTabs = [
	{ name: 'general', title: __('General', 'team-section') },
	{ name: 'style', title: __('Style', 'team-section') }
];



 export const toolTipPresets = [
    {
      label: __('Default', 'team-section'),
      value: "default",
    //   img: "https://templates.bplugins.com/wp-content/uploads/2025/09/clicktocopydefault.png",
      height: "auto",
      width: "160px",
    },
    {
      label: __('Theme-1', 'team-section'),
      value: "theme1",
    //   img: "https://templates.bplugins.com/wp-content/uploads/2025/09/clicktocopytheme1.png",
      height: "auto",
      width: "160px",
    },
    {
      label: __('Theme-2', 'team-section'),
      value: "theme2",
    //   img: "https://templates.bplugins.com/wp-content/uploads/2025/09/clicktocopytheme2.png",
      height: "auto",
      width: "160px",
    },
    {
      label: __('Theme-3', 'team-section'),
      value: "theme3",
    //   img: "https://templates.bplugins.com/wp-content/uploads/2025/09/clicktocopytheme3.png",
      height: "auto",
      width: "160px",
    },
    {
      label: __('Theme-4', 'team-section'),
      value: "theme4",
    //   img: "https://templates.bplugins.com/wp-content/uploads/2025/09/clicktocopytheme4.png",
      height: "auto",
      width: "160px",
    }
    
  ];