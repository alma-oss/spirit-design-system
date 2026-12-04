import React from 'react';
import { accessibilityOpenTest, accessibilityTest } from '@local/tests';
import { type SpiritDropdownProps } from '../../../types';
import { Dropdown, DropdownPopover, DropdownTrigger } from '../../Dropdown';
import { Item } from '../../Item';
import Menu from '../Menu';

jest.mock('../../../hooks/useIcon');

describe('Menu accessibility', () => {
  accessibilityTest(
    (props) => (
      <Menu {...props} aria-label="Options">
        <Item>Edit</Item>
        <Item isDisabled>Duplicate</Item>
        <Item elementType="a" href="#">
          Preview
        </Item>
      </Menu>
    ),
    '[role="menu"]',
  );

  describe('inside a Dropdown', () => {
    const DropdownMenuTest = (props: Partial<SpiritDropdownProps>) => (
      <Dropdown id="dropdown-menu" onToggle={() => {}} isOpen={false} {...props}>
        <DropdownTrigger>Actions</DropdownTrigger>
        <DropdownPopover>
          <Menu aria-label="Options">
            <Item>Edit</Item>
            <Item isDisabled>Duplicate</Item>
          </Menu>
        </DropdownPopover>
      </Dropdown>
    );

    accessibilityTest(DropdownMenuTest, 'div');

    accessibilityOpenTest(DropdownMenuTest, 'div');
  });
});
