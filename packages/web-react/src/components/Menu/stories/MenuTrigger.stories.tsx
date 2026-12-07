import { Markdown } from '@storybook/addon-docs/blocks';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { Button, ControlButton, Icon, Item, VisuallyHidden } from '../..';
import ReadMe from '../README.md?raw';
import { MenuList, MenuPopover, MenuTrigger, UncontrolledMenu } from '..';

const meta: Meta<typeof MenuTrigger> = {
  title: 'Components/Menu',
  component: MenuTrigger,
  parameters: {
    docs: {
      page: () => <Markdown>{ReadMe}</Markdown>,
    },
    layout: 'centered',
  },
  argTypes: {
    children: {
      control: 'text',
    },
    elementType: {
      control: 'text',
      table: {
        defaultValue: { summary: 'button' },
      },
    },
  },
  args: {
    children: 'Actions',
  },
};

export default meta;
type Story = StoryObj<typeof MenuTrigger>;

const MenuWithTrigger = ({ children, ...args }: React.ComponentProps<typeof MenuTrigger>) => (
  <UncontrolledMenu id="menu-trigger-example">
    <MenuTrigger {...args}>{children}</MenuTrigger>
    <MenuPopover>
      <MenuList aria-label="Actions">
        <Item startSlot={<Icon name="edit" />}>Edit</Item>
        <Item startSlot={<Icon name="download" />}>Download</Item>
      </MenuList>
    </MenuPopover>
  </UncontrolledMenu>
);

export const MenuTriggerPlayground: Story = {
  name: 'MenuTrigger',
  render: (args) => <MenuWithTrigger {...args} elementType={Button} />,
};

export const MenuTriggerAsIconButton: Story = {
  name: 'MenuTrigger as an icon button',
  render: (args) => (
    <MenuWithTrigger {...args} elementType={ControlButton} isSymmetrical>
      <VisuallyHidden>Show actions</VisuallyHidden>
      <Icon name="more" />
    </MenuWithTrigger>
  ),
};
