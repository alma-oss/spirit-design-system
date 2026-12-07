import { Markdown } from '@storybook/addon-docs/blocks';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { Button, Icon, Item } from '../..';
import ReadMe from '../README.md?raw';
import { Menu, MenuList, MenuPopover, MenuTrigger } from '..';

const meta: Meta<typeof MenuPopover> = {
  title: 'Components/Menu',
  component: MenuPopover,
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
};

export default meta;
type Story = StoryObj<typeof MenuPopover>;

export const MenuPopoverPlayground: Story = {
  name: 'MenuPopover',
  render: (args) => (
    <Menu id="menu-popover-example" isOpen onToggle={() => {}}>
      <MenuTrigger elementType={Button}>Actions</MenuTrigger>
      <MenuPopover {...args}>
        <MenuList aria-label="Actions">
          <Item startSlot={<Icon name="edit" />}>Edit</Item>
          <Item startSlot={<Icon name="download" />}>Download</Item>
        </MenuList>
      </MenuPopover>
    </Menu>
  ),
};
