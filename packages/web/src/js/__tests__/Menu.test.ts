import { clearFixture, getFixture } from '../../../tests/helpers/fixture';
import { loadComponents } from '../dom/Autoload';
import Dropdown from '../Dropdown';
import Menu from '../Menu';

describe('Menu', () => {
  let fixtureEl: Element;

  beforeAll(() => {
    fixtureEl = getFixture();
  });

  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    clearFixture();
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  const buildMenu = (triggerTag = 'button') => {
    fixtureEl.innerHTML = `
      <${triggerTag}
        type="button"
        data-spirit-toggle="dropdown"
        data-spirit-target="#menu"
        aria-haspopup="menu"
        aria-controls="menu-list"
      >
        Actions
      </${triggerTag}>
      <div class="DropdownPopover" role="presentation" id="menu">
        <div role="menu" aria-label="Options" aria-orientation="vertical" id="menu-list">
          <button type="button" class="Item" role="menuitem">Edit</button>
          <button type="button" class="Item" role="menuitem">Duplicate</button>
          <button type="button" class="Item" role="menuitem" disabled>Archive</button>
          <button type="button" class="Item" role="menuitem">Delete</button>
          <button type="button" class="Item" role="menuitem" data-hidden-by-css>Hidden</button>
          <a href="#" class="Item" role="menuitem">Preview</a>
        </div>
      </div>
      <button type="button">After</button>
    `;

    // jsdom does not lay out, so make every item except the CSS-hidden one pass `isVisible()`.
    jest.spyOn(window, 'getComputedStyle').mockReturnValue({
      getPropertyValue: () => 'visible',
    } as unknown as CSSStyleDeclaration);
    fixtureEl.querySelectorAll('[role="menuitem"]:not([data-hidden-by-css])').forEach((item) => {
      (item as unknown as { getClientRects: () => unknown[] }).getClientRects = () => [{}];
    });

    const trigger = fixtureEl.querySelector('[data-spirit-toggle="dropdown"]') as HTMLElement;
    const menu = new Menu(fixtureEl.querySelector('[role="menu"]') as HTMLElement);
    const dropdown = menu.dropdown as Dropdown;
    const getItem = (name: string) =>
      Array.from(fixtureEl.querySelectorAll<HTMLElement>('[role="menuitem"]')).find(
        (item) => item.textContent === name,
      ) as HTMLElement;
    // The dropdown announces it is shown on a timeout, which is when the menu takes focus.
    const open = () => {
      dropdown.show();
      jest.runAllTimers();
    };

    return { dropdown, getItem, menu, open, trigger };
  };

  const dispatchKey = (element: HTMLElement, key: string) => {
    const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });

    element.dispatchEvent(event);
    jest.runAllTimers();

    return event;
  };

  describe('constructor', () => {
    it('should use the dropdown of the trigger that controls the menu', () => {
      const { dropdown, menu, trigger } = buildMenu();

      expect(Dropdown.getInstance(trigger)).toBe(dropdown);
      expect(menu.trigger).toBe(trigger);
    });

    it('should find the trigger by its target when it does not control the menu itself', () => {
      fixtureEl.innerHTML = `
        <button type="button" data-spirit-toggle="dropdown" data-spirit-target="#no-controls" aria-haspopup="menu">
          Actions
        </button>
        <div class="DropdownPopover" role="presentation" id="no-controls">
          <div role="menu" aria-label="Options"><button type="button" role="menuitem">Edit</button></div>
        </div>
      `;
      const menu = new Menu(fixtureEl.querySelector('[role="menu"]') as HTMLElement);

      expect(menu.trigger).toBe(fixtureEl.querySelector('[data-spirit-toggle="dropdown"]'));
    });

    it('should take every item out of the tab order', () => {
      const { getItem } = buildMenu();

      ['Edit', 'Duplicate', 'Archive', 'Delete', 'Preview'].forEach((name) => {
        expect(getItem(name).getAttribute('tabindex')).toBe('-1');
      });
    });

    it('should keep the roles and ARIA attributes of the author', () => {
      const { trigger } = buildMenu();

      expect(trigger.getAttribute('aria-haspopup')).toBe('menu');
      expect(trigger.getAttribute('aria-controls')).toBe('menu-list');
      expect(fixtureEl.querySelector('#menu')?.getAttribute('role')).toBe('presentation');
    });

    it('should set up a menu button inserted later with loadComponents', () => {
      fixtureEl.innerHTML = `
        <button type="button" data-spirit-toggle="dropdown" data-spirit-target="#late-menu" aria-haspopup="menu">
          Actions
        </button>
        <div class="DropdownPopover" role="presentation" id="late-menu">
          <div role="menu" aria-label="Options"><button type="button" role="menuitem">Edit</button></div>
        </div>
      `;
      const list = fixtureEl.querySelector('[role="menu"]') as HTMLElement;

      loadComponents(fixtureEl);

      expect(Menu.getInstance(list)).toBeInstanceOf(Menu);
    });

    it('should not set up a dropdown that is not a menu button', () => {
      fixtureEl.innerHTML = `
        <button type="button" data-spirit-toggle="dropdown" data-spirit-target="#plain">Filters</button>
        <div class="DropdownPopover" role="dialog" id="plain">Content</div>
      `;
      const trigger = fixtureEl.querySelector('[data-spirit-toggle="dropdown"]') as HTMLElement;

      loadComponents(fixtureEl);

      expect(Dropdown.getInstance(trigger)).toBeNull();
    });
  });

  describe('opening', () => {
    it('should focus the first item when opened', () => {
      const { getItem, open } = buildMenu();

      open();

      expect(document.activeElement).toBe(getItem('Edit'));
      expect(getItem('Edit').getAttribute('tabindex')).toBe('0');
    });

    it('should open on the first item with ArrowDown and on the last item with ArrowUp', () => {
      const { dropdown, getItem, trigger } = buildMenu();

      dispatchKey(trigger, 'ArrowDown');

      expect(dropdown.state.open).toBe(true);
      expect(document.activeElement).toBe(getItem('Edit'));

      dropdown.hide();
      jest.runAllTimers();
      dispatchKey(trigger, 'ArrowUp');

      expect(document.activeElement).toBe(getItem('Preview'));
    });

    it.each([
      ['ArrowDown', 'Edit'],
      ['ArrowUp', 'Preview'],
    ])('should move focus into an open menu with %s on the trigger', (key, itemName) => {
      const { dropdown, getItem, open, trigger } = buildMenu();

      open();
      trigger.focus();
      dispatchKey(trigger, key);

      expect(dropdown.state.open).toBe(true);
      expect(document.activeElement).toBe(getItem(itemName));
    });

    it('should focus the first item again after opening on the last one', () => {
      const { dropdown, getItem, trigger } = buildMenu();

      dispatchKey(trigger, 'ArrowUp');
      dropdown.hide();
      jest.runAllTimers();
      dropdown.show();
      jest.runAllTimers();

      expect(document.activeElement).toBe(getItem('Edit'));
    });

    it('should focus the first item when reopened after ArrowUp on the trigger of an open menu', () => {
      const { getItem, open, trigger } = buildMenu();

      open();
      trigger.focus();
      dispatchKey(trigger, 'ArrowUp');

      expect(document.activeElement).toBe(getItem('Preview'));

      dispatchKey(getItem('Preview'), 'Escape');
      open();

      expect(document.activeElement).toBe(getItem('Edit'));
    });

    it.each(['ArrowDown', 'ArrowUp'])('should not open a disabled trigger with %s', (key) => {
      const { dropdown, trigger } = buildMenu('a');

      trigger.setAttribute('aria-disabled', 'true');
      dispatchKey(trigger, key);

      expect(dropdown.state.open).toBe(false);
    });

    it('should leave a key with a modifier alone', () => {
      const { dropdown, trigger } = buildMenu();
      const event = new KeyboardEvent('keydown', { key: 'ArrowDown', altKey: true, bubbles: true, cancelable: true });

      trigger.dispatchEvent(event);
      jest.runAllTimers();

      expect(event.defaultPrevented).toBe(false);
      expect(dropdown.state.open).toBe(false);
    });
  });

  describe('keyboard', () => {
    it('should move focus with arrows, skip disabled and hidden items and wrap', () => {
      const { getItem, open } = buildMenu();

      open();
      dispatchKey(getItem('Edit'), 'ArrowUp');

      expect(document.activeElement).toBe(getItem('Preview'));
      expect(getItem('Preview').getAttribute('tabindex')).toBe('0');
      expect(getItem('Edit').getAttribute('tabindex')).toBe('-1');

      dispatchKey(getItem('Preview'), 'ArrowDown');
      dispatchKey(getItem('Edit'), 'ArrowDown');
      dispatchKey(getItem('Duplicate'), 'ArrowDown');

      expect(document.activeElement).toBe(getItem('Delete'));

      dispatchKey(getItem('Delete'), 'ArrowDown');

      expect(document.activeElement).toBe(getItem('Preview'));
    });

    it('should navigate and close on checkbox and radio items like on action items', () => {
      const { dropdown, getItem, menu, open, trigger } = buildMenu();
      const checkbox = getItem('Duplicate');
      const radio = getItem('Delete');

      checkbox.setAttribute('role', 'menuitemcheckbox');
      radio.setAttribute('role', 'menuitemradio');
      menu.setActiveItem(null);

      expect(checkbox.getAttribute('tabindex')).toBe('-1');
      expect(radio.getAttribute('tabindex')).toBe('-1');

      open();
      dispatchKey(getItem('Edit'), 'ArrowDown');

      expect(document.activeElement).toBe(checkbox);
      expect(checkbox.getAttribute('tabindex')).toBe('0');

      // The disabled item between the two is skipped.
      dispatchKey(checkbox, 'ArrowDown');

      expect(document.activeElement).toBe(radio);

      radio.click();

      expect(dropdown.state.open).toBe(false);
      expect(document.activeElement).toBe(trigger);
    });

    it('should move focus to the first and last item with Home and End', () => {
      const { getItem, open } = buildMenu();

      open();
      dispatchKey(getItem('Edit'), 'End');

      expect(document.activeElement).toBe(getItem('Preview'));

      dispatchKey(getItem('Preview'), 'Home');

      expect(document.activeElement).toBe(getItem('Edit'));
    });

    it('should move focus to the next item starting with the typed character', () => {
      const { getItem, open } = buildMenu();

      open();
      dispatchKey(getItem('Edit'), 'd');

      expect(document.activeElement).toBe(getItem('Duplicate'));
    });

    it('should not move focus to a disabled item by typing', () => {
      const { getItem, open } = buildMenu();

      open();
      dispatchKey(getItem('Edit'), 'a');

      expect(document.activeElement).toBe(getItem('Edit'));
    });

    it('should ignore keys from elements that are not items', () => {
      const { menu, open } = buildMenu();

      open();
      const event = dispatchKey(menu.element as HTMLElement, 'ArrowDown');

      expect(event.defaultPrevented).toBe(false);
    });
  });

  describe('closing', () => {
    it('should close on item activation and return focus to the trigger', () => {
      const { dropdown, getItem, open, trigger } = buildMenu();

      open();
      getItem('Edit').click();

      expect(dropdown.state.open).toBe(false);
      expect(document.activeElement).toBe(trigger);
    });

    it('should not close when a disabled item is clicked', () => {
      const { dropdown, getItem, open } = buildMenu();

      open();
      getItem('Archive').click();

      expect(dropdown.state.open).toBe(true);
    });

    it('should activate a link item with Space', () => {
      const { dropdown, getItem, open, trigger } = buildMenu();
      const onClick = jest.fn((event: Event) => event.preventDefault());

      getItem('Preview').addEventListener('click', onClick);
      open();
      getItem('Preview').focus();
      const event = dispatchKey(getItem('Preview'), ' ');

      expect(event.defaultPrevented).toBe(true);
      expect(onClick).toHaveBeenCalledTimes(1);
      expect(dropdown.state.open).toBe(false);
      expect(document.activeElement).toBe(trigger);
    });

    it('should close with Escape from an item and return focus to the trigger', () => {
      const { dropdown, getItem, open, trigger } = buildMenu();

      open();
      dispatchKey(getItem('Edit'), 'Escape');

      expect(dropdown.state.open).toBe(false);
      expect(document.activeElement).toBe(trigger);
    });

    it('should close with Escape from the trigger', () => {
      const { dropdown, open, trigger } = buildMenu();

      open();
      dispatchKey(trigger, 'Escape');

      expect(dropdown.state.open).toBe(false);
      expect(document.activeElement).toBe(trigger);
    });

    it.each(['trigger', 'item'])('should keep Escape from the %s inside the menu', (source) => {
      const { getItem, open, trigger } = buildMenu();
      const onDocumentKeydown = jest.fn();

      document.addEventListener('keydown', onDocumentKeydown);
      open();
      dispatchKey(source === 'trigger' ? trigger : getItem('Edit'), 'Escape');
      document.removeEventListener('keydown', onDocumentKeydown);

      expect(onDocumentKeydown).not.toHaveBeenCalled();
    });

    it('should ignore Escape on a closed menu', () => {
      const { trigger } = buildMenu();
      const event = dispatchKey(trigger, 'Escape');

      expect(event.defaultPrevented).toBe(false);
    });

    it('should close on Tab without moving focus back to the trigger', () => {
      const { dropdown, getItem, open, trigger } = buildMenu();

      open();
      const event = dispatchKey(getItem('Edit'), 'Tab');

      expect(event.defaultPrevented).toBe(false);
      expect(dropdown.state.open).toBe(false);
      expect(document.activeElement).not.toBe(trigger);
    });
  });

  describe('dispose', () => {
    it('should remove the listeners', () => {
      const { dropdown, menu, trigger } = buildMenu();

      menu.dispose();
      dispatchKey(trigger, 'ArrowDown');

      expect(dropdown.state.open).toBe(false);
    });
  });
});
