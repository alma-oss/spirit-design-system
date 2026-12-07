import { Markdown } from '@storybook/addon-docs/blocks';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { Button, Icon, Item } from '../..';
import ReadMe from '../README.md?raw';
import { MenuList, MenuPopover, MenuTrigger, UncontrolledMenu } from '..';

const meta: Meta<typeof MenuList> = {
  title: 'Components/Menu',
  component: MenuList,
  parameters: {
    docs: {
      page: () => <Markdown>{ReadMe}</Markdown>,
    },
    layout: 'centered',
  },
  argTypes: {
    children: {
      control: false,
    },
  },
  args: {
    'aria-label': 'Actions',
  },
};

export default meta;
type Story = StoryObj<typeof MenuList>;

export const MenuListPlayground: Story = {
  name: 'MenuList',
  render: (args) => (
    <UncontrolledMenu id="menu-list-example">
      <MenuTrigger elementType={Button}>Actions</MenuTrigger>
      <MenuPopover>
        <MenuList {...args}>
          <Item startSlot={<Icon name="edit" />}>Edit</Item>
          <Item startSlot={<Icon name="download" />}>Download</Item>
          <Item startSlot={<Icon name="link" />} isDisabled>
            Copy link
          </Item>
          <Item startSlot={<Icon name="visibility-off" />}>Hide</Item>
        </MenuList>
      </MenuPopover>
    </UncontrolledMenu>
  ),
};
