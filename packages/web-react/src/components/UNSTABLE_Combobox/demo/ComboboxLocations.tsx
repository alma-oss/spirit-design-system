'use client';

import React, { type ComponentProps, useMemo, useState } from 'react';
import { type SelectionGridRowProps, useDisclosureState } from '../../../hooks';
import type { ComboboxSelectedItem } from '../useComboboxItems';
import { UNSTABLE_Combobox, UNSTABLE_ComboboxSplitTag } from '..';
import {
  COMBOBOX_LOCATION_DISTANCES,
  COMBOBOX_LOCATION_OPTION_KEYS,
  type ComboboxLocationDistance,
  DEFAULT_LOCATION_DISTANCE,
  filterComboboxLocationOptions,
  renderComboboxLocationItems,
} from './ComboboxLocationItems';

interface ComboboxLocationSplitTagRowProps {
  distance: ComboboxLocationDistance;
  id: string;
  item: ComboboxSelectedItem;
  onDistanceChange: (nextDistance: ComboboxLocationDistance) => void;
  onRemove: () => void;
  popoverProps?: ComponentProps<typeof UNSTABLE_ComboboxSplitTag>['popoverProps'];
  tagKeyboardProps: SelectionGridRowProps;
}

const ComboboxLocationSplitTagRow = ({
  distance,
  id,
  item,
  onDistanceChange,
  onRemove,
  popoverProps,
  tagKeyboardProps,
}: ComboboxLocationSplitTagRowProps) => {
  const { isExpanded: isSelectOpen, toggle: onSelectToggle } = useDisclosureState({ defaultExpanded: false });

  return (
    <UNSTABLE_ComboboxSplitTag
      label={item.label}
      onRemove={onRemove}
      popoverProps={popoverProps}
      select={{
        id: `${id}-distance-${item.value}`,
        value: distance,
        options: [...COMBOBOX_LOCATION_DISTANCES],
        isOpen: isSelectOpen,
        onToggle: onSelectToggle,
        onChange: (nextDistance) => onDistanceChange(nextDistance as ComboboxLocationDistance),
        'aria-label': `Select distance, selected ${distance}`,
        listboxLabel: 'Distance',
      }}
      tagKeyboardProps={tagKeyboardProps}
    />
  );
};

interface ComboboxLocationsProps {
  defaultSelectedKeys?: string[];
  id?: string;
  labelProps?: ComponentProps<typeof UNSTABLE_Combobox>['labelProps'];
  popoverProps?: ComponentProps<typeof UNSTABLE_Combobox>['popoverProps'];
  splitTagPopoverProps?: ComponentProps<typeof UNSTABLE_ComboboxSplitTag>['popoverProps'];
}

const ComboboxLocations = ({
  defaultSelectedKeys = [],
  id = 'demo-combobox-locations',
  labelProps,
  popoverProps,
  splitTagPopoverProps,
}: ComboboxLocationsProps) => {
  const { isExpanded: isOpen, toggle: onToggle } = useDisclosureState({ defaultExpanded: false });
  const [selectedKeys, setSelectedKeys] = useState<string[]>(defaultSelectedKeys);
  const [inputValue, setInputValue] = useState('');
  const [distances, setDistances] = useState<Record<string, ComboboxLocationDistance>>({});

  const filteredOptions = useMemo(() => filterComboboxLocationOptions(inputValue), [inputValue]);

  const handleSelectionChange = (keys: string[]) => {
    setSelectedKeys(keys);
    setDistances((current) => {
      const next: Record<string, ComboboxLocationDistance> = {};

      keys.forEach((key) => {
        next[key] = current[key] ?? DEFAULT_LOCATION_DISTANCE;
      });

      return next;
    });
  };

  return (
    <UNSTABLE_Combobox
      hasEmptyState
      id={id}
      inputValue={inputValue}
      isOpen={isOpen}
      label="Locations"
      labelProps={labelProps}
      onInputChange={setInputValue}
      onSelectionChange={handleSelectionChange}
      onToggle={onToggle}
      popoverProps={popoverProps}
      optionKeys={COMBOBOX_LOCATION_OPTION_KEYS}
      selectedKeys={selectedKeys}
      renderTags={({ getKeyboardGridRowProps, removeTagAtIndex, selectedItems }) =>
        selectedItems.map((item, index) => {
          const distance = distances[item.value] ?? DEFAULT_LOCATION_DISTANCE;

          return (
            <ComboboxLocationSplitTagRow
              key={item.value}
              distance={distance}
              id={id}
              item={item}
              onDistanceChange={(nextDistance) => {
                setDistances((current) => ({
                  ...current,
                  [item.value]: nextDistance,
                }));
              }}
              onRemove={() => removeTagAtIndex(index)}
              popoverProps={splitTagPopoverProps}
              tagKeyboardProps={getKeyboardGridRowProps(index)}
            />
          );
        })
      }
    >
      {renderComboboxLocationItems(filteredOptions)}
    </UNSTABLE_Combobox>
  );
};

export default ComboboxLocations;
