'use client';

import React, { useMemo } from 'react';
import { TextHyphens, TextWordBreaks } from '../../constants';
import { useClassNamePrefix, useI18n } from '../../hooks';
import { resolveComponentString } from '../../translations';
import { CloseButton } from '../CloseButton';
import { Tag } from '../Tag';
import { useComboboxContext } from './ComboboxContext';
import type { SpiritUnstableComboboxTagProps } from './types';
import { getNodeText } from './utils';

const UNSTABLE_ComboboxTag = ({
  children,
  tagKeyboardProps,
  isDisabled,
  label,
  onRemove,
  removeLabel,
  textHyphens = TextHyphens.NONE,
  textWordBreak = TextWordBreaks.LONG_WORDS,
  ...restProps
}: SpiritUnstableComboboxTagProps) => {
  const { t } = useI18n();
  const { tagDescriptionId } = useComboboxContext();
  const displayContentsClass = useClassNamePrefix('d-contents');

  const removeButtonAriaLabel = resolveComponentString(removeLabel ?? { key: 'combobox.tag.removeAria' }, t, {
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
      elementType="div"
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
          strings={{ closeAria: removeButtonAriaLabel }}
          isDisabled={isDisabled}
          onClick={onRemove}
          {...(tagKeyboardProps && { tabIndex: tagKeyboardProps.secondaryControlTabIndex })}
        />
      </div>
    </Tag>
  );
};

UNSTABLE_ComboboxTag.spiritComponent = 'UNSTABLE_ComboboxTag';
UNSTABLE_ComboboxTag.displayName = 'UNSTABLE_ComboboxTag';

export default UNSTABLE_ComboboxTag;
