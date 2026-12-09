# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [4.6.0](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-tokens-exporter%404.5.0...%40alma-oss%2Fspirit-tokens-exporter%404.6.0) (2026-12-09)

### Features

- **exporter-tokens:** add Figma REST client and file reader #DS-2878 ([b07093e](https://github.com/alma-oss/spirit-design-system/commit/b07093ef897e657bbcdd7ad001a31bd5c54a9a19)), references [#DS-2878](https://github.com/alma-oss/spirit-design-system/issues/DS-2878)
- **exporter-tokens:** add Figma source adapter #DS-2878 ([6509d44](https://github.com/alma-oss/spirit-design-system/commit/6509d44e144c942439a3d3d483194d0a861eeb04)), references [#DS-2878](https://github.com/alma-oss/spirit-design-system/issues/DS-2878)
- **exporter-tokens:** add Figma variable conventions and alias resolution #DS-2878 ([2780505](https://github.com/alma-oss/spirit-design-system/commit/2780505b9e2a017142d222534ba7d12503f77d03)), references [#DS-2878](https://github.com/alma-oss/spirit-design-system/issues/DS-2878)
- **exporter-tokens:** align Figma adapter output with the internal model #DS-2878 ([64a93b8](https://github.com/alma-oss/spirit-design-system/commit/64a93b800096938c554b11888978a9bd50cdcf76)), references [#DS-2878](https://github.com/alma-oss/spirit-design-system/issues/DS-2878)
- **exporter-tokens:** derive token names from the internal model #DS-2874 ([f61e086](https://github.com/alma-oss/spirit-design-system/commit/f61e0865d190b7f51f85fe1c76c8d724a4bffecd)), references [#DS-2874](https://github.com/alma-oss/spirit-design-system/issues/DS-2874)
- **exporter-tokens:** read typography tokens through the internal model #DS-2873 ([8845963](https://github.com/alma-oss/spirit-design-system/commit/88459631e790a5be51c5ce89f551d09fa0685085)), references [#DS-2873](https://github.com/alma-oss/spirit-design-system/issues/DS-2873)

### Bug Fixes

