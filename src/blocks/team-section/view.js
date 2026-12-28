	import { createRoot } from 'react-dom';

	import './style.scss';
	import Style from './Components/Common/Style';
	import { sanitizeURL, sanitizeHTML } from "../../../../bpl-tools/utils/common"
	import { applyGoogleFonts } from '../../utils/googleFonts';

	document.addEventListener('DOMContentLoaded', () => {
		applyGoogleFonts(true);

		const teamEls = document.querySelectorAll('.wp-block-tsb-team');
		teamEls.forEach(teamEl => {
			const attributes = JSON.parse(teamEl.dataset.attributes);
			

			const { members = [], columns, layout, isLinkNewTab, isTitle, isSep, isBio, isSocial, theme } = attributes;
			const { desktop, tablet, mobile } = columns || {};

	
		
			createRoot(teamEl).render(<>
				<Style attributes={attributes} id={teamEl.id} />

				
				{
					["default", "theme1", "theme2", "theme3", "theme4"].includes(theme) && <div className={`tsbTeamMembers ${layout || 'vertical'} columns-${desktop} columns-tablet-${tablet} columns-mobile-${mobile}`}>
						{members.map((item, index) => {
							const { photo, name, title, bio, social = [] } = item;

							return <div key={index} className='tsbMember' id={`tsbMember-${index}`}>
								{photo?.url && <img className='memberPhoto' src={photo.url} alt={photo?.alt} />}

								<div className='memberDetails'>
									{name && <h4 className='memberName' dangerouslySetInnerHTML={{ __html: sanitizeHTML(name) }} />}
									{isTitle && title && <p className='memberTitle' dangerouslySetInnerHTML={{ __html: sanitizeHTML(title) }} />}
									{isSep && <span className='memberSeparator' />}
									{isBio && bio && <p className='memberBio' dangerouslySetInnerHTML={{ __html: sanitizeHTML(bio) }} />}

									{isSocial && <ul className='memberSocial'>
										{social?.map((socialItem, socialIndex) => {
											const { link, icon } = socialItem;
											const safeUrl = sanitizeURL(link) || "#"

											return <li key={socialIndex} className={`icon icon-${index}-${socialIndex}`}>
												<a href={safeUrl} target={isLinkNewTab ? '_blank' : '_self'} rel="noreferrer">
													<i className={icon?.class} />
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
	});