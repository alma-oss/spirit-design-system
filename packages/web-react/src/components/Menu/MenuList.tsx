'use client';

import React, { type ForwardedRef, forwardRef, useCallback, useEffect, useMemo, useRef } from 'react';
import { ContextPropsProvider } from '../../context';
import { useIsomorphicLayoutEffect, useStyleProps } from '../../hooks';
import { type ForwardRefComponent } from '../../types';
import { mergeRefs, mergeStyleProps } from '../../utils';
import { useDropdownContext } from '../Dropdown/DropdownContext';
import { type MenuFocusStrategy, useMenuContext } from './MenuContext';
import { type SpiritMenuListProps } from './types';
import { useMenuAria } from './useMenuAria';

// Menu items are buttons by default, so Enter and Space activate them natively.
const MENU_ITEM_PROPS = { elementType: 'button', role: 'menuitem' };

const _MenuList = (props: SpiritMenuListProps, ref: ForwardedRef<HTMLDivElement>) => {
  const { children, onClick, onFocus, onKeyDown, ...restProps } = props;
  const menuRef = useRef<HTMLDivElement | null>(null);
  const tabOutTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { isOpen } = useDropdownContext();
  const menu = useMenuContext();

  if (!menu) {
    throw new Error('MenuList must be used inside a Menu.');
  }

  const { close, focusStrategyRef, getItemControl, getNextItem, listId, registerFocusHandler, setActiveItem } = menu;
  const { menuProps } = useMenuAria(
    {
      onAction: () => close(),
      onClick,
      onFocus,
      onKeyDown,
      // Close once the browser has moved focus, so hiding the popover does not interrupt it.
      onTabOut: () => {
        tabOutTimeoutRef.current = setTimeout(() => close(false));
      },
    },
    menu,
    menuRef,
  );
  const { styleProps, props: otherProps } = useStyleProps(restProps);
  const mergedStyleProps = mergeStyleProps('div', { styleProps, otherProps });
  const setRef = useMemo(() => mergeRefs(menuRef, ref), [ref]);

  useEffect(() => () => clearTimeout(tabOutTimeoutRef.current), []);

  const focusItem = useCallback(
    (strategy: MenuFocusStrategy) => {
      const item = getNextItem(null, strategy);
      const control = item && getItemControl(item);

      if (item && control) {
        setActiveItem(item);
        control.focus();
      }
    },
    [getItemControl, getNextItem, setActiveItem],
  );

  // An arrow key on the trigger of an open menu moves focus to the first or last item.
  useIsomorphicLayoutEffect(() => registerFocusHandler(focusItem), [focusItem, registerFocusHandler]);

  // Opening the menu moves focus to the first item, or to the last one after Arrow Up on the trigger.
  useIsomorphicLayoutEffect(() => {
    if (!isOpen) {
      return;
    }

    focusItem(focusStrategyRef.current);
    focusStrategyRef.current = 'first';
  }, [focusItem, focusStrategyRef, isOpen]);

  return (
    <div {...otherProps} {...mergedStyleProps} {...menuProps} id={listId} ref={setRef}>
      <ContextPropsProvider value={{ item: MENU_ITEM_PROPS }}>{children}</ContextPropsProvider>
    </div>
  );
};

const MenuList = forwardRef<HTMLDivElement, SpiritMenuListProps>(_MenuList) as ForwardRefComponent<
  HTMLDivElement,
  SpiritMenuListProps
>;

MenuList.spiritComponent = 'MenuList';
MenuList.displayName = 'MenuList';

export default MenuList;
