import React, { useCallback, useRef, useState } from 'react';
import { useToggle } from '../../../hooks';
import { type StyleProps } from '../../../types';
import { ControlButton } from '../../ControlButton';
import { Dropdown, DropdownPopover, DropdownTrigger } from '../../Dropdown';
import { Icon } from '../../Icon';
import { Item } from '../../Item';
import { Label } from '../../Label';
import { Stack } from '../../Stack';
import { Tag } from '../../Tag';
import { VisuallyHidden } from '../../VisuallyHidden';
import { UNSTABLE_SPLIT_TAG_CONTROL_BUTTON_SIZE_MAP } from '../constants';
import { type SpiritUnstableSplitTagProps } from '../types';
import UNSTABLE_SplitTag from '../UNSTABLE_SplitTag';
import { useSplitTagListboxKeyboard } from '../useSplitTagListboxKeyboard';
import { radiusOptions } from './constants';

export interface SplitTagLocationRadiusProps extends Pick<
  SpiritUnstableSplitTagProps,
  'color' | 'isDisabled' | 'isSubtle' | 'size' | 'textHyphens' | 'textWordBreak'
> {
  id?: string;
  label?: string;
  popoverTheme?: StyleProps['theme'];
}

const SplitTagLocationRadius = ({
  id = 'split-tag-location-radius',
  label = 'Prague',
  popoverTheme,
  size = 'medium',
  ...splitTagProps
}: SplitTagLocationRadiusProps) => {
  const [selectedRadius, setSelectedRadius] = useState(radiusOptions[0]);
  const [isDropdownOpen, toggleDropdown] = useToggle(false);
  const listboxRef = useRef<HTMLDivElement>(null);
  const getOptionId = useCallback(
    (radiusOption: string) => `${id}-option-${radiusOptions.indexOf(radiusOption)}`,
    [id],
  );
  const handleSelect = useCallback(
    (radiusOption: string) => {
      setSelectedRadius(radiusOption);

      if (isDropdownOpen) {
        toggleDropdown();
      }
    },
    [isDropdownOpen, toggleDropdown],
  );
  const { getOptionProps } = useSplitTagListboxKeyboard({
    getOptionId,
    isDisabled: splitTagProps.isDisabled,
    listboxRef,
    onSelect: handleSelect,
    optionValues: radiusOptions,
    selectedValue: selectedRadius,
  });

  return (
    <UNSTABLE_SplitTag
      {...splitTagProps}
      aria-label={`${label} distance filter, radius ${selectedRadius}`}
      id={id}
      role="group"
      size={size}
    >
      <Tag>{label}</Tag>
      <Dropdown id={`${id}-dropdown`} isOpen={isDropdownOpen} onToggle={toggleDropdown} placement="bottom-start">
        <DropdownTrigger elementType={Tag} aria-label={`Select distance, selected ${selectedRadius}`}>
          {selectedRadius}
          <ControlButton
            elementType="span"
            aria-hidden="true"
            isStretched
            isSymmetrical
            size={UNSTABLE_SPLIT_TAG_CONTROL_BUTTON_SIZE_MAP[size]}
          >
            <Icon name="chevron-down" />
          </ControlButton>
        </DropdownTrigger>
        <DropdownPopover aria-label="Distance options" theme={popoverTheme}>
          <Stack ref={listboxRef} role="listbox" aria-label="Distance" spacing="space-300">
            {radiusOptions.map((radiusOption) => {
              const isSelected = selectedRadius === radiusOption;

              return (
                <Item
                  {...getOptionProps(radiusOption)}
                  key={radiusOption}
                  isSelected={isSelected}
                  {...(isSelected && { endSlot: <Icon name="check-plain" color="selected" /> })}
                >
                  <Label>{radiusOption}</Label>
                </Item>
              );
            })}
          </Stack>
        </DropdownPopover>
      </Dropdown>
      <Tag elementType="button">
        <ControlButton
          elementType="span"
          aria-hidden="true"
          isStretched
          isSymmetrical
          size={UNSTABLE_SPLIT_TAG_CONTROL_BUTTON_SIZE_MAP[size]}
        >
          <Icon name="close" />
        </ControlButton>
        <VisuallyHidden>Remove {label} distance filter</VisuallyHidden>
      </Tag>
    </UNSTABLE_SplitTag>
  );
};

export default SplitTagLocationRadius;
