import { __ } from "@wordpress/i18n";

import {
  PanelBody,
  PanelRow,
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";

import {
  Label,
  BtnGroup,
  Typography,
  
} from "../../../../../../../bpl-tools/Components";
import { SpaceControl } from "../../../../../../../bpl-tools/Components/Deprecated";
import {
  pxUnit,
  perUnit,
  emUnit,
} from "../../../../../../../bpl-tools/utils/options";

import { aligns } from "../../../utils/options";
import AdvertiseCard from "../../../../../../../bpl-tools/ProControls/AdvertiseCard";


const Style = ({
  attributes,
  setAttributes,

}) => {
  const {
    textAlign,
    padding,
    photoWidth,
    photoMargin,
    nameTypo,
    nameMargin,
    isTitle,
    titleTypo,
    titleMargin,
    isSep,
    sepMargin,
    isBio,
    bioTypo,
    bioMargin,
    isSocial,
    socialSize,
    socialIconMargin,
    theme = "default",
   
  } = attributes;
 

  return (
    <>
        <AdvertiseCard planLink="/wp-admin/edit.php?post_type=tsb&page=team-section-dashboard#/pricing"/>

      {["default", "theme1", "theme2", "theme3", "theme4"].includes(theme) && (
        <>
          <PanelBody
            className="bPlPanelBody"
            title={__("Member", "team-section")}
          >
            <PanelRow>
              <Label className="">{__("Text Align:", "team-section")}</Label>
              <BtnGroup
                value={textAlign}
                onChange={(val) => setAttributes({ textAlign: val })}
                options={aligns}
                isIcon={true}
              />
            </PanelRow>

            <SpaceControl
              className="mt20"
              label={__("Padding:", "team-section")}
              value={padding}
              onChange={(val) => setAttributes({ padding: val })}
              defaults={{ vertical: "50px", horizontal: "20px" }}
            />
          </PanelBody>

          <PanelBody
            className="bPlPanelBody"
            title={__("Member Photo", "team-section")}
            initialOpen={false}
          >
            <UnitControl
              label={__("Width:", "team-section")}
              labelPosition="left"
              value={photoWidth}
              onChange={(val) => setAttributes({ photoWidth: val })}
              units={[pxUnit(), perUnit(), emUnit()]}
            />

            <SpaceControl
              className="mt20"
              label={__("Margin:", "team-section")}
              value={photoMargin}
              onChange={(val) => setAttributes({ photoMargin: val })}
              defaults={{ side: 4, bottom: "20px" }}
            />
          </PanelBody>

          <PanelBody
            className="bPlPanelBody"
            title={__("Member Name", "team-section")}
            initialOpen={false}
          >
            <Typography
              value={nameTypo}
              onChange={(val) => setAttributes({ nameTypo: val })}
              defaults={{
                fontSize: { desktop: 20, tablet: 18, mobile: 16 },
                fontWeight: 600,
              }}
            />

            <SpaceControl
              className="mt20"
              label={__("Margin:", "team-section")}
              value={nameMargin}
              onChange={(val) => setAttributes({ nameMargin: val })}
              defaults={{ side: 4, bottom: "10px" }}
            />
          </PanelBody>

          {isTitle && (
            <PanelBody
              className="bPlPanelBody"
              title={__("Designation/Title", "team-section")}
              initialOpen={false}
            >
              <Typography
                value={titleTypo}
                onChange={(val) => setAttributes({ titleTypo: val })}
                defaults={{
                  fontSize: { desktop: 16, tablet: 16, mobile: 16 },
                }}
              />

              <SpaceControl
                className="mt20"
                label={__("Margin:", "team-section")}
                value={titleMargin}
                onChange={(val) => setAttributes({ titleMargin: val })}
                defaults={{ side: 4, bottom: "10px" }}
              />
            </PanelBody>
          )}

          {isSep && (
            <PanelBody
              className="bPlPanelBody"
              title={__("Separator", "team-section")}
              initialOpen={false}
            >
              <SpaceControl
                className="mt20"
                label={__("Margin:", "team-section")}
                value={sepMargin}
                onChange={(val) => setAttributes({ sepMargin: val })}
                defaults={{ side: 4, bottom: "15px" }}
              />
            </PanelBody>
          )}

          {isBio && (
            <PanelBody
              className="bPlPanelBody"
              title={__("Member Bio", "team-section")}
              initialOpen={false}
            >
              <Typography
                value={bioTypo}
                onChange={(val) => setAttributes({ bioTypo: val })}
                defaults={{
                  fontSize: { desktop: 15, tablet: 15, mobile: 15 },
                }}
              />

              <SpaceControl
                className="mt20"
                label={__("Margin:", "team-section")}
                value={bioMargin}
                onChange={(val) => setAttributes({ bioMargin: val })}
                defaults={{ side: 4, bottom: "15px" }}
              />
            </PanelBody>
          )}

          {isSocial && (
            <PanelBody
              className="bPlPanelBody"
              title={__("Member Social", "team-section")}
              initialOpen={false}
            >
              <UnitControl
                label={__("Icon Size:", "team-section")}
                labelPosition="left"
                value={socialSize}
                onChange={(val) => setAttributes({ socialSize: val })}
                units={[pxUnit(), perUnit(), emUnit()]}
              />

              <SpaceControl
                className="mt20"
                label={__("Icon Margin:", "team-section")}
                value={socialIconMargin}
                onChange={(val) => setAttributes({ socialIconMargin: val })}
                defaults={{ vertical: "10px", horizontal: "10px" }}
              />
            </PanelBody>
          )}
        </>
      )}


    </>
  );
};

export default Style;
