---
title: UNSTABLE_SplitTag
---

## Accessibility

The majority of accessibility issues are already guaranteed by implementation. In the case of modifications or composition in HTML, please follow the recommendations below.

### **Semantics and Grouping**

- UNSTABLE\_SplitTag does not apply grouping semantics by default. When segments represent one logical filter or control, add role="group" and an accessible name via aria-label or aria-labelledby.

- Never nest interactive elements inside one another: make the **Tag** segment the single interactive button (elementType="button" or DropdownTrigger with elementType=\{Tag\}) and render any inner **ControlButton** as a decorative span with aria-hidden="true".

### **Labels**

- When opening a **Dropdown** with selectable options (role="listbox"), use useSplitTagListboxKeyboard (or equivalent) to support **Arrow Up / Down**, **Home / End**, type-ahead search, **Enter / Space** to select, and **Esc** to close.

- Keep listbox options plain — do not place nested buttons, links, or checkboxes inside role="listbox" items.

### **Disabled State and Contrast**

- Setting isDisabled on UNSTABLE\_SplitTag disables nested Tags, Items, and ControlButtons consistently (individual segments can override it if needed).

- Ensure text, icons, and segment dividers meet **WCAG AA** contrast requirements in both default and isSubtle variants.
