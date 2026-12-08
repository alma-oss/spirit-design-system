import { Markdown } from '@storybook/addon-docs/blocks';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { type SpiritCollapseProps } from '../../../types';
import { Button } from '../../Button';
import { Link } from '../../Link';
import ReadMe from '../README.md?raw';
import { Collapse, useCollapse } from '..';
import content from './content';

const meta: Meta<typeof Collapse> = {
  title: 'Components/Collapse',
  component: Collapse,
  parameters: {
    docs: {
      page: () => <Markdown>{ReadMe}</Markdown>,
    },
  },
  argTypes: {
    collapsibleToBreakpoint: {
      control: 'select',
      options: ['mobile', 'tablet', 'desktop', undefined],
      table: {
        defaultValue: { summary: undefined },
      },
    },
    elementType: {
      control: 'text',
      table: {
        defaultValue: { summary: 'div' },
      },
    },
    id: {
      control: 'text',
    },
    isOpenOnPrint: {
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    isOpen: {
      control: 'boolean',
    },
    transitionDuration: {
      control: 'number',
      table: {
        defaultValue: { summary: '250' },
      },
    },
  },
  args: {
    elementType: 'div',
    id: 'collapse-example',
    isOpen: false,
    transitionDuration: 250,
  },
};

export default meta;
type Story = StoryObj<typeof Collapse>;

const CollapseWithHooks = ({ id, ...args }: SpiritCollapseProps) => {
  const { isOpen, ariaProps } = useCollapse(true, { id });

  return (
    <div>
      <Button {...ariaProps.trigger}>Collapse Trigger ({isOpen ? 'Open' : 'Closed'})</Button>
      <Collapse {...args} {...ariaProps.panel} isOpen={isOpen}>
        {content}
      </Collapse>
    </div>
  );
};

export const Playground: Story = {
  name: 'Collapse',
  render: (args) => <CollapseWithHooks {...args} />,
};

const OpenOnPrintDemo = () => {
  const { isOpen, ariaProps } = useCollapse(false, { id: 'collapse-open-on-print-story' });

  return (
    <p>
      Quis orci molestie, condimentum metus a lorem lorem fringilla sem lobortis libero rhoncus nullam, purus sapien
      aenean sed id tortor. Molestie quam, lectus quis ac nec suspendisse consectetur finibus a accumsan, bibendum dolor
      sit amet congue rhoncus erat.{' '}
      {!isOpen ? (
        <Link elementType="button" type="button" UNSAFE_className="d-print-none" {...ariaProps.trigger}>
          … more
        </Link>
      ) : (
        ' '
      )}
      <Collapse {...ariaProps.panel} elementType="span" isOpen={isOpen} isOpenOnPrint>
        Commodo metus a lorem, a aliquet vestibulum rutrum pharetra sapien sed, ullamcorper quis odio dolor ut aliquam.
        Rutrum suspendisse, fermentum tellus metus a lorem cursus volutpat proin bibendum.
      </Collapse>
    </p>
  );
};

export const OpenOnPrint: Story = {
  name: 'Open on Print',
  render: () => <OpenOnPrintDemo />,
};
