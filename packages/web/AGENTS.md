# Spirit Web Agent Instructions

## Component Folder

A component lives in `src/scss/components/<Component>/`. Use `Button` as the reference.

Example of the component folder:

```text
<Component>/
├── _<Component>.scss   # styles
├── _theme.scss         # theme tokens (optional)
├── _tools.scss         # the component's mixins (optional)
├── index.scss          # forwards the partials; register the component in src/scss/components/index.scss
├── README.md           # documents the markup; keep its examples identical to the web-react package README, built from `docs/components/<slug>/sections` when the spec has `$extensions.spirit.readme`
├── preview.html        # bare demo content, the docsite reads it directly
└── index.html          # layout shell that includes the preview through a Handlebars partial
```

## JS Plugins

Adding a JS plugin to `src/js/` is fine. Plugins follow the Bootstrap style: a class extending `BaseComponent`,
data attributes and ARIA for configuration, and `registerAutoload` for instantiation.

Before adding a plugin:

1. Look up how Bootstrap solves the same problem (its plugin source and docs).
2. Suggest the approach to the user: a new plugin, an extension of an existing one, or none, and why.
3. Build it only after the user agrees.

Rules for a plugin:

- Keep it generic and cover it with unit tests in `src/js/__tests__/`.
- Register it in `index.esm.ts` and `index.umd.ts`.

Demo scripts next to a component, for example `UNSTABLE_Combobox/combobox-demo.mjs`, only use these plugins or
extend them when necessary. They do not hold behavior of their own that belongs in a plugin.

## Rules

- Every demo has a matching example in `packages/web-react` with the same content and markup.
- Use BEM-style classes owned by the component block (`.Component`, `.Component--modifier`, `.Component__element`).
- Never style other components' classes. If affecting another component's visual is absolutely needed,
  do it via CSS custom properties.
- Before finishing, run `yarn workspace @alma-oss/spirit-web test`. It runs lint, types, and unit tests.