- **exporter-tokens:** export space tokens of devices #DS-2952 ([4821e90](https://github.com/alma-oss/spirit-design-system/commit/4821e90df1346921f05f67609db8f70323aa0bee)), references [#DS-2952](https://github.com/alma-oss/spirit-design-system/issues/DS-2952)
- **exporter-tokens:** sort numbers by value and devices as mobile, tablet, desktop #DS-2878 ([10f1f4c](https://github.com/alma-oss/spirit-design-system/commit/10f1f4c57cd995d4163920913ce29aa3da26f373)), references [#DS-2878](https://github.com/alma-oss/spirit-design-system/issues/DS-2878)
- **exporter-tokens:** use `kebabCase` from change-case v5 ([3c89206](https://github.com/alma-oss/spirit-design-system/commit/3c8920609ff36345d84f50589b151fd2020aacf0))

### Documentation

- **exporter-tokens:** document the Figma source adapter #DS-2878 ([6e510e2](https://github.com/alma-oss/spirit-design-system/commit/6e510e2e142544b282b41a44ad60bcaa1ea9be13)), references [#DS-2878](https://github.com/alma-oss/spirit-design-system/issues/DS-2878)

### Chores

- **deps:** rebuild tokens exporter for @supernovaio/sdk-exporters v2.6.1 ([0c56713](https://github.com/alma-oss/spirit-design-system/commit/0c567136854b2c7182db20888997025c0e283d45))
- **deps:** rebuild tokens exporter for change-case v5 ([924f834](https://github.com/alma-oss/spirit-design-system/commit/924f834894f645a60610321c264ae8e8a054a10d))
- **deps:** resolve Dependabot security alerts ([397b561](https://github.com/alma-oss/spirit-design-system/commit/397b561a7958a9eb00b8b035fb6201ac6a0a9fff))
- **deps:** resolve Dependabot security alerts ([8f1304f](https://github.com/alma-oss/spirit-design-system/commit/8f1304fefe6f6cbc5390c639c654e65eea77db07))
- **exporter-tokens:** type check the package #DS-2876 ([47cdbe2](https://github.com/alma-oss/spirit-design-system/commit/47cdbe286883db3a7b72f87e9c72c94eb4b39dc7)), references [#DS-2876](https://github.com/alma-oss/spirit-design-system/issues/DS-2876)

### Code Refactoring

- **exporter-tokens:** move the supernova entry to bin/supernova #DS-2878 ([eb2dff0](https://github.com/alma-oss/spirit-design-system/commit/eb2dff0edb9cf0392fba4026699ed91018a6d85c)), references [#DS-2878](https://github.com/alma-oss/spirit-design-system/issues/DS-2878)
- **exporter-tokens:** run the whole pipeline on the internal model #DS-2876 ([84e6267](https://github.com/alma-oss/spirit-design-system/commit/84e626752e27ca7765a4a8c36227e20dacd15381)), references [#DS-2876](https://github.com/alma-oss/spirit-design-system/issues/DS-2876)
- **exporter-tokens:** share output naming, numeric value and origin name helpers #DS-2875 ([35bb590](https://github.com/alma-oss/spirit-design-system/commit/35bb590dc26bbb77e4dafbf8336946aebc963ee6)), references [#DS-2875](https://github.com/alma-oss/spirit-design-system/issues/DS-2875)
- **exporter-tokens:** split supernova from the source-neutral token model #DS-2875 ([50b504c](https://github.com/alma-oss/spirit-design-system/commit/50b504ca073d7b36559ce72f86685114ccd4de10)), references [#DS-2875](https://github.com/alma-oss/spirit-design-system/issues/DS-2875)

### Tests

- **exporter-tokens:** cover Figma adapter and include it in coverage #DS-2967 ([b12507e](https://github.com/alma-oss/spirit-design-system/commit/b12507ed8233c8cc33b3d8a16d3869efb52467fa)), references [#DS-2967](https://github.com/alma-oss/spirit-design-system/issues/DS-2967)

## [4.5.0](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-tokens-exporter%404.4.1...%40alma-oss%2Fspirit-tokens-exporter%404.5.0) (2026-11-13)

### Features

- **exporter-tokens:** add pxToRemRule #DS-2335 ([a17570c](https://github.com/alma-oss/spirit-design-system/commit/a17570cfa11fba847c7181ca45503312a78531fb)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** add source adapter interface #DS-2335 ([98c8aa1](https://github.com/alma-oss/spirit-design-system/commit/98c8aa174117154296de8ac62aba9ad35319aade)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** add transformation layer core types #DS-2335 ([326469d](https://github.com/alma-oss/spirit-design-system/commit/326469d5dc95a4a281fc996c096cc85d7ff66197)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** export shadow lengths per theme #DS-2832 ([5869b41](https://github.com/alma-oss/spirit-design-system/commit/5869b415cacf552f8684cb916de9e948a0205b9f)), references [#DS-2832](https://github.com/alma-oss/spirit-design-system/issues/DS-2832)
- **exporter-tokens:** implement supernova adapter for string tokens #DS-2335 ([2e118b1](https://github.com/alma-oss/spirit-design-system/commit/2e118b171f63c97dbaff711d18856ad8212b48bf)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** implement TransformationEngine #DS-2335 ([62a73c6](https://github.com/alma-oss/spirit-design-system/commit/62a73c608c5d0b7a7552eaff2ae61f1411f6ac06)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** introduce internal token model types #DS-2335 ([76dafa6](https://github.com/alma-oss/spirit-design-system/commit/76dafa62408d63c697685011bc2a766d79dcb2cc)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** migrate border tokens to the adapter #DS-2335 ([0484e8d](https://github.com/alma-oss/spirit-design-system/commit/0484e8de7a5ce6f8468ffd6870d4f1cbdf6f0b40)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** migrate borderWidth tokens to the adapter #DS-2335 ([a91456b](https://github.com/alma-oss/spirit-design-system/commit/a91456b42c219d289e627193c89e2473666338e2)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** migrate dimension tokens to the adapter #DS-2335 ([99f8b9d](https://github.com/alma-oss/spirit-design-system/commit/99f8b9da15400299f2822f5b97589371e2c95847)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** migrate fontSize tokens to the adapter #DS-2335 ([4e0ee13](https://github.com/alma-oss/spirit-design-system/commit/4e0ee13171e2d7ae65402a6b60aa9399cc2ade72)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** migrate letterSpacing tokens to the adapter #DS-2335 ([3f92f65](https://github.com/alma-oss/spirit-design-system/commit/3f92f65a7b8ffb9c8a9a302615b684ba30b3055b)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** migrate lineHeight tokens to the adapter #DS-2335 ([28ad8e2](https://github.com/alma-oss/spirit-design-system/commit/28ad8e2eded91a7052da891d7f48efcb392436ac)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** migrate radius tokens to the adapter #DS-2335 ([fbbf21f](https://github.com/alma-oss/spirit-design-system/commit/fbbf21ff1bf34e6134a4d96e7af020ce159b67de)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** migrate size tokens to the adapter #DS-2335 ([6c0b298](https://github.com/alma-oss/spirit-design-system/commit/6c0b298a3c0b369af8212dde132a078cd40ce023)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** migrate space tokens to the adapter #DS-2335 ([a30b589](https://github.com/alma-oss/spirit-design-system/commit/a30b58988b4276cfb1ba86881dae3191a42fb991)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** read color, shadow and gradient tokens through the internal model #DS-2872 ([c444d63](https://github.com/alma-oss/spirit-design-system/commit/c444d63b2723d16a2f21260e3ce21346cba3c242)), references [#DS-2872](https://github.com/alma-oss/spirit-design-system/issues/DS-2872)

### Chores

- **exporter-tokens:** regenerate `exporter.cjs` ([99e9feb](https://github.com/alma-oss/spirit-design-system/commit/99e9febd52f3e0cfe52d80ad05a3ccd5c8c92685))

### Code Refactoring

- **exporter-tokens:** extract structured px-to-rem conversion #DS-2335 ([6533615](https://github.com/alma-oss/spirit-design-system/commit/65336159a8ff89306ac90efa60e5f1ea35909990)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** normalize units at the adapter boundary #DS-2335 ([bb07f12](https://github.com/alma-oss/spirit-design-system/commit/bb07f129e200cadf12f7ad5feaf919284dc84bb3)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** read string token values via the adapter #DS-2335 ([1cf5122](https://github.com/alma-oss/spirit-design-system/commit/1cf51224c4208247438de4d329c27844af86860c)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)
- **exporter-tokens:** wire the transformation engine into numeric tokens #DS-2335 ([dd26853](https://github.com/alma-oss/spirit-design-system/commit/dd26853ff7f930a9f37b63ae4d59419d658c1403)), references [#DS-2335](https://github.com/alma-oss/spirit-design-system/issues/DS-2335)

## [4.4.1](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-tokens-exporter%404.4.0...%40alma-oss%2Fspirit-tokens-exporter%404.4.1) (2026-10-19)

### Bug Fixes

- **exporter-tokens:** map spaced font weight names to numeric values ([5a0bfa0](https://github.com/alma-oss/spirit-design-system/commit/5a0bfa089e56568f3dbe94d2a596d15364be2061))
- **exporter-tokens:** stop collapsing trailing zeros in shadow px values ([4a18b1e](https://github.com/alma-oss/spirit-design-system/commit/4a18b1e7bd44ba97ae59bd4895874d1e1f29d78d))

### Chores

- **deps:** update dependency @supernovaio/sdk-exporters to v2.5.1 ([484f5a9](https://github.com/alma-oss/spirit-design-system/commit/484f5a9d21380282fc850467d2532b231147595d))
- **repo:** stop wrapping eslint-config-spirit in compat.extends ([18905b0](https://github.com/alma-oss/spirit-design-system/commit/18905b059f348f0cbac5c597908e543afdb8f4e6))
- **repo:** stop wrapping spirit style/prettier in compat.extends ([58b1a0d](https://github.com/alma-oss/spirit-design-system/commit/58b1a0d7cc729a6fc5f8a823b1def7e1ebce9e65))

## [4.4.0](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-tokens-exporter%404.3.0...%40alma-oss%2Fspirit-tokens-exporter%404.4.0) (2026-09-02)

### Features

- **exporter-tokens:** exclude italic typography tokens #DS-2725 ([a6bf666](https://github.com/alma-oss/spirit-design-system/commit/a6bf66688baa6212f4f9d58379c09adee055ad70)), references [#DS-2725](https://github.com/alma-oss/spirit-design-system/issues/DS-2725)
- **web:** introduce `.text-italic` helper #DS-2725 ([fef3712](https://github.com/alma-oss/spirit-design-system/commit/fef3712783054721a36f3f970e72d22f93e9f2b9)), references [#DS-2725](https://github.com/alma-oss/spirit-design-system/issues/DS-2725)

### Chores

- **deps:** update dependency @supernovaio/sdk-exporters to v2.4.11 ([1c101e8](https://github.com/alma-oss/spirit-design-system/commit/1c101e8ecba197bf5d3e929e81e6143bdf1c381b))
- **exporter-tokens:** rebuild after update ([6113291](https://github.com/alma-oss/spirit-design-system/commit/61132913c2a5e2a283dd7971182757d34a57fe09))

### Styles

- reformat for updated prettier/eslint rules ([ebab4f0](https://github.com/alma-oss/spirit-design-system/commit/ebab4f05f1d41dae1230e17b1151a4e781982c8c))

## [4.3.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-tokens-exporter@4.2.0...@alma-oss/spirit-tokens-exporter@4.3.0) (2026-07-13)

### Features

- **exporter-tokens:** include radius tokens in devices config

### Chores

- **exporter-tokens:** update exporter.cjs

## [4.2.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-tokens-exporter@4.1.1...@alma-oss/spirit-tokens-exporter@4.2.0) (2026-07-08)

### Features

- **tokens-exporter:** export typography line-height with up to 4 decimals

### Bug Fixes

- **design-tokens:** export flat typography styles #DS-2652, closes [#DS-2652](https://github.com/alma-oss/spirit-design-system/issues/DS-2652)

### Chores

- **design-tokens:** bump exporter version #DS-2652, closes [#DS-2652](https://github.com/alma-oss/spirit-design-system/issues/DS-2652)

## [4.1.1](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-tokens-exporter@4.1.0...@alma-oss/spirit-tokens-exporter@4.1.1) (2026-06-02)

### Chores

- **exporter-tokens:** rebuild after supernova.io upgrade

## [4.1.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-tokens-exporter@4.0.6...@alma-oss/spirit-tokens-exporter@4.1.0) (2026-05-15)

### Features

- **exporter-tokens:** pxToRem decimals change to 4 #DS-2392, closes [#DS-2392](https://github.com/alma-oss/spirit-design-system/issues/DS-2392)

### Chores

- **exporter-tokens:** rebuild after upgrade
- **repo:** enforce empty line before expect groups in tests

## [4.0.6](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-tokens-exporter@4.0.5...@alma-oss/spirit-tokens-exporter@4.0.6) (2026-04-13)

### Bug Fixes

- **exporter-tokens:** correct line-height calculation in typography ([ede7934](https://github.com/alma-oss/spirit-design-system/commit/ede7934eef47ee767db07e81ed6f246c02f735f8))

### Chores

- **exporter-tokens:** rebuild distribution after dependency upgrade ([586f236](https://github.com/alma-oss/spirit-design-system/commit/586f236a5d341c5deb37331cde147d5eb412ddc5))

### Styles

- **repo:** require empty line before expect statement ([01e37c6](https://github.com/alma-oss/spirit-design-system/commit/01e37c692852a697b2768b41e0dd03e77d2a21fb))

## [4.0.5](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-tokens-exporter@4.0.4...@alma-oss/spirit-tokens-exporter@4.0.5) (2026-03-04)

### Bug Fixes

- **exporter-tokens:** add missing font-weight map values #DS-2449 ([0ca1943](https://github.com/alma-oss/spirit-design-system/commit/0ca1943e4cb5ab5f18dcd91e6f5cd3910d322b2b)), closes [#DS-2449](https://github.com/alma-oss/spirit-design-system/issues/DS-2449)
- **exporter-tokens:** allow in sortByNumValue other token types ([9f58c8a](https://github.com/alma-oss/spirit-design-system/commit/9f58c8a8fc2156a0d919c3056fe1adc465da717f))
- **exporter-tokens:** fix order in breakpoints #DS-2449 ([3abbf86](https://github.com/alma-oss/spirit-design-system/commit/3abbf866615a4ba84a9c1c97b6d9d591141edfff)), closes [#DS-2449](https://github.com/alma-oss/spirit-design-system/issues/DS-2449)

### Chores

- **repo:** ignore `.coverage` directory globally ([986e3f2](https://github.com/alma-oss/spirit-design-system/commit/986e3f2c8ccf3f88733eefe6266093b5e269a236))
- **repo:** use catalog instead of package versions ([ddc85ee](https://github.com/alma-oss/spirit-design-system/commit/ddc85ee6813cfa80f69873f07fc1068aaf0a96d9))

## [4.0.4](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-tokens-exporter@4.0.3...@alma-oss/spirit-tokens-exporter@4.0.4) (2026-02-20)

### Bug Fixes

- **deps:** update dependency @supernovaio/sdk-exporters to v2.2.54 ([b55144f](https://github.com/alma-oss/spirit-design-system/commit/b55144f464ff48c5135ed8d85e8f20de186c5b26))
- **jest-config:** add ts-node for TypeScript config files ([e63ed80](https://github.com/alma-oss/spirit-design-system/commit/e63ed80e532205105301ece3ff97d4626e6f399f))

### Documentation

- **repo:** migrate links in changelogs ([9feea1b](https://github.com/alma-oss/spirit-design-system/commit/9feea1b51b44ba7a7e99f73b50e311c6ea6d6f46)), closes [#DS-1626](https://github.com/alma-oss/spirit-design-system/issues/DS-1626)
- **repo:** migrate links to alma-oss github organization ([c339043](https://github.com/alma-oss/spirit-design-system/commit/c339043e33553bf50317a4d162ce4a79c06125fb)), closes [#DS-1626](https://github.com/alma-oss/spirit-design-system/issues/DS-1626)

### Dependencies

- Update dependency typescript to v5.8.3 ([6ae7ebc](https://github.com/alma-oss/spirit-design-system/commit/6ae7ebc8acf23c0237a000de719f7b5a522c1eee))

### Chores

- **deps:** update all non-major dependencies ([e568ea0](https://github.com/alma-oss/spirit-design-system/commit/e568ea051d0b4b216646d09193aeb033dcc2ccf6))
- **deps:** update build tools non-major ([8db171a](https://github.com/alma-oss/spirit-design-system/commit/8db171a2f9dc811a16b4bbb088063bb26ade237e))
- **deps:** update compile tools non-major ([95f1928](https://github.com/alma-oss/spirit-design-system/commit/95f192895d74c15473c3da4df3738d8eb89d9d9a))
- **deps:** update eslint plugins and configs non-major ([5f56654](https://github.com/alma-oss/spirit-design-system/commit/5f5665474d2ad3e1f2729bfe51ff6f7be1b934c7))
- **exporter-tokens:** rebuild after dependency upgrades ([061ef6d](https://github.com/alma-oss/spirit-design-system/commit/061ef6da76d8697b809724690506faa5841db050))
- **exporter-tokens:** rebuild after package update ([4a7388c](https://github.com/alma-oss/spirit-design-system/commit/4a7388c64bd679eefc1ca8b456099c2569b33e83))

## <small>4.0.3 (2026-02-04)</small>

- chore(deps): pin dependencies ([5bb95e5](https://github.com/alma-oss/spirit-design-system/commit/5bb95e5))
- feat(exporter-tokens): allow REM units recalculation #DS-2284 ([04fea52](https://github.com/alma-oss/spirit-design-system/commit/04fea52)), closes [#DS-2284](https://github.com/alma-oss/spirit-design-system/issues/DS-2284)

<a name="4.0.2"></a>

## [4.0.2](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-tokens-exporter@4.0.1...@alma-oss/spirit-tokens-exporter@4.0.2) (2026-01-21)

Miscellaneous changes

**Note:** Version bump only for package @alma-oss/spirit-tokens-exporter

<a name="4.0.1"></a>

## [4.0.1](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-tokens-exporter@4.0.0...@alma-oss/spirit-tokens-exporter@4.0.1) (2025-12-19)

### Chores

- **deps:** Bump vite from 6.1.0 to 6.3.6 ([6dc2b86](https://github.com/alma-oss/spirit-design-system/commit/6dc2b86))
- **exporter-tokens:** Rebuild after Vite upgrade ([ab1d925](https://github.com/alma-oss/spirit-design-system/commit/ab1d925))

### Dependencies

- Update dependency vite to v7.0.8 [SECURITY] ([0a10e98](https://github.com/alma-oss/spirit-design-system/commit/0a10e98))

### Documentation

- **repo:** Clean badly generated change logs ([f254af8](https://github.com/alma-oss/spirit-design-system/commit/f254af8))

**Note:** Version bump only for package @alma-oss/spirit-tokens-exporter

<a name="4.0.0"></a>

# 4.0.0 (2025-12-15)

### BREAKING CHANGES

- **repo:** Change npm organization name to alma-oss ([715a230](https://github.com/alma-oss/spirit-design-system/commit/715a230)), closes [#DS-2173](https://github.com/alma-oss/spirit-design-system/issues/DS-2173)

**Note:** Version bump only for package @alma-oss/spirit-tokens-exporter

<a name="3.0.2"></a>

## [3.0.2](https://github.com/alma-oss/spirit-design-system/compare/@almacareer/spirit-tokens-exporter@3.0.1...@almacareer/spirit-tokens-exporter@3.0.2) (2025-12-09)

Miscellaneous changes

**Note:** Version bump only for package @almacareer/spirit-tokens-exporter

<a name="3.0.1"></a>

## [3.0.1](https://github.com/alma-oss/spirit-design-system/compare/@almacareer/spirit-tokens-exporter@3.0.0...@almacareer/spirit-tokens-exporter@3.0.1) (2025-12-01)

### Dependencies

- Update dependency eslint to v9 ([fce4f22](https://github.com/alma-oss/spirit-design-system/commit/fce4f22))

### Styles

- **repo:** Use eslint prettier configuration instead of the plugin ([3befaea](https://github.com/alma-oss/spirit-design-system/commit/3befaea))

**Note:** Version bump only for package @almacareer/spirit-tokens-exporter

<a name="3.0.0"></a>

# [3.0.0](https://github.com/alma-oss/spirit-design-system/compare/@almacareer/spirit-tokens-exporter@2.4.4...@almacareer/spirit-tokens-exporter@3.0.0) (2025-11-12)

### BREAKING CHANGES

- **exporter:** Migrate to multi-brand typography tokens [#DS-2150](https://github.com/alma-oss/spirit-design-system/issues/DS-2150) ([9968f38](https://github.com/alma-oss/spirit-design-system/commit/9968f38))

### Bug Fixes

- **exporter-tokens:** Filter link styles from typography and Figma specific tokens ([023e496](https://github.com/alma-oss/spirit-design-system/commit/023e496))
- **exporter-tokens:** Use correct collection names ([59237a6](https://github.com/alma-oss/spirit-design-system/commit/59237a6))

### Code Refactoring

- **exporter-tokens:** Streamlining the file writing ([72331ce](https://github.com/alma-oss/spirit-design-system/commit/72331ce))

### Dependencies

- Update dependency vite to v6.4.1 [SECURITY] ([2363fc9](https://github.com/alma-oss/spirit-design-system/commit/2363fc9))

### Styles

- **exporter-tokens:** Migrate ESLint config to flat config style ([f8f19ee](https://github.com/alma-oss/spirit-design-system/commit/f8f19ee))

**Note:** Version bump only for package @almacareer/spirit-tokens-exporter

<a name="2.4.4"></a>

## [2.4.4](https://github.com/alma-oss/spirit-design-system/compare/@almacareer/spirit-tokens-exporter@2.4.3...@almacareer/spirit-tokens-exporter@2.4.4) (2025-10-22)

### Chores

- **repo:** Disable usage of ESLint config flat style by packages ([0ab8596](https://github.com/alma-oss/spirit-design-system/commit/0ab8596))

### Code Refactoring

- **exporter-tokens:** Refactor the tokens exporter to improve comprehensibility ([528aa08](https://github.com/alma-oss/spirit-design-system/commit/528aa08))

### Dependencies

- Update all non-major dependencies ([5b7a7d9](https://github.com/alma-oss/spirit-design-system/commit/5b7a7d9))

### Styles

- **exporter-tokens:** Use eslint-config-spirit intead of relative path to root ESLint config ([d18871a](https://github.com/alma-oss/spirit-design-system/commit/d18871a))

**Note:** Version bump only for package @almacareer/spirit-tokens-exporter

<a name="2.4.3"></a>

## [2.4.3](https://github.com/alma-oss/spirit-design-system/compare/@almacareer/spirit-tokens-exporter@2.4.2...@almacareer/spirit-tokens-exporter@2.4.3) (2025-09-24)

### Chores

- **exporter-tokens:** Rebuild exporter after bundler update ([5b7c5a8](https://github.com/alma-oss/spirit-design-system/commit/5b7c5a8))

### Dependencies

- Update dependency vite to v6.3.6 [SECURITY] ([3779433](https://github.com/alma-oss/spirit-design-system/commit/3779433))

**Note:** Version bump only for package @almacareer/spirit-tokens-exporter

<a name="2.4.2"></a>

## [2.4.2](https://github.com/alma-oss/spirit-design-system/compare/@almacareer/spirit-tokens-exporter@2.4.1...@almacareer/spirit-tokens-exporter@2.4.2) (2025-08-27)

### Bug Fixes

- **exporter-tokens:** Fix missing breakpoint map for devices [#DS-2103](https://github.com/alma-oss/spirit-design-system/issues/DS-2103) ([61f5a61](https://github.com/alma-oss/spirit-design-system/commit/61f5a61))

### Documentation

- **exporter-tokens:** Update to include Devices Tokens section and clarify Theme Tokens [#DS-2103](https://github.com/alma-oss/spirit-design-system/issues/DS-2103) ([5f297f2](https://github.com/alma-oss/spirit-design-system/commit/5f297f2))

**Note:** Version bump only for package @almacareer/spirit-tokens-exporter

<a name="2.4.1"></a>

## [2.4.1](https://github.com/alma-oss/spirit-design-system/compare/@almacareer/spirit-tokens-exporter@2.4.0...@almacareer/spirit-tokens-exporter@2.4.1) (2025-06-30)

### Dependencies

- Update dependency jest to v30 ([b4d753c](https://github.com/alma-oss/spirit-design-system/commit/b4d753c))

**Note:** Version bump only for package @almacareer/spirit-tokens-exporter

<a name="2.4.0"></a>

# [2.4.0](https://github.com/alma-oss/spirit-design-system/compare/@almacareer/spirit-tokens-exporter@2.3.0...@almacareer/spirit-tokens-exporter@2.4.0) (2025-06-09)

### Chores

- **exporter-tokens:** Rebuild exporter ([6043be1](https://github.com/alma-oss/spirit-design-system/commit/6043be1))
- **exporter-tokens:** Rebuild exporter ([cc62945](https://github.com/alma-oss/spirit-design-system/commit/cc62945))

### Dependencies

- Update dependency @supernovaio/sdk-exporters to v2.2.10 ([751d215](https://github.com/alma-oss/spirit-design-system/commit/751d215))
- Update monorepo:supernovaio non-major ([2101c4d](https://github.com/alma-oss/spirit-design-system/commit/2101c4d))

### Features

- **exporter-tokens:** Introduce devices tokens [#DS-1873](https://github.com/alma-oss/spirit-design-system/issues/DS-1873) ([4b438ec](https://github.com/alma-oss/spirit-design-system/commit/4b438ec))
- **exporter-tokens:** Introduce export of color token maps [#DS-1880](https://github.com/alma-oss/spirit-design-system/issues/DS-1880) ([e31a5af](https://github.com/alma-oss/spirit-design-system/commit/e31a5af))

**Note:** Version bump only for package @almacareer/spirit-tokens-exporter

<a name="2.3.0"></a>

# [2.3.0](https://github.com/alma-oss/spirit-design-system/compare/@almacareer/spirit-tokens-exporter@2.2.5...@almacareer/spirit-tokens-exporter@2.3.0) (2025-05-12)

### Dependencies

- Update compile tools non-major ([da7dc28](https://github.com/alma-oss/spirit-design-system/commit/da7dc28))
- Update dependency @swc/core to v1.11.21 ([f01c690](https://github.com/alma-oss/spirit-design-system/commit/f01c690))

### Features

- **design-tokens:** Add new index file for scss device tokens ([a8810c9](https://github.com/alma-oss/spirit-design-system/commit/a8810c9))
- **exporter-tokens:** Introduce configuration for typography [#DS-1713](https://github.com/alma-oss/spirit-design-system/issues/DS-1713) ([92dd7a3](https://github.com/alma-oss/spirit-design-system/commit/92dd7a3))

**Note:** Version bump only for package @almacareer/spirit-tokens-exporter

<a name="2.2.5"></a>

## [2.2.5](https://github.com/alma-oss/spirit-design-system/compare/@almacareer/spirit-tokens-exporter@2.2.4...@almacareer/spirit-tokens-exporter@2.2.5) (2025-03-26)

### Chores

- **exporter-tokens:** Rebuild exporter ([e64ff16](https://github.com/alma-oss/spirit-design-system/commit/e64ff16))

### Dependencies

- Update all non-major dependencies ([7f19a02](https://github.com/alma-oss/spirit-design-system/commit/7f19a02))
- Update compile tools non-major ([ae28b11](https://github.com/alma-oss/spirit-design-system/commit/ae28b11))

**Note:** Version bump only for package @almacareer/spirit-tokens-exporter

<a name="2.2.4"></a>

## [2.2.4](https://github.com/alma-oss/spirit-design-system/compare/@almacareer/spirit-tokens-exporter@2.2.3...@almacareer/spirit-tokens-exporter@2.2.4) (2025-02-21)

### Chores

- **exporter-tokens:** Rebuild exporter ([7ffaa27](https://github.com/alma-oss/spirit-design-system/commit/7ffaa27))

### Dependencies

- Update dependency vite to v6 ([3f88c3f](https://github.com/alma-oss/spirit-design-system/commit/3f88c3f))

**Note:** Version bump only for package @almacareer/spirit-tokens-exporter

<a name="2.2.3"></a>

## [2.2.3](https://github.com/alma-oss/spirit-design-system/compare/@almacareer/spirit-tokens-exporter@2.2.2...@almacareer/spirit-tokens-exporter@2.2.3) (2025-02-12)

### Dependencies

- Update build tools non-major ([cc520b6](https://github.com/alma-oss/spirit-design-system/commit/cc520b6))
- Update compile tools non-major ([06516c5](https://github.com/alma-oss/spirit-design-system/commit/06516c5))
- Update dependency @supernovaio/sdk-exporters to v2.0.33 ([7f76718](https://github.com/alma-oss/spirit-design-system/commit/7f76718))
- Update dependency @swc/core to v1.10.12 ([b06c4b2](https://github.com/alma-oss/spirit-design-system/commit/b06c4b2))
- Update dependency typescript to v5.7.3 ([31fa021](https://github.com/alma-oss/spirit-design-system/commit/31fa021))

**Note:** Version bump only for package @almacareer/spirit-tokens-exporter

<a name="2.2.2"></a>

## [2.2.2](https://github.com/alma-oss/spirit-design-system/compare/@almacareer/spirit-tokens-exporter@2.2.1...@almacareer/spirit-tokens-exporter@2.2.2) (2025-01-30)

### Dependencies

- Update compile tools non-major ([c28c207](https://github.com/alma-oss/spirit-design-system/commit/c28c207))
- Update dependency @supernovaio/sdk-exporters to v2.0.32 ([2966f5a](https://github.com/alma-oss/spirit-design-system/commit/2966f5a))
- Update dependency @swc/core to v1.10.11 ([325fa04](https://github.com/alma-oss/spirit-design-system/commit/325fa04))

### Documentation

- **exporter-tokens:** Update tokens exporter documentation [#DS-1544](https://github.com/alma-oss/spirit-design-system/issues/DS-1544) ([7003ef5](https://github.com/alma-oss/spirit-design-system/commit/7003ef5))

**Note:** Version bump only for package @almacareer/spirit-tokens-exporter

<a name="2.2.1"></a>

## [2.2.1](https://github.com/alma-oss/spirit-design-system/compare/@almacareer/spirit-tokens-exporter@2.2.0...@almacareer/spirit-tokens-exporter@2.2.1) (2025-01-27)

### Chores

- **exporter-tokens:** Rebuild exporter after dependency updates ([28e9b55](https://github.com/alma-oss/spirit-design-system/commit/28e9b55))

### Code Refactoring

- **repo:** Use sharable typescript-config-spirit in tsconfig files ([b53a603](https://github.com/alma-oss/spirit-design-system/commit/b53a603))

### Dependencies

- Update monorepo:supernovaio non-major ([509a539](https://github.com/alma-oss/spirit-design-system/commit/509a539))

**Note:** Version bump only for package @almacareer/spirit-tokens-exporter

<a name="2.2.0"></a>

# [2.2.0](https://github.com/alma-oss/spirit-design-system/compare/@almacareer/spirit-tokens-exporter@2.1.0...@almacareer/spirit-tokens-exporter@2.2.0) (2024-12-16)

### Bug Fixes

- **exporter-tokens:** Use correct casing in collections filter ([031061a](https://github.com/alma-oss/spirit-design-system/commit/031061a))

### Features

- **exporter-tokens:** Sort typography tokens and remove unused parameters ([44981ec](https://github.com/alma-oss/spirit-design-system/commit/44981ec))
- **web:** Add minimalistic footer demo [#DS-1574](https://github.com/alma-oss/spirit-design-system/issues/DS-1574) ([e1751e2](https://github.com/alma-oss/spirit-design-system/commit/e1751e2))

### Styles

- **exporters, docs, examples:** Fix docs by markdown linter ([1915a9f](https://github.com/alma-oss/spirit-design-system/commit/1915a9f)), closes [#DS-1100](https://github.com/alma-oss/spirit-design-system/issues/DS-1100)

**Note:** Version bump only for package @almacareer/spirit-tokens-exporter

<a name="2.1.0"></a>

# [2.1.0](https://github.com/alma-oss/spirit-design-system/compare/@almacareer/spirit-tokens-exporter@2.0.0...@almacareer/spirit-tokens-exporter@2.1.0) (2024-11-22)

### Bug Fixes

- **exporter-tokens:** Pass all tokens to the `computeTokensByApplyingThemes` so references work ([1abf05c](https://github.com/alma-oss/spirit-design-system/commit/1abf05c))
- **exporter-tokens:** Use css-variable-prefix token instead of token-prefix ([a4d33bd](https://github.com/alma-oss/spirit-design-system/commit/a4d33bd))

### Dependencies

- Update @swc/core to 1.9.3 ([11d2829](https://github.com/alma-oss/spirit-design-system/commit/11d2829))
- Update all non-major dependencies ([188c30d](https://github.com/alma-oss/spirit-design-system/commit/188c30d))
- Update all non-major dependencies ([da33775](https://github.com/alma-oss/spirit-design-system/commit/da33775))

### Documentation

- **exporter-tokens:** Document Themes naming rules [#DS-1497](https://github.com/alma-oss/spirit-design-system/issues/DS-1497) ([ebc0414](https://github.com/alma-oss/spirit-design-system/commit/ebc0414))

### Features

- **exporter-tokens:** Add `color` prefix to css-variables mixin ([d0c3e8e](https://github.com/alma-oss/spirit-design-system/commit/d0c3e8e))
- **exporter-tokens:** Add mixin css-variables to theme colors [#DS-1542](https://github.com/alma-oss/spirit-design-system/issues/DS-1542) ([6b79489](https://github.com/alma-oss/spirit-design-system/commit/6b79489))
- **exporter-tokens:** Export only Theme tokens collection ([3f224f1](https://github.com/alma-oss/spirit-design-system/commit/3f224f1)), closes [#DS-1543](https://github.com/alma-oss/spirit-design-system/issues/DS-1543)
- **exporter-tokens:** Use variable prefix from tokens ([569036e](https://github.com/alma-oss/spirit-design-system/commit/569036e))

**Note:** Version bump only for package @almacareer/spirit-tokens-exporter

<a name="2.0.0"></a>

# 2.0.0 (2024-10-17)

### BREAKING CHANGES

- **exporter-tokens:** Rename variables-scss exporter to exporter-tokens [#DS-1483](https://github.com/alma-oss/spirit-design-system/issues/DS-1483) ([e695df8](https://github.com/alma-oss/spirit-design-system/commit/e695df8))

**Note:** Version bump only for package @almacareer/spirit-tokens-exporter

<a name="1.2.0"></a>

# [1.2.0](https://github.com/alma-oss/spirit-design-system/compare/@almacareer/spirit-exporters-variables-scss@1.1.0...@almacareer/spirit-exporters-variables-scss@1.2.0) (2024-10-14)

### Bug Fixes

- **spirit-tokens-exporter:** Export in JS barrel file [#DS-1503](https://github.com/alma-oss/spirit-design-system/issues/DS-1503) ([a983b2a](https://github.com/alma-oss/spirit-design-system/commit/a983b2a))
- **spirit-tokens-exporter:** Fix SCSS typography font family export ([0b45a68](https://github.com/alma-oss/spirit-design-system/commit/0b45a68))

### Chores

- **spirit-tokens-exporter:** Enable unit test watch mode ([0553ae8](https://github.com/alma-oss/spirit-design-system/commit/0553ae8))
- **spirit-tokens-exporter:** Make package private ([466995f](https://github.com/alma-oss/spirit-design-system/commit/466995f))

### Code Refactoring

- **spirit-tokens-exporter:** Typography generator function use one object ([afe5319](https://github.com/alma-oss/spirit-design-system/commit/afe5319))

### Dependencies

- Pin dependencies ([82dfcb6](https://github.com/alma-oss/spirit-design-system/commit/82dfcb6))
- **repo:** Switch from deprecated rollup-plugin-terser to @rollup/plugin-terser ([2050811](https://github.com/alma-oss/spirit-design-system/commit/2050811))
- Update all non-major dependencies ([529be6a](https://github.com/alma-oss/spirit-design-system/commit/529be6a))
- Update all non-major dependencies ([97f71bd](https://github.com/alma-oss/spirit-design-system/commit/97f71bd))

### Features

- **spirit-tokens-exporter:** Add debug option for exporter [#DS-1505](https://github.com/alma-oss/spirit-design-system/issues/DS-1505) ([8aeab9a](https://github.com/alma-oss/spirit-design-system/commit/8aeab9a))
- **spirit-tokens-exporter:** Add export for shadows, gradients and typography ([8ff987f](https://github.com/alma-oss/spirit-design-system/commit/8ff987f))
- **spirit-tokens-exporter:** Add shadow and gradient color variables to the exporter ([460f31a](https://github.com/alma-oss/spirit-design-system/commit/460f31a))
- **spirit-tokens-exporter:** Export to javascript [#DS-1437](https://github.com/alma-oss/spirit-design-system/issues/DS-1437) ([0b8c0a6](https://github.com/alma-oss/spirit-design-system/commit/0b8c0a6))
- **spirit-tokens-exporter:** Formatting color tokens [#DS-1461](https://github.com/alma-oss/spirit-design-system/issues/DS-1461) ([b1e2061](https://github.com/alma-oss/spirit-design-system/commit/b1e2061))
- **spirit-tokens-exporter:** Sort barrel files by alphabet ([e8b7bea](https://github.com/alma-oss/spirit-design-system/commit/e8b7bea))
- **spirit-tokens-exporter:** Support for themes [#DS-1436](https://github.com/alma-oss/spirit-design-system/issues/DS-1436) ([179aabc](https://github.com/alma-oss/spirit-design-system/commit/179aabc))

### Styles

- **spirit-tokens-exporter:** Set quotes with better escaping ([d31fc5e](https://github.com/alma-oss/spirit-design-system/commit/d31fc5e))

**Note:** Version bump only for package @almacareer/spirit-exporters-variables-scss

<a name="1.1.0"></a>

# 1.1.0 (2024-09-09)

### Chores

- **spirit-tokens-exporter:** Rename Vite config to use mts extension becuase of deprecated api ([823b4b2](https://github.com/alma-oss/spirit-design-system/commit/823b4b2))

### Dependencies

- Pin dependencies ([8cdf0f3](https://github.com/alma-oss/spirit-design-system/commit/8cdf0f3))
- Update all non-major dependencies ([bca6b32](https://github.com/alma-oss/spirit-design-system/commit/bca6b32))

### Features

- **exporters:** Introduce variables-scss exporter [#DS-1412](https://github.com/alma-oss/spirit-design-system/issues/DS-1412) ([09d1edb](https://github.com/alma-oss/spirit-design-system/commit/09d1edb))
- **exporters:** Variables exporter export new token structure [#DS-1435](https://github.com/alma-oss/spirit-design-system/issues/DS-1435) ([59f8021](https://github.com/alma-oss/spirit-design-system/commit/59f8021))

**Note:** Version bump only for package @almacareer/spirit-exporters-variables-scss
