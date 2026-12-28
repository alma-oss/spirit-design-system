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

[readme-grid]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/Grid/README.md
[readme-hidden]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/Hidden/README.md
[readme-icon]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/Icon/README.md
[readme-icon-api]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/Icon/README.md#api
[readme-visually-hidden]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/src/components/VisuallyHidden/README.md
