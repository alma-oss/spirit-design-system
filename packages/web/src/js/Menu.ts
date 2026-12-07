import BaseComponent from './BaseComponent';
import { warning } from './common/utilities';
import { EVENT_KEY_ESCAPE, KEY_ARROW_DOWN, KEY_ARROW_UP } from './constants';
import { registerAutoload } from './dom/Autoload';
import EventHandler from './dom/EventHandler';
import { getNextActiveElement, isVisible } from './dom/getNextActiveElement';
import SelectorEngine from './dom/SelectorEngine';
import Dropdown from './Dropdown';
import { SpiritElement } from './types';
import { getTypeaheadMatch, isDisabled, SpiritConfig, Typeahead } from './utils';

type MenuFocus = 'first' | 'last';

const NAME = 'menu';
const EVENT_SHOWN = 'shown.dropdown';
const KEY_END = 'End';
const KEY_HOME = 'Home';
const KEY_SPACE = ' ';
const KEY_TAB = 'Tab';
const SELECTOR_TOGGLE = '[data-spirit-toggle="dropdown"][aria-haspopup="menu"]';
const SELECTOR_MENU = '[role="menu"]';
const SELECTOR_MENU_ITEM = '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]';
const SELECTOR_DISABLED = ':disabled, [disabled], [aria-disabled="true"], [hidden]';

const findTarget = (toggle: HTMLElement) => SelectorEngine.findOne(`${toggle.dataset.spiritTarget}`);

// The trigger of a menu controls the menu itself, or the popover that holds it.
const findTrigger = (menu: HTMLElement): HTMLElement | null =>
  SelectorEngine.findAll(SELECTOR_TOGGLE).find((toggle) => {
    const controls = toggle.getAttribute('aria-controls');

    return (!!controls && controls === menu.id) || !!findTarget(toggle)?.contains(menu);
  }) ?? null;

// The menu of a trigger, found the other way round.
const findMenu = (toggle: HTMLElement): HTMLElement | null => {
  const controls = toggle.getAttribute('aria-controls');
  const controlled = controls ? document.getElementById(controls) : null;
  const target = findTarget(toggle);

  if (controlled?.matches(SELECTOR_MENU)) {
    return controlled;
  }

  return target ? SelectorEngine.findOne(SELECTOR_MENU, target) : null;
};

/**
 * The menu button keyboard interaction on top of a `Dropdown`: a roving `tabindex` over the menu items,
 * Arrow Up and Down with wrapping, Home/End, typeahead, and closing on item activation, Escape and Tab.
 *
 * The plugin is bound to the `role="menu"` element, as the trigger already holds the `Dropdown`. The `Dropdown`
 * stays generic and knows nothing about menus. As in Bootstrap, the author writes the ARIA roles in the markup
 * (`aria-haspopup="menu"` and `aria-controls` pointing at the menu on the trigger, `role="menu"` on the list,
 * `role="menuitem"` on the items); this plugin only adds the keyboard contract those roles promise.
 *
 * @see https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/
 */
class Menu extends BaseComponent {
  trigger: HTMLElement | null;
  dropdown: Dropdown | null;
  target: HTMLElement | null | undefined;
  typeahead: Typeahead;
  focus: MenuFocus = 'first';
  tabOutTimeout?: ReturnType<typeof setTimeout>;

  constructor(element: SpiritElement, config?: SpiritConfig) {
    super(element, config);
    this.trigger = findTrigger(this.element);
    this.dropdown = this.trigger ? (Dropdown.getOrCreateInstance(this.trigger) as Dropdown) : null;
    this.target = this.dropdown?.target;
    this.typeahead = new Typeahead();

    warning(!!this.trigger, 'Menu needs a dropdown trigger with `aria-haspopup="menu"` that controls the menu.');

    this.setActiveItem(null);
    this.addListeners();
  }

  static get NAME() {
    return NAME;
  }

  static findMenu = findMenu;

  isOpen() {
    return !!this.dropdown?.state.open;
  }

  // Disabled and hidden items are skipped.
  getItems(): HTMLElement[] {
    return SelectorEngine.findAll(SELECTOR_MENU_ITEM, this.element).filter((item) => !item.matches(SELECTOR_DISABLED));
  }

  // In an open menu, items hidden by CSS or by an ancestor are skipped too, as they cannot take focus.
  getVisibleItems(): HTMLElement[] {
    return this.getItems().filter(isVisible);
  }

  // Every item leaves the tab order except the active one, so the menu is a single tab stop.
  setActiveItem(activeItem: HTMLElement | null) {
    SelectorEngine.findAll(SELECTOR_MENU_ITEM, this.element).forEach((item) => {
      item.setAttribute('tabindex', item === activeItem ? '0' : '-1');
    });
  }

