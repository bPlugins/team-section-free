import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Welcome from '../../../../bpl-tools/Admin/Welcome';
import Blocks from '../../../../bpl-tools/Admin/Blocks';
import Demos from '../../../../bpl-tools/Admin/Demos';
import Pricing from '../../../../bpl-tools/Admin/Pricing';
import FeatureCompare from '../../../../bpl-tools/Admin/FeatureCompare';
import Activation from '../../../../bpl-tools/Admin/Activation';
import OurPlugins from '../../../../bpl-tools/Admin/OurPlugins';
import Settings from '../../../../bpl-tools/Admin/Settings';

import Layout from './Layout';
import { demoInfo, pricingInfo, welcomeInfo } from '../utils/data';
import useBlocksSettings from '../utils/hook';

const App = (props) => {
	const {   adminUrl, action, nonce } = props;
	const { data, internalStatus, saveToBackend } = useBlocksSettings(action, nonce);

	return <Router>
		<Routes>
			<Route path='/' element={<Layout {...props} />}>
				<Route index element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />
				<Route path='welcome' element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

				{/* Block toggle management — wired to the tsbGetBlocks AJAX option */}
				<Route path='blocks' element={<Blocks
					{...props}
					pageTitle='All Blocks'
					disabledBlocks={data}
					status={internalStatus}
					onChange={saveToBackend} />
				} />

				<Route path='demos' element={<Demos demoInfo={demoInfo} {...props} />} />

				{ <Route path='pricing' element={<Pricing pricingInfo={pricingInfo} options={{}} {...props} />} />}

				{<Route path='feature-comparison' element={<FeatureCompare plans={['free', 'pro']} {...props} />} />}

				

				<Route path='our-plugins' element={<OurPlugins {...props} />} />

				<Route path='settings' element={<Settings {...props} ajaxAction='tsbSaveUninstallOption' />} />

				<Route path='*' element={<Navigate to='/welcome' replace />} />
			</Route>
		</Routes>
	</Router>
}
export default App;
