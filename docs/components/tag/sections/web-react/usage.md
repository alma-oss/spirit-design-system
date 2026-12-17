```tsx
import { Tag } from '@alma-oss/spirit-web-react';
```

```tsx
<Tag>Tag</Tag>
```

## Color Variants

There are several color variants of `Tag` to choose from: neutral, informative, success, warning, danger, and selected.

Each variant also has a subtle version using the `isSubtle` prop:

```tsx
<Tag>Neutral tag</Tag>
<Tag color="informative">Informative tag</Tag>
<Tag color="success">Success tag</Tag>
<Tag color="warning">Warning tag</Tag>
<Tag color="danger">Danger tag</Tag>
<Tag color="selected">Selected tag</Tag>
```

Subtle variants:

```tsx
<Tag isSubtle>Neutral subtle tag</Tag>
<Tag color="informative" isSubtle>Informative subtle tag</Tag>
<Tag color="success" isSubtle>Success subtle tag</Tag>
<Tag color="warning" isSubtle>Warning subtle tag</Tag>
<Tag color="danger" isSubtle>Danger subtle tag</Tag>
```

## Sizes

`Tag` comes in five available sizes: xsmall, small, medium, large, and xlarge.

```tsx
<Tag size="xsmall">XSmall tag</Tag>
<Tag size="small">Small tag</Tag>
<Tag>Medium tag</Tag>
<Tag size="large">Large tag</Tag>
<Tag size="xlarge">XLarge tag</Tag>
```

## With CloseButton

### CloseButton Size Mapping

| Tag Size | CloseButton Size |
| -------- | ---------------- |
| xsmall   | xsmall           |
| small    | xsmall           |
| medium   | xsmall           |
| large    | small            |
| xlarge   | small            |

```tsx
<Tag elementType="div" color="selected">
  <span>Tag label</span>
  <CloseButton size="xsmall" label="Remove Tag label" />
</Tag>
```

## Interactive Tag

Tag can render as a `<button>` or `<a>` element using the `elementType` prop. Hover and active states apply a
dynamically derived background color.

### Button

When `elementType="button"`, `Tag` automatically sets `type="button"` to prevent accidental form submission
(the HTML default for `<button>` is `type="submit"`). You can override it by passing `type` explicitly.

```tsx
<Tag elementType="button">Button tag</Tag>
```

### Link

```tsx
<Tag elementType="a" href="#">
  Link tag
</Tag>
```

## Disabled

Use the `isDisabled` prop to visually disable a `Tag`:

```tsx
<Tag size="small" isDisabled>
  Disabled tag
</Tag>
```

Disabled `Tag` with `CloseButton`:

```tsx
<Tag elementType="div" isDisabled>
  <span>Disabled tag</span>
  <CloseButton size="xsmall" isDisabled label="Remove Disabled tag" />
</Tag>
```

Disabled link Tag:

```tsx
<Tag elementType="a" isDisabled role="link" aria-disabled="true">
  Disabled link tag
</Tag>
```

ℹ️ Read more about this pattern at [Scott O'Hara's blog][scott-o-hara-disabling-a-link].

## Text Hyphens

Use the `textHyphens` prop to set how words should be hyphenated when text wraps across multiple lines.

```tsx
<Tag textHyphens="auto">Hyphens applied automatically when text wraps across multiple lines.</Tag>
```

## Word Break

Use the `textWordBreak` prop to set how words should break when reaching the end of a line.
It's crucial to combine it with [Text Hyphens](#text-hyphens) to maintain readability.

```tsx
<Tag textHyphens="auto" textWordBreak="long-words">
  longtextwithoutspaceslongtextwithoutspaceslongtextwithoutspaces
</Tag>
```

[scott-o-hara-disabling-a-link]: https://www.scottohara.me/blog/2021/05/28/disabled-links.html
