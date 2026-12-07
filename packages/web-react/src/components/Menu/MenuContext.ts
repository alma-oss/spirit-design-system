'use client';

import { type MutableRefObject, createContext, useContext } from 'react';
import { type MenuState } from './useMenuState';

export type MenuFocusStrategy = 'first' | 'last';

/**
 * Shared by the parts of a `Menu`. The value is stable: it never changes while the menu is open or closed,
 * so a part re-renders only when its own parent does.
 */
export type MenuContextType = MenuState & {
  /** Close the menu; focus returns to the trigger unless `returnFocus` is `false` */
  close: (returnFocus?: boolean) => void;
  /** Which item gets focus when the menu opens; consumed by `MenuList` */
  focusStrategyRef: MutableRefObject<MenuFocusStrategy>;
  /** ID of the `MenuList` (`role="menu"`), controlled by the trigger */
  listId: string;
  /** Called by `MenuList` to take focus requests for an already open menu; returns the unregister callback */
  registerFocusHandler: (handler: (strategy: MenuFocusStrategy) => void) => () => void;
  /** Move focus to the first or last item of an open menu, or set where focus lands once it opens */
  requestFocus: (strategy: MenuFocusStrategy) => void;
};

export const MenuContext = createContext<MenuContextType | null>(null);

export const MenuContextProvider = MenuContext.Provider;

export const useMenuContext = () => useContext(MenuContext);
