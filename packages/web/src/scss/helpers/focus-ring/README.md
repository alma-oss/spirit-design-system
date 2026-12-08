# Focus Ring

Demo of the adaptive focus ring behind the `enable-v6-adaptive-focus-ring` feature flag.

## Feature Flag: Adaptive Focus Ring

By default, most interactive elements show the browser's focus outline, and form fields use a box shadow. Enable
the adaptive focus ring using the `spirit-feature-enable-v6-adaptive-focus-ring` CSS class on a parent element or
using the `$enable-v6-adaptive-focus-ring` Sass flag.
When enabled, every focused element gets a 2px `outline` with a 2px offset. Its color follows the background
the ring sits on: black at 80% opacity on a light background, white at 80% opacity on a dark one.

```html
<div class="spirit-feature-enable-v6-adaptive-focus-ring">
  <div class="Tag Tag--medium color-scheme-on-neutral-basic">
    <span>Tag</span>
    <button type="button" class="ControlButton ControlButton--xsmall ControlButton--symmetrical">
      <svg class="Icon" width="16" height="16" aria-hidden="true">
        <use href="/assets/icons/svg/sprite.svg#close" />
      </svg>
      <span class="accessibility-hidden">Remove</span>
    </button>
  </div>
</div>
```

- The ring sits on the parent's background, so the parent resolves `--spirit-local-background-color` and picks the
  color. A focused surface (such as an interactive `Tag` or a `Button`) never reads its own fill.
- A focusable child follows its surface's `:hover` and `:active` fill, because the surface rewrites
  `--spirit-local-background-color`.
- A stretched `CardLink` hands its ring to the whole `Card`. Other focusable elements inside the Card keep their own.
- Components that style their own focus state (form fields, `Slider`) keep it.
- `outline` stays visible in forced colors (high contrast) mode, where browsers remove box shadows.
- Without relative color syntax the ring is always black at 80% opacity, so it is barely visible on dark surfaces.

## Custom Properties

| Custom property                           | Default | Meaning                                                           |
| ----------------------------------------- | ------- | ----------------------------------------------------------------- |
| `--spirit-focus-ring-alpha`               | `0.8`   | Opacity of the ring: black on a light background, white on a dark |
| `--spirit-focus-ring-lightness-threshold` | `0.6`   | Background lightness (OKLCH) where the ring switches to white     |
