import { __ } from '@wordpress/i18n';
import { createBlock, getBlockType } from '@wordpress/blocks';
import { useBlockProps } from '@wordpress/block-editor';
import { useDispatch, useSelect } from '@wordpress/data';
import { useEffect } from '@wordpress/element';

import { teamSectionTemplates } from '../../utils/options';

const Edit = ({ clientId }) => {
  const blockProps = useBlockProps();
  const { removeBlock, replaceBlock } = useDispatch("core/block-editor");
  // The Widgets screen and the Customizer have no core/editor store.
  const postType = useSelect((select) => select("core/editor")?.getCurrentPostType?.(), []);

  useEffect(() => {
    if (postType && postType !== "tsb") {
      removeBlock(clientId);
    }
  }, [postType, clientId]);

  if (postType !== "tsb") {
    return null;
  }

  const disabledBlocks = window?.TSB_BLOCK_DATA?.disabledBlocks || [];
  // className matches the folder name of each block, which is what the dashboard saves.
  const choices = teamSectionTemplates.filter(({ block, className }) => !disabledBlocks.includes(className) && getBlockType(block));

  return (
    <div {...blockProps}>
      <div className="tsb-block-selector">
        <h2 className="title">{__("Choose a Team Section Block", "team-section")}</h2>

        <div className="buttons">
          {choices.map((item) => (
            <button
              key={item.block}
              className={`button ${item.className}`}
              onClick={() => replaceBlock(clientId, createBlock(item.block))}
            >
              <span className="icon">{item.icon}</span>
              <span className="text" title={item.name}>{item.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Edit;
