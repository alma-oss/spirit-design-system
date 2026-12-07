import React, { useState } from 'react';
import { ControlButton } from '../../ControlButton';
import { Icon } from '../../Icon';
import { Item } from '../../Item';
import { VisuallyHidden } from '../../VisuallyHidden';
import Menu from '../Menu';
import MenuList from '../MenuList';
import MenuPopover from '../MenuPopover';
import MenuTrigger from '../MenuTrigger';

const MenuDefault = () => {
  const [isOpen, setIsOpen] = useState(false);
  const onToggle = () => setIsOpen(!isOpen);

  return (
    <Menu id="menu-default" isOpen={isOpen} onToggle={onToggle}>
      <MenuTrigger elementType={ControlButton} isSymmetrical>
        <VisuallyHidden>Show actions</VisuallyHidden>
        <Icon name="more" />
      </MenuTrigger>
      <MenuPopover>
        <MenuList aria-label="Actions">
          <Item startSlot={<Icon name="edit" />}>Edit</Item>
          <Item startSlot={<Icon name="download" />}>Download</Item>
          <Item startSlot={<Icon name="link" />} isDisabled>
            Copy link
          </Item>
          <Item startSlot={<Icon name="visibility-off" />}>Hide</Item>
        </MenuList>
      </MenuPopover>
    </Menu>
  );
};

export default MenuDefault;
