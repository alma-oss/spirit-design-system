# Tag

Tag is a visual label used to categorize, organize, or indicate the status of items.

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

## API

| Name            | Type                                                                       | Default   | Required | Description                                                                                                                                                       |
| --------------- | -------------------------------------------------------------------------- | --------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`      | `ReactNode`                                                                | —         | ✕        | The content to display in the component.                                                                                                                          |
| `color`         | [EmotionColorNamesType][readme-generated-types] \| `neutral` \| `selected` | `neutral` | ✕        | The color variant of the tag, either an emotion color, `neutral` or `selected`.                                                                                   |
| `elementType`   | `ElementType`                                                              | `span`    | ✕        | The HTML element or React component to render. When changed, the component will render as the specified element while preserving all component-specific behavior. |
| `isDisabled`    | `boolean`                                                                  | `false`   | ✕        | Whether the tag is disabled.                                                                                                                                      |
| `isSubtle`      | `boolean`                                                                  | `false`   | ✕        | Whether the subtle color variant of the tag is used.                                                                                                              |
| `size`          | [Size Extended dictionary][dictionary-size]                                | `medium`  | ✕        | The size variant of the tag.                                                                                                                                      |
| `textHyphens`   | `auto` \| `none` \| `manual`                                               | —         | ✕        | Hyphens strategy applied to the tag content.                                                                                                                      |
| `textWordBreak` | `normal` \| `anywhere` \| `long-words`                                     | —         | ✕        | Word break strategy applied to the tag content.                                                                                                                   |

On top of the API options, the components accept [additional attributes][readme-additional-attributes].
If you need more control over the styling of a component, you can use [style props][readme-style-props]
and [escape hatches][readme-escape-hatches]. For controlling inherited and shared props from ancestors, use
[context props][readme-props-context] mechanisms. The `ref` is forwarded to the root element of the component.

For detailed information see [Tag][tag] component.

[dictionary-size]: https://github.com/alma-oss/spirit-design-system/blob/main/docs/DICTIONARIES.md#size
[readme-additional-attributes]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#additional-attributes
[readme-escape-hatches]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#escape-hatches
[readme-generated-types]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#types-generated-from-design-tokens
[readme-props-context]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#shared-and-inherited-props
[readme-style-props]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web-react/README.md#style-props
[scott-o-hara-disabling-a-link]: https://www.scottohara.me/blog/2021/05/28/disabled-links.html
[tag]: https://github.com/alma-oss/spirit-design-system/blob/main/packages/web/src/scss/components/Tag/README.md
