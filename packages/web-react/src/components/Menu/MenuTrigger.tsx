'use client';

import React, { type ElementType, type KeyboardEvent } from 'react';
import { KeyboardKey } from '../../constants';
import { type DropdownTriggerProps } from '../../types';
import { DropdownTrigger } from '../Dropdown';
import { useDropdownContext } from '../Dropdown/DropdownContext';
import { useMenuContext } from './MenuContext';

const MenuTrigger = <E extends ElementType = 'button'>(props: DropdownTriggerProps<E>) => {
  const { onKeyDown, ...restProps } = props;
  const { isOpen, onToggle } = useDropdownContext();
  const menu = useMenuContext();

  // ArrowDown opens on the first item (the trigger does that itself), ArrowUp on the last one.
  // On an open menu both move focus into the list.
  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    onKeyDown?.(event);

    const isArrowUp = event.key === KeyboardKey.ArrowUp;

    if (!menu || event.defaultPrevented || (!isArrowUp && event.key !== KeyboardKey.ArrowDown)) {
      return;
    }

    menu.requestFocus(isArrowUp ? 'last' : 'first');

    if (isOpen || isArrowUp) {
      event.preventDefault();

      if (!isOpen) {
        onToggle();
      }
    }
  };

  return (
    <DropdownTrigger
      // A native menu button must not submit a surrounding form; an explicit `type` still wins.
      {...({
        ...(restProps.elementType === undefined || restProps.elementType === 'button' ? { type: 'button' } : {}),
        ...restProps,
      } as DropdownTriggerProps<E>)}
      aria-haspopup="menu"
      aria-controls={menu?.listId}
      onKeyDown={handleKeyDown}
    />
  );
};

MenuTrigger.spiritComponent = 'MenuTrigger';
MenuTrigger.displayName = 'MenuTrigger';

export default MenuTrigger;
