---
title: Utilities
---

## Display

Controls the display mode of an element with the [display](https://developer.mozilla.org/en-US/docs/Web/CSS/display) CSS property.

| CSS value    | All breakpoints | Tablet and larger     | Desktop and larger     | Print                |
| ------------ | --------------- | --------------------- | ---------------------- | -------------------- |
| block        | d-block         | d-tablet-block        | d-desktop-block        | d-print-block        |
| contents     | d-contents      | d-tablet-contents     | d-desktop-contents     | d-print-contents     |
| flex         | d-flex          | d-tablet-flex         | d-desktop-flex         | d-print-flex         |
| grid         | d-grid          | d-tablet-grid         | d-desktop-grid         | d-print-grid         |
| inline       | d-inline        | d-tablet-inline       | d-desktop-inline       | d-print-inline       |
| inline-block | d-inline-block  | d-tablet-inline-block | d-desktop-inline-block | d-print-inline-block |
| inline-flex  | d-inline-flex   | d-tablet-inline-flex  | d-desktop-inline-flex  | d-print-inline-flex  |
| none         | d-none          | d-tablet-none         | d-desktop-none         | d-print-none         |

Use print utilities to reveal content that is collapsed or hidden on screen (for example list items behind “show more”),
or to hide interactive chrome such as show-more toggles when printing. Pair `d-none` with a matching
`d-print-*` class whose display value matches the component’s own display (for example `d-print-block` or
`d-print-inline-block`) on the hidden content, and `d-print-none` on the toggle. To open closed Collapse
panels in print, add the `is-open-on-print` class (or the React `isOpenOnPrint` prop) and hide their
triggers with `d-print-none`.

## Margin

Controls outer spacing of an element using [margin-\*](https://developer.mozilla.org/en-US/docs/Web/CSS/margin) CSS properties.

| CSS property  | All breakpoints        | Tablet and larger                    | Desktop and larger                     |
| ------------- | ---------------------- | ------------------------------------ | -------------------------------------- |
| margin        | m-&lt;0–1700> mt-auto  | m-tablet-&lt;0–1700> m-tablet-auto   | m-desktop-&lt;0–1700> m-desktop-auto   |
| margin-top    | mt-&lt;0–1700> mt-auto | mt-tablet-&lt;0–1700> mt-tablet-auto | mt-desktop-&lt;0–1700> mt-desktop-auto |
| margin-right  | mr-&lt;0–1700> mr-auto | mr-tablet-&lt;0–1700> ml-tablet-auto | mr-desktop-&lt;0–1700> mr-desktop-auto |
| margin-bottom | mb-&lt;0–1700> mb-auto | mb-tablet-&lt;0–1700> mb-tablet-auto | mb-desktop-&lt;0–1700> mb-desktop-auto |
| margin-left   | ml-&lt;0–1700> ml-auto | ml-tablet-&lt;0–1700> ml-tablet-auto | ml-desktop-&lt;0–1700> ml-desktop-auto |
| margin-inline | mx-&lt;0–1700> mx-auto | mx-tablet-&lt;0–1700> mx-tablet-auto | mx-desktop-&lt;0–1700> mx-desktop-auto |
| margin-block  | my-&lt;0–1700> my-auto | my-tablet-&lt;0–1700> my-tablet-auto | my-desktop-&lt;0–1700> my-desktop-auto |

## Padding

Controls inner spacing of an element using [padding-\*](https://developer.mozilla.org/en-US/docs/Web/CSS/padding) CSS properties.

| CSS property   | All breakpoints | Tablet and larger     | Desktop and larger     |
| -------------- | --------------- | --------------------- | ---------------------- |
| padding        | p-&lt;0-1700>   | p-tablet-&lt;0-1700>  | p-desktop-&lt;0-1700>  |
| padding-top    | pt-&lt;0–1700>  | pt-tablet-&lt;0–1700> | pt-desktop-&lt;0–1700> |
| padding-right  | pr-&lt;0–1700>  | pr-tablet-&lt;0–1700> | pr-desktop-&lt;0–1700> |
| padding-bottom | pb-&lt;0–1700>  | pb-tablet-&lt;0–1700> | pb-desktop-&lt;0–1700> |
| padding-left   | pl-&lt;0–1700>  | pl-tablet-&lt;0–1700> | pl-desktop-&lt;0–1700> |
| padding-inline | px-&lt;0–1700>  | px-tablet-&lt;0–1700> | px-desktop-&lt;0–1700> |
| padding-block  | py-&lt;0–1700>  | py-tablet-&lt;0–1700> | py-desktop-&lt;0–1700> |

## Text Align

Controls text alignment of an element using the [text-align](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align) CSS property.

| CSS value | All breakpoints | Tablet and larger  | Desktop and larger  |
| --------- | --------------- | ------------------ | ------------------- |
| left      | text-left       | text-tablet-left   | text-desktop-left   |
| right     | text-right      | text-tablet-right  | text-desktop-right  |
| center    | text-center     | text-tablet-center | text-desktop-center |

## Text Color

Controls text color of an element using the [color](https://developer.mozilla.org/en-US/docs/Web/CSS/color) CSS property.

| Text color                 | All breakpoints                 |
| -------------------------- | ------------------------------- |
| primary                    | text-primary                    |
| secondary                  | text-secondary                  |
| tertiary                   | text-tertiary                   |
| emotion-danger-basic       | text-emotion-danger-basic       |
| emotion-danger-subtle      | text-emotion-danger-subtle      |
| emotion-informative-basic  | text-emotion-informative-basic  |
| emotion-informative-subtle | text-emotion-informative-subtle |
| emotion-success-basic      | text-emotion-success-basic      |
| emotion-success-subtle     | text-emotion-success-subtle     |
| emotion-warning-basic      | text-emotion-warning-basic      |
| emotion-warning-subtle     | text-emotion-warning-subtle     |
| accent-01-basic            | text-accent-01-basic            |
| accent-01-subtle           | text-accent-01-subtle           |
| accent-02-basic            | text-accent-02-basic            |
| accent-02-subtle           | text-accent-02-subtle           |

## Border Radius

Controls border radius of an element using the [border-radius](https://developer.mozilla.org/en-US/docs/Web/CSS/border-radius) CSS property.

| Border radius | All breakpoints | Tablet and larger   | Desktop and larger   |
| ------------- | --------------- | ------------------- | -------------------- |
| radius-0      | rounded-0       | rounded-tablet-0    | rounded-desktop-0    |
| radius-100    | rounded-100     | rounded-tablet-100  | rounded-desktop-100  |
| radius-200    | rounded-200     | rounded-tablet-200  | rounded-desktop-200  |
| radius-300    | rounded-300     | rounded-tablet-300  | rounded-desktop-300  |
| radius-400    | rounded-400     | rounded-tablet-400  | rounded-desktop-400  |
| radius-500    | rounded-500     | rounded-tablet-500  | rounded-desktop-500  |
| radius-full   | rounded-full    | rounded-tablet-full | rounded-desktop-full |

To set the radius per corner, use `rounded-top-start-<radius>`, `rounded-top-end-<radius>`,
`rounded-bottom-end-<radius>` and `rounded-bottom-start-<radius>`. Corners use logical directions, so they flip in RTL.
The breakpoint comes after the corner name, e.g. `rounded-top-start-tablet-<radius>`
(not `rounded-tablet-top-start-<radius>`).

| Corner       | All breakpoints                 | Tablet and larger                      | Desktop and larger                      |
| ------------ | ------------------------------- | -------------------------------------- | --------------------------------------- |
| Top start    | `rounded-top-start-<radius>`    | `rounded-top-start-tablet-<radius>`    | `rounded-top-start-desktop-<radius>`    |
| Top end      | `rounded-top-end-<radius>`      | `rounded-top-end-tablet-<radius>`      | `rounded-top-end-desktop-<radius>`      |
| Bottom end   | `rounded-bottom-end-<radius>`   | `rounded-bottom-end-tablet-<radius>`   | `rounded-bottom-end-desktop-<radius>`   |
| Bottom start | `rounded-bottom-start-<radius>` | `rounded-bottom-start-tablet-<radius>` | `rounded-bottom-start-desktop-<radius>` |

## Border Color

Controls border color of an element using the [border-color](https://developer.mozilla.org/en-US/docs/Web/CSS/border-color) CSS property.

| Border color               | All breakpoints                   |
| -------------------------- | --------------------------------- |
| basic                      | border-basic                      |
| emotion-danger-basic       | border-emotion-danger-basic       |
| emotion-danger-subtle      | border-emotion-danger-subtle      |
| emotion-informative-basic  | border-emotion-informative-basic  |
| emotion-informative-subtle | border-emotion-informative-subtle |
| emotion-success-basic      | border-emotion-success-basic      |
| emotion-success-subtle     | border-emotion-success-subtle     |
| emotion-warning-basic      | border-emotion-warning-basic      |
| emotion-warning-subtle     | border-emotion-warning-subtle     |
| accent-01-basic            | border-accent-01-basic            |
| accent-01-subtle           | border-accent-01-subtle           |
| accent-02-basic            | border-accent-02-basic            |
| accent-02-subtle           | border-accent-02-subtle           |

## Background Color

Controls background color of an element using the [background-color](https://developer.mozilla.org/en-US/docs/Web/CSS/background-color) CSS property.

| Background color           | All breakpoints               |
| -------------------------- | ----------------------------- |
| primary                    | bg-primary                    |
| secondary                  | bg-secondary                  |
| tertiary                   | bg-tertiary                   |
| emotion-danger-basic       | bg-emotion-danger-basic       |
| emotion-danger-subtle      | bg-emotion-danger-subtle      |
| emotion-informative-basic  | bg-emotion-informative-basic  |
| emotion-informative-subtle | bg-emotion-informative-subtle |
| emotion-success-basic      | bg-emotion-success-basic      |
| emotion-success-subtle     | bg-emotion-success-subtle     |
| emotion-warning-basic      | bg-emotion-warning-basic      |
| emotion-warning-subtle     | bg-emotion-warning-subtle     |
| accent-01-basic            | bg-accent-01-basic            |
| accent-01-subtle           | bg-accent-01-subtle           |
| accent-02-basic            | bg-accent-02-basic            |
| accent-02-subtle           | bg-accent-02-subtle           |

## Background Gradient

Controls background gradient of an element using the [background-image](https://developer.mozilla.org/en-US/docs/Web/CSS/background-image) CSS property.

| Background gradient | All breakpoints       | Tablet and larger            | Desktop and larger           |
| ------------------- | --------------------- | ---------------------------- | ---------------------------- |
| gradient-primary    | bg-gradient-primary   | bg-gradient-tablet-primary   | bg-gradient-desktop-primary  |
| gradient-secondary  | bg-gradient-secondary | bg-gradient-tablet-secondary | bg-gradient-tablet-secondary |
