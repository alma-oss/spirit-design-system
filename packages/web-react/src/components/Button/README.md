# Button

Button allows users to take actions.

## Basic Usage

```tsx
<Button color="primary">Click me</Button>
```

## Color Variants

There are several color variants of Button to choose from:

- primary, secondary, tertiary
- plain (with a transparent background)
- emotion colors: success, informative, warning, danger

```tsx
<Button>Primary</Button>
<Button color="secondary">Secondary</Button>
<Button color="tertiary">Tertiary</Button>
<Button color="plain">Plain</Button>
<Button color="success">Success</Button>
<Button color="informative">Informative</Button>
<Button color="warning">Warning</Button>
<Button color="danger">Danger</Button>
```

## Sizes

Button comes in three available sizes:

```tsx
<Button size="small">Small</Button>
<Button>Medium</Button>
<Button size="large">Large</Button>
```

## Icons

To insert an icon into a button, use the [Icon][readme-icon] component with proper spacing:

```tsx
<Button>
  <Icon name="hamburger" />
  Menu
</Button>
```

### Icon-Only Button

Use the `isSymmetrical` prop when you only need a compact, icon-only button:

```tsx
<Button isSymmetrical>
  <Icon name="hamburger" />
  <VisuallyHidden>Menu</VisuallyHidden>
</Button>
```

