---
title: Progress Bar
---

## Accessibility

The majority of accessibility issues are already guaranteed by implementation. In the case of modifications or composition in HTML, please follow the recommendations below.

- ProgressBar must always have an accessible name, provided through a visible Label or aria-label.

- The native &lt;progress> element communicates its current numeric value to assistive technologies.

- Use accessible value text when the numeric value alone does not adequately describe the progress.

- Do not rely on color alone to communicate status.

- Progress value changes are not automatically announced. If important milestones such as completion need to be announced, provide a separate polite live region.

- Avoid announcing every progress update, as frequent announcements can overwhelm screen-reader users.

- When ProgressBar describes the loading state of a specific region, associate the progress indicator with that region and communicate its busy state appropriately.
