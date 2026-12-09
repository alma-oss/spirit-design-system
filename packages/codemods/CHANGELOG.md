# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.2.2](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-codemods%403.2.1...%40alma-oss%2Fspirit-codemods%403.2.2) (2026-12-09)

### Bug Fixes

- **codemods:** resolve import specifier names with new jscodeshift types ([d2a9c5b](https://github.com/alma-oss/spirit-design-system/commit/d2a9c5b05019e79d3eda5c66590e3ba9464df3e3))

### Documentation

- **repo:** rewrite agent instructions and add nested `AGENTS.md` files #DS-2893 ([d06d761](https://github.com/alma-oss/spirit-design-system/commit/d06d761a180a6497c716066804886710fdd4588f)), references [#DS-2893](https://github.com/alma-oss/spirit-design-system/issues/DS-2893)

## [3.2.1](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-codemods%403.2.0...%40alma-oss%2Fspirit-codemods%403.2.1) (2026-11-13)

### Styles

- **codemods:** fix documentation content according to the textlint rules ([51c18f9](https://github.com/alma-oss/spirit-design-system/commit/51c18f90a4323224dca13b8b7b64b4ea752458cc))

## [3.2.0](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-codemods%403.1.0...%40alma-oss%2Fspirit-codemods%403.2.0) (2026-10-19)

### Features

- **codemods:** add component-strings-prop transform #DS-2209 ([003767f](https://github.com/alma-oss/spirit-design-system/commit/003767fe6beaf47314326a08871106e51f3f5578)), references [#DS-2209](https://github.com/alma-oss/spirit-design-system/issues/DS-2209)

### Chores

- **repo:** stop wrapping eslint-config-spirit in compat.extends ([18905b0](https://github.com/alma-oss/spirit-design-system/commit/18905b059f348f0cbac5c597908e543afdb8f4e6))
- **repo:** stop wrapping spirit style/prettier in compat.extends ([58b1a0d](https://github.com/alma-oss/spirit-design-system/commit/58b1a0d7cc729a6fc5f8a823b1def7e1ebce9e65))

## [3.1.0](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-codemods%403.0.1...%40alma-oss%2Fspirit-codemods%403.1.0) (2026-09-02)

### Features

- **codemods:** migrate `PaginationButtonLink` to previous/next links #DS-2684 ([1558dca](https://github.com/alma-oss/spirit-design-system/commit/1558dcaec0c30ecfd094ea9ab99b85bf465fb520)), references [#DS-2684](https://github.com/alma-oss/spirit-design-system/issues/DS-2684)
- **web-react:** add namespaced context props to PropsContext #DS-2447 ([d0e4449](https://github.com/alma-oss/spirit-design-system/commit/d0e44490a694326d037e177f3e1d65e6be2969fc)), references [#DS-2447](https://github.com/alma-oss/spirit-design-system/issues/DS-2447)
- **web-react:** introduce `fontWeight` and `isItalic`, deprecate `emphasis` #DS-2725 ([3e5e3b6](https://github.com/alma-oss/spirit-design-system/commit/3e5e3b69201d4cabd72eaa797e16a6ad6de55f08)), references [#DS-2725](https://github.com/alma-oss/spirit-design-system/issues/DS-2725)

## [3.0.1](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-codemods@3.0.0...@alma-oss/spirit-codemods@3.0.1) (2026-07-13)

### Chores

- **repo:** remove ai co-author trailers from changelogs #DS-2670, closes [#DS-2670](https://github.com/alma-oss/spirit-design-system/issues/DS-2670)

## [3.0.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-codemods@2.0.8...@alma-oss/spirit-codemods@3.0.0) (2026-07-08)

### ⚠ BREAKING CHANGES

- **web:** align `Tag` with new design #DS-2554
- **web,web-react:** Spacings in Checkbox, Radio and Toggle are
  now set using padding utility. Review all your usages.
- **web,web-react:** the `closeButton` prop on `DrawerPanel` is removed.
  Compose the panel from `DrawerPanelHeader` and `DrawerPanelContent`
  instead.
- **web-react:** `DrawerCloseButton`, `ModalCloseButton`, `TooltipCloseButton`, and
  their prop types are removed. Use `CloseButton` instead.
- **web-react:** Toggle now requires explicit margin management when used within Stack components.
- **web-react:** Radio now requires explicit margin management when used within Stack components.
- **web-react:** Checkbox now requires explicit margin management
  when used within Stack components.
- **repo:** drop support for Node.js v20 and require Node.js v22 #DS-2597
- **web,web-react:** `ControlButton` now uses the expanded size scale by default.
  The existing `small`/`medium`/`large` sizes are remapped to smaller heights and
  `xsmall`/`xlarge` are added. Remove the
  `spirit-feature-enable-v5-control-button-expanded-size-scale` CSS class and the
  `$enable-v5-control-button-expanded-size-scale` Sass flag from your project; to
  keep the previous rendering, shift the size up (`small` → `medium`,
  `medium` → `large`, `large` → `xlarge`).

- **web,web-react:** rename ScrollView's arrows to controls #DS-2271

### Features

- **codemods:** add `validation-state-icon-prop` codemod for `ValidationText`
- **codemods:** add FileUpload and File stabilization codemods #DS-2592, closes [#DS-2592](https://github.com/alma-oss/spirit-design-system/issues/DS-2592)
- **codemods:** add Stack StackItem wrapping codemod for v5 #DS-2639, closes [#DS-2639](https://github.com/alma-oss/spirit-design-system/issues/DS-2639)
- **codemods:** add support for additional import sources in codemods
- **codemods:** add v5 UNSTABLE_Header to Header rename codemod
- **codemods:** enhance codemods with new utility functions and import source handling
- **codemods:** introduce codemod to remove margins from Icons from Button components #DS-2344, closes [#DS-2344](https://github.com/alma-oss/spirit-design-system/issues/DS-2344)
- **codemods:** introduce codemod to transfer Item to new structure #DS-2586, closes [#DS-2586](https://github.com/alma-oss/spirit-design-system/issues/DS-2586)
- **web-react:** add `CloseButton` and remove component-specific close buttons #DS-2216, closes [#DS-2216](https://github.com/alma-oss/spirit-design-system/issues/DS-2216)
- **web-react:** update Checkbox component to use composition
- **web-react:** update Radio component to use composition #DS-564, closes [#DS-564](https://github.com/alma-oss/spirit-design-system/issues/DS-564)
- **web-react:** update Toggle component to use composition #DS-564, closes [#DS-564](https://github.com/alma-oss/spirit-design-system/issues/DS-564)
- **web,web-react:** expose `DrawerPanel` composition sub-components #DS-2656, closes [#DS-2656](https://github.com/alma-oss/spirit-design-system/issues/DS-2656)
- **web,web-react:** make form components fluid by default
- **web,web-react:** remove `ControlButton` expanded size scale feature flag #DS-2216, closes [#DS-2216](https://github.com/alma-oss/spirit-design-system/issues/DS-2216)
- **web:** align `Tag` with new design #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)

### Bug Fixes

- **web,web-react:** use padding for Checkbox, Radio, and Toggle vertical spacings

### Documentation

- **repo:** document inherit link migration in the Alert #DS-2379, closes [#DS-2379](https://github.com/alma-oss/spirit-design-system/issues/DS-2379)

### Chores

- **codemods:** remove obsolete v5 stabilization codemods
- **repo:** drop support for Node.js v20 and require Node.js v22 #DS-2597, closes [#DS-2597](https://github.com/alma-oss/spirit-design-system/issues/DS-2597)

### Code Refactoring

- **web,web-react:** rename ScrollView's arrows to controls #DS-2271, closes [#DS-2271](https://github.com/alma-oss/spirit-design-system/issues/DS-2271)

### Tests

- **codemods:** add renameComponent tests and exclude fixtures from coverage

## [2.0.8](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-codemods@2.0.7...@alma-oss/spirit-codemods@2.0.8) (2026-06-02)

**Note:** Version bump only for package @alma-oss/spirit-codemods

## [2.0.7](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-codemods@2.0.6...@alma-oss/spirit-codemods@2.0.7) (2026-05-15)

**Note:** Version bump only for package @alma-oss/spirit-codemods

## [2.0.6](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-codemods@2.0.5...@alma-oss/spirit-codemods@2.0.6) (2026-04-13)

**Note:** Version bump only for package @alma-oss/spirit-codemods

## [2.0.5](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-codemods@2.0.4...@alma-oss/spirit-codemods@2.0.5) (2026-03-05)

**Note:** Version bump only for package @alma-oss/spirit-codemods

## [2.0.4](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-codemods@2.0.3...@alma-oss/spirit-codemods@2.0.4) (2026-03-04)

### Chores

- **repo:** ignore `.coverage` directory globally ([986e3f2](https://github.com/alma-oss/spirit-design-system/commit/986e3f2c8ccf3f88733eefe6266093b5e269a236))
- **repo:** use catalog instead of package versions ([ddc85ee](https://github.com/alma-oss/spirit-design-system/commit/ddc85ee6813cfa80f69873f07fc1068aaf0a96d9))

### Styles

- **codemods:** do not warn about `core` and `Collection` specific types and property reassignment ([87ab88b](https://github.com/alma-oss/spirit-design-system/commit/87ab88b5f921147f3a1cf0f5ab5eabb6137ec05f))
- **examples:** remove unexpected block statement surrounding arrow body ([972a68d](https://github.com/alma-oss/spirit-design-system/commit/972a68d4a8801338d381416fd47d47f95ffa9e94))
- **repo:** remove unused `eslint-disable` directive ([02e8fb0](https://github.com/alma-oss/spirit-design-system/commit/02e8fb04cf43c2ed1cb835ba056130cb74e8f056))

## [2.0.3](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-codemods@2.0.2...@alma-oss/spirit-codemods@2.0.3) (2026-02-20)

### Bug Fixes

- **jest-config:** add ts-node for TypeScript config files ([e63ed80](https://github.com/alma-oss/spirit-design-system/commit/e63ed80e532205105301ece3ff97d4626e6f399f))

### Documentation

- **codemods:** reformat malformed changelog ([ebdb03f](https://github.com/alma-oss/spirit-design-system/commit/ebdb03f9b8e2933fbd1afb1cda590b0d0bdf2a15))
- **repo:** migrate links in changelogs ([9feea1b](https://github.com/alma-oss/spirit-design-system/commit/9feea1b51b44ba7a7e99f73b50e311c6ea6d6f46)), closes [#DS-1626](https://github.com/alma-oss/spirit-design-system/issues/DS-1626)
- **repo:** migrate links to alma-oss github organization ([c339043](https://github.com/alma-oss/spirit-design-system/commit/c339043e33553bf50317a4d162ce4a79c06125fb)), closes [#DS-1626](https://github.com/alma-oss/spirit-design-system/issues/DS-1626)

### Dependencies

- Update dependency typescript to v5.8.3 ([6ae7ebc](https://github.com/alma-oss/spirit-design-system/commit/6ae7ebc8acf23c0237a000de719f7b5a522c1eee))

### Chores

- **deps:** update all non-major dependencies ([e568ea0](https://github.com/alma-oss/spirit-design-system/commit/e568ea051d0b4b216646d09193aeb033dcc2ccf6))
- **deps:** update eslint plugins and configs non-major ([5f56654](https://github.com/alma-oss/spirit-design-system/commit/5f5665474d2ad3e1f2729bfe51ff6f7be1b934c7))
- **deps:** update types non-major ([b1c747b](https://github.com/alma-oss/spirit-design-system/commit/b1c747b6eb1ab3b31fc0be2877ecf240cc2698f4))
- **repo:** enable provenance publishing ([6d9078d](https://github.com/alma-oss/spirit-design-system/commit/6d9078d27a6c762872f798a200767c44189acbce)), closes [#DS-2171](https://github.com/alma-oss/spirit-design-system/issues/DS-2171)
- **repo:** migrate packages repository url to alma-oss github organization ([ff2e427](https://github.com/alma-oss/spirit-design-system/commit/ff2e427a97da8d1e42b386e1701905ec203770a4)), closes [#DS-1626](https://github.com/alma-oss/spirit-design-system/issues/DS-1626)

## [2.0.2](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-codemods@2.0.1...@alma-oss/spirit-codemods@2.0.2) (2026-02-04)

### Chores

- **repo:** use Nx project configuration for libraries ([ebc2ff5](https://github.com/alma-oss/spirit-design-system/commit/ebc2ff5))

<a name="2.0.1"></a>

## [2.0.1](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-codemods@2.0.0...@alma-oss/spirit-codemods@2.0.1) (2025-12-19)

### Documentation

- **repo:** Clean badly generated change logs ([f254af8](https://github.com/alma-oss/spirit-design-system/commit/f254af8))

**Note:** Version bump only for package @alma-oss/spirit-codemods

<a name="2.0.0"></a>

# 2.0.0 (2025-12-15)

### BREAKING CHANGES

- **codemods:** Change package npm organization to alma-oss ([84e6350](https://github.com/alma-oss/spirit-design-system/commit/84e6350)), closes [#DS-2173](https://github.com/alma-oss/spirit-design-system/issues/DS-2173)
- **repo:** Drop support for Node.js v18 ([6eebd75](https://github.com/alma-oss/spirit-design-system/commit/6eebd75))

**Note:** Version bump only for package @alma-oss/spirit-codemods

<a name="1.7.2"></a>

## [1.7.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.7.1...@lmc-eu/spirit-codemods@1.7.2) (2025-12-09)

### Dependencies

- Update types non-major ([bde3118](https://github.com/alma-oss/spirit-design-system/commit/bde3118))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.7.1"></a>

## [1.7.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.7.0...@lmc-eu/spirit-codemods@1.7.1) (2025-12-01)

### Dependencies

- Update dependency eslint to v9 ([fce4f22](https://github.com/alma-oss/spirit-design-system/commit/fce4f22))

### Styles

- **repo:** Use eslint prettier configuration instead of the plugin ([3befaea](https://github.com/alma-oss/spirit-design-system/commit/3befaea))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.7.0"></a>

# [1.7.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.6.3...@lmc-eu/spirit-codemods@1.7.0) (2025-11-12)

### Features

- **codemods:** Stabilize Truncate component [#DS-1695](https://github.com/alma-oss/spirit-design-system/issues/DS-1695) ([01939f5](https://github.com/alma-oss/spirit-design-system/commit/01939f5))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.6.3"></a>

## [1.6.3](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.6.2...@lmc-eu/spirit-codemods@1.6.3) (2025-10-22)

### Chores

- **repo:** Disable usage of ESLint config flat style by packages ([0ab8596](https://github.com/alma-oss/spirit-design-system/commit/0ab8596))

### Dependencies

- Update all non-major dependencies ([5b7a7d9](https://github.com/alma-oss/spirit-design-system/commit/5b7a7d9))

### Styles

- **codemods:** Migrate ESLint config to flat config style ([3e12b5c](https://github.com/alma-oss/spirit-design-system/commit/3e12b5c))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.6.2"></a>

## [1.6.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.6.1...@lmc-eu/spirit-codemods@1.6.2) (2025-06-30)

### Dependencies

- Update dependency jest to v30 ([b4d753c](https://github.com/alma-oss/spirit-design-system/commit/b4d753c))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.6.1"></a>

## [1.6.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.6.0...@lmc-eu/spirit-codemods@1.6.1) (2025-06-09)

### Dependencies

- Update all non-major dependencies ([e4ed61a](https://github.com/alma-oss/spirit-design-system/commit/e4ed61a))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.6.0"></a>

# [1.6.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.5.1...@lmc-eu/spirit-codemods@1.6.0) (2025-03-26)

### Dependencies

- Update all non-major dependencies ([7f19a02](https://github.com/alma-oss/spirit-design-system/commit/7f19a02))
- Upgrade dependency @types/node to 20.17.24 ([ab95347](https://github.com/alma-oss/spirit-design-system/commit/ab95347))

### Features

- **codemods:** Stabilization of the EmptyState component [#DS-1694](https://github.com/alma-oss/spirit-design-system/issues/DS-1694) ([97262c8](https://github.com/alma-oss/spirit-design-system/commit/97262c8))
- **codemods:** Stabilization of Toggle [#DS-1696](https://github.com/alma-oss/spirit-design-system/issues/DS-1696) ([5bfeae7](https://github.com/alma-oss/spirit-design-system/commit/5bfeae7))
- **codemod:** Stabilization of Slider [#DS-1697](https://github.com/alma-oss/spirit-design-system/issues/DS-1697) ([e249b07](https://github.com/alma-oss/spirit-design-system/commit/e249b07))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.5.1"></a>

## [1.5.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.5.0...@lmc-eu/spirit-codemods@1.5.1) (2025-02-27)

### Styles

- **codemods:** Use sharable ESlint config ([aaf4093](https://github.com/alma-oss/spirit-design-system/commit/aaf4093))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.5.0"></a>

# [1.5.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.4.1...@lmc-eu/spirit-codemods@1.5.0) (2025-02-12)

### Dependencies

- Update dependency typescript to v5.7.3 ([31fa021](https://github.com/alma-oss/spirit-design-system/commit/31fa021))

### Features

- **codemods:** Stabilization of Avatar [#DS-1677](https://github.com/alma-oss/spirit-design-system/issues/DS-1677) ([af116cf](https://github.com/alma-oss/spirit-design-system/commit/af116cf))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.4.1"></a>

## [1.4.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.4.0...@lmc-eu/spirit-codemods@1.4.1) (2025-01-30)

### Dependencies

- Update all non-major dependencies ([a6df4f7](https://github.com/alma-oss/spirit-design-system/commit/a6df4f7))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.4.0"></a>

# [1.4.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.3.0...@lmc-eu/spirit-codemods@1.4.0) (2025-01-27)

### Code Refactoring

- **repo:** Use sharable typescript-config-spirit in tsconfig files ([b53a603](https://github.com/alma-oss/spirit-design-system/commit/b53a603))

### Dependencies

- Update dependency zx to v8 ([8417d97](https://github.com/alma-oss/spirit-design-system/commit/8417d97))

### Features

- **codemod:** Add codemod for Flex direction values ([6324fa1](https://github.com/alma-oss/spirit-design-system/commit/6324fa1))

### Styles

- **codemods:** Disable markdown heading capitalization for transforms ([91110e2](https://github.com/alma-oss/spirit-design-system/commit/91110e2)), closes [#DS-1100](https://github.com/alma-oss/spirit-design-system/issues/DS-1100)

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.3.0"></a>

# [1.3.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.2.0...@lmc-eu/spirit-codemods@1.3.0) (2024-12-16)

### Bug Fixes

- **codemods:** Fix bug with extra parentheses ([9130a33](https://github.com/alma-oss/spirit-design-system/commit/9130a33))

### Features

- **codemod:** Add `isDisposable` codemod for Collapse ([59296dc](https://github.com/alma-oss/spirit-design-system/commit/59296dc)), closes [#832](https://github.com/alma-oss/spirit-design-system/issues/832)

### Styles

- **common, codemods, analytics, design-tokens:** Fix docs by markdown linter ([f5941f7](https://github.com/alma-oss/spirit-design-system/commit/f5941f7))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.2.0"></a>

# [1.2.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.2.0-alpha.1...@lmc-eu/spirit-codemods@1.2.0) (2024-11-25)

Miscellaneous changes

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.2.0-alpha.1"></a>

# [1.2.0-alpha.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.2.0-alpha.0...@lmc-eu/spirit-codemods@1.2.0-alpha.1) (2024-11-06)

### Features

- **codemods:** Add the option to allow visited state in Link [#DS-1501](https://github.com/alma-oss/spirit-design-system/issues/DS-1501) ([98ba1da](https://github.com/alma-oss/spirit-design-system/commit/98ba1da))
- **codemods:** Introduce ToastBar color inverted to neutral codemod ([2225b32](https://github.com/alma-oss/spirit-design-system/commit/2225b32))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.2.0-alpha.0"></a>

# [1.2.0-alpha.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.1.2...@lmc-eu/spirit-codemods@1.2.0-alpha.0) (2024-10-17)

### Features

- **codemods:** Add elementType prop to Heading component ([7f0ac04](https://github.com/alma-oss/spirit-design-system/commit/7f0ac04))
- **codemods:** Button and ButtonLink have isSymmetrical prop instead of isSquare [#DS-1484](https://github.com/alma-oss/spirit-design-system/issues/DS-1484) ([20eed49](https://github.com/alma-oss/spirit-design-system/commit/20eed49))

<a name="1.1.3"></a>

## [1.1.3](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.1.2...@lmc-eu/spirit-codemods@1.1.3) (2024-11-22)

### Dependencies

- Update all non-major dependencies ([188c30d](https://github.com/alma-oss/spirit-design-system/commit/188c30d))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.1.2"></a>

## [1.1.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.1.1...@lmc-eu/spirit-codemods@1.1.2) (2024-10-17)

### Dependencies

- Update all non-major dependencies ([949b633](https://github.com/alma-oss/spirit-design-system/commit/949b633))
- Update dependency jscodeshift to v17 ([ecfd30c](https://github.com/alma-oss/spirit-design-system/commit/ecfd30c))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.1.1"></a>

## [1.1.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.1.0...@lmc-eu/spirit-codemods@1.1.1) (2024-10-14)

### Dependencies

- Pin dependencies ([8570d79](https://github.com/alma-oss/spirit-design-system/commit/8570d79))
- **repo:** Add missing required dependencies by other packages ([2ae9e26](https://github.com/alma-oss/spirit-design-system/commit/2ae9e26))
- Update all non-major dependencies ([97f71bd](https://github.com/alma-oss/spirit-design-system/commit/97f71bd))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.1.0"></a>

# [1.1.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.0.2...@lmc-eu/spirit-codemods@1.1.0) (2024-09-09)

### Dependencies

- Update all non-major dependencies ([bca6b32](https://github.com/alma-oss/spirit-design-system/commit/bca6b32))

### Features

- **codemod:** Add codemod for the Link underlined prop ([b341e7c](https://github.com/alma-oss/spirit-design-system/commit/b341e7c))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.0.2"></a>

## [1.0.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.0.1...@lmc-eu/spirit-codemods@1.0.2) (2024-07-24)

### Dependencies

- Update dependency execa to v9 ([86ba5ff](https://github.com/alma-oss/spirit-design-system/commit/86ba5ff))

### Documentation

- Change relative path to absolute path in md [#DS-1364](https://github.com/alma-oss/spirit-design-system/issues/DS-1364) ([ebd2b3f](https://github.com/alma-oss/spirit-design-system/commit/ebd2b3f))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.0.1"></a>

## [1.0.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@1.0.0...@lmc-eu/spirit-codemods@1.0.1) (2024-06-26)

### Dependencies

- Update all non-major dependencies ([4986e82](https://github.com/alma-oss/spirit-design-system/commit/4986e82))
- Update all non-major dependencies ([7876fb8](https://github.com/alma-oss/spirit-design-system/commit/7876fb8))
- Update all non-major dependencies ([2ece372](https://github.com/alma-oss/spirit-design-system/commit/2ece372))
- Update dependency tsup to v8 ([f5aacf5](https://github.com/alma-oss/spirit-design-system/commit/f5aacf5))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="1.0.0"></a>

# [1.0.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@0.5.0...@lmc-eu/spirit-codemods@1.0.0) (2024-06-10)

### Chores

- **codemods:** Package graduation

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="0.5.0"></a>

# [0.5.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@0.4.2...@lmc-eu/spirit-codemods@0.5.0) (2024-06-10)

### BREAKING CHANGES

- **repo:** Drop support for Node.js v16 ([08788be](https://github.com/alma-oss/spirit-design-system/commit/08788be)), closes [#DS-466](https://github.com/alma-oss/spirit-design-system/issues/DS-466)
- **web-react:** Drop `HeaderDesktopActions` `color` prop in favor of `isAtEnd` [#DS-1059](https://github.com/alma-oss/spirit-design-system/issues/DS-1059) ([23d7c27](https://github.com/alma-oss/spirit-design-system/commit/23d7c27))
- **web-react:** Rename DropdownModern to Dropdown ([17f4733](https://github.com/alma-oss/spirit-design-system/commit/17f4733)), closes [#DS-1192](https://github.com/alma-oss/spirit-design-system/issues/DS-1192)
- **web-react:** Rename height and maxHeight ModalDialog props and enhance them [#DS-1134](https://github.com/alma-oss/spirit-design-system/issues/DS-1134) ([35c7d69](https://github.com/alma-oss/spirit-design-system/commit/35c7d69))
- **web-react:** Rename TooltipModern to Tooltip ([84c41c2](https://github.com/alma-oss/spirit-design-system/commit/84c41c2))

### Documentation

- **codemods:** Add list of all current codemods we have [#DS-1214](https://github.com/alma-oss/spirit-design-system/issues/DS-1214) ([b182527](https://github.com/alma-oss/spirit-design-system/commit/b182527))

### Features

- **codemods:** Add Tabs props rename codemod [#DS-1096](https://github.com/alma-oss/spirit-design-system/issues/DS-1096) ([f19bdd0](https://github.com/alma-oss/spirit-design-system/commit/f19bdd0))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="0.4.2"></a>

## [0.4.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@0.4.1...@lmc-eu/spirit-codemods@0.4.2) (2024-06-03)

### Documentation

- **codemods:** Rebrand to Alma Career ([c7b1092](https://github.com/alma-oss/spirit-design-system/commit/c7b1092))

### Tests

- **codemods:** Use jest-config-spirit common preset ([49f22b2](https://github.com/alma-oss/spirit-design-system/commit/49f22b2))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="0.4.1"></a>

## [0.4.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@0.4.0...@lmc-eu/spirit-codemods@0.4.1) (2024-05-20)

### Dependencies

- Update all non-major dependencies ([7b34614](https://github.com/alma-oss/spirit-design-system/commit/7b34614))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="0.4.0"></a>

# [0.4.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@0.3.0...@lmc-eu/spirit-codemods@0.4.0) (2024-04-24)

### Code Refactoring

- **ci:** Yarn no longer supports `pre*` and `post*` scripts ([44b8f1c](https://github.com/alma-oss/spirit-design-system/commit/44b8f1c))

### Dependencies

- Update all non-major dependencies ([10774a2](https://github.com/alma-oss/spirit-design-system/commit/10774a2))

### Features

- **codemods:** Add codemod to remove breakpoint props from Grid [#DS-1068](https://github.com/alma-oss/spirit-design-system/issues/DS-1068) ([8469fc3](https://github.com/alma-oss/spirit-design-system/commit/8469fc3))
- **codemods:** Add codemod to update Tooltip and Dropdown non-flow placements [#DS-1138](https://github.com/alma-oss/spirit-design-system/issues/DS-1138) ([720b07e](https://github.com/alma-oss/spirit-design-system/commit/720b07e))
- **codemods:** Add codemods for Modal deprecations [#DS-1184](https://github.com/alma-oss/spirit-design-system/issues/DS-1184) [#DS-1201](https://github.com/alma-oss/spirit-design-system/issues/DS-1201) [#DS-1181](https://github.com/alma-oss/spirit-design-system/issues/DS-1181) ([fe61e86](https://github.com/alma-oss/spirit-design-system/commit/fe61e86))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="0.3.0"></a>

# [0.3.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@0.2.0...@lmc-eu/spirit-codemods@0.3.0) (2024-04-11)

### Code Refactoring

- **codemods:** Introduce `testTransform` utility ([d6f5627](https://github.com/alma-oss/spirit-design-system/commit/d6f5627))

### Dependencies

- Update all non-major dependencies ([b971d44](https://github.com/alma-oss/spirit-design-system/commit/b971d44))

### Features

- **codemods:** Add codemode to replace Grid Span with Grid Item with correct values [#DS-1041](https://github.com/alma-oss/spirit-design-system/issues/DS-1041) ([a00cddb](https://github.com/alma-oss/spirit-design-system/commit/a00cddb))
- **codemods:** Set isExpandedOnMobile prop of ModalDialog if not already set [#DS-1146](https://github.com/alma-oss/spirit-design-system/issues/DS-1146) ([9e1a6d5](https://github.com/alma-oss/spirit-design-system/commit/9e1a6d5))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="0.2.0"></a>

# [0.2.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-codemods@0.1.0...@lmc-eu/spirit-codemods@0.2.0) (2024-03-11)

### Bug Fixes

- **codemods:** FileuploaderAttachment codemods ([ac4d7e1](https://github.com/alma-oss/spirit-design-system/commit/ac4d7e1))

### Features

- **web-react:** Add spirit-codemod package ([0ddc4fe](https://github.com/alma-oss/spirit-design-system/commit/0ddc4fe))

**Note:** Version bump only for package @lmc-eu/spirit-codemods

<a name="0.1.0"></a>

# 0.1.0 (2024-02-20)

### Features

- **codemods:** Introduce codemods package ([5d59656](https://github.com/alma-oss/spirit-design-system/commit/5d59656))

**Note:** Version bump only for package @lmc-eu/spirit-codemods