⚠️ **Accessibility note:** Remember to always provide an accessible label anytime you are hiding the text label.
Learn more about it in the [Accessibility](#accessibility) section.

### Default Icon Sizes

Button automatically sets a default size for the [Icon][readme-icon] component used inside.

| Button Size | Icon Size |
| ----------- | --------- |
| small       | 16 px     |
| medium      | 20 px     |
| large       | 24 px     |

An Icon without `boxSize` inherits this size from the Button. You can always set your desired size with the [`boxSize`][readme-icon-api] prop.

## Responsive Button

Responsive buttons are buttons that toggle between displaying icon or text label depending on the viewport size.
They combine the usage of:

- [Icon][readme-icon] component
- `isSymmetrical` prop to make the button symmetrical when only the icon is visible
- [Hidden][readme-hidden] component to control visibility of a visual text label
- [VisuallyHidden][readme-visually-hidden] component to provide an accessible label

⚠️ **Accessibility note:** Remember to always provide an accessible label anytime you are hiding the text label.
Learn more about it in the [Accessibility](#accessibility) section.

### Examples

Icon on mobile, text label from tablet onwards:

```tsx
<Button isSymmetrical={{ mobile: true, tablet: false }}>
  <Icon name="hamburger" />
  <VisuallyHidden>Menu</VisuallyHidden>
  <Hidden on="mobile" aria-hidden="true">
    Menu
  </Hidden>
</Button>
```

Text label on mobile, icon from tablet onwards:

```tsx
<Button isSymmetrical={{ tablet: true }}>
  <Icon name="hamburger" />
  <VisuallyHidden>Menu</VisuallyHidden>
  <Hidden from="tablet" aria-hidden="true">
    Menu
  </Hidden>
</Button>
```

## Full-Width Button

To span a `Button` to the full width of its parent, you can use CSS utility classes or `Grid` to achieve the desired layout.

Responsive on all breakpoints:

```tsx
<div className="d-grid">
  <Button>Full-width Button</Button>
</div>
```

Full-width on mobile:

```tsx
<div className="d-grid d-tablet-block">
  <Button>Responsive full-width Button</Button>
</div>
```

Responsive full-width buttons with [Grid][readme-grid]:

```tsx
<Grid cols={{ mobile: 1, tablet: 2 }} spacing="space-1100">
  <Button>Primary responsive full-width Button</Button>
  <Button color="secondary">Secondary responsive full-width Button</Button>
</Grid>
```

## Using a Third-Party Router

When using a third-party component, the Button will inherit all of its attributes.

```tsx
import { RouterLink } from 'react-router-dom';
import { Button } from '@alma-oss/spirit-web-react';

export const Example = () => {
  return (
    <Button elementType={RouterLink} to="/">
      Link to home
    </Button>
  );
};
```

## Custom Spacing

You can use the `spacing` prop to apply custom spacing between button content items (icons and text). The prop
accepts either a spacing token (e.g. `space-600`) or an object with breakpoint keys and spacing token values.

Custom spacing:

```jsx
<Button spacing="space-600">
  <Icon name="hamburger" />
  Menu
</Button>
```

Custom responsive spacing:

```jsx
<Button spacing={{ mobile: 'space-400', tablet: 'space-600', desktop: 'space-800' }}>
  <Icon name="hamburger" />
  Menu
</Button>
```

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

## API

| Name            | Type                                                                                                       | Default     | Required | Description                                                                                                                                                       |
| --------------- | ---------------------------------------------------------------------------------------------------------- | ----------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`      | `ReactNode`                                                                                                | —           | ✕        | The content to display in the component.                                                                                                                          |
| `color`         | [ComponentButtonColorNamesType][readme-generated-types] \| [EmotionColorNamesType][readme-generated-types] | `primary`   | ✕        | The color variant of the button, either a component color or an emotion color.                                                                                    |
| `elementType`   | `ElementType`                                                                                              | `button`    | ✕        | The HTML element or React component to render. When changed, the component will render as the specified element while preserving all component-specific behavior. |
| `isDisabled`    | `boolean`                                                                                                  | `false`     | ✕        | Whether the button is disabled.                                                                                                                                   |
| `isLoading`     | `boolean`                                                                                                  | `false`     | ✕        | Whether the button should be in a loading state. A loading button is disabled and shows a Spinner.                                                                |
| `isSymmetrical` | `SingleOrResponsive<boolean>`                                                                              | `false`     | ✕        | Whether the button should be symmetrical. Use an object to set responsive values, for example `{ mobile: true, tablet: false }`.                                  |
| `onClick`       | `(event: ClickEvent) => void`                                                                              | —           | ✕        | Handler that is called when the click is released over the target.                                                                                                |
| `size`          | [Size dictionary][dictionary-size]                                                                         | `medium`    | ✕        | The size variant of the button.                                                                                                                                   |
| `spacing`       | ``SingleOrResponsive<`space-${number}`>``                                                                  | `space-400` | ✕        | Applies custom spacing between button content items. Use an object to set responsive values, for example `{ mobile: 'space-300', tablet: 'space-400' }`.          |
| `type`          | `button` \| `submit` \| `reset`                                                                            | `button`    | ✕        | The type of the button, which sets its behavior when used in an HTML form.                                                                                        |

On top of the API options, the components accept [additional attributes][readme-additional-attributes].
If you need more control over the styling of a component, you can use [style props][readme-style-props]
and [escape hatches][readme-escape-hatches]. For controlling inherited and shared props from ancestors, use
[context props][readme-props-context] mechanisms. The `ref` is forwarded to the root element of the component.

For more information see the [Button][button] component. Button can also bear any appropriate
attributes according to the type of element, for example `name` to use a button as a form data reference.
The default element type for Button is `<button>`. Use `spacing` to apply [custom spacing](#custom-spacing)
between button content items.

[button]: https://github.com/alma-oss/spirit-design-system/tree/main/packages/web/src/scss/components/Button
[dictionary-size]: https://github.com/alma-oss/spirit-design-system/blob/main/docs/DICTIONARIES.md#size
[readme-additional-attributes]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#additional-attributes
[readme-escape-hatches]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#escape-hatches
[readme-generated-types]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#types-generated-from-design-tokens
[readme-grid]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/Grid/README.md
[readme-hidden]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/Hidden/README.md
[readme-icon]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/Icon/README.md
[readme-icon-api]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/Icon/README.md#api
[readme-props-context]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#shared-and-inherited-props
[readme-style-props]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#style-props
[readme-tooltip]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/Tooltip/README.md
[readme-visually-hidden]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/VisuallyHidden/README.md
