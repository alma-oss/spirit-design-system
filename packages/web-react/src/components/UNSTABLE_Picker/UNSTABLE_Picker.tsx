'use client';

import classNames from 'classnames';
import React, { type ForwardedRef, forwardRef, useCallback, useImperativeHandle, useMemo, useRef } from 'react';
import { MULTIPLE_SELECTION_MODE } from '../../constants';
import { ContextPropsProvider, FormFieldsContext, UniversalProvider } from '../../context';
import {
  getSelectedKeys,
  useAriaDescribedBy,
  useCollection,
  useDeprecationMessage,
  useOpenOnArrowDown,
  useSelectionAria,
  useSelectionManager,
  useStringsProp,
  useStyleProps,
} from '../../hooks';
import { type ForwardRefComponent } from '../../types';
import { Dropdown, DropdownPopover } from '../Dropdown';
import { Flex } from '../Flex';
import { HelperText } from '../HelperText';
import { Icon } from '../Icon';
import { InputContainer } from '../InputContainer';
import { Label } from '../Label';
import { Stack } from '../Stack';
import { ValidationText, useValidationTextRole } from '../ValidationText';
import { VisuallyHidden } from '../VisuallyHidden';
import { DEFAULT_POPOVER_PROPS, DEFAULT_SIZE } from './constants';
import { PickerContext } from './PickerContext';
import { PickerPopoverContextProvider } from './PickerPopoverContext';
import type { SpiritUnstablePickerProps, SpiritUnstablePickerRef } from './types';
import UNSTABLE_PickerSelection from './UNSTABLE_PickerSelection';
import UNSTABLE_PickerTag from './UNSTABLE_PickerTag';
import UNSTABLE_PickerTrigger from './UNSTABLE_PickerTrigger';
import { usePickerId } from './usePickerId';
import { usePickerStyleProps } from './usePickerStyleProps';
import {
  getAggregatedTagLabel,
  getPickerItemLabelMap,
  getPickerSelectionGridKeyboardRowCount,
  getSelectedItems,
} from './utils';

