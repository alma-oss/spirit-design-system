# Focus Ring (PoC, DS-2995)

⚠️ Experimental. Proves that a single-color `outline` can adapt to the local background.

The ring is painted on the **parent's** background, so the parent computes the color and the focused element inherits it:

```html
<div class="Tag Tag--medium color-scheme-on-neutral-basic">
  <span>Tag</span>
  <button type="button" class="ControlButton ControlButton--xsmall ControlButton--symmetrical focus-ring-poc">
    <svg class="Icon" width="16" height="16" aria-hidden="true">
      <use href="/assets/icons/svg/sprite.svg#close" />
    </svg>
    <span class="accessibility-hidden">Remove</span>
  </button>
</div>
```

- The parent resolves `--spirit-local-background-color` and picks black (`rgb(0 0 0 / 80%)`) or white at the same opacity by its lightness.
- A focused surface (such as an interactive `Tag`) never reads its own fill.
- A focusable child follows its surface's `:hover` and `:active` fill, because the surface rewrites `--spirit-local-background-color`.
- Without relative color syntax the ring is always black at 80% opacity, so it is barely visible on dark surfaces.

## Stretched Links

When a stretched link (such as `CardLink`) makes a whole surface clickable, put `focus-ring-poc-within` on the surface
and `focus-ring-poc-stretched` on the link. The surface then carries the ring instead of the link, and the surface's
parent picks its color. Other focusable elements inside the surface keep their own `focus-ring-poc` ring:

```html
<article class="Card Card--vertical Card--boxed focus-ring-poc-within">
  <div class="CardBody">
    <h4 class="CardTitle">
      <a href="#" class="CardLink focus-ring-poc-stretched">Card title</a>
    </h4>
  </div>
</article>
```

## Custom Properties

| Custom property                           | Default | Meaning                                                           |
| ----------------------------------------- | ------- | ----------------------------------------------------------------- |
| `--spirit-focus-ring-alpha`               | `0.8`   | Opacity of the ring: black on a light background, white on a dark |
| `--spirit-focus-ring-lightness-threshold` | `0.6`   | Background lightness (OKLCH) where the ring switches to white     |
