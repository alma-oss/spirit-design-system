'use client';

import React, { type MutableRefObject, useCallback, useId, useMemo, useRef } from 'react';
import { useIsomorphicLayoutEffect } from '../../hooks';
import { Dropdown } from '../Dropdown';
import { MenuContextProvider, type MenuContextType, type MenuFocusStrategy } from './MenuContext';
import { type SpiritMenuProps } from './types';
import { useMenuState } from './useMenuState';

const Menu = (props: SpiritMenuProps) => {
  const { children, id: idProp, isOpen, onToggle, triggerRef: externalTriggerRef, ...restProps } = props;
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const internalTriggerRef = useRef<HTMLElement | null>(null);
  const triggerRef: MutableRefObject<HTMLElement | null | undefined> = externalTriggerRef ?? internalTriggerRef;
  const focusStrategyRef = useRef<MenuFocusStrategy>('first');
  const focusHandlerRef = useRef<((strategy: MenuFocusStrategy) => void) | null>(null);
  const state = useMenuState();

  // The callbacks below read the latest props from a ref, so the context value does not change with them.
  const latestRef = useRef({ isOpen, onToggle, triggerRef });

  useIsomorphicLayoutEffect(() => {
    latestRef.current = { isOpen, onToggle, triggerRef };
  });

  const close = useCallback((returnFocus = true) => {
    const { isOpen: isMenuOpen, onToggle: toggle, triggerRef: trigger } = latestRef.current;

    if (!isMenuOpen) {
      return;
    }

    toggle();

    if (returnFocus) {
      queueMicrotask(() => {
        trigger.current?.focus();
      });
    }
  }, []);

  const requestFocus = useCallback((strategy: MenuFocusStrategy) => {
    focusStrategyRef.current = strategy;

    // An open menu takes focus right away; a closed one takes it once it opens.
    if (latestRef.current.isOpen && focusHandlerRef.current) {
      focusHandlerRef.current(strategy);
      // The intent is delivered, so the next opening starts on the first item again.
      focusStrategyRef.current = 'first';
    }
  }, []);

  const registerFocusHandler = useCallback((handler: (strategy: MenuFocusStrategy) => void) => {
    focusHandlerRef.current = handler;

    return () => {
      if (focusHandlerRef.current === handler) {
        focusHandlerRef.current = null;
      }
    };
  }, []);

  const contextValue: MenuContextType = useMemo(
    () => ({ ...state, close, focusStrategyRef, listId: `${id}-list`, registerFocusHandler, requestFocus }),
    [close, id, registerFocusHandler, requestFocus, state],
  );

  return (
    <Dropdown {...restProps} id={id} isOpen={isOpen} onToggle={onToggle} triggerRef={triggerRef}>
      <MenuContextProvider value={contextValue}>{children}</MenuContextProvider>
    </Dropdown>
  );
};

Menu.spiritComponent = 'Menu';

export default Menu;