  focusItem(item: HTMLElement | undefined) {
    if (!item) {
      return;
    }

    this.setActiveItem(item);
    item.focus();
  }

  focusEdgeItem(focus: MenuFocus) {
    const items = this.getVisibleItems();

    this.focusItem(focus === 'last' ? items[items.length - 1] : items[0]);
  }

  closeAndFocusTrigger() {
    if (this.isOpen()) {
      this.dropdown?.hide();
      this.trigger?.focus();
    }
  }

  // ArrowDown opens the menu on its first item, ArrowUp on its last one.
  onTriggerKeydown = (event: KeyboardEvent) => {
    if (
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      isDisabled(this.trigger ?? undefined)
    ) {
      return;
    }

    if (event.key === EVENT_KEY_ESCAPE) {
      if (this.isOpen()) {
        event.preventDefault();
        // Keep the dismissal inside the menu, so an enclosing Offcanvas stays open.
        event.stopPropagation();
        this.closeAndFocusTrigger();
      }

      return;
    }

    if (event.key !== KEY_ARROW_DOWN && event.key !== KEY_ARROW_UP) {
      return;
    }

    event.preventDefault();
    this.focus = event.key === KEY_ARROW_UP ? 'last' : 'first';

    if (this.isOpen()) {
      this.focusEdgeItem(this.focus);
      this.focus = 'first';
    } else {
      this.dropdown?.show();
    }
  };

  onMenuKeydown = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement;

    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }

    if (event.key === EVENT_KEY_ESCAPE) {
      event.preventDefault();
      event.stopPropagation();
      this.closeAndFocusTrigger();

      return;
    }

    const items = this.getVisibleItems();

    if (!items.includes(target)) {
      return;
    }

    if (event.key === KEY_TAB) {
      // Close once the browser has moved focus, so hiding the popover does not interrupt it.
      this.tabOutTimeout = setTimeout(() => this.dropdown?.hide());

      return;
    }

    // Space activates a button natively, but not a link.
    if (event.key === KEY_SPACE && target.matches('a[href]')) {
      event.preventDefault();
      target.click();

      return;
    }

    const query = this.typeahead.addKey(event.key);
    let nextItem: HTMLElement | null | undefined = null;

    if (query) {
      nextItem = getTypeaheadMatch(items, query, target);
    } else if (event.key === KEY_HOME) {
      [nextItem] = items;
    } else if (event.key === KEY_END) {
      nextItem = items[items.length - 1];
    } else if (event.key === KEY_ARROW_DOWN || event.key === KEY_ARROW_UP) {
      nextItem = getNextActiveElement(items, target, event.key === KEY_ARROW_DOWN, true);
    }

    if (nextItem) {
      event.preventDefault();
      this.focusItem(nextItem);
    }
  };

  // Enter and Space on a button fire a click, so this covers keyboard activation too.
  onMenuClick = (event: Event) => {
    const item = (event.target as HTMLElement).closest(SELECTOR_MENU_ITEM);

    if (!item || item.matches(SELECTOR_DISABLED)) {
      return;
    }

    this.closeAndFocusTrigger();
  };

  // Focus moves into the menu once it is open, as the popover is still hidden before that.
  onShown = () => {
    this.focusEdgeItem(this.focus);
    this.focus = 'first';
  };

  addListeners() {
    if (!this.trigger) {
      return;
    }

    EventHandler.on(this.trigger, 'keydown', this.onTriggerKeydown);

    if (this.target) {
      EventHandler.on(this.target, EVENT_SHOWN, this.onShown);
    }

    EventHandler.on(this.element as HTMLElement, 'keydown', this.onMenuKeydown);
    EventHandler.on(this.element as HTMLElement, 'click', this.onMenuClick);
  }

  removeListeners() {
    if (!this.trigger) {
      return;
    }

    EventHandler.off(this.trigger, 'keydown', this.onTriggerKeydown);

    if (this.target) {
      EventHandler.off(this.target, EVENT_SHOWN, this.onShown);
    }

    EventHandler.off(this.element as HTMLElement, 'keydown', this.onMenuKeydown);
    EventHandler.off(this.element as HTMLElement, 'click', this.onMenuClick);
  }

  dispose() {
    clearTimeout(this.tabOutTimeout);
    this.removeListeners();
    this.typeahead.dispose();
    super.dispose();
  }
}

// A menu button must exist before the first click so it can be opened from the keyboard, so it is
// instantiated eagerly, also for markup passed to `loadComponents`. The selector is narrow, so this does
// not instantiate every dropdown on the page.
registerAutoload((root) => {
  SelectorEngine.findAll(SELECTOR_TOGGLE, root).forEach((toggle) => {
    const menu = findMenu(toggle);

    if (menu) {
      Menu.getOrCreateInstance(menu);
    }
  });
});

export default Menu;
