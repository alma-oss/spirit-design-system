import { Markdown } from '@storybook/addon-docs/blocks';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { Button, Icon, Item } from '../..';
import { AlignmentXExtended, AlignmentYExtended, Placements } from '../../../constants';
import { DropdownFullWidthModes } from '../../../types';
import ReadMe from '../README.md?raw';
import { type SpiritMenuProps } from '../types';
import { Menu, MenuList, MenuPopover, MenuTrigger } from '..';

const meta: Meta<typeof Menu> = {
  title: 'Components/Menu',
  component: Menu,
  parameters: {
    docs: {
      page: () => <Markdown>{ReadMe}</Markdown>,
    },
    layout: 'centered',
  },
  argTypes: {
    alignmentX: {
      control: 'select',
      options: [undefined, ...Object.values(AlignmentXExtended)],
      table: {
        defaultValue: { summary: undefined },
      },
    },
    alignmentY: {
      control: 'select',
      options: [undefined, ...Object.values(AlignmentYExtended)],
      table: {
        defaultValue: { summary: undefined },
      },
    },
    children: {
      control: false,
    },
    enableAutoClose: {
      control: 'boolean',
      table: {
        defaultValue: { summary: 'true' },
      },
    },
    fullWidthMode: {
      control: 'select',
      options: [...Object.values(DropdownFullWidthModes), undefined],
      table: {
        defaultValue: { summary: 'undefined' },
      },
    },
    id: {
      control: 'text',
    },
    isOpen: {
      control: 'boolean',
    },
    placement: {
      control: 'select',
      options: Object.values(Placements),
      table: {
        defaultValue: { summary: Placements.BOTTOM_START },
      },
    },
  },
  args: {
    alignmentX: undefined,
    alignmentY: undefined,
    id: 'menu-example',
    placement: Placements.BOTTOM_START,
  },
};

export default meta;
type Story = StoryObj<typeof Menu>;

const MenuWithHooks = (args: SpiritMenuProps) => {
  const { isOpen } = args;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const onMenuToggle = () => setIsMenuOpen(!isMenuOpen);

  return (
    <Menu {...args} isOpen={isOpen || isMenuOpen} onToggle={onMenuToggle}>
      <MenuTrigger elementType={Button}>Actions</MenuTrigger>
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

export const MenuPlayground: Story = {
  name: 'Menu',
  render: (args) => <MenuWithHooks {...args} />,
};
