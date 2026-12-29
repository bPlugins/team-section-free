import { escapeHTML } from "../../../../../../bpl-tools/utils/common";
import { cleanStyles, cssValue } from "../../utils/sanitize";
import {
	getBackgroundCSS,
	getBorderCSS,
	getColorsCSS,
	getMultiShadowCSS,
	getSeparatorCSS,
	getSpaceCSS,
	getTypoCSS,
} from "../../../../../../bpl-tools/utils/getCSS";

const Style = ({ attributes, id }) => {
	const {
		members = [],
		columnGap,
		rowGap,
		layout,
		textAlign,
		padding,
		photoWidth,
		photoMargin,
		nameTypo,
		nameMargin,
		titleTypo,
		titleMargin,
		sepMargin,
		bioTypo,
		bioMargin,
		socialSize,
		socialIconMargin,
	} = cleanStyles(attributes);

	const mainSl = `#${CSS.escape(id)}`;
	const membersSl = `${mainSl} .tsbTeamMembers`;
	const gMemberSl = `${membersSl} .tsbMember`;
	const gMemberDetailsSl = `${gMemberSl} .memberDetails`;
	const gMemberSocialSl = `${gMemberDetailsSl} .memberSocial`;

	return (
		<style
			dangerouslySetInnerHTML={{
				__html: escapeHTML(`
		${getTypoCSS("", nameTypo)?.googleFontLink}
		${getTypoCSS("", titleTypo)?.googleFontLink}
		${getTypoCSS("", bioTypo)?.googleFontLink}
		${getTypoCSS(`${gMemberDetailsSl} .memberName`, nameTypo)?.styles}
		${getTypoCSS(`${gMemberDetailsSl} .memberTitle`, titleTypo)?.styles}
		${getTypoCSS(`${gMemberDetailsSl} .memberBio`, bioTypo)?.styles}

		${membersSl}{
			grid-gap: ${cssValue(rowGap)} ${cssValue(columnGap)};
		}
		${gMemberSl}{
			text-align: ${cssValue(textAlign)};
			padding: ${getSpaceCSS(padding)};
		}
		${gMemberSl} .memberPhoto{
			width: ${cssValue(photoWidth)};
			margin: ${"horizontal" === layout ? "0 20px 0 0" : `${getSpaceCSS(photoMargin)}`};
		}
		${gMemberDetailsSl} .memberName{
			margin: ${getSpaceCSS(nameMargin)};
		}
		${gMemberDetailsSl} .memberTitle{
			margin: ${getSpaceCSS(titleMargin)};
		}
		${gMemberDetailsSl} .memberSeparator{
			margin: ${getSpaceCSS(sepMargin)};
		}
		${gMemberDetailsSl} .memberBio{
			margin: ${getSpaceCSS(bioMargin)};
		}
		${gMemberSocialSl} .icon,
		${gMemberSocialSl} .memberSocialAdd{
			margin: ${getSpaceCSS(socialIconMargin)};
		}
		${gMemberSocialSl} .icon i,
		${gMemberSocialSl} .memberSocialAdd i{
			font-size: ${cssValue(socialSize)};
			width: ${cssValue(socialSize)};
		}

		${members
					.map((member, index) => {
						const {
							background,
							border,
							shadow,
							photoBorder,
							nameColor,
							titleColor,
							separator,
							bioColor,
							socialIconColors,
						} = member;

						const memberSl = `${mainSl} #tsbMember-${index}`;
						const memberDetailsSl = `${memberSl} .memberDetails`;
						const memberSocialSl = `${memberDetailsSl} .memberSocial`;

						return `
				${memberSl}{
					${getBackgroundCSS(background)}
					${getBorderCSS(border)}
					box-shadow: ${getMultiShadowCSS(shadow?.shadow || shadow)};
				}
				${memberSl} .memberPhoto{
					${getBorderCSS(photoBorder)}
				}
				${memberDetailsSl} .memberName{
					color: ${cssValue(nameColor)};
				}
				${memberDetailsSl} .memberTitle{
					color: ${cssValue(titleColor)};
				}
				${memberSl} .memberSeparator{
					${getSeparatorCSS(separator)}
				}
				${memberDetailsSl} .memberBio{
					color: ${cssValue(bioColor)};
				}
				${memberSocialSl}{
					justify-content: ${"center" === textAlign
								? "center"
								: "right" === textAlign
									? "flex-end"
									: "flex-start"
							}
				}
				${memberSocialSl} li a{
					${getColorsCSS(socialIconColors)}
				}
				${memberSocialSl} li.isSelected{
					border: 2px solid ${cssValue(socialIconColors?.bg)};
				}
				${memberSocialSl} li.memberSocialAdd button i{
					color: ${cssValue(socialIconColors?.bg)};
				}
			`;
					})
					.join(" ")}
		`).replace(/\s+/g, " "),
			}}
		/>
	);
};
export default Style;
