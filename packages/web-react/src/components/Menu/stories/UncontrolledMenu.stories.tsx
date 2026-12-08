import { Markdown } from '@storybook/addon-docs/blocks';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { Button, Icon, Item } from '../..';
import { AlignmentXExtended, AlignmentYExtended, Placements } from '../../../constants';
import { DropdownFullWidthModes } from '../../../types';
import ReadMe from '../README.md?raw';
import { MenuList, MenuPopover, MenuTrigger, UncontrolledMenu } from '..';

const meta: Meta<typeof UncontrolledMenu> = {
  title: 'Components/Menu',
  component: UncontrolledMenu,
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
    id: 'uncontrolled-menu-example',
    placement: Placements.BOTTOM_START,
  },
};

export default meta;
type Story = StoryObj<typeof UncontrolledMenu>;

export const UncontrolledMenuPlayground: Story = {
  name: 'UncontrolledMenu',
  render: (args) => (
    <UncontrolledMenu {...args}>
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
    </UncontrolledMenu>
  ),
};
