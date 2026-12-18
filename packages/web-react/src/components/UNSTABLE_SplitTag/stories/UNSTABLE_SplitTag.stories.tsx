import { Markdown } from '@storybook/addon-docs/blocks';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { EmotionColors, SizesExtended } from '../../../constants';
import { type SizeExtendedDictionaryType, type TagColor } from '../../../types';
import { TagColorsExtended } from '../../Tag';
import SplitTagLocationRadius from '../demo/SplitTagLocationRadius';
import ReadMe from '../README.md?raw';
import { UNSTABLE_SplitTag } from '..';

const meta: Meta<typeof UNSTABLE_SplitTag> = {
  title: 'Experimental/UNSTABLE_SplitTag',
  component: UNSTABLE_SplitTag,
  parameters: {
    docs: {
      page: () => <Markdown>{ReadMe}</Markdown>,
    },
    controls: { exclude: ['ElementTag', 'UNSAFE_className', 'UNSAFE_style', 'transferClassName'] },
  },
  argTypes: {
    color: {
      control: 'select',
      options: [...Object.values(TagColorsExtended), ...Object.values(EmotionColors), undefined],
      table: {
        defaultValue: { summary: TagColorsExtended.NEUTRAL },
      },
    },
    isDisabled: {
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    isSubtle: {
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    popoverProps: {
      control: 'object',
      table: {
        defaultValue: { summary: "{ theme: 'theme-light-default' }" },
      },
    },
    size: {
      control: 'select',
      options: [...Object.values(SizesExtended), undefined],
      table: {
        defaultValue: { summary: SizesExtended.MEDIUM },
      },
    },
  },
  args: {
    color: TagColorsExtended.NEUTRAL,
    isDisabled: false,
    isSubtle: false,
    size: SizesExtended.MEDIUM,
  },
};

export default meta;
type Story = StoryObj<typeof UNSTABLE_SplitTag>;

export const Playground: Story = {
  name: 'UNSTABLE_SplitTag',
  render: (args: React.ComponentProps<typeof UNSTABLE_SplitTag>) => (
    <SplitTagLocationRadius
      color={args.color as TagColor<void>}
      id="storybook-split-tag-location-radius"
      isDisabled={args.isDisabled}
      isSubtle={args.isSubtle}
      popoverProps={args.popoverProps}
      size={args.size as SizeExtendedDictionaryType}
    />
  ),
};
