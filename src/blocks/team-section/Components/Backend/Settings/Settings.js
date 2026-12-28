import { __ } from "@wordpress/i18n";
import { withSelect } from "@wordpress/data";
import {
  InspectorControls,
  AlignmentToolbar,
  BlockControls,
} from "@wordpress/block-editor";
import {
  TabPanel,
  //   __experimentalUnitControl as UnitControl,
  Dashicon,
  ToolbarGroup,
  ToolbarButton,
} from "@wordpress/components";


import { BBlocksAds } from "../../../../../../../bpl-tools/Components";

import { primaryColor } from "../../../../../../../bpl-tools/utils/data";


import { generalStyleTabs, toolTipPresets } from "../../../utils/options";
import BlockPreview from "./panel/BlockPreview";
import ProCard from "../../../../../components/ProCard";
import General from "../General/General";
import Style from "../Style/Style";

const Settings = ({
  attributes,
  setAttributes,
  setActiveIndex,
  updateMember,
  activeIndex,
  device,
}) => {
  const {
    members = [],
    theme,
    textAlign,
    padding,
    nameTypo,
    titleTypo,
  } = attributes;
 
  const addMember = () => {
    const {
      background = { color: "#0000" },
      border = { radius: "3px" },
      shadow = {},
      photoBorder = { radius: "50%" },
      nameColor = "#333",
      titleColor = "#333",
      separator = {
        width: "20%",
        height: "3px",
        style: "solid",
        color: "#777",
      },
      bioColor = "#333",
      socialIconColors = { color: "#fff", bg: primaryColor },
    } = members[0] || {};

    setAttributes({
      members: [
        ...members,
        {
          background,
          border,
          shadow,
          photo: { id: null, url: "", alt: "", title: "" },
          photoBorder,
          name: "John Smith",
          nameColor,
          title: "Manager",
          titleColor,
          separator,
          bio: "I am a self-motivated and self-taught professional who likes to solve problems.",
          bioColor,
          social: [
            {
              link: "#",
              icon: { class: "fab fa-facebook-f", fontSize: 22, color: "#fff" },
            },
            {
              link: "#",
              icon: { class: "fab fa-twitter", fontSize: 22, color: "#fff" },
            },
            {
              link: "#",
              icon: {
                class: "fab fa-linkedin-in",
                fontSize: 22,
                color: "#fff",
              },
            },
          ],
          socialIconColors,
        },
      ],
    });
    setActiveIndex(members.length);
  };



  return (
    <>
      <InspectorControls>
        <div className="bPlInspectorInfo">
          <BBlocksAds />
        </div>

        <TabPanel
          className="bPlTabPanel"
          activeClass="activeTab"
          tabs={generalStyleTabs}
        >
          {(tab) => (
            <>
              {"general" === tab.name && (
                <General
                  attributes={attributes}
                  setAttributes={setAttributes}
                  updateMember={updateMember}
                  activeIndex={activeIndex}
                  setActiveIndex={setActiveIndex}
                  device={device}
                
                />
              )}

              {"style" === tab.name && (
                <Style
                  attributes={attributes}
                  setAttributes={setAttributes}
                  updateMember={updateMember}
                  activeIndex={activeIndex}
                  setActiveIndex={setActiveIndex}
                  device={device}
                  
                />
              )}
            </>
          )}
        </TabPanel>

        <ProCard text={__("Seven more themes with their own settings, and seven more team blocks.", "team-section")} />
      </InspectorControls>

      <BlockControls>
        <ToolbarGroup className="bPlToolbar">
          <ToolbarButton
            label={__("Add New Member", "team-section")}
            onClick={addMember}
          >
            <Dashicon icon="plus" />
          </ToolbarButton>
        </ToolbarGroup>

        <AlignmentToolbar
          value={textAlign}
          onChange={(val) => setAttributes({ textAlign: val })}
        />
        <BlockPreview
          options={toolTipPresets}
          
          value={theme}
          onChange={(val) => {
            setAttributes({ theme: val });
            "default" === val &&
              setAttributes({
                padding: { ...padding, vertical: "50px", horizontal: "20px" },
                photoWidth: "170px",
                nameTypo: { ...nameTypo, fontSize: 20, textTransform: "none" },
                titleTypo: {
                  ...titleTypo,
                  fontSize: 16,
                  textTransform: "none",
                },
                isSep: true,
                isBio: true,
                socialSize: "22px",
                columns: {
                  desktop: 3,
                  tablet: 2,
                  mobile: 1,
                },
                rowGap: "30px",
                columnGap: "30px",
              });
            "theme1" === val &&
              setAttributes({
                padding: { ...padding, vertical: "50px", horizontal: "20px" },
                photoWidth: "190px",
                nameTypo: { ...nameTypo, fontSize: 20, textTransform: "none" },
                titleTypo: {
                  ...titleTypo,
                  fontSize: 14,
                  textTransform: "uppercase",
                },
                isSep: true,
                isBio: true,
                socialSize: "22px",
                columns: {
                  desktop: 3,
                  tablet: 2,
                  mobile: 1,
                },
                rowGap: "30px",
                columnGap: "30px",
              });
            "theme2" === val &&
              setAttributes({
                padding: { ...padding, vertical: "50px", horizontal: "20px" },
                photoWidth: "190px",
                nameTypo: { ...nameTypo, fontSize: 20, textTransform: "none" },
                titleTypo: {
                  ...titleTypo,
                  fontSize: 14,
                  textTransform: "uppercase",
                },
                isSep: true,
                isBio: false,
                socialSize: "22px",
                columns: {
                  desktop: 3,
                  tablet: 2,
                  mobile: 1,
                },
                rowGap: "30px",
                columnGap: "30px",
              });
            "theme3" === val &&
              setAttributes({
                padding: { ...padding, vertical: "50px", horizontal: "20px" },
                photoWidth: "170px",
                nameTypo: { ...nameTypo, fontSize: 24, textTransform: "none" },
                titleTypo: {
                  ...titleTypo,
                  fontSize: 18,
                  textTransform: "none",
                },
                isSep: false,
                isBio: false,
                socialSize: "28px",
                columns: {
                  desktop: 3,
                  tablet: 2,
                  mobile: 1,
                },
                rowGap: "30px",
                columnGap: "30px",
              });
            "theme4" === val &&
              setAttributes({
                padding: { ...padding, vertical: "15px", horizontal: "15px" },
                photoWidth: "100%",
                nameTypo: {
                  ...nameTypo,
                  fontSize: 20,
                  textTransform: "uppercase",
                },
                titleTypo: {
                  ...titleTypo,
                  fontSize: 15,
                  textTransform: "none",
                },
                isSep: false,
                isBio: false,
                socialSize: "22px",
                columns: {
                  desktop: 3,
                  tablet: 2,
                  mobile: 1,
                },
                rowGap: "30px",
                columnGap: "30px",
              });
          
          }}
        />
      </BlockControls>
     
    </>
  );
};
export default withSelect((select) => {
  // The Widgets screen and the Customizer have no core/editor store.
  return {
    device: select("core/editor")?.getDeviceType?.()?.toLowerCase() || "desktop",
  };
})(Settings);
