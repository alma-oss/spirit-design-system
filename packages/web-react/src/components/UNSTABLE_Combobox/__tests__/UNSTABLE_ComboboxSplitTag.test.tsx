import { act, fireEvent, render, screen, within } from '@testing-library/react';
import React, { type ComponentProps, useState } from 'react';
import '@testing-library/jest-dom';
import { ClassNamePrefixProvider } from '../../../context';
import { type SelectionGridRowProps, useDisclosureState } from '../../../hooks';
import { type StyleProps } from '../../../types';
import { UNSTABLE_Combobox, UNSTABLE_ComboboxOption, UNSTABLE_ComboboxSplitTag } from '..';

const DISTANCES = ['+5 km', '+10 km'];

interface TestSplitTagRowProps {
  distance: string;
  item: { value: string; label: string };
  onDistanceChange: (next: string) => void;
  onRemove: () => void;
  popoverProps?: StyleProps;
  tagKeyboardProps?: SelectionGridRowProps;
}

const TestSplitTagRow = ({
  distance,
  item,
  onDistanceChange,
  onRemove,
  popoverProps,
  tagKeyboardProps,
}: TestSplitTagRowProps) => {
  const { isExpanded: isSelectOpen, toggle: onSelectToggle } = useDisclosureState({ defaultExpanded: false });

  return (
    <UNSTABLE_ComboboxSplitTag
      label={item.label}
      onRemove={onRemove}
      popoverProps={popoverProps}
      tagKeyboardProps={tagKeyboardProps}
      select={{
        value: distance,
        options: DISTANCES,
        isOpen: isSelectOpen,
        onToggle: onSelectToggle,
        onChange: onDistanceChange,
        'aria-label': `Select distance, selected ${distance}`,
        listboxLabel: 'Distance',
      }}
    />
  );
};

interface TestComboboxWithSplitTagsProps {
  comboboxPopoverProps?: StyleProps;
  isDisabled?: boolean;
  onSelectionChange?: (keys: string[]) => void;
  popoverProps?: StyleProps;
  selectedKeys?: string[];
  size?: ComponentProps<typeof UNSTABLE_Combobox>['size'];
  withKeyboardGrid?: boolean;
}

const TestComboboxWithSplitTags = ({
  comboboxPopoverProps,
  isDisabled = false,
  onSelectionChange,
  popoverProps,
  selectedKeys: selectedKeysProp = ['prague'],
  size,
  withKeyboardGrid = true,
}: TestComboboxWithSplitTagsProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedKeys, setSelectedKeys] = useState<string[]>(selectedKeysProp);
  const [distances, setDistances] = useState<Record<string, string>>({
    prague: '+5 km',
    brno: '+10 km',
  });

  const handleSelectionChange = (keys: string[]) => {
    setSelectedKeys(keys);
    onSelectionChange?.(keys);
  };

  return (
    <UNSTABLE_Combobox
      id="test-combobox-split-tag"
      label="Locations"
      isDisabled={isDisabled}
      isOpen={isOpen}
      popoverProps={comboboxPopoverProps}
      onToggle={() => setIsOpen((current) => !current)}
      selectedKeys={selectedKeys}
      onSelectionChange={handleSelectionChange}
      inputValue=""
      onInputChange={() => {}}
      size={size}
      renderTags={({ getKeyboardGridRowProps, removeTagAtIndex, selectedItems }) =>
        selectedItems.map((item, index) => (
          <TestSplitTagRow
            key={item.value}
            distance={distances[item.value] ?? '+5 km'}
            item={{ value: item.value, label: String(item.label) }}
            onDistanceChange={(next) => setDistances((current) => ({ ...current, [item.value]: next }))}
            onRemove={() => removeTagAtIndex(index)}
            popoverProps={popoverProps}
            tagKeyboardProps={withKeyboardGrid ? getKeyboardGridRowProps(index) : undefined}
          />
        ))
      }
    >
      <UNSTABLE_ComboboxOption value="prague" label="Praha">
        Praha
      </UNSTABLE_ComboboxOption>
      <UNSTABLE_ComboboxOption value="brno" label="Brno">
        Brno
      </UNSTABLE_ComboboxOption>
    </UNSTABLE_Combobox>
  );
};

