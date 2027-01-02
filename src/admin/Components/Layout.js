import { __ } from '@wordpress/i18n';
import { Outlet, Link, useLocation } from 'react-router-dom';

import Header from '../../../../bpl-tools/Admin/Header/Free';

const navigation = [
	{ name: __('Welcome', 'team-section'), href: '/welcome' },
	{ name: __('Blocks', 'team-section'), href: '/blocks' },
	{ name: __('Demos', 'team-section'), href: '/demos' },
	{ name: __('Pricing', 'team-section'), href: '/pricing' },
	{ name: __('Feature Comparison', 'team-section'), href: '/feature-comparison' },
	{ name: __('Settings', 'team-section'), href: '/settings' },
];

const Layout = (props) => {

	const location = useLocation();

	return <div className='bPlDashboard'>
		<Header {...props}>
			<nav className='bPlDashboardNav'>
				{navigation?.map((item, index) => <Link
						key={index}
						to={item.href}
						className={`navLink ${location.pathname === item.href ? 'active' : ''}`}
					>
						{item.name}
					</Link>)}
			</nav>
		</Header>

		<main className='bPlDashboardMain'>
			{props.note}
			<Outlet />
		</main>
	</div>
}
export default Layout;