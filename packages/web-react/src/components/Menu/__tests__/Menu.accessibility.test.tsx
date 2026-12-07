import React from 'react';
import { accessibilityOpenTest, accessibilityTest } from '@local/tests';
import { Item } from '../../Item';
import Menu from '../Menu';
import MenuList from '../MenuList';
import MenuPopover from '../MenuPopover';
import MenuTrigger from '../MenuTrigger';
import { type SpiritMenuProps } from '../types';

jest.mock('../../../hooks/useIcon');

describe('Menu accessibility', () => {
  const MenuTest = (props: Partial<SpiritMenuProps>) => (
    <Menu id="menu" onToggle={() => {}} isOpen={false} {...props}>
      <MenuTrigger>Actions</MenuTrigger>
      <MenuPopover>
        <MenuList aria-label="Options">
          <Item>Edit</Item>
          <Item isDisabled>Duplicate</Item>
        </MenuList>
      </MenuPopover>
    </Menu>
  );

  accessibilityTest(MenuTest, 'div');

  accessibilityOpenTest(MenuTest, 'div');
});
