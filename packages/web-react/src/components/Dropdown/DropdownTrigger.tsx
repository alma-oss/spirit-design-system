'use client';

import React, { type ElementType } from 'react';
import { ContextPropsProvider } from '../../context';
import { useOpenOnArrowDown, useStyleProps } from '../../hooks';
import { type DropdownTriggerProps } from '../../types';
import { mergeStyleProps } from '../../utils';
import { useDropdownContext } from './DropdownContext';
import { useDropdownAriaProps } from './useDropdownAriaProps';
import { useDropdownStyleProps } from './useDropdownStyleProps';

const defaultProps = {
  elementType: 'button',
};

const DropdownTrigger = <E extends ElementType = 'button'>(props: DropdownTriggerProps<E>) => {
  const propsWithDefaults = { ...defaultProps, ...props };
  const { elementType, children, ...rest } = propsWithDefaults;
  const Component = elementType as ElementType;
  const { id, isOpen, onToggle, fullWidthMode, triggerRef } = useDropdownContext();
  const { classProps, props: modifiedProps } = useDropdownStyleProps({ isOpen, ...rest });
  const { styleProps: triggerStyleProps, props: transferProps } = useStyleProps(modifiedProps);
  const { onKeyDown: onUserKeyDown, ...otherProps } = transferProps;
  const mergedStyleProps = mergeStyleProps(Component, { classProps: classProps.trigger, triggerStyleProps });
  const hasPopup = otherProps['aria-haspopup'];
  const controls = otherProps['aria-controls'];
  const { triggerProps } = useDropdownAriaProps({
    id,
    isOpen,
    toggleHandler: onToggle,
    fullWidthMode,
    controls: typeof controls === 'string' ? controls : undefined,
    hasPopup: typeof hasPopup === 'string' || typeof hasPopup === 'boolean' ? hasPopup : undefined,
  });

  const handleKeyDown = useOpenOnArrowDown({
    isOpen,
    onToggle,
    onKeyDown: onUserKeyDown,
  });
  const mergedProps = { ...otherProps, ...triggerProps, onKeyDown: handleKeyDown };

  return (
    <ContextPropsProvider
      value={{
        navigationAvatar: { elementType: 'button' },
        tag: { elementType: 'button' },
      }}
    >
      <Component {...mergedProps} {...mergedStyleProps} ref={triggerRef}>
        {typeof children === 'function' ? children({ isOpen }) : children}
      </Component>
    </ContextPropsProvider>
  );
};

DropdownTrigger.spiritComponent = 'DropdownTrigger';
DropdownTrigger.displayName = 'DropdownTrigger';

export default DropdownTrigger;
