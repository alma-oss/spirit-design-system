# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.1.3](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fvite-plugin-spirit-icons%402.1.2...%40alma-oss%2Fvite-plugin-spirit-icons%402.1.3) (2026-12-09)

**Note:** Version bump only for package @alma-oss/vite-plugin-spirit-icons

## [2.1.2](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fvite-plugin-spirit-icons%402.1.1...%40alma-oss%2Fvite-plugin-spirit-icons%402.1.2) (2026-11-13)

### Code Refactoring

- **vite-plugin-spirit-icons:** replace `svg2react-icon` with `@svgr/core` #DS-2926 ([15dfc72](https://github.com/alma-oss/spirit-design-system/commit/15dfc72185b9381eb30f45e0031194a998d3731f)), references [#DS-2926](https://github.com/alma-oss/spirit-design-system/issues/DS-2926)

## [2.1.1](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fvite-plugin-spirit-icons%402.1.0...%40alma-oss%2Fvite-plugin-spirit-icons%402.1.1) (2026-10-19)

### Chores

- **vite-plugin-spirit-icons:** add own eslint configuration ([b442552](https://github.com/alma-oss/spirit-design-system/commit/b442552af296e723ed478cf7797abcace2891e5e))

### Styles

- **vite-plugin-spirit-icons:** apply eslint fixes ([451e50b](https://github.com/alma-oss/spirit-design-system/commit/451e50b748d1aa4249502a7ada416307b4c55e17))
- **vite-plugin-spirit-icons:** apply lint fixes ([b977157](https://github.com/alma-oss/spirit-design-system/commit/b977157c70cda90e0b959e4625bba07174b6d0a6))

## [2.1.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/vite-plugin-spirit-icons@2.0.0...@alma-oss/vite-plugin-spirit-icons@2.1.0) (2026-08-07)

### Features

- **vite-plugin-spirit-icons:** strip svg clip paths during icon build #DS-2462, closes [#DS-2462](https://github.com/alma-oss/spirit-design-system/issues/DS-2462)

## [2.0.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/vite-plugin-spirit-icons@1.1.0...@alma-oss/vite-plugin-spirit-icons@2.0.0) (2026-07-08)

### ⚠ BREAKING CHANGES

- **repo:** drop support for Node.js v20 and require Node.js v22 #DS-2597

### Chores

- **repo:** drop support for Node.js v20 and require Node.js v22 #DS-2597, closes [#DS-2597](https://github.com/alma-oss/spirit-design-system/issues/DS-2597)

## 1.1.0 (2026-05-15)

### Features

- **vite-plugin-spirit-icons:** introduce package for icons build, closes [#DS-2461](https://github.com/alma-oss/spirit-design-system/issues/DS-2461)

## 1.0.0 (2026-02-27)

### Features

- **vite-plugin-spirit-icons:** introduce package for icons build
- **vite-plugin-spirit-icons:** support SVG compilation, React component generation, and TypeScript constant generation
- **vite-plugin-spirit-icons:** configurable paths for icon sources and output directories
- **vite-plugin-spirit-icons:** support for multiple icon sets via plugin configuration
