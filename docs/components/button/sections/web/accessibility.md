## Accessibility

⚠️ **Accessibility note:** Always use `accessibility-hidden` class for the accessible label and add `aria-hidden="true"` to the
visible text or add `aria-label` to the button. Using `display: none` utility classes (like `d-tablet-none`)
hides content from screen readers, so the `accessibility-hidden` class ensures the label is always accessible
regardless of viewport size.

⚠️ Even when just the icon is meant to be visible, remember to include an accessible button label
for users with assistive technologies:

### Using `aria-label`

For example, add the `aria-label` attribute to the Button:

```html
<button type="button" class="Button Button--primary Button--medium Button--symmetrical" aria-label="Menu">
  <svg class="Icon" width="20" height="20" aria-hidden="true">
    <use href="/icons/svg/sprite.svg#hamburger" />
  </svg>
</button>
```

### Using `accessibility-hidden`

Alternatively, use the `accessibility-hidden` class:

```html
<button type="button" class="Button Button--primary Button--medium Button--symmetrical">
  <svg class="Icon" width="20" height="20" aria-hidden="true">
    <use href="/icons/svg/sprite.svg#hamburger" />
  </svg>
  <span class="accessibility-hidden">Menu</span>
</button>
```

### Using Tooltip

[Icon-only buttons](#icon-only-button) should be only used for familiar, easily recognizable actions.
In other cases, consider displaying the button label in a [Tooltip][readme-tooltip]:

```html
<div class="Tooltip d-inline-block" data-spirit-element="tooltip">
  <button
    type="button"
    class="Button Button--primary Button--medium Button--symmetrical"
    data-spirit-toggle="tooltip"
    data-spirit-target="#my-tooltip"
    aria-describedby="my-tooltip"
  >
    <svg class="Icon" width="20" height="20" aria-hidden="true">
      <use href="/icons/svg/sprite.svg#info" />
    </svg>
    <span class="accessibility-hidden">I have a tooltip!</span>
  </button>
  <div id="my-tooltip" class="TooltipPopover color-scheme-on-neutral-basic">
    Hello there!
    <span class="Tooltip__arrow" data-spirit-element="arrow"></span>
  </div>
</div>
```

👉 See the [Tooltip][readme-tooltip] documentation for more examples.

[readme-tooltip]: https://github.com/lmc-eu/spirit-design-system/blob/main/packages/web/src/scss/components/Tooltip/README.md
