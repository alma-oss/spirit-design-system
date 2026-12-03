'use client';

import React, { useMemo } from 'react';
import { Sizes, TextHyphens, TextWordBreaks } from '../../constants';
import { useClassNamePrefix, useI18n } from '../../hooks';
import { resolveComponentString } from '../../translations';
import { CloseButton } from '../CloseButton';
import { Tag } from '../Tag';
import { PICKER_NESTED_CLOSE_BUTTON_SIZE_MAP, PICKER_NESTED_SIZE_MAP } from './constants';
import { usePickerContext } from './PickerContext';
import type { SpiritUnstablePickerTagProps } from './types';
import { getNodeText } from './utils';

const UNSTABLE_PickerTag = ({
  children,
  tagKeyboardProps,
  isDisabled,
  label,
  onRemove,
  removeLabel,
  textHyphens = TextHyphens.NONE,
  textWordBreak = TextWordBreaks.LONG_WORDS,
  ...restProps
}: SpiritUnstablePickerTagProps) => {
  const { t } = useI18n();
  const { size = Sizes.MEDIUM, tagDescriptionId } = usePickerContext();
  const displayContentsClass = useClassNamePrefix('d-contents');

  const removeButtonLabel = resolveComponentString(removeLabel ?? { key: 'picker.tag.removeAria' }, t, {
    itemLabel: getNodeText(label),
  });

  const tagKeyboardEventProps = useMemo(() => {
    if (isDisabled || !tagKeyboardProps) {
      return {};
    }

    return {
      onBlurCapture: tagKeyboardProps.onBlurCapture,
      onFocusCapture: tagKeyboardProps.onFocusCapture,
      onKeyDown: tagKeyboardProps.onKeyDown,
    };
  }, [isDisabled, tagKeyboardProps]);

  return (
    <Tag
      {...restProps}
      color="selected"
      elementType="div"
      size={PICKER_NESTED_SIZE_MAP[size]}
      isDisabled={isDisabled}
      role="row"
      tabIndex={isDisabled ? -1 : (tagKeyboardProps?.tabIndex ?? 0)}
      textHyphens={textHyphens}
      textWordBreak={textWordBreak}
      aria-label={getNodeText(label)}
      {...tagKeyboardEventProps}
      {...(tagDescriptionId ? { 'aria-describedby': tagDescriptionId } : {})}
    >
      <div role="gridcell" aria-colindex={1} className={displayContentsClass}>
        {children ?? <span>{label}</span>}
        <CloseButton
          isDisabled={isDisabled}
          strings={{ closeAria: removeButtonLabel }}
          onClick={onRemove}
          size={PICKER_NESTED_CLOSE_BUTTON_SIZE_MAP[size]}
          {...(tagKeyboardProps && { tabIndex: tagKeyboardProps.secondaryControlTabIndex })}
        />
      </div>
    </Tag>
  );
};

UNSTABLE_PickerTag.spiritComponent = 'UNSTABLE_PickerTag';

export default UNSTABLE_PickerTag;
