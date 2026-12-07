# Menu

A `Menu` is a list of actions that opens from a trigger and closes once one is chosen, for example the actions for an
item in a list. It builds on the [Dropdown][dropdown], which opens, closes and positions the popover. The Menu adds the
[menu button keyboard interaction][apg-menu-button] that the `menu` role promises.

Use a menu only for actions. For other content in a popover, such as form fields, text, or links mixed with other
content, use the [Dropdown][dropdown] on its own, which is a dialog. Do not use a menu for site navigation: a menu item
is not announced as a link, and Tab skips the whole menu. Keep the links of a navigation as links and show a
subnavigation with a button that has `aria-expanded`, following the
[disclosure navigation pattern][apg-disclosure-navigation].

## Basic Usage

You write the roles, as in any Spirit markup, and the Menu plugin provides the keyboard behaviour. Setting `role="menu"`
without the plugin gives a widget that announces a keyboard contract it does not honour.

```html
<div class="Dropdown">
  <button
    type="button"
    data-spirit-toggle="dropdown"
    data-spirit-target="#menu-default"
    class="Button Button--primary Button--medium"
    aria-expanded="false"
    aria-haspopup="menu"
    aria-controls="menu-default-list"
  >
    Actions
  </button>
  <div
    class="DropdownPopover placement-bottom-start"
    role="presentation"
    data-spirit-placement="bottom-start"
    id="menu-default"
  >
    <div role="menu" aria-label="Actions" aria-orientation="vertical" id="menu-default-list">
      <button type="button" role="menuitem" class="Item Item--medium">
        <span class="Item__content" role="presentation">
          <span class="Label Label--medium element-stretched">Edit</span>
        </span>
      </button>
      <button type="button" role="menuitem" class="Item Item--medium">
        <span class="Item__content" role="presentation">
          <span class="Label Label--medium element-stretched">Download</span>
        </span>
      </button>
      <button type="button" role="menuitem" class="Item disabled Item--medium text-color-scheme" disabled>
        <span class="Item__content" role="presentation">
          <span class="Label Label--medium element-stretched">Copy link</span>
        </span>
      </button>
    </div>
  </div>
</div>
```

- The trigger is a `Dropdown` trigger with `aria-haspopup="menu"` and `aria-controls` pointing at the menu.
- The popover is presentational (`role="presentation"`), so it is not announced as a dialog around the menu.
- The menu has `role="menu"`, `aria-orientation="vertical"`, an `id`, and a name from `aria-label` or `aria-labelledby`.
- Each action has `role="menuitem"`. Use a `button`, or an `a` for an action that navigates.

## JavaScript Plugin

The `Menu` plugin is bound to the `role="menu"` element and finds its trigger through `aria-controls`, or through the
popover the trigger targets. Menus are set up when the page loads, so they can be opened from the keyboard before the
first click. For markup added later, call `loadComponents(root)`.

```js
import { Menu } from '@alma-oss/spirit-web';

Menu.getOrCreateInstance(document.querySelector('#menu-default-list'));
```

The plugin does not change the roles and ARIA attributes you wrote. It adds:

- **Enter**, **Space**, or **Arrow Down** on the trigger opens the menu and moves focus to the first item.
  **Arrow Up** opens it and moves focus to the last item. Arrow keys on the trigger of an open menu move focus into it.
- **Arrow Down/Up** move focus between items and wrap around, **Home/End** move focus to the first/last item.
- Typing a character moves focus to the next item whose label starts with it.
- Activating an item closes the menu and returns focus to the trigger. **Escape** does the same.
- **Tab** and **Shift+Tab** close the menu and move focus on, out of the menu.
- Disabled and hidden items are skipped. The plugin keeps one item in the Tab order with `tabindex="0"` and sets
  `tabindex="-1"` on the others, so you do not need to write `tabindex` on the items.

Do not combine it with `data-spirit-dropdown-keyboard` on the same trigger, as both handle the arrow keys.

[apg-disclosure-navigation]: https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/
[apg-menu-button]: https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/
[dropdown]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web/src/scss/components/Dropdown/README.md
