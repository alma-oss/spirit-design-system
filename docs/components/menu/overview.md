---
title: Menu
---

#### Component Status

Figma

\-

Status

Stable

HTML

Up to date

React

Up to date

### **Design Usage**

A **Menu** is a list of **actions** that opens from a trigger (usually a **Button** or an icon button) and closes once an action is chosen. It builds on the **Dropdown**, which handles opening, closing, and positioning, and adds the keyboard interaction and semantics of a menu: arrow keys move between actions, typing jumps to an action, and **Esc** returns focus to the trigger.

---

### **When to Use**

- To offer a **short list of actions** for an item or a view (e.g., Edit, Download, Hide in a list row or a card).

- For **secondary or overflow actions** that would clutter the layout if shown all at once.

- When the actions are **commands**, not content or form controls.

---

### **When Not to Use**

- For **site or app navigation** – keep the links in [Navigation](/components/navigation); a menu is not announced as a list of links.

- For **forms, filters, or mixed content** in a popover – use [Dropdown](/components/dropdown) on its own.

- For **actions that should always be visible** – use [Toolbar](/components/toolbar) or [Action Group](/components/action-group).

- To **choose a value** from a list of options – use [Select](/components/select).

- For **one action** – use [Button](/components/button).

---

### **Best Practices**

There are general recommendations which doesn’t have to be tightly coupled to our implementation. If you find that some features are missing, please contact the Spirit team.

- Anchor the Menu to a **clear trigger** and give an icon-only trigger an accessible name.

- Keep the list **short and scannable**; group related actions together and put the destructive one last.

- Write action labels as **verbs** that describe the result (e.g., “Download”, not “File”).

- Keep unavailable actions **visible but disabled**, so users learn they exist.

- Let the Menu **close after an action** and return focus to the trigger.

- Do not put **interactive elements** (such as buttons or links) inside an action.
