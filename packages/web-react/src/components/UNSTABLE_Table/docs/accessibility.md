---
title: UNSTABLE_Table
---

## Accessibility

The majority of accessibility issues are already guaranteed by implementation. In the case of modifications or composition in HTML, please follow the recommendations below.

### **Semantics**

- Use native semantic table markup: &lt;thead>, &lt;tbody>, &lt;tfoot>, &lt;tr>, &lt;th>, and &lt;td>.

- Always mark header cells with &lt;th> instead of styled &lt;td> cells.

- Add the scope attribute to header cells (scope="col" for column headers and scope="row" for row headers) so screen readers associate every data cell with its headers.

### **Labels and Captions**

- Provide a &lt;caption> element (or aria-label / aria-labelledby) to describe the purpose of the table for screen reader users.

### **Responsive Overflow and Keyboard**

- When a table scrolls horizontally on smaller screens, ensure keyboard users can scroll the container and that the table remains readable at 200% zoom.

- If table cells contain interactive controls (links, buttons, checkboxes), ensure every control has a clear accessible name referencing its row context (e.g., “Edit Sarah Johnson” rather than just “Edit”).

### **Contrast**

- Ensure text, borders, striped row backgrounds, and hover highlights all meet **WCAG AA** contrast requirements.
