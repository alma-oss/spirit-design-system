import { Markdown } from '@storybook/addon-docs/blocks';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useMemo, useState } from 'react';
import { ContextualHelp } from '../..';
import { FillVariants, Sizes, ValidationStates } from '../../../constants';
import { useToggle } from '../../../hooks';
import {
  COMBOBOX_LANGUAGE_OPTIONS,
  COMBOBOX_LANGUAGE_OPTION_KEYS,
  filterComboboxLanguageOptions,
  renderComboboxLanguageItems,
} from '../demo/ComboboxLanguageItems';
import ComboboxLocations from '../demo/ComboboxLocations';
import ReadMe from '../README.md?raw';
import { UNSTABLE_Combobox } from '..';

const PLAYGROUND_COMBOBOX_ID = 'story-combobox-playground';

type ComboboxStoryArgs = React.ComponentProps<typeof UNSTABLE_Combobox> & {
  showContextualHelp?: boolean;
  showSplitTag?: boolean;
};

const meta = {
  title: 'Experimental/UNSTABLE_Combobox',
  component: UNSTABLE_Combobox,
  parameters: {
    docs: {
      page: () => <Markdown>{ReadMe}</Markdown>,
    },
    controls: { exclude: ['children', 'hasValidationIcon', 'contextualHelp', 'startSlot', 'endSlot'] },
  },
  argTypes: {
    showContextualHelp: {
      control: 'boolean',
      description: 'Shows `ContextualHelp` next to the label.',
      table: { defaultValue: { summary: 'false' } },
    },
    showSplitTag: {
      control: 'boolean',
      description: 'Renders the Locations composition with `UNSTABLE_ComboboxSplitTag`.',
      table: { defaultValue: { summary: 'false' } },
    },
    hasValidationIcon: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    helperText: { control: 'text' },
    id: { control: 'text' },
    isDisabled: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    isLabelHidden: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    isLoading: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    isRequired: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    label: { control: 'text' },
    popoverProps: {
      control: 'object',
      description: 'Props for the `DropdownPopover`. Split-tag select popovers inherit them.',
    },
    size: {
      control: 'select',
      options: [...Object.values(Sizes), undefined],
      table: { defaultValue: { summary: Sizes.MEDIUM } },
    },
    validationState: {
      control: 'select',
      options: [...Object.values(ValidationStates), undefined],
      table: { defaultValue: { summary: 'undefined' } },
    },
    validationText: {
      control: 'object',
      description:
        'The validation text. Only visible if validationState is set. Use a string `"foo"` for single validation text or an array for multiple validation texts `["foo", "bar"]`.',
    },
    variant: {
      control: 'select',
      options: [...Object.values(FillVariants), undefined],
      table: { defaultValue: { summary: FillVariants.FILL } },
    },
    strings: { control: 'object' },
  },
  args: {
    showContextualHelp: false,
    showSplitTag: false,
    id: PLAYGROUND_COMBOBOX_ID,
    label: 'Languages',
    helperText: 'You can select multiple languages.',
    isDisabled: false,
    isLoading: false,
    isRequired: false,
    size: Sizes.MEDIUM,
    validationState: undefined,
    validationText: 'Validation message',
    variant: FillVariants.FILL,
  },
} as Meta<ComboboxStoryArgs>;

export default meta;
type Story = StoryObj<ComboboxStoryArgs>;

const PlaygroundRender = (args: ComboboxStoryArgs) => {
  const { showContextualHelp, showSplitTag, ...comboboxArgs } = args;
  const [isOpen, onToggle] = useToggle(false);
  const [selectedKeys, setSelectedKeys] = useState<string[]>(['cs']);
  const [inputValue, setInputValue] = useState('');

  const filteredOptions = useMemo(
    () => filterComboboxLanguageOptions(inputValue, COMBOBOX_LANGUAGE_OPTIONS),
    [inputValue],
  );

  if (showSplitTag) {
    return (
      <ComboboxLocations
        defaultSelectedKeys={['prague']}
        id={comboboxArgs.id}
        popoverProps={comboboxArgs.popoverProps}
      />
    );
  }

  return (
    <UNSTABLE_Combobox
      {...comboboxArgs}
      {...(showContextualHelp && {
        contextualHelp: (
          <ContextualHelp label={`More information about ${comboboxArgs.label}`}>
            Choose all languages you can use.
          </ContextualHelp>
        ),
      })}
      isOpen={isOpen}
      onToggle={onToggle}
      selectedKeys={selectedKeys}
      onSelectionChange={setSelectedKeys}
      inputValue={inputValue}
      onInputChange={setInputValue}
      optionKeys={COMBOBOX_LANGUAGE_OPTION_KEYS}
      hasEmptyState={filteredOptions.length === 0}
    >
      {renderComboboxLanguageItems(filteredOptions)}
    </UNSTABLE_Combobox>
  );
};

export const Playground: Story = {
  name: 'UNSTABLE_Combobox',
  render: (args: ComboboxStoryArgs) => <PlaygroundRender {...args} />,
};
