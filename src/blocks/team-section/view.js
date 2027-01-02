	import { createRoot } from 'react-dom';

	import './style.scss';
	import Style from './Components/Common/Style';
	import { sanitizeURL } from "../../../../bpl-tools/utils/common"
	import { sanitizeClass, sanitizeText } from './utils/sanitize';
	import { applyGoogleFonts } from '../../utils/googleFonts';

	// "fab fa-facebook-f" -> "Facebook": the name of a link that shows only an icon.
	const iconName = iconClass => {
		const name = sanitizeClass(iconClass)?.split(' ').find(c => /^fa-/.test(c) && !/^fa-(solid|regular|brands|fw|lg|[\dx]+)$/.test(c));
		const text = name?.slice(3).replace(/-(f|in|square|alt)$/, '').replace(/-/g, ' ');

		return text ? text[0].toUpperCase() + text.slice(1) : undefined;
	};
	const list = value => Array.isArray(value) ? value : [];

	const init = () => {
		applyGoogleFonts();

		const teamEls = document.querySelectorAll('.wp-block-tsb-team');
		teamEls.forEach(teamEl => {
			let attributes;
			try {
				attributes = JSON.parse(teamEl.dataset.attributes);
			} catch (e) {
				// One block with broken data must not stop the others on the page.
				return;
			}

			if (!attributes || 'object' !== typeof attributes) {
				return;
			}
			

			// An empty entry would stop this block and every block after it.
			const members = list(attributes.members);
			const styles = { ...attributes, members: members.map(m => m ?? {}) };
			const { columns, layout, isLinkNewTab, isTitle, isSep, isBio, isSocial, theme } = attributes;
			const { desktop, tablet, mobile } = columns || {};

	
		
			createRoot(teamEl).render(<>
				<Style attributes={styles} id={teamEl.id} />

				
				{
					["default", "theme1", "theme2", "theme3", "theme4"].includes(theme) && <div className={`tsbTeamMembers tsbk-members ${layout || 'vertical'} columns-${desktop} columns-tablet-${tablet} columns-mobile-${mobile}`}>
						{members.map((item, index) => {
							if (null === item || undefined === item) {
								return null;
							}

							const { photo, name, title, bio, social, shownFormats } = item;
							const html = (key, text) => ({ __html: sanitizeText(text, list(shownFormats).includes(key)) });


							return <div key={index} className='tsbMember tsbk-member' id={`tsbMember-${index}`}>
								{photo?.url && <img className='memberPhoto tsbk-member-photo' src={photo.url} alt={photo?.alt} />}

								<div className='memberDetails tsbk-member-details'>
									{name && <h4 className='memberName tsbk-member-name' dangerouslySetInnerHTML={html('name', name)} />}
									{isTitle && title && <p className='memberTitle tsbk-member-title' dangerouslySetInnerHTML={html('title', title)} />}
									{isSep && <span className='memberSeparator tsbk-member-separator' />}
									{isBio && bio && <p className='memberBio tsbk-member-bio' dangerouslySetInnerHTML={html('bio', bio)} />}

									{isSocial && <ul className='memberSocial tsbk-member-social'>
										{list(social).map((socialItem, socialIndex) => {
											const { link, icon } = socialItem ?? {};
											const safeUrl = sanitizeURL(link) || "#"

											return <li key={socialIndex} className={`icon icon-${index}-${socialIndex}`}>
												<a href={safeUrl} target={isLinkNewTab ? '_blank' : '_self'} rel="noreferrer" aria-label={iconName(icon?.class)}>
													<i className={sanitizeClass(icon?.class)} />
												</a>
											</li>;
										})}
									</ul>}
								</div>
							</div>;
						})}
					</div>
				}

				



			</>);

			teamEl?.removeAttribute('data-attributes');
		});
	};

	// A speed plugin may run this file only after the page is ready.
	if ('loading' === document.readyState) {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