// eslint-disable-next-line camelcase
const _UNSTABLE_Picker = (props: SpiritUnstablePickerProps, ref: ForwardedRef<SpiritUnstablePickerRef>) => {
  const {
    'aria-describedby': ariaDescribedBy = '',
    addButtonLabel,
    children,
    closeButtonLabel,
    contextualHelp,
    emptySelectionLabel,
    hasValidationIcon,
    helperText,
    id,
    isAggregated = false,
    isDisabled = false,
    isLabelHidden = false,
    isOpen,
    isRequired = false,
    dropdownProps,
    label,
    labelProps,
    onSelectionChange,
    onToggle,
    popoverProps = DEFAULT_POPOVER_PROPS,
    tagProps,
    removeAllLabel,
    removeItemLabel,
    renderTags,
    selectedKeys,
    selectionAriaLabel,
    selectionMode = MULTIPLE_SELECTION_MODE,
    size = DEFAULT_SIZE,
    strings,
    tagDescriptionText,
    validationState,
    validationText,
    variant,
    ...restProps
  } = props;

  const {
    addButtonLabel: resolvedAddButtonLabel,
    closeButtonLabel: resolvedCloseButtonLabel,
    emptySelectionLabel: resolvedEmptySelectionLabel,
    removeAllLabel: resolvedRemoveAllLabel,
    selectionAriaLabel: resolvedSelectionAriaLabel,
    tagDescriptionText: resolvedTagDescriptionText,
  } = useStringsProp({
    addButtonLabel: { value: strings?.addAria, deprecated: addButtonLabel, key: 'picker.addAria' },
    closeButtonLabel: { value: strings?.closeAria, deprecated: closeButtonLabel, key: 'common.close' },
    emptySelectionLabel: {
      value: strings?.selection?.empty,
      deprecated: emptySelectionLabel,
      params: { label },
    },
    removeAllLabel: { value: strings?.removeAllAria, deprecated: removeAllLabel, key: 'picker.removeAllAria' },
    selectionAriaLabel: {
      value: strings?.selection?.labelAria,
      deprecated: selectionAriaLabel,
      key: 'picker.selection.labelAria',
      params: { label },
    },
    tagDescriptionText: {
      value: strings?.tag?.descriptionAria,
      deprecated: tagDescriptionText,
      key: 'picker.tag.descriptionAria',
    },
  });
  const emptyLabel = resolvedEmptySelectionLabel || label;
  const resolvedRemoveItemLabel = strings?.tag?.removeAria ?? removeItemLabel;

  useDeprecationMessage({
    method: 'custom',
    trigger:
      addButtonLabel != null ||
      closeButtonLabel != null ||
      emptySelectionLabel != null ||
      removeAllLabel != null ||
      removeItemLabel != null ||
      selectionAriaLabel != null ||
      tagDescriptionText != null,
    componentName: 'UNSTABLE_Picker',
    customText:
      'The flat translation properties are deprecated and will be removed in the next major version. Use "strings" instead.',
  });

  const [ariaDescribedByProp, register] = useAriaDescribedBy(ariaDescribedBy);
  const validationTextRole = useValidationTextRole({
    validationState,
    validationText,
  });
  const { classProps } = usePickerStyleProps();
  const { styleProps, props: transferProps } = useStyleProps(restProps);
  const { contextualHelpId, labelId, pickerId, popoverId, selectionId, tagDescriptionId } = usePickerId(id);

  const collection = useCollection({ children });

  const pickerItems = useMemo(
    () =>
      [...collection.getItemNodes()].map((node) => ({
        value: node.key,
        label: node.rendered,
      })),
    [collection],
  );

  const pickerItemLabels = useMemo(() => getPickerItemLabelMap(pickerItems), [pickerItems]);

  const selectedPickerKeys = useMemo(() => getSelectedKeys(selectedKeys, selectionMode), [selectedKeys, selectionMode]);

  const selectedPickerItems = useMemo(
    () => getSelectedItems(selectedPickerKeys, pickerItemLabels),
    [selectedPickerKeys, pickerItemLabels],
  );

  const { removeAll, removeItem } = useSelectionManager({
    selectedKeys,
    onSelectionChange,
    selectionMode,
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const selectionGridRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    if (!isOpen) {
      return;
    }

    onToggle();

    Promise.resolve().then(() => {
      triggerRef.current?.focus();
    });
  }, [isOpen, onToggle]);
  const handleTriggerKeyDown = useOpenOnArrowDown({
    isOpen,
    onToggle,
  });

  const selectionGridKeyboardRowCount = getPickerSelectionGridKeyboardRowCount(selectedPickerItems.length, {
    isAggregated,
  });

  const { getKeyboardGridRowProps, removeTagAtIndex } = useSelectionAria({
    isDisabled,
    isPopoverOpen: isOpen,
    onRemoveAtIndex: (index) => {
      if (isAggregated) {
        removeAll();
      } else {
        removeItem(selectedPickerItems[index]!.value);
      }
    },
    selectionRef: selectionGridRef,
    containerRef: rootRef,
    tagCount: selectionGridKeyboardRowCount,
  });

  const aggregatedTagLabel = getAggregatedTagLabel(label, selectedPickerItems);

  const selectionContent = (() => {
    if (!selectedPickerItems.length) {
      return (
        <span aria-hidden="true" className={classProps.selectionEmpty}>
          {emptyLabel}
        </span>
      );
    }

    if (renderTags) {
      return renderTags({
        getKeyboardGridRowProps,
        onRemove: removeItem,
        removeTagAtIndex,
      });
    }

    if (isAggregated) {
      return (
        <UNSTABLE_PickerTag
          {...tagProps}
          tagKeyboardProps={getKeyboardGridRowProps(0)}
          isDisabled={isDisabled}
          label={aggregatedTagLabel}
          onRemove={() => removeTagAtIndex(0)}
          removeLabel={resolvedRemoveAllLabel}
        />
      );
    }

    return selectedPickerItems.map((item, index) => (
      <UNSTABLE_PickerTag
        {...tagProps}
        key={item.value}
        tagKeyboardProps={getKeyboardGridRowProps(index)}
        isDisabled={isDisabled}
        label={item.label}
        onRemove={() => removeTagAtIndex(index)}
        removeLabel={resolvedRemoveItemLabel}
      />
    ));
  })();

  const popoverContextValue = useMemo(
    () => ({
      id: pickerId,
      isDisabled,
      onSelectionChange,
      selectedKeys: selectedPickerKeys,
      selectionMode,
    }),
    [selectedPickerKeys, isDisabled, onSelectionChange, pickerId, selectionMode],
  );

  useImperativeHandle(
    ref,
    () => ({
      close,
      selectedKeys,
    }),
    [close, selectedKeys],
  );

  const labelElement = (
    <Label {...labelProps} id={labelId} elementType="span">
      {label}
    </Label>
  );

  return (
    <ContextPropsProvider
      value={{
        isDisabled,
        isRequired,
        validationState,
        label: { isLabelHidden },
        inputContainer: { variant },
        item: { size },
        contextualHelp: {
          id: contextualHelpId,
        },
      }}
    >
      <UniversalProvider
        values={[
          [PickerContext, { size, tagDescriptionId }],
          [FormFieldsContext, { size }],
        ]}
      >
        <div
          ref={rootRef}
          {...styleProps}
          className={classNames(classProps.root, styleProps.className)}
          {...transferProps}
        >
          <Stack spacing="space-400">
            {isLabelHidden ? (
              labelElement
            ) : (
              <Flex alignmentY="center" spacingX="space-100">
                {labelElement}
                {contextualHelp}
              </Flex>
            )}
            <Dropdown {...dropdownProps} id={popoverId} isOpen={isOpen} onToggle={onToggle} triggerRef={triggerRef}>
              <InputContainer role="group" aria-label={label}>
                <UNSTABLE_PickerSelection
                  ref={selectionGridRef}
                  {...ariaDescribedByProp}
                  id={selectionId}
                  isDisabled={isDisabled}
                  role={selectedPickerItems.length ? 'grid' : 'group'}
                  aria-label={resolvedSelectionAriaLabel}
                  aria-live="off"
                  aria-atomic={false}
                  aria-relevant="additions"
                >
                  {selectionContent}
                </UNSTABLE_PickerSelection>
                <UNSTABLE_PickerTrigger
                  ref={triggerRef}
                  aria-haspopup="dialog"
                  aria-expanded={isOpen}
                  aria-controls={popoverId}
                  onClick={onToggle}
                  onKeyDown={handleTriggerKeyDown}
                  disabled={isDisabled}
                >
                  <VisuallyHidden>{isOpen ? resolvedCloseButtonLabel : resolvedAddButtonLabel}</VisuallyHidden>
                  <Icon name={`chevron-${isOpen ? 'up' : 'down'}`} boxSize={20} />
                </UNSTABLE_PickerTrigger>
              </InputContainer>
              <DropdownPopover {...popoverProps} aria-labelledby={labelId}>
                <PickerPopoverContextProvider value={popoverContextValue}>{children}</PickerPopoverContextProvider>
              </DropdownPopover>
            </Dropdown>
            <HelperText id={`${pickerId}-helper-text`} registerAria={register} helperText={helperText} />
            {validationState && (
              <ValidationText
                id={`${pickerId}-validation-text`}
                {...(hasValidationIcon && { validationStateIcon: validationState })}
                validationText={validationText}
                registerAria={register}
                role={validationTextRole}
              />
            )}
          </Stack>
          <span id={tagDescriptionId} hidden>
            {resolvedTagDescriptionText}
          </span>
        </div>
      </UniversalProvider>
    </ContextPropsProvider>
  );
};

const UNSTABLE_Picker = forwardRef<SpiritUnstablePickerRef, SpiritUnstablePickerProps>(
  _UNSTABLE_Picker,
) as ForwardRefComponent<SpiritUnstablePickerRef, SpiritUnstablePickerProps>;

UNSTABLE_Picker.spiritComponent = 'UNSTABLE_Picker';
UNSTABLE_Picker.displayName = 'UNSTABLE_Picker';

export default UNSTABLE_Picker;
