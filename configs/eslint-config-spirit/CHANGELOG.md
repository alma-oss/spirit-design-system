# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.5.1](https://github.com/alma-oss/spirit-design-system/compare/eslint-config-spirit%400.5.0...eslint-config-spirit%400.5.1) (2026-12-09)

### Chores

- **eslint-config:** warn on test titles not starting with should ([2e00678](https://github.com/alma-oss/spirit-design-system/commit/2e00678f0e87120e3713817e7fe640933b01f2b9))

## [0.5.0](https://github.com/alma-oss/spirit-design-system/compare/eslint-config-spirit%400.4.0...eslint-config-spirit%400.5.0) (2026-10-19)

### ⚠ BREAKING CHANGES

- **eslint-config:** consumers requiring eslint-config-spirit via
  commonjs require() will break - the package is now esm-only and
  must be imported.
- **eslint-config:** convert eslint-config-spirit's remaining configs to native esm

### Bug Fixes

- **eslint-config:** add explicit import resolver settings for monorepo workspace packages ([b24c1c3](https://github.com/alma-oss/spirit-design-system/commit/b24c1c35333df27c1d82d70db430ec9a7e18fb6b))
- **eslint-config:** avoid jest-formatting plugin collision in consumers ([13ad58c](https://github.com/alma-oss/spirit-design-system/commit/13ad58c00fcf524965cda7bd1a0ecd8f644359e4))

### Styles

- **repo:** apply lint fixes to agent skill scripts ([c89e50d](https://github.com/alma-oss/spirit-design-system/commit/c89e50d59a82cdc658a2b424c4053665fae51369))

### Code Refactoring

- **eslint-config:** convert eslint-config-spirit to native flat esm ([442fc35](https://github.com/alma-oss/spirit-design-system/commit/442fc35bf113c446e203dd652e3265466c29687f))
- **eslint-config:** convert eslint-config-spirit's remaining configs to native esm ([09e9977](https://github.com/alma-oss/spirit-design-system/commit/09e9977c58bb69e7e58eed26f88368818dadcd1f))
- **eslint-config:** handle jest and typescript configs natively instead of via FlatCompat ([8a4f778](https://github.com/alma-oss/spirit-design-system/commit/8a4f7785cf9dd4b2dec3eee5e1e569e6531bc97f))

## [0.4.0](https://github.com/alma-oss/spirit-design-system/compare/eslint-config-spirit@0.3.0...eslint-config-spirit@0.4.0) (2026-07-08)

### Features

- **eslint-config-spirit:** add no-xlink-href ESLint rule
- **eslint-config-spirit:** expose rules as self-registering flat config
- **eslint-config:** enable `spirit/no-xlink-href` lint rule for HTML files

### Tests

- **eslint-config-spirit:** add tests for no-xlink-href rule

## [0.3.0](https://github.com/alma-oss/spirit-design-system/compare/eslint-config-spirit@0.2.1...eslint-config-spirit@0.3.0) (2026-06-02)

### Features

- **eslint-config:** require space before self close

## [0.2.1](https://github.com/alma-oss/spirit-design-system/compare/eslint-config-spirit@0.2.0...eslint-config-spirit@0.2.1) (2026-05-15)

### Chores

- **repo:** enforce empty line before expect groups in tests

## [0.2.0](https://github.com/alma-oss/spirit-design-system/compare/eslint-config-spirit@0.1.7...eslint-config-spirit@0.2.0) (2026-04-13)

### Features

- **eslint-config:** require an empty line before the first `expect` in a group ([388bda6](https://github.com/alma-oss/spirit-design-system/commit/388bda6fdf27a6d1e0eb298b41bbe605a223bdc5))

### Chores

- **repo:** introduce HTML eslint config #DS-2492 ([3639a2e](https://github.com/alma-oss/spirit-design-system/commit/3639a2ec06dbaea4181704137af636cc30ee8e7d)), closes [#DS-2492](https://github.com/alma-oss/spirit-design-system/issues/DS-2492)

## [0.1.7](https://github.com/alma-oss/spirit-design-system/compare/eslint-config-spirit@0.1.6...eslint-config-spirit@0.1.7) (2026-03-04)

### Chores

- **repo:** use catalog instead of package versions ([ddc85ee](https://github.com/alma-oss/spirit-design-system/commit/ddc85ee6813cfa80f69873f07fc1068aaf0a96d9))

### Styles

- **repo:** allow `[@jest-config-loader](https://github.com/jest-config-loader)` tag in jest.config.ts files ([122864f](https://github.com/alma-oss/spirit-design-system/commit/122864f4a01d0ef1ee28b5f5c852bda083562d4b))

## [0.1.6](https://github.com/alma-oss/spirit-design-system/compare/eslint-config-spirit@0.1.5...eslint-config-spirit@0.1.6) (2026-02-20)

### Documentation

- **repo:** migrate links in changelogs ([9feea1b](https://github.com/alma-oss/spirit-design-system/commit/9feea1b51b44ba7a7e99f73b50e311c6ea6d6f46)), closes [#DS-1626](https://github.com/alma-oss/spirit-design-system/issues/DS-1626)
- **repo:** migrate links to alma-oss github organization ([c339043](https://github.com/alma-oss/spirit-design-system/commit/c339043e33553bf50317a4d162ce4a79c06125fb)), closes [#DS-1626](https://github.com/alma-oss/spirit-design-system/issues/DS-1626)

### Dependencies

- Update dependency typescript to v5.8.3 ([6ae7ebc](https://github.com/alma-oss/spirit-design-system/commit/6ae7ebc8acf23c0237a000de719f7b5a522c1eee))

### Chores

- **deps:** update compile tools non-major ([95f1928](https://github.com/alma-oss/spirit-design-system/commit/95f192895d74c15473c3da4df3738d8eb89d9d9a))
- **deps:** update eslint plugins and configs non-major ([5f56654](https://github.com/alma-oss/spirit-design-system/commit/5f5665474d2ad3e1f2729bfe51ff6f7be1b934c7))
- **repo:** migrate packages repository url to alma-oss github organization ([ff2e427](https://github.com/alma-oss/spirit-design-system/commit/ff2e427a97da8d1e42b386e1701905ec203770a4)), closes [#DS-1626](https://github.com/alma-oss/spirit-design-system/issues/DS-1626)

### Styles

- **web-react:** reconfigure `react-refresh` eslint plugin after upgrade ([85ac6fa](https://github.com/alma-oss/spirit-design-system/commit/85ac6fac6dfa771e69470c68da8649fe88593828))

## <small>0.1.5 (2026-02-04)</small>

- style(eslint-config): introduce stylistic rules instead of prettier formatting ([dd45550](https://github.com/lmc-eu/spirit-design-system/commit/dd45550))
- style(repo): apply stylistic rules ([a5d3373](https://github.com/lmc-eu/spirit-design-system/commit/a5d3373))

<a name="0.1.4"></a>

## [0.1.4](https://github.com/alma-oss/spirit-design-system/compare/eslint-config-spirit@0.1.3...eslint-config-spirit@0.1.4) (2025-12-01)

### Dependencies

- Update dependency eslint to v9 ([fce4f22](https://github.com/alma-oss/spirit-design-system/commit/fce4f22))

### Styles

- **eslint-config:** Introduce separate configuration for Prettier styles ([eee71b0](https://github.com/alma-oss/spirit-design-system/commit/eee71b0))

**Note:** Version bump only for package eslint-config-spirit

<a name="0.1.3"></a>

## [0.1.3](https://github.com/alma-oss/spirit-design-system/compare/eslint-config-spirit@0.1.2...eslint-config-spirit@0.1.3) (2025-07-23)

### Chores

- **eslint-config:** Upgrade `eslint-config-prettier` to 9.1.2 ([6c3242e](https://github.com/alma-oss/spirit-design-system/commit/6c3242e))

**Note:** Version bump only for package eslint-config-spirit

<a name="0.1.2"></a>

## [0.1.2](https://github.com/alma-oss/spirit-design-system/compare/eslint-config-spirit@0.1.1...eslint-config-spirit@0.1.2) (2025-06-09)

### Dependencies

- Update eslint plugins and configs non-major ([c8b42a4](https://github.com/alma-oss/spirit-design-system/commit/c8b42a4))

**Note:** Version bump only for package eslint-config-spirit

<a name="0.1.1"></a>

## [0.1.1](https://github.com/alma-oss/spirit-design-system/compare/eslint-config-spirit@0.1.0...eslint-config-spirit@0.1.1) (2025-03-26)

### Dependencies

- **eslint-config:** Pin TypeScript dependency ([199e7aa](https://github.com/alma-oss/spirit-design-system/commit/199e7aa))
- Update compile tools non-major ([ae28b11](https://github.com/alma-oss/spirit-design-system/commit/ae28b11))

### Styles

- **eslint-config:** Remove duplicated empty line ([ffc901a](https://github.com/alma-oss/spirit-design-system/commit/ffc901a))

**Note:** Version bump only for package eslint-config-spirit

<a name="0.1.0"></a>

# 0.1.0 (2025-02-27)

### Features

- **eslint-config:** Introduce sharable ESlint preset ([b724c8b](https://github.com/alma-oss/spirit-design-system/commit/b724c8b))

**Note:** Version bump only for package eslint-config-spirit
