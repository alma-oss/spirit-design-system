# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.2.3](https://github.com/alma-oss/spirit-design-system/compare/%40lmc-eu%2Fspirit-demo-app%403.2.2...%40lmc-eu%2Fspirit-demo-app%403.2.3) (2026-12-09)

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

## [3.2.2](https://github.com/alma-oss/spirit-design-system/compare/%40lmc-eu%2Fspirit-demo-app%403.2.1...%40lmc-eu%2Fspirit-demo-app%403.2.2) (2026-11-13)

### Chores

- **demo:** remove unused Netlify build config #DS-2886 ([58c066a](https://github.com/alma-oss/spirit-design-system/commit/58c066ae739ebfd2ff6bf9d7cc82251eaec56632)), references [#DS-2886](https://github.com/alma-oss/spirit-design-system/issues/DS-2886)

## [3.2.1](https://github.com/alma-oss/spirit-design-system/compare/%40lmc-eu%2Fspirit-demo-app%403.2.0...%40lmc-eu%2Fspirit-demo-app%403.2.1) (2026-10-19)

### Styles

- **demo:** apply lint fixes to vite config ([8f0aa84](https://github.com/alma-oss/spirit-design-system/commit/8f0aa84c66c6a66b7ad5d4869531c9da39f066a7))

## [3.2.0](https://github.com/alma-oss/spirit-design-system/compare/%40lmc-eu%2Fspirit-demo-app%403.1.0...%40lmc-eu%2Fspirit-demo-app%403.2.0) (2026-10-02)

### Features

- **web,web-react:** add `Label` size variants and deprecate bare typography #DS-2651 ([49b156f](https://github.com/alma-oss/spirit-design-system/commit/49b156ffa131e17396d79402d8b0d01d827f5e52)), references [#DS-2651](https://github.com/alma-oss/spirit-design-system/issues/DS-2651)

### Code Refactoring

- **web:** extract helper demo content to preview.html #DS-2777 ([b27eae6](https://github.com/alma-oss/spirit-design-system/commit/b27eae69cf280072148806956475a4c73e5e650c)), references [#DS-2777](https://github.com/alma-oss/spirit-design-system/issues/DS-2777)

## [3.1.0](https://github.com/alma-oss/spirit-design-system/compare/%40lmc-eu%2Fspirit-demo-app%403.0.2...%40lmc-eu%2Fspirit-demo-app%403.1.0) (2026-09-02)

### Features

- **web-react:** introduce `UNSTABLE_DisplayHeading` #DS-2779 ([bc5e2de](https://github.com/alma-oss/spirit-design-system/commit/bc5e2de72c7e1f6dc1c71c134d60f9c2fa2c2469)), references [#DS-2779](https://github.com/alma-oss/spirit-design-system/issues/DS-2779)

## [3.0.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@3.0.1...@lmc-eu/spirit-demo-app@3.0.2) (2026-08-07)

### Bug Fixes

- **demo:** sync theme switcher selects without DOMContentLoaded

### Documentation

- **web,web-react:** use unique aria-label for Navigation landmark in demos #DS-2677, closes [#DS-2677](https://github.com/alma-oss/spirit-design-system/issues/DS-2677)

## [3.0.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@3.0.0...@lmc-eu/spirit-demo-app@3.0.1) (2026-07-29)

### Bug Fixes

- **demo:** dedupe icons build so storybook starts with make start

## [3.0.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@2.1.0...@lmc-eu/spirit-demo-app@3.0.0) (2026-07-08)

### ⚠ BREAKING CHANGES

- **web,web-react:** the `closeButton` prop on `DrawerPanel` is removed.
  Compose the panel from `DrawerPanelHeader` and `DrawerPanelContent`
  instead.
- **web,web-react:** replace `DrawerCloseButton` with `ControlButton` in `Drawer` #DS-2216
- **web:** All `InputContainer` elements now require either
  `InputContainer--fill` or `InputContainer--outline` modifier.
- **web,web-react:** drop has prefix from Stack CSS modifiers #DS-1916
- **web,web-react:** `.Tag--<color>` and `.Tag--subtle` CSS rules are no
  longer emitted. Consumers must apply a `color-scheme-on-*` class (the
  React component does this automatically).
- **web,web-react:** web `Button` emotion variants now require color-scheme
  helper classes for surface colors in markup examples.
- **web:** TextArea now uses InputContainer instead of a custom component.
  CharacterCounter component is now a standalone component.
- **web:** Remove most of the Select styles.
- **web,demo:** replace custom label elements with Label component #DS-2395

### Features

- **demo:** stabilize Header component references
- **web,web-react:** expose `DrawerPanel` composition sub-components #DS-2656, closes [#DS-2656](https://github.com/alma-oss/spirit-design-system/issues/DS-2656)
- **web,web-react:** make form components fluid by default
- **web,web-react:** migrate `Button` and `ButtonLink` to color schemes
- **web,web-react:** migrate `Tag` to color schemes #DS-2456, closes [#DS-2456](https://github.com/alma-oss/spirit-design-system/issues/DS-2456)
- **web,web-react:** replace `DrawerCloseButton` with `ControlButton` in `Drawer` #DS-2216, closes [#DS-2216](https://github.com/alma-oss/spirit-design-system/issues/DS-2216)

### Bug Fixes

- **web:** add missing `.Icon` class to SVG sprite elements

### Documentation

- **web, web-react:** update form field components docs #DS-2653, closes [#DS-2653](https://github.com/alma-oss/spirit-design-system/issues/DS-2653)

### Chores

- **demo:** load new fonts

### Code Refactoring

- **demo:** replace deprecated xlink:href with href in config, closes [#DS-2487](https://github.com/alma-oss/spirit-design-system/issues/DS-2487)
- **repo:** replace deprecated Flex's direction values in Footer demos #DS-1629, closes [#DS-1629](https://github.com/alma-oss/spirit-design-system/issues/DS-1629)
- **web,demo:** replace custom label elements with Label component #DS-2395, closes [#DS-2395](https://github.com/alma-oss/spirit-design-system/issues/DS-2395)
- **web,web-react:** drop has prefix from Stack CSS modifiers #DS-1916, closes [#DS-1916](https://github.com/alma-oss/spirit-design-system/issues/DS-1916)
- **web:** introduce fill and outline variants to form fields #DS-2502, closes [#DS-2502](https://github.com/alma-oss/spirit-design-system/issues/DS-2502)
- **web:** use InputAddon and InputContainer in Select #DS-1668, closes [#DS-1668](https://github.com/alma-oss/spirit-design-system/issues/DS-1668)
- **web:** use InputContainer in TextArea #DS-564, closes [#DS-564](https://github.com/alma-oss/spirit-design-system/issues/DS-564)

### Tests

- **web:** add visual snapshot tests for CSS helpers

## [2.1.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@2.0.6...@lmc-eu/spirit-demo-app@2.1.0) (2026-07-01)

### Features

- **demo:** persist theme switcher selection across navigation

### Chores

- **ci:** include demo app in netlify deploy preview triggers

## [2.0.6](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@2.0.5...@lmc-eu/spirit-demo-app@2.0.6) (2026-05-15)

### Chores

- **demo:** load content from preview files as partial, closes [#DS-2221](https://github.com/alma-oss/spirit-design-system/issues/DS-2221)

## [2.0.5](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@2.0.4...@lmc-eu/spirit-demo-app@2.0.5) (2026-04-13)

### Chores

- **web:** remove silenced deprecation for Sass `mixed-decls` ([9e67174](https://github.com/alma-oss/spirit-design-system/commit/9e67174552fbdf758025ed5fb75f0757396d7de7))

### Code Refactoring

- **demo:** use breakpoint token mixins instead of hardcoded breakpoints ([24b7e6a](https://github.com/alma-oss/spirit-design-system/commit/24b7e6a3373ad44ec042d154c918b7ee13ba875a))

## [2.0.4](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@2.0.3...@lmc-eu/spirit-demo-app@2.0.4) (2026-03-04)

### Chores

- **demo:** import common package from `src` directory ([31eac36](https://github.com/alma-oss/spirit-design-system/commit/31eac365d3c4c7502b1d92669127c17aaa61c5e3))
- **repo:** use catalog instead of package versions ([ddc85ee](https://github.com/alma-oss/spirit-design-system/commit/ddc85ee6813cfa80f69873f07fc1068aaf0a96d9))

### Styles

- **repo:** remove unused `eslint-disable` directive ([02e8fb0](https://github.com/alma-oss/spirit-design-system/commit/02e8fb04cf43c2ed1cb835ba056130cb74e8f056))

## [2.0.3](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@2.0.2...@lmc-eu/spirit-demo-app@2.0.3) (2026-02-20)

### Documentation

- **repo:** migrate links in changelogs ([9feea1b](https://github.com/alma-oss/spirit-design-system/commit/9feea1b51b44ba7a7e99f73b50e311c6ea6d6f46)), closes [#DS-1626](https://github.com/alma-oss/spirit-design-system/issues/DS-1626)

### Dependencies

- Update dependency typescript to v5.8.3 ([6ae7ebc](https://github.com/alma-oss/spirit-design-system/commit/6ae7ebc8acf23c0237a000de719f7b5a522c1eee))

### Chores

- **deps:** update all non-major dependencies ([e568ea0](https://github.com/alma-oss/spirit-design-system/commit/e568ea051d0b4b216646d09193aeb033dcc2ccf6))
- **deps:** update build tools non-major ([8db171a](https://github.com/alma-oss/spirit-design-system/commit/8db171a2f9dc811a16b4bbb088063bb26ade237e))
- **repo:** delete last residuals of the Twig package ([d439ea5](https://github.com/alma-oss/spirit-design-system/commit/d439ea55d912a32fb83a87a7aa899cd40f013f57))
- **repo:** migrate packages repository url to alma-oss github organization ([ff2e427](https://github.com/alma-oss/spirit-design-system/commit/ff2e427a97da8d1e42b386e1701905ec203770a4)), closes [#DS-1626](https://github.com/alma-oss/spirit-design-system/issues/DS-1626)

### Tests

- **repo:** replace external media in the Card component with local encoded data ([bb81716](https://github.com/alma-oss/spirit-design-system/commit/bb81716c1aae8999737dab452531040d4feb6413))

## <small>2.0.2 (2026-02-04)</small>

- chore(ci): disable connection to nx cloud ([3581e3d](https://github.com/lmc-eu/spirit-design-system/commit/3581e3d))
- chore(repo): use Nx project configuration for libraries ([ebc2ff5](https://github.com/lmc-eu/spirit-design-system/commit/ebc2ff5))
- style(repo): apply stylistic rules ([a5d3373](https://github.com/lmc-eu/spirit-design-system/commit/a5d3373))

<a name="2.0.1"></a>

## [2.0.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@2.0.0...@lmc-eu/spirit-demo-app@2.0.1) (2025-12-19)

### Chores

- **deps:** Bump vite from 6.1.0 to 6.3.6 ([6dc2b86](https://github.com/alma-oss/spirit-design-system/commit/6dc2b86))

### Dependencies

- Update dependency vite to v7.0.8 [SECURITY] ([0a10e98](https://github.com/alma-oss/spirit-design-system/commit/0a10e98))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="2.0.0"></a>

# [2.0.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.5.5...@lmc-eu/spirit-demo-app@2.0.0) (2025-12-15)

### BREAKING CHANGES

- **repo:** Abandon demo package ([b65d9ee](https://github.com/alma-oss/spirit-design-system/commit/b65d9ee)), closes [#DS-2173](https://github.com/alma-oss/spirit-design-system/issues/DS-2173)
- **repo:** Abandon the form validations packages ([4837966](https://github.com/alma-oss/spirit-design-system/commit/4837966))
- **repo:** Change npm organization name to alma-oss ([715a230](https://github.com/alma-oss/spirit-design-system/commit/715a230)), closes [#DS-2173](https://github.com/alma-oss/spirit-design-system/issues/DS-2173)

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.5.5"></a>

## [1.5.5](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.5.4...@lmc-eu/spirit-demo-app@1.5.5) (2025-12-09)

### Bug Fixes

- **demo:** Fix sticky footer in demo, unify layouts and fix ScrollView page overflow ([c41a205](https://github.com/alma-oss/spirit-design-system/commit/c41a205))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.5.4"></a>

## [1.5.4](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.5.3...@lmc-eu/spirit-demo-app@1.5.4) (2025-11-12)

### Dependencies

- Update dependency vite to v6.4.1 [SECURITY] ([2363fc9](https://github.com/alma-oss/spirit-design-system/commit/2363fc9))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.5.3"></a>

## [1.5.3](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.5.2...@lmc-eu/spirit-demo-app@1.5.3) (2025-10-22)

### Dependencies

- Update all non-major dependencies ([5b7a7d9](https://github.com/alma-oss/spirit-design-system/commit/5b7a7d9))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.5.2"></a>

## [1.5.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.5.1...@lmc-eu/spirit-demo-app@1.5.2) (2025-09-24)

### Dependencies

- Update dependency vite to v6.3.6 [SECURITY] ([3779433](https://github.com/alma-oss/spirit-design-system/commit/3779433))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.5.1"></a>

## [1.5.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.5.0...@lmc-eu/spirit-demo-app@1.5.1) (2025-09-17)

### Bug Fixes

- **demo-app:** Update icon sizes in header ([7aec1b9](https://github.com/alma-oss/spirit-design-system/commit/7aec1b9))

### Documentation

- **repo:** Provide SkipLink in the docs to navigate directly to the main content [#DS-1862](https://github.com/alma-oss/spirit-design-system/issues/DS-1862) ([6391f99](https://github.com/alma-oss/spirit-design-system/commit/6391f99))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.5.0"></a>

# [1.5.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.4.0...@lmc-eu/spirit-demo-app@1.5.0) (2025-06-30)

### Features

- **web:** Introduce sizes for `Select`, `TextArea`, and `TextField` [#DS-1689](https://github.com/alma-oss/spirit-design-system/issues/DS-1689) ([5614135](https://github.com/alma-oss/spirit-design-system/commit/5614135))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.4.0"></a>

# [1.4.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.3.2...@lmc-eu/spirit-demo-app@1.4.0) (2025-06-09)

### Dependencies

- Update all non-major dependencies ([e4ed61a](https://github.com/alma-oss/spirit-design-system/commit/e4ed61a))

### Features

- **repo:** Use `UNSTABLE_Header--bottomDivider` in the demo [#DS-1839](https://github.com/alma-oss/spirit-design-system/issues/DS-1839) ([7149dea](https://github.com/alma-oss/spirit-design-system/commit/7149dea))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.3.2"></a>

## [1.3.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.3.1...@lmc-eu/spirit-demo-app@1.3.2) (2025-05-12)

### Chores

- **web,web-react:** Improve demos to be accessibility compatible [#DS-1851](https://github.com/alma-oss/spirit-design-system/issues/DS-1851) ([22190ea](https://github.com/alma-oss/spirit-design-system/commit/22190ea))

### Documentation

- **form-validations,web,web-react,web-twig:** Drawer opening button set as symmetrical ([812502b](https://github.com/alma-oss/spirit-design-system/commit/812502b))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.3.1"></a>

## [1.3.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.3.0...@lmc-eu/spirit-demo-app@1.3.1) (2025-03-26)

### Code Refactoring

- **react-web:** Resolve module not found error for @lmc-eu/spirit-design-tokens in Demo ([d073462](https://github.com/alma-oss/spirit-design-system/commit/d073462))

### Dependencies

- Update all non-major dependencies ([7f19a02](https://github.com/alma-oss/spirit-design-system/commit/7f19a02))

### Documentation

- **repo:** Use lighter colors in demo header ([31309ca](https://github.com/alma-oss/spirit-design-system/commit/31309ca))
- **web-react:** Unify Icons demo style ([63b35ef](https://github.com/alma-oss/spirit-design-system/commit/63b35ef))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.3.0"></a>

# [1.3.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.2.3...@lmc-eu/spirit-demo-app@1.3.0) (2025-02-27)

### Documentation

- **form-validations:** Use utility classes instead of UNSTABLE_Section [#DS-1641](https://github.com/alma-oss/spirit-design-system/issues/DS-1641) ([ca1caf5](https://github.com/alma-oss/spirit-design-system/commit/ca1caf5))

### Features

- Replace Header in demos [#DS-1687](https://github.com/alma-oss/spirit-design-system/issues/DS-1687) ([e61f02c](https://github.com/alma-oss/spirit-design-system/commit/e61f02c))
- **web-react:** Introduce Section component and use it DocsSection [#DS-1641](https://github.com/alma-oss/spirit-design-system/issues/DS-1641) ([68db9b5](https://github.com/alma-oss/spirit-design-system/commit/68db9b5))
- **web:** Introduce Section component and use it on all demos [#DS-1641](https://github.com/alma-oss/spirit-design-system/issues/DS-1641) ([c3d9e2f](https://github.com/alma-oss/spirit-design-system/commit/c3d9e2f))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.2.3"></a>

## [1.2.3](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.2.2...@lmc-eu/spirit-demo-app@1.2.3) (2025-02-21)

### Dependencies

- Update dependency vite to v6 ([3f88c3f](https://github.com/alma-oss/spirit-design-system/commit/3f88c3f))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.2.2"></a>

## [1.2.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.2.1...@lmc-eu/spirit-demo-app@1.2.2) (2025-02-12)

### Chores

- **demo:** Setup allowed hosts for demo app ([6bcafea](https://github.com/alma-oss/spirit-design-system/commit/6bcafea))

### Dependencies

- Update build tools non-major ([cc520b6](https://github.com/alma-oss/spirit-design-system/commit/cc520b6))
- Update dependency rollup to v4.34.6 ([01bc1d4](https://github.com/alma-oss/spirit-design-system/commit/01bc1d4))
- Update dependency typescript to v5.7.3 ([31fa021](https://github.com/alma-oss/spirit-design-system/commit/31fa021))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.2.1"></a>

## [1.2.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.2.0...@lmc-eu/spirit-demo-app@1.2.1) (2025-01-30)

### Dependencies

- Update all non-major dependencies ([a6df4f7](https://github.com/alma-oss/spirit-design-system/commit/a6df4f7))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.2.0"></a>

# [1.2.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.1.0...@lmc-eu/spirit-demo-app@1.2.0) (2025-01-27)

### Bug Fixes

- **web:** Add SVG Avatar to CardFooter demo ([bbb3eec](https://github.com/alma-oss/spirit-design-system/commit/bbb3eec))

### Dependencies

- Update all non-major dependencies ([b59c923](https://github.com/alma-oss/spirit-design-system/commit/b59c923))

### Features

- **web:** Extend Flex direction by reverse value ([8731ef1](https://github.com/alma-oss/spirit-design-system/commit/8731ef1))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.1.0"></a>

# [1.1.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.0.0...@lmc-eu/spirit-demo-app@1.1.0) (2024-12-16)

### Chores

- **demo:** Hide elements in Supernova component preview ([f496c5a](https://github.com/alma-oss/spirit-design-system/commit/f496c5a))
- **demo:** Hide elements in Supernova component preview - change allowed URLs [#DS-1577](https://github.com/alma-oss/spirit-design-system/issues/DS-1577) ([cf62ead](https://github.com/alma-oss/spirit-design-system/commit/cf62ead))
- Introduce New Favicon ([da38dbe](https://github.com/alma-oss/spirit-design-system/commit/da38dbe))

### Documentation

- **web-react:** Move Container into DocsSection using `container` enum prop ([bddb842](https://github.com/alma-oss/spirit-design-system/commit/bddb842))
- **web:** Move Container into Section in all components ([96e3bae](https://github.com/alma-oss/spirit-design-system/commit/96e3bae))

### Features

- **web:** Introduce `Card` component [#DS-1397](https://github.com/alma-oss/spirit-design-system/issues/DS-1397) ([ae879d0](https://github.com/alma-oss/spirit-design-system/commit/ae879d0))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.0.0"></a>

# [1.0.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.0.0-alpha.1...@lmc-eu/spirit-demo-app@1.0.0) (2024-11-25)

Miscellaneous changes

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.0.0-alpha.1"></a>

# [1.0.0-alpha.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@1.0.0-alpha.0...@lmc-eu/spirit-demo-app@1.0.0-alpha.1) (2024-11-06)

### Features

- **web:** Remove `spirit-` prefix from themes ([29ededb](https://github.com/alma-oss/spirit-design-system/commit/29ededb))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="1.0.0-alpha.0"></a>

# [1.0.0-alpha.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@0.0.8...@lmc-eu/spirit-demo-app@1.0.0-alpha.0) (2024-10-17)

### BREAKING CHANGES

- **web:** Switch `Header` component to v3 design tokens [#DS-1453](https://github.com/alma-oss/spirit-design-system/issues/DS-1453) ([840c28a](https://github.com/alma-oss/spirit-design-system/commit/840c28a))

### Documentation

- **form-validations,web,web-react:** Add theme switcher to the demo app [#DS-1479](https://github.com/alma-oss/spirit-design-system/issues/DS-1479) ([02381f2](https://github.com/alma-oss/spirit-design-system/commit/02381f2))
- **form-validations,web,web-react:** Redesign the demo app [#DS-1479](https://github.com/alma-oss/spirit-design-system/issues/DS-1479) ([2a2e309](https://github.com/alma-oss/spirit-design-system/commit/2a2e309))
- Set default background color to main element in demos ([ed4d322](https://github.com/alma-oss/spirit-design-system/commit/ed4d322))
- **web-twig:** Redesign the demo app [#DS-1479](https://github.com/alma-oss/spirit-design-system/issues/DS-1479) ([18f7fe0](https://github.com/alma-oss/spirit-design-system/commit/18f7fe0))

### Features

- **web:** Switch Demo styles to v3 design tokens structure [#DS-1430](https://github.com/alma-oss/spirit-design-system/issues/DS-1430) ([8f27889](https://github.com/alma-oss/spirit-design-system/commit/8f27889))

### Tests

- **web,web-react:** Update visual snapshots after demo apps redesign [#DS-1479](https://github.com/alma-oss/spirit-design-system/issues/DS-1479) ([b9b23e5](https://github.com/alma-oss/spirit-design-system/commit/b9b23e5))

<a name="0.0.9"></a>

## [0.0.9](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@0.0.8...@lmc-eu/spirit-demo-app@0.0.9) (2024-11-22)

### Chores

- Disable SASS deprecation warnings [#DS-1514](https://github.com/alma-oss/spirit-design-system/issues/DS-1514) ([d691cc5](https://github.com/alma-oss/spirit-design-system/commit/d691cc5))

### Code Refactoring

- **demo:** Use server settings directly from the common package ([c980fa0](https://github.com/alma-oss/spirit-design-system/commit/c980fa0))

### Dependencies

- Update all non-major dependencies ([188c30d](https://github.com/alma-oss/spirit-design-system/commit/188c30d))
- Update all non-major dependencies ([da33775](https://github.com/alma-oss/spirit-design-system/commit/da33775))
- **web, web-react, web-twig:** Implement sass-embedded library ([07df504](https://github.com/alma-oss/spirit-design-system/commit/07df504))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="0.0.8"></a>

## [0.0.8](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@0.0.7...@lmc-eu/spirit-demo-app@0.0.8) (2024-10-17)

### Dependencies

- Update all non-major dependencies ([949b633](https://github.com/alma-oss/spirit-design-system/commit/949b633))
- Update dependency @rollup/plugin-typescript to v12 ([fb46f50](https://github.com/alma-oss/spirit-design-system/commit/fb46f50))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="0.0.7"></a>

## [0.0.7](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@0.0.6...@lmc-eu/spirit-demo-app@0.0.7) (2024-10-14)

### Dependencies

- Pin dependencies ([8570d79](https://github.com/alma-oss/spirit-design-system/commit/8570d79))
- **repo:** Add missing required dependencies by other packages ([2ae9e26](https://github.com/alma-oss/spirit-design-system/commit/2ae9e26))
- **repo:** Switch from deprecated rollup-plugin-terser to @rollup/plugin-terser ([2050811](https://github.com/alma-oss/spirit-design-system/commit/2050811))
- Update all non-major dependencies ([97f71bd](https://github.com/alma-oss/spirit-design-system/commit/97f71bd))
- Update all non-major dependencies ([ec96d80](https://github.com/alma-oss/spirit-design-system/commit/ec96d80))
- Update all non-major dependencies ([bca6b32](https://github.com/alma-oss/spirit-design-system/commit/bca6b32))

### Styles

- **demo:** Apply TOML formatting rules ([d0fde3a](https://github.com/alma-oss/spirit-design-system/commit/d0fde3a))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="0.0.6"></a>

## [0.0.6](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@0.0.5...@lmc-eu/spirit-demo-app@0.0.6) (2024-07-24)

### Code Refactoring

- **demo:** Switch from `docs-Section` to `UNSTABLE_Section` component ([44cfab9](https://github.com/alma-oss/spirit-design-system/commit/44cfab9))

### Dependencies

- Update all non-major dependencies ([cca8e0a](https://github.com/alma-oss/spirit-design-system/commit/cca8e0a))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="0.0.5"></a>

## [0.0.5](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@0.0.4...@lmc-eu/spirit-demo-app@0.0.5) (2024-06-26)

### Chores

- **demo:** Set demo app to be ESM only ([f5175e1](https://github.com/alma-oss/spirit-design-system/commit/f5175e1))

### Dependencies

- Update all non-major dependencies ([7876fb8](https://github.com/alma-oss/spirit-design-system/commit/7876fb8))
- Update all non-major dependencies ([2ece372](https://github.com/alma-oss/spirit-design-system/commit/2ece372))
- Update dependency npm-run-all2 to v6 ([1553070](https://github.com/alma-oss/spirit-design-system/commit/1553070))
- Update dependency rollup to v4 ([c611d09](https://github.com/alma-oss/spirit-design-system/commit/c611d09))
- Update dependency sass-true to v8 ([62b8481](https://github.com/alma-oss/spirit-design-system/commit/62b8481))
- Update dependency vite to v5 ([c6d2d93](https://github.com/alma-oss/spirit-design-system/commit/c6d2d93))
- Update dependency vite-plugin-handlebars to v2 ([8a315b2](https://github.com/alma-oss/spirit-design-system/commit/8a315b2))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="0.0.4"></a>

## [0.0.4](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@0.0.3...@lmc-eu/spirit-demo-app@0.0.4) (2024-06-03)

### Dependencies

- Update all non-major dependencies ([d0625a8](https://github.com/alma-oss/spirit-design-system/commit/d0625a8))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="0.0.3"></a>

## [0.0.3](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@0.0.2...@lmc-eu/spirit-demo-app@0.0.3) (2024-05-20)

### Chores

- **repo:** Fix title package name check ([041e561](https://github.com/alma-oss/spirit-design-system/commit/041e561))

### Code Refactoring

- **demo:** Introduce default layouts for `web` and `web-react` ([33fb119](https://github.com/alma-oss/spirit-design-system/commit/33fb119))
- **demo:** Introduce form-validations package and pass title to header ([e752151](https://github.com/alma-oss/spirit-design-system/commit/e752151))
- **demo:** Introduce new partials structure ([0ca834a](https://github.com/alma-oss/spirit-design-system/commit/0ca834a))
- **demo:** Make configurable base layout ([61fcdb8](https://github.com/alma-oss/spirit-design-system/commit/61fcdb8))
- **demo:** Make header template configurable ([9470044](https://github.com/alma-oss/spirit-design-system/commit/9470044))
- **demo:** Make plain layout configurable ([714509b](https://github.com/alma-oss/spirit-design-system/commit/714509b))
- **demo:** Make tabs part of the layout ([7391c4d](https://github.com/alma-oss/spirit-design-system/commit/7391c4d))
- **demo:** Normalize templates for tile and box display ([db53baf](https://github.com/alma-oss/spirit-design-system/commit/db53baf))
- **demo:** Normalize usage of the space at the of the template tags ([33ba6cf](https://github.com/alma-oss/spirit-design-system/commit/33ba6cf))
- **demo:** Remove package partials from app configuration ([1ef3892](https://github.com/alma-oss/spirit-design-system/commit/1ef3892))

### Dependencies

- Update all non-major dependencies ([7b34614](https://github.com/alma-oss/spirit-design-system/commit/7b34614))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="0.0.2"></a>

## [0.0.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-demo-app@0.0.1...@lmc-eu/spirit-demo-app@0.0.2) (2024-04-24)

### Chores

- **demo:** Correctly resolve alias to the icons in demos ([68af8fb](https://github.com/alma-oss/spirit-design-system/commit/68af8fb))

### Code Refactoring

- **ci:** Yarn no longer supports `pre*` and `post*` scripts ([44b8f1c](https://github.com/alma-oss/spirit-design-system/commit/44b8f1c))

### Dependencies

- **repo:** Switch from `npm-run-all` to `npm-run-all2` fork ([b857115](https://github.com/alma-oss/spirit-design-system/commit/b857115))
- Update all non-major dependencies ([1a4adb6](https://github.com/alma-oss/spirit-design-system/commit/1a4adb6))
- Update all non-major dependencies ([10774a2](https://github.com/alma-oss/spirit-design-system/commit/10774a2))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app

<a name="0.0.1"></a>

## 0.0.1 (2024-04-11)

### Chores

- **ci:** Deploy preview also for GitHub workflows changes ([10e9282](https://github.com/alma-oss/spirit-design-system/commit/10e9282))
- **demo:** Fix the name of the package based on the directory ([8c65e25](https://github.com/alma-oss/spirit-design-system/commit/8c65e25))
- **demo:** Ignore deploy preview when there is no change in `src` ([2c624a3](https://github.com/alma-oss/spirit-design-system/commit/2c624a3))
- **repo:** Introduce simplified Demo app for web and web-react packages ([273564c](https://github.com/alma-oss/spirit-design-system/commit/273564c))
- **repo:** Set `apps/demo` workspace in the `package.json` ([e5d42cd](https://github.com/alma-oss/spirit-design-system/commit/e5d42cd))

### Dependencies

- Pin dependency npm-run-all to 4.1.5 ([04d0fb1](https://github.com/alma-oss/spirit-design-system/commit/04d0fb1))

### Documentation

- **repo:** Deploy Docs app to Netlify ([23d0455](https://github.com/alma-oss/spirit-design-system/commit/23d0455))

**Note:** Version bump only for package @lmc-eu/spirit-demo-app
