import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Welcome from '../../../../bpl-tools/Admin/Welcome';
import Demos from '../../../../bpl-tools/Admin/Demos';
// The Base components take the product data as a prop: the bundled copy (utils/product-21587.json) is used,
// so the Pricing and Feature Comparison pages make no request to api.bplugins.com.
import PricingBase from '../../../../bpl-tools/Admin/Pricing/Base';
import FeatureCompareBase from '../../../../bpl-tools/Admin/FeatureCompare/Base';

import BlocksList from './BlocksList';
import Settings from './Settings';
import GoogleFontsNote from './GoogleFontsNote';
import Layout from './Layout';
import { demoInfo, pricingInfo, welcomeInfo } from '../utils/data';
import product from '../utils/product-21587.json';
import useBlocksSettings from '../utils/hook';

// Not the bpl-tools text, which also promises future updates.
const compareBanner = { description: __('Upgrade to Pro and get every feature and priority support — backed by a 14 days money-back guarantee.', 'team-section') };

const App = (props) => {
	const {   adminUrl, action, nonce } = props;
	const { data, internalStatus, saveToBackend } = useBlocksSettings(action, nonce);
	const [googleFonts, setGoogleFonts] = useState(true === props.googleFonts);
	// The note goes away once a choice is made here or on the Settings page.
	const [hasFontsNote, setHasFontsNote] = useState(true === props.googleFontsNote);
	const chooseGoogleFonts = enabled => {
		setGoogleFonts(enabled);
		setHasFontsNote(false);
	};

	return <Router>
		<Routes>
			<Route path='/' element={<Layout {...props} note={hasFontsNote && <GoogleFontsNote nonce={props.googleFontsNonce} onEnable={() => chooseGoogleFonts(true)} />} />}>
				<Route index element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />
				<Route path='welcome' element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

				{/* Block toggle management — wired to the tsbGetBlocks AJAX option */}
				<Route path='blocks' element={<BlocksList
					{...props}
					disabledBlocks={data}
					status={internalStatus}
					onChange={saveToBackend} />
				} />

				<Route path='demos' element={<Demos demoInfo={demoInfo} {...props} />} />

				{ <Route path='pricing' element={<PricingBase pricingInfo={pricingInfo} options={{}} {...props} product={product} />} />}

				{<Route path='feature-comparison' element={<FeatureCompareBase plans={['free', 'pro']} {...props} product={product} ctaBanner={compareBanner} />} />}

				<Route path='settings' element={<Settings googleFonts={googleFonts} setGoogleFonts={chooseGoogleFonts} googleFontsNonce={props.googleFontsNonce} />} />

				<Route path='*' element={<Navigate to='/welcome' replace />} />
			</Route>
		</Routes>
	</Router>
}
export default App;