describe('UNSTABLE_ComboboxSplitTag', () => {
  it('should apply the default theme to the nested select popover', () => {
    render(<TestComboboxWithSplitTags />);

    expect(screen.getByRole('dialog', { name: 'Distance', hidden: true })).toHaveClass('theme-light-default');
  });

  it('should fall back to the default popoverProps when no Combobox context provides them', () => {
    render(
      <UNSTABLE_ComboboxSplitTag
        label="Praha"
        onRemove={() => {}}
        select={{
          value: '+5 km',
          options: DISTANCES,
          isOpen: false,
          onToggle: () => {},
          onChange: () => {},
          listboxLabel: 'Distance',
        }}
      />,
    );

    expect(screen.getByRole('dialog', { name: 'Distance', hidden: true })).toHaveClass('theme-light-default');
  });

  it('should inherit popoverProps of the Combobox in the nested select popover', () => {
    render(<TestComboboxWithSplitTags comboboxPopoverProps={{ theme: 'theme-light-on-brand' }} />);

    expect(screen.getByRole('dialog', { name: 'Distance', hidden: true })).toHaveClass('theme-light-on-brand');
  });

  it('should prefer popoverProps of the split tag over popoverProps of the Combobox', () => {
    render(
      <TestComboboxWithSplitTags
        comboboxPopoverProps={{ theme: 'theme-light-on-brand' }}
        popoverProps={{ theme: 'theme-light-default' }}
      />,
    );

    const popover = screen.getByRole('dialog', { name: 'Distance', hidden: true });

    expect(popover).toHaveClass('theme-light-default');
    expect(popover).not.toHaveClass('theme-light-on-brand');
  });

  it('should apply popoverProps to the nested select popover', () => {
    render(<TestComboboxWithSplitTags popoverProps={{ theme: 'theme-light-on-brand' }} />);

    const popover = screen.getByRole('dialog', { name: 'Distance', hidden: true });

    expect(popover).toHaveClass('theme-light-on-brand');
    expect(popover).not.toHaveClass('theme-light-default');
  });

  it('should prefix display utility classes of the selection grid and tags', () => {
    const { container } = render(
      <ClassNamePrefixProvider value="test-prefix">
        <TestComboboxWithSplitTags />
        <UNSTABLE_Combobox
          id="test-combobox-default-tags-prefix"
          label="Cities"
          isOpen={false}
          onToggle={() => {}}
          selectedKeys={['prague']}
          onSelectionChange={() => {}}
          inputValue=""
          onInputChange={() => {}}
        >
          <UNSTABLE_ComboboxOption value="prague" label="Praha">
            Praha
          </UNSTABLE_ComboboxOption>
        </UNSTABLE_Combobox>
      </ClassNamePrefixProvider>,
    );

    const grids = screen.getAllByRole('grid');

    expect(grids).toHaveLength(2);

    grids.forEach((grid) => {
      expect(grid).toHaveClass('test-prefix-d-contents');
      expect(grid.querySelector('[aria-colindex="1"]')).toHaveClass('test-prefix-d-contents');
    });

    expect(container.querySelector('.d-contents')).not.toBeInTheDocument();
  });

  it('should use strings.splitTag as the default accessible names', () => {
    render(
      <UNSTABLE_Combobox
        id="test-combobox-split-tag-strings"
        label="Locations"
        isOpen={false}
        onToggle={() => {}}
        selectedKeys={['prague']}
        onSelectionChange={() => {}}
        inputValue=""
        onInputChange={() => {}}
        strings={{
          splitTag: {
            listboxAria: 'Distance options',
            selectAria: 'Pick distance, selected {selectedLabel}',
          },
        }}
        renderTags={() => (
          <UNSTABLE_ComboboxSplitTag
            label="Praha"
            onRemove={() => {}}
            select={{
              value: '+5 km',
              options: DISTANCES,
              isOpen: true,
              onToggle: () => {},
              onChange: () => {},
            }}
          />
        )}
      >
        <UNSTABLE_ComboboxOption value="prague" label="Praha">
          Praha
        </UNSTABLE_ComboboxOption>
      </UNSTABLE_Combobox>,
    );

    expect(screen.getByRole('button', { name: 'Pick distance, selected +5 km' })).toBeInTheDocument();
    expect(screen.getByRole('listbox', { name: 'Distance options' })).toBeInTheDocument();
  });

  it('should prefer per-tag select labels over strings.splitTag', () => {
    render(
      <UNSTABLE_Combobox
        id="test-combobox-split-tag-override"
        label="Locations"
        isOpen={false}
        onToggle={() => {}}
        selectedKeys={['prague']}
        onSelectionChange={() => {}}
        inputValue=""
        onInputChange={() => {}}
        strings={{
          splitTag: {
            listboxAria: 'Distance options',
            selectAria: 'Pick distance, selected {selectedLabel}',
          },
        }}
        renderTags={() => (
          <UNSTABLE_ComboboxSplitTag
            label="Praha"
            onRemove={() => {}}
            select={{
              value: '+5 km',
              options: DISTANCES,
              isOpen: true,
              onToggle: () => {},
              onChange: () => {},
              'aria-label': 'Custom trigger',
              listboxLabel: 'Custom list',
            }}
          />
        )}
      >
        <UNSTABLE_ComboboxOption value="prague" label="Praha">
          Praha
        </UNSTABLE_ComboboxOption>
      </UNSTABLE_Combobox>,
    );

    expect(screen.getByRole('button', { name: 'Custom trigger' })).toBeInTheDocument();
    expect(screen.getByRole('listbox', { name: 'Custom list' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Pick distance, selected +5 km' })).not.toBeInTheDocument();
  });

  it('should render label and select segments for a selected item', () => {
    render(<TestComboboxWithSplitTags />);

    expect(screen.getByRole('row', { name: 'Praha, +5 km' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Select distance, selected +5 km' })).toBeInTheDocument();
  });

  it('should break long words in the label tag', () => {
    render(<TestComboboxWithSplitTags />);

    const row = screen.getByRole('row', { name: 'Praha, +5 km' });
    const labelTag = within(row).getByText('Praha').closest('.Tag');

    expect(labelTag).toHaveClass('text-hyphens-none', 'text-word-break-long-words');
  });

  it('should open the nested select on ArrowDown from the distance trigger', () => {
    render(<TestComboboxWithSplitTags />);

    const distanceTrigger = screen.getByRole('button', { name: 'Select distance, selected +5 km' });

    expect(distanceTrigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.focus(distanceTrigger);
    fireEvent.keyDown(distanceTrigger, { key: 'ArrowDown' });

    expect(distanceTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('listbox', { name: 'Distance' })).toBeInTheDocument();

    const selectedOption = screen.getByRole('option', { name: '+5 km' });
    const unselectedOption = screen.getByRole('option', { name: '+10 km' });

    expect(selectedOption).toBeInTheDocument();
    expect(unselectedOption).toBeInTheDocument();
    expect(selectedOption.querySelector('.Icon--selected')).toBeInTheDocument();
    expect(unselectedOption.querySelector('.Icon--selected')).not.toBeInTheDocument();
  });

  it.each([
    ['small', 'xsmall'],
    ['medium', 'small'],
    ['large', 'medium'],
  ] as const)('should map %s Combobox size to %s SplitTag and Item size', (comboboxSize, nestedSize) => {
    render(<TestComboboxWithSplitTags size={comboboxSize} />);

    const row = screen.getByRole('row', { name: 'Praha, +5 km' });
    const tags = row.querySelectorAll('.Tag');
    const controlButtons = row.querySelectorAll('.ControlButton');
    const distanceTrigger = screen.getByRole('button', { name: 'Select distance, selected +5 km' });

    expect(tags.length).toBeGreaterThanOrEqual(2);

    tags.forEach((tag) => {
      expect(tag).toHaveClass(`Tag--${nestedSize}`);
    });

    expect(controlButtons.length).toBeGreaterThanOrEqual(2);

    controlButtons.forEach((button) => {
      expect(button).toHaveClass('ControlButton--xsmall');
    });

    fireEvent.click(distanceTrigger);

    const selectedOption = screen.getByRole('option', { name: '+5 km' });

    expect(selectedOption).toHaveClass(`Item--${nestedSize}`);
    expect(selectedOption.querySelector('.Label')).toHaveClass(`Label--${nestedSize}`);
  });

  it('should keep the split tag row out of tab order when Combobox is disabled', () => {
    render(<TestComboboxWithSplitTags isDisabled />);

    const row = screen.getByRole('row', { name: 'Praha, +5 km' });
    const distanceTrigger = screen.getByRole('button', { name: 'Select distance, selected +5 km' });
    const removeButton = screen.getByRole('button', { name: 'Remove Praha' });

    expect(row).toHaveAttribute('tabindex', '-1');
    expect(removeButton).toBeDisabled();
    expect(distanceTrigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.focus(distanceTrigger);
    fireEvent.keyDown(distanceTrigger, { key: 'ArrowDown' });

    expect(distanceTrigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('should keep nested select and remove tabbable when tagKeyboardProps is omitted', () => {
    render(<TestComboboxWithSplitTags withKeyboardGrid={false} />);

    const distanceTrigger = screen.getByRole('button', { name: 'Select distance, selected +5 km' });
    const removeButton = screen.getByRole('button', { name: 'Remove Praha' });

    expect(distanceTrigger).toHaveAttribute('tabindex', '0');
    expect(removeButton).toHaveAttribute('tabindex', '0');
  });

  it('should move roving focus between split tag rows with arrow keys', () => {
    render(<TestComboboxWithSplitTags selectedKeys={['prague', 'brno']} />);

    const prague = screen.getByRole('row', { name: 'Praha, +5 km' });
    const brno = screen.getByRole('row', { name: 'Brno, +10 km' });

    act(() => {
      brno.focus();
    });
    act(() => {
      fireEvent.keyDown(brno, { key: 'ArrowLeft' });
    });

    expect(prague).toHaveFocus();

    act(() => {
      fireEvent.keyDown(prague, { key: 'ArrowRight' });
    });

    expect(brno).toHaveFocus();
  });

  it('should move focus between select and remove segments with ArrowRight and ArrowLeft', () => {
    render(<TestComboboxWithSplitTags />);

    const row = screen.getByRole('row', { name: 'Praha, +5 km' });
    const distanceTrigger = screen.getByRole('button', { name: 'Select distance, selected +5 km' });
    const removeButton = screen.getByRole('button', { name: 'Remove Praha' });

    act(() => {
      row.focus();
    });
    act(() => {
      distanceTrigger.focus();
    });
    act(() => {
      fireEvent.keyDown(distanceTrigger, { key: 'ArrowRight' });
    });

    expect(removeButton).toHaveFocus();

    act(() => {
      fireEvent.keyDown(removeButton, { key: 'ArrowLeft' });
    });

    expect(distanceTrigger).toHaveFocus();
  });

  it('should remove a split tag with Delete', () => {
    const onSelectionChange = jest.fn();

    render(<TestComboboxWithSplitTags selectedKeys={['prague', 'brno']} onSelectionChange={onSelectionChange} />);

    const prague = screen.getByRole('row', { name: 'Praha, +5 km' });
    const input = screen.getByRole('combobox');

    act(() => {
      prague.focus();
    });
    act(() => {
      fireEvent.keyDown(prague, { key: 'Delete' });
    });

    expect(onSelectionChange).toHaveBeenCalledWith(['brno']);
    expect(input).toHaveFocus();
    expect(screen.queryByRole('row', { name: 'Praha, +5 km' })).not.toBeInTheDocument();
  });

  it('should remove a split tag with Backspace', () => {
    const onSelectionChange = jest.fn();

    render(<TestComboboxWithSplitTags selectedKeys={['prague', 'brno']} onSelectionChange={onSelectionChange} />);

    const brno = screen.getByRole('row', { name: 'Brno, +10 km' });
    const input = screen.getByRole('combobox');

    act(() => {
      brno.focus();
    });
    act(() => {
      fireEvent.keyDown(brno, { key: 'Backspace' });
    });

    expect(onSelectionChange).toHaveBeenCalledWith(['prague']);
    expect(input).toHaveFocus();
    expect(screen.queryByRole('row', { name: 'Brno, +10 km' })).not.toBeInTheDocument();
  });
});
