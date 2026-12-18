'use client';

import classNames from 'classnames';
import React, { useRef } from 'react';
import { useContextProps } from '../../context';
import { useAutoFocus, useStyleProps } from '../../hooks';
import { type SpiritDivElementProps } from '../../types';
import { filterDOMProps } from '../../utils';
import { useDropdownContext } from './DropdownContext';
import { useDropdownAriaProps } from './useDropdownAriaProps';
import { useDropdownPopoverDialogKeyboard } from './useDropdownPopoverDialogKeyboard';
import { useDropdownStyleProps } from './useDropdownStyleProps';

interface DropdownPopoverProps extends SpiritDivElementProps {
  /**
   * Moves focus to the first interactive element inside the popover when it opens.
   * Turn off for widgets that own their focus management, e.g. a combobox keeping focus in its input.
   */
  enableAutoFocus?: boolean;
  /** Reduces the padding of the popover. Padding of the items inside is not affected. */
  isCompact?: boolean;
}

const DropdownPopover = (props: DropdownPopoverProps) => {
  const mergedProps = useContextProps(
    props as DropdownPopoverProps & Record<string, unknown>,
    'dropdownPopover',
  ) as DropdownPopoverProps;
  const { children, enableAutoFocus = true, ...rest } = mergedProps;
  const { id, isOpen, onToggle, fullWidthMode, placement, triggerRef } = useDropdownContext();
  const { classProps, props: modifiedProps } = useDropdownStyleProps({ isOpen, placement, ...rest });
  const { styleProps, props: otherProps } = useStyleProps(modifiedProps);
  const { contentProps } = useDropdownAriaProps({ id, isOpen, toggleHandler: onToggle, fullWidthMode });
  // Tab-out handling is the dialog pattern; a popover with another role (e.g. a menu inside) owns its keyboard.
  const isDialog = (rest.role ?? 'dialog') === 'dialog';
  const { onPopoverKeyDownCapture } = useDropdownPopoverDialogKeyboard({
    isOpen: isOpen && isDialog,
    onToggle,
    triggerRef,
  });
  const popoverRef = useRef<HTMLDivElement>(null);

  useAutoFocus({ isActive: isOpen && enableAutoFocus, containerRef: popoverRef });

  return (
    <div
      ref={popoverRef}
      className={classNames(classProps.popover, styleProps.className)}
      style={styleProps.style}
      onKeyDownCapture={onPopoverKeyDownCapture}
      {...contentProps}
      {...filterDOMProps(otherProps)}
    >
      {children}
    </div>
  );
};

DropdownPopover.spiritComponent = 'DropdownPopover';

export default DropdownPopover;
