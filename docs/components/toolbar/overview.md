---
title: Toolbar
---

#### Component Status

Figma

\-

Status

Stable

HTML

\-

React

Up to date

### **Design Usage**

A **Toolbar** groups **three or more frequently used, persistent actions** (such as document or editor controls) into a single Tab stop with arrow-key navigation. Unlike **Navigation**, which represents a site or section landmark, Toolbar is strictly for contextual actions and composes with **Navigation** for horizontal or vertical layout.

---

### **When to Use**

- To group **three or more visible actions** that operate on the current content or view (e.g., Preview, Download, Share, More in a document or CV editor).

- When keyboard users benefit from **reducing Tab stops** by navigating related controls with **Arrow** keys.

- To combine mixed action controls — such as **NavigationAction**, **Button**, **ButtonLink**, **NavigationAvatar**, or **DropdownTrigger** — in one cohesive bar.

- For either **horizontal** or **vertical** action bars alongside editable content.

---

### **When Not to Use**

- For **one or two actions** – use [Button](/components/button) or [Action Group](/components/action-group) instead.

- For **site- or app-level navigation** between pages or sections – use [Navigation](/components/navigation).

- To switch between **related content panels** on the same page – use [Tabs](/components/tabs).

- For **mutually exclusive view or mode toggles** (e.g., “List / Grid”) – use [Segmented Control](/components/segmented-control).

---

### **Best Practices**

There are general recommendations which doesn’t have to be tightly coupled to our implementation. If you find that some features are missing, please contact the Spirit team.

- Always provide a clear accessible name (aria-label or aria-labelledby), especially when more than one toolbar appears on the same page.

- Keep the toolbar **focused and scannable** – place secondary or overflow actions inside a **Dropdown**.

- Let the **Toolbar** orientation drive the layout (horizontal or vertical) – do not override Navigation direction or set it as a nav landmark.

- Keep actions **consistently visible**; disabled controls remain visible in the layout and are skipped during keyboard navigation.

- Place independent controls such as **form fields or search inputs** outside NavigationItem so they keep their own Tab stop and arrow-key behavior.
