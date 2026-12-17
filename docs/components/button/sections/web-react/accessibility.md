## Accessibility

⚠️ **Accessibility note:** Always use `VisuallyHidden` for the accessible label and add `aria-hidden="true"` to the
visible text or add `aria-label` to the button. Using `display: none` utility classes (like `d-tablet-none`)
hides content from screen readers, so the `VisuallyHidden` component ensures the label is always accessible
regardless of viewport size.

⚠️ Even when just the icon is meant to be visible, remember to include an accessible button label
for users with assistive technologies:

### Using `aria-label`

For example, add the `aria-label` attribute to the Button:

```tsx
<Button isSymmetrical aria-label="Menu">
  <Icon name="hamburger" />
  <Hidden on="mobile" aria-hidden="true">
    Menu
  </Hidden>
</Button>
```

### Using VisuallyHidden

Alternatively, use the [VisuallyHidden][readme-visually-hidden] component:

```tsx
<Button isSymmetrical>
  <Icon name="hamburger" />
  <VisuallyHidden>Menu</VisuallyHidden>
</Button>
```

### Using Tooltip

[Icon-only buttons](#icon-only-button) should be only used for familiar, easily recognizable actions.
In other cases, consider displaying the button label in a [Tooltip][readme-tooltip]:

```tsx
import React, { useState } from 'react';
import { Button, Tooltip, TooltipTrigger, TooltipPopover } from '@alma-oss/spirit-web-react';

export const Example = () => {
  const [open, setOpen] = useState(false);

  return (
    <Tooltip id="tooltip" isOpen={open} onToggle={setOpen}>
      <TooltipTrigger elementType={Button}>I have a tooltip!</TooltipTrigger>
      <TooltipPopover>Hello there!</TooltipPopover>
    </Tooltip>
  );
};
```

👉 See the [Tooltip][readme-tooltip] documentation for more examples.

[readme-tooltip]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/Tooltip/README.md
[readme-visually-hidden]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/VisuallyHidden/README.md
