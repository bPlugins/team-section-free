import { __ } from "@wordpress/i18n";

import {
  PanelBody,
  PanelRow,
  RangeControl,
  ToggleControl,
  __experimentalUnitControl as UnitControl,
  Dashicon,
  Button,
  SelectControl,
} from "@wordpress/components";

import {
  Label,
  Background,
  ColorControl,
  Device,
  BtnGroup,
  ColorsControl,
  HelpPanel,
  InlineDetailMediaUpload,
  ShadowControl,
  SeparatorControl,
} from "../../../../../../../bpl-tools/Components";
import {
  BorderControl,
  ChangeImageData,
} from "../../../../../../../bpl-tools/Components/Deprecated";
import { gearIcon } from "../../../../../../../bpl-tools/utils/icons";
import {
  pxUnit,
  perUnit,
  emUnit,
} from "../../../../../../../bpl-tools/utils/options";
import { primaryColor } from "../../../../../../../bpl-tools/utils/data";

import { themes, layouts } from "../../../utils/options";
import AdvertiseCard from "../../../../../../../bpl-tools/ProControls/AdvertiseCard";

 
const General = ({
  attributes,
  setAttributes,
  updateMember,
  activeIndex,
  setActiveIndex,
  device,
}) => {
  const {
    members = [],
    columns,
    columnGap,
    rowGap,
    layout,
    theme,
    isLinkNewTab,
    padding,
    nameTypo,
    isTitle,
    titleTypo,
    isSep,
    isBio,
    isSocial,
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
          paddingTop: "0px",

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

  const duplicateMember = (e) => {
    e.preventDefault();

    setAttributes({
      members: [
        ...members.slice(0, activeIndex),
        { ...members[activeIndex] },
        ...members.slice(activeIndex),
      ],
    });

    setActiveIndex(activeIndex + 1);
  };

  const removeMember = (e) => {
    e.preventDefault();

    setAttributes({
      members: [
        ...members.slice(0, activeIndex),
        ...members.slice(activeIndex + 1),
      ],
    });

    setActiveIndex(0 === activeIndex ? 0 : activeIndex - 1);
  };

  const {
    background = {},
    border = {},
    shadow = [],
    photo,
    photoBorder = {},
    nameColor = "",
    titleColor = "",
    separator = {},
    bioColor = "",
    socialIconColors = {},
  } = members[activeIndex] || {};
  return (
    <>
    <AdvertiseCard planLink="/wp-admin/edit.php?post_type=tsb&page=team-section-dashboard#/pricing"/>
      {["default", "theme1", "theme2", "theme3", "theme4"].includes(theme) && (
        <>
          <HelpPanel
            slug="team-section"
            docsLink="https://bblockswp.com/docs/team-block"
          />

          <PanelBody
            className="bPlPanelBody addRemoveItems editItem"
            title={__("Add or Remove Members", "team-section")}
          >
            {null !== activeIndex && (
              <>
                <h3 className="bplItemTitle">
                  {__(`Member ${activeIndex + 1}:`, "team-section")}
                </h3>

                <Background
                  label={__("Background:", "team-section")}
                  value={background}
                  onChange={(val) =>
                    updateMember(activeIndex, "background", val)
                  }
                />

                <BorderControl
                  label={__("Border:", "team-section")}
                  value={border}
                  onChange={(val) => updateMember(activeIndex, "border", val)}
                  defaults={{ radius: "3px" }}
                />

                <ShadowControl
                  label={__("Shadow:", "team-section")}
                  value={shadow?.shadow || shadow}
                  onChange={(val) => updateMember(activeIndex, "shadow", val)}
                />

                <Label>{__("Photo:", "team-section")}</Label>
                <InlineDetailMediaUpload
                  value={photo}
                  onChange={(val) => updateMember(activeIndex, "photo", val)}
                  placeholder={__("Enter Image URL", "team-section")}
                />

                <ChangeImageData
                  className="mt20"
                  value={photo}
                  onChange={(val) => updateMember(activeIndex, "photo", val)}
                />

                <BorderControl
                  label={__("Photo Border:", "team-section")}
                  value={photoBorder}
                  onChange={(val) =>
                    updateMember(activeIndex, "photoBorder", val)
                  }
                  defaults={{ radius: "50%" }}
                />

                <ColorControl
                  label={__("Name Color:", "team-section")}
                  value={nameColor}
                  onChange={(val) =>
                    updateMember(activeIndex, "nameColor", val)
                  }
                  defaultColor="#333"
                />

                <ColorControl
                  label={__("Designation/Title Color:", "team-section")}
                  value={titleColor}
                  onChange={(val) =>
                    updateMember(activeIndex, "titleColor", val)
                  }
                  defaultColor="#333"
                />

                <SeparatorControl
                  value={separator}
                  onChange={(val) =>
                    updateMember(activeIndex, "separator", val)
                  }
                  defaults={{
                    width: "20%",
                    height: "3px",
                    color: "#777",
                  }}
                />

                <ColorControl
                  label={__("Bio Color:", "team-section")}
                  value={bioColor}
                  onChange={(val) => updateMember(activeIndex, "bioColor", val)}
                  defaultColor="#333"
                />

                <ColorsControl
                  label={__("Social Icon Colors:", "team-section")}
                  value={socialIconColors}
                  onChange={(val) =>
                    updateMember(activeIndex, "socialIconColors", val)
                  }
                  defaults={{ color: "#fff", bg: primaryColor }}
                />

                <PanelRow className="itemAction mt20 mb15">
                  {1 < members?.length && (
                    <Button
                      className="removeItem"
                      label={__("Remove", "team-section")}
                      onClick={removeMember}
                    >
                      <Dashicon icon="no" />
                      {__("Remove", "team-section")}
                    </Button>
                  )}

                  <Button
                    className="duplicateItem"
                    label={__("Duplicate", "team-section")}
                    onClick={duplicateMember}
                  >
                    {gearIcon}
                    {__("Duplicate", "team-section")}
                  </Button>
                </PanelRow>
              </>
            )}

            <div className="addItem">
              <Button
                label={__("Add New Member", "team-section")}
                onClick={addMember}
              >
                <Dashicon icon="plus" />
                {__("Add New Member", "team-section")}
              </Button>
            </div>

    <AdvertiseCard planLink="/wp-admin/edit.php?post_type=tsb&page=team-section-dashboard#/pricing"/>

          </PanelBody>

          <PanelBody
            className="bPlPanelBody"
            title={__("Layout", "team-section")}
            initialOpen={false}
          >
            <PanelRow>
              <Label className="mb5">{__("Columns:", "team-section")}</Label>
              <Device />
            </PanelRow>
            <RangeControl
              value={columns[device]}
              onChange={(val) => {
                setAttributes({
                  columns: { ...columns, [device]: val },
                });
              }}
              min={1}
              max={6}
              step={1}
              beforeIcon="grid-view"
            />

            <UnitControl
              className="mt20"
              label={__("Column Gap:", "team-section")}
              labelPosition="left"
              value={columnGap}
              onChange={(val) => setAttributes({ columnGap: val })}
              units={[pxUnit(), perUnit(), emUnit()]}
            />

            <UnitControl
              className="mt20"
              label={__("Row Gap:", "team-section")}
              labelPosition="left"
              value={rowGap}
              onChange={(val) => setAttributes({ rowGap: val })}
              units={[pxUnit(), perUnit(), emUnit()]}
            />

            <PanelRow className="mt20">
              
              <Label className="">{__("Layout:", "team-section")}</Label>
              <BtnGroup
                value={layout}
                onChange={(val) => {
                  "vertical" === val &&
                    setAttributes({
                      layout: val,
                      columns: { ...columns, desktop: 3, tablet: 2 },
                      textAlign: "center",
                      padding: { ...padding, vertical: "50px" },
                    });
                  "horizontal" === val &&
                    setAttributes({
                      layout: val,
                      columns: { ...columns, desktop: 2, tablet: 1 },
                      textAlign: "left",
                      padding: { ...padding, vertical: "30px" },
                    });
                }}
                options={layouts}
                isIcon={true}
              />
            </PanelRow>
    <AdvertiseCard planLink="/wp-admin/edit.php?post_type=tsb&page=team-section-dashboard#/pricing"/>


            <PanelRow>
              <Label className="">{__("Theme:", "team-section")}</Label>
              <SelectControl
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
                        "desktop": 3,
                        "tablet": 2,
                        "mobile": 1
                      },
                      rowGap: "30px",
                      columnGap: "30px"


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
                        "desktop": 3,
                        "tablet": 2,
                        "mobile": 1
                      },
                      rowGap: "30px",
                      columnGap: "30px"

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
                        "desktop": 3,
                        "tablet": 2,
                        "mobile": 1
                      },
                      rowGap: "30px",
                      columnGap: "30px"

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
                        "desktop": 3,
                        "tablet": 2,
                        "mobile": 1
                      },
                      rowGap: "30px",
                      columnGap: "30px"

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
                        "desktop": 3,
                        "tablet": 2,
                        "mobile": 1
                      },
                      rowGap: "30px",
                      columnGap: "30px"

                    });
                
                }}
                options={themes}
              />
            </PanelRow>
          </PanelBody>

          <PanelBody
            className="bPlPanelBody"
            title={__("Elements", "team-section")}
            initialOpen={false}
          >

    <AdvertiseCard planLink="/wp-admin/edit.php?post_type=tsb&page=team-section-dashboard#/pricing"/>

            <ToggleControl
              label={__("Show Title", "team-section")}
              checked={isTitle}
              onChange={(val) => setAttributes({ isTitle: val })}
            />

            <ToggleControl
              className="mt10"
              label={__("Show Separator", "team-section")}
              checked={isSep}
              onChange={(val) => setAttributes({ isSep: val })}
            />

            <ToggleControl
              className="mt10"
              label={__("Show Bio", "team-section")}
              checked={isBio}
              onChange={(val) => setAttributes({ isBio: val })}
            />

            <ToggleControl
              className="mt10"
              label={__("Show Social", "team-section")}
              checked={isSocial}
              onChange={(val) => setAttributes({ isSocial: val })}
            />

            <ToggleControl
              className="mt10"
              label={__("Open Link in New Tab", "team-section")}
              checked={isLinkNewTab}
              onChange={(val) => setAttributes({ isLinkNewTab: val })}
            />
          </PanelBody>
        </>
      )}
    
    </>
  );
};

export default General;
