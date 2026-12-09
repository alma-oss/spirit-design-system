# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [5.5.0](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-web%405.4.0...%40alma-oss%2Fspirit-web%405.5.0) (2026-12-09)

### Features

- **web, web-react:** position `CardLogo` in `CardMedia` corner on mobile behind flag #DS-2954 ([2943310](https://github.com/alma-oss/spirit-design-system/commit/2943310cecbf2f4fd0a03ae041f0d6ab730a2da6)), references [#DS-2954](https://github.com/alma-oss/spirit-design-system/issues/DS-2954)

### Bug Fixes

- **web:** allow scrolling to reach ScrollView in `DrawerPanelBody` #DS-2958 ([8f9cad5](https://github.com/alma-oss/spirit-design-system/commit/8f9cad54f8e5dd973ab52b024396e87b51646c31)), references [#DS-2958](https://github.com/alma-oss/spirit-design-system/issues/DS-2958)
- **web:** declare background color context in surface components #DS-2749 ([bb4f330](https://github.com/alma-oss/spirit-design-system/commit/bb4f330b33bf960c50fcc90f7db234bb07622314)), references [#DS-2749](https://github.com/alma-oss/spirit-design-system/issues/DS-2749)
- **web:** derive interactive `Tag` states from its background override #DS-2749 ([f2cced9](https://github.com/alma-oss/spirit-design-system/commit/f2cced971d16dc95977e0029e2d38302af23f098)), references [#DS-2749](https://github.com/alma-oss/spirit-design-system/issues/DS-2749)
- **web:** keep inherited local background on plain `Button` at rest #DS-2749 ([06e6e9e](https://github.com/alma-oss/spirit-design-system/commit/06e6e9e9b04a785f9587ed46ad7dfbd325100a68)), references [#DS-2749](https://github.com/alma-oss/spirit-design-system/issues/DS-2749)
- **web:** paint generated color utilities from their local context #DS-2749 ([91a9023](https://github.com/alma-oss/spirit-design-system/commit/91a902352f68b3fa5adfa067e1f1cd6c8fc02711)), references [#DS-2749](https://github.com/alma-oss/spirit-design-system/issues/DS-2749)
- **web:** update local background context on interactive states #DS-2749 ([d159eef](https://github.com/alma-oss/spirit-design-system/commit/d159eef462bfd07a96b3dfc781bb558c34d8ccd7)), references [#DS-2749](https://github.com/alma-oss/spirit-design-system/issues/DS-2749)
- **web:** wrap long selected tags in `UNSTABLE_Combobox` and `UNSTABLE_Picker` #DS-2891 ([4cdf05a](https://github.com/alma-oss/spirit-design-system/commit/4cdf05af7d1db104ea35f47b320e2f0e2abab2d4)), references [#DS-2891](https://github.com/alma-oss/spirit-design-system/issues/DS-2891)

### Documentation

- **repo:** rewrite agent instructions and add nested `AGENTS.md` files #DS-2893 ([d06d761](https://github.com/alma-oss/spirit-design-system/commit/d06d761a180a6497c716066804886710fdd4588f)), references [#DS-2893](https://github.com/alma-oss/spirit-design-system/issues/DS-2893)
- **web,web-react:** add `Drawer` example with `ScrollView` #DS-2958 ([cc22f74](https://github.com/alma-oss/spirit-design-system/commit/cc22f749cf2e20dc19527113b6eae93902c61fa6)), references [#DS-2958](https://github.com/alma-oss/spirit-design-system/issues/DS-2958)

### Chores

- **repo:** align wcag version to 2.2 AA #DS-2935 ([27826a8](https://github.com/alma-oss/spirit-design-system/commit/27826a88bc06b0b2688bd1ba69b730e090602817)), references [#DS-2935](https://github.com/alma-oss/spirit-design-system/issues/DS-2935)
- **repo:** point jira links at cloud ([987caa0](https://github.com/alma-oss/spirit-design-system/commit/987caa08c51f3ba555db2d57d61a16cccb392293))
- **web, web-react:** add `feature-flag` agent skill #DS-2959 ([77b451c](https://github.com/alma-oss/spirit-design-system/commit/77b451c040e0d871fddd63697e029ff6ed31994d)), references [#DS-2959](https://github.com/alma-oss/spirit-design-system/issues/DS-2959)

### Styles

- **web:** format scss tools with prettier 3.10 ([5622668](https://github.com/alma-oss/spirit-design-system/commit/5622668d3bcd8f35cea8da6343edaee0164c926f))

### Code Refactoring

- **web:** extract local color getters and setters into tools/local #DS-2749 ([f7c5e02](https://github.com/alma-oss/spirit-design-system/commit/f7c5e028d3601a96bf6bcd534a67ca3229ce796d)), references [#DS-2749](https://github.com/alma-oss/spirit-design-system/issues/DS-2749)

## [5.4.0](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-web%405.3.0...%40alma-oss%2Fspirit-web%405.4.0) (2026-11-13)

### Features

- **web-react:** add toolbar to `Navigation` #DS-2750 ([9788b67](https://github.com/alma-oss/spirit-design-system/commit/9788b6766f2b56d0f9977ab5d0b21da6ef9d4dd8)), references [#DS-2750](https://github.com/alma-oss/spirit-design-system/issues/DS-2750)
- **web-react:** introduce experimental `UNSTABLE_EyebrowText` ([9717a81](https://github.com/alma-oss/spirit-design-system/commit/9717a81572daa5cc1ea04d23919723e4dbfadc75))
- **web,web-react:** add `size` to remaining form fields #DS-2852 ([7682c97](https://github.com/alma-oss/spirit-design-system/commit/7682c97235686fa21b5989f4706b837ddf75d592)), references [#DS-2852](https://github.com/alma-oss/spirit-design-system/issues/DS-2852)
- **web:** document startSlot/endSlot addon composition for UNSTABLE_Combobox #DS-2789 ([f5cc2de](https://github.com/alma-oss/spirit-design-system/commit/f5cc2de50ab35c9c5c78d30f3b5c4a176604696c)), references [#DS-2789](https://github.com/alma-oss/spirit-design-system/issues/DS-2789)

### Bug Fixes

- **web-react:** apply `Section` padding overrides over all size breakpoints #DS-2756 ([6eaabc6](https://github.com/alma-oss/spirit-design-system/commit/6eaabc61f48f4c2f7b9fb0ab58002fe274efa161)), references [#DS-2756](https://github.com/alma-oss/spirit-design-system/issues/DS-2756)
- **web,web-react:** span `Card` footer divider full width without expanded media #DS-2912 ([118249e](https://github.com/alma-oss/spirit-design-system/commit/118249ee3f3e702a92b94dec55fa9227ffb852a0)), references [#DS-2912](https://github.com/alma-oss/spirit-design-system/issues/DS-2912)
- **web:** declare background color context in boxed `Card` #DS-2749 ([23c3f34](https://github.com/alma-oss/spirit-design-system/commit/23c3f34147f0169b67cfb2faacfe5630b9eb818f)), references [#DS-2749](https://github.com/alma-oss/spirit-design-system/issues/DS-2749)

### Documentation

- **repo, web, web-react:** introduce `Box`, `Tile` and `Card` decision tree #DS-2784 ([696f1cd](https://github.com/alma-oss/spirit-design-system/commit/696f1cd614847d2ef551878624a515535f81a62c)), references [#DS-2784](https://github.com/alma-oss/spirit-design-system/issues/DS-2784)
- **web, web-react:** add `Section` semantics guidance #DS-2780 ([9caec06](https://github.com/alma-oss/spirit-design-system/commit/9caec06bde56d706fee826b487a853352695fe20)), references [#DS-2780](https://github.com/alma-oss/spirit-design-system/issues/DS-2780)
- **web, web-react:** document `Grid` sidebar layout and source order #DS-2755 ([e2683eb](https://github.com/alma-oss/spirit-design-system/commit/e2683eb29d46f339612b638109da51ae3c08b400)), references [#DS-2755](https://github.com/alma-oss/spirit-design-system/issues/DS-2755)
- **web,web-react:** improve `Card` README #DS-2754 ([62c9507](https://github.com/alma-oss/spirit-design-system/commit/62c9507903913b65a60f994a7eaa8e935fe187b6)), references [#DS-2754](https://github.com/alma-oss/spirit-design-system/issues/DS-2754)
- **web,web-react:** place `ProgressBar` outside busy and live regions ([f969ec4](https://github.com/alma-oss/spirit-design-system/commit/f969ec4df5f1be9b5f240607990fc88289d9d5a1))
- **web,web-react:** refine `ProgressBar` busy region guidance ([e6cad7f](https://github.com/alma-oss/spirit-design-system/commit/e6cad7f3f2d36ce0d2555d6a1da18a5f660ed1f7))

### Chores

- **web:** replace external placeholder images with local ones ([19113a4](https://github.com/alma-oss/spirit-design-system/commit/19113a4d8dd1d897338803d4b5fb4c5602cc4f1e))

### Styles

- **web:** fix documentation content according to the textlint rules ([5c3c980](https://github.com/alma-oss/spirit-design-system/commit/5c3c980e792e4dbe0fb213779193baf985492460))

## [5.3.0](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-web%405.2.0...%40alma-oss%2Fspirit-web%405.3.0) (2026-10-19)

### Features

- **web-react:** add per-corner border radius to `Box` #DS-2831 ([225760e](https://github.com/alma-oss/spirit-design-system/commit/225760e2d97ab9f9faebaba42ca00a8d83b2edf8)), references [#DS-2831](https://github.com/alma-oss/spirit-design-system/issues/DS-2831)
- **web:** add `shadow-<token>` box shadow utilities #DS-2774 ([d85375f](https://github.com/alma-oss/spirit-design-system/commit/d85375f2060cfa91e4e24882b764507a513efab7)), references [#DS-2774](https://github.com/alma-oss/spirit-design-system/issues/DS-2774)

### Bug Fixes

- **web-react:** omit `ContextualHelp` when the label is hidden #DS-2845 ([91740c1](https://github.com/alma-oss/spirit-design-system/commit/91740c1e41f272e8b540019e82066d88b58d716c)), references [#DS-2845](https://github.com/alma-oss/spirit-design-system/issues/DS-2845)
- **web:** allow scrolling to reach ScrollView in ModalBody #DS-2884 ([fa858ba](https://github.com/alma-oss/spirit-design-system/commit/fa858ba6d88f5945eea4edb1c6f3c575b5c3bdc3)), references [#DS-2884](https://github.com/alma-oss/spirit-design-system/issues/DS-2884)
- **web:** keep nested radius from shrinking below the child default ([cebbf51](https://github.com/alma-oss/spirit-design-system/commit/cebbf517b3d8d066b05eb0b5421cf377cf0935c4))

### Documentation

- **repo:** introduce color schemes guide #DS-2795 ([5c92114](https://github.com/alma-oss/spirit-design-system/commit/5c921148f238a004bcccd211dc32cf2cac98c666)), references [#DS-2795](https://github.com/alma-oss/spirit-design-system/issues/DS-2795)
- **repo:** renumber adrs so each number is unique #DS-2795 ([aa7a34e](https://github.com/alma-oss/spirit-design-system/commit/aa7a34eac134b5258cb1b780a17e3eab3d1f17eb)), references [#DS-2795](https://github.com/alma-oss/spirit-design-system/issues/DS-2795)
- **web,web-react:** document Icon size inheritance in Button, ControlButton and InputAddon #DS-2556 ([1217288](https://github.com/alma-oss/spirit-design-system/commit/121728822b8884d578a811772c1313c2fe5662f4)), references [#DS-2556](https://github.com/alma-oss/spirit-design-system/issues/DS-2556)

### Chores

- **deps:** switch browserslist, remark, and stylelint configs to `@alma-oss` scope ([ee32eff](https://github.com/alma-oss/spirit-design-system/commit/ee32effbd08fec5fcedf8a38c3aadb8aa89246ef))
- **repo:** stop wrapping eslint-config-spirit in compat.extends ([18905b0](https://github.com/alma-oss/spirit-design-system/commit/18905b059f348f0cbac5c597908e543afdb8f4e6))
- **repo:** stop wrapping spirit style/prettier in compat.extends ([58b1a0d](https://github.com/alma-oss/spirit-design-system/commit/58b1a0d7cc729a6fc5f8a823b1def7e1ebce9e65))

## [5.2.0](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-web%405.1.0...%40alma-oss%2Fspirit-web%405.2.0) (2026-10-02)

### Features

- **web,web-react:** add `Label` size variants and deprecate bare typography #DS-2651 ([49b156f](https://github.com/alma-oss/spirit-design-system/commit/49b156ffa131e17396d79402d8b0d01d827f5e52)), references [#DS-2651](https://github.com/alma-oss/spirit-design-system/issues/DS-2651)
- **web,web-react:** allow pixel or percentage `Skeleton` dimensions #DS-2517 ([0d2e3d5](https://github.com/alma-oss/spirit-design-system/commit/0d2e3d5b14e253fd781837dfb3e999b38422fa85)), references [#DS-2517](https://github.com/alma-oss/spirit-design-system/issues/DS-2517)
- **web,web-react:** introduce sizes for `Item` #DS-2812 ([cfbd322](https://github.com/alma-oss/spirit-design-system/commit/cfbd322527b3f894c8fa91e68b49f33aef5d59a9)), references [#DS-2812](https://github.com/alma-oss/spirit-design-system/issues/DS-2812)
- **web:** add component radius overrides #DS-2713 ([61a931c](https://github.com/alma-oss/spirit-design-system/commit/61a931c10aa30e38520bff8d3fb8ae2e930ff5b2)), references [#DS-2713](https://github.com/alma-oss/spirit-design-system/issues/DS-2713)
- **web:** add event delegation support to EventHandler.on ([2054054](https://github.com/alma-oss/spirit-design-system/commit/205405427f133638ea1baf9e008f144d3fafba3f))
- **web:** add isDisabled helper to Elements utils ([60c1af0](https://github.com/alma-oss/spirit-design-system/commit/60c1af01bd3e5ee42ceadd484e62ed4077ab5cb6))
- **web:** delegate toggle/dismiss triggers on document ([62d93ac](https://github.com/alma-oss/spirit-design-system/commit/62d93ace4b5d54ffb15c2c9e58f9098c173ddb48))
- **web:** document contextual help in `UNSTABLE_Combobox` #DS-2794 ([a0518e8](https://github.com/alma-oss/spirit-design-system/commit/a0518e880a618e30d6cd0667e78db15e27b08eb7)), references [#DS-2794](https://github.com/alma-oss/spirit-design-system/issues/DS-2794)
- **web:** document contextual help in `UNSTABLE_Picker` #DS-2794 ([30764bf](https://github.com/alma-oss/spirit-design-system/commit/30764bf3adb1bc3376f3af919b13cd5777f23227)), references [#DS-2794](https://github.com/alma-oss/spirit-design-system/issues/DS-2794)
- **web:** expose both color intensities in color schemes #DS-2402 ([71c3b38](https://github.com/alma-oss/spirit-design-system/commit/71c3b38a984aa68680f08181196eb5e2f2b4029e)), references [#DS-2402](https://github.com/alma-oss/spirit-design-system/issues/DS-2402)
- **web:** introduce `ContextualHelp` component #DS-2794 ([6fadf2f](https://github.com/alma-oss/spirit-design-system/commit/6fadf2f74865d9808ca553ed505b251804901f0a)), references [#DS-2794](https://github.com/alma-oss/spirit-design-system/issues/DS-2794)
- **web:** introduce `ProgressBar` component #DS-2402 ([df2a979](https://github.com/alma-oss/spirit-design-system/commit/df2a9796441b59df753468d9277d49789141d2bb)), references [#DS-2402](https://github.com/alma-oss/spirit-design-system/issues/DS-2402)
- **web:** introduce `UNSTABLE_Tile` component #DS-2785 ([48748ad](https://github.com/alma-oss/spirit-design-system/commit/48748ad6954f25642df1ec16c9e6820a4b582c72)), references [#DS-2785](https://github.com/alma-oss/spirit-design-system/issues/DS-2785)
- **web:** shorten ProgressBar fill transition #DS-2724 ([0f353cf](https://github.com/alma-oss/spirit-design-system/commit/0f353cf0d456c0c82e717dcf03e623820f44c9d1)), references [#DS-2724](https://github.com/alma-oss/spirit-design-system/issues/DS-2724)

### Bug Fixes

- **docsite:** render Handlebars, icons, and JS in Web Preview tab ([9eeca58](https://github.com/alma-oss/spirit-design-system/commit/9eeca5887172a2bb37e96a27aa200db36ba466b4))
- **web-react:** add default type for button for TooltipTrigger #DS-2772 ([13bfca3](https://github.com/alma-oss/spirit-design-system/commit/13bfca376d8fbf84eb49002d6d205d9e5d02ba12)), references [#DS-2772](https://github.com/alma-oss/spirit-design-system/issues/DS-2772)
- **web:** add missing preview.html for components with index.html ([a666632](https://github.com/alma-oss/spirit-design-system/commit/a6666325f986ec88b9953cd7429a2eef20081801)), references [#2812](https://github.com/alma-oss/spirit-design-system/issues/2812)
- **web:** apply aria-selected only to role=tab elements in Tabs ([1d2d7b4](https://github.com/alma-oss/spirit-design-system/commit/1d2d7b48e482b87fe4dbc180e9f633679632d056))
- **web:** fix test fixtures exposed by real toggle-trigger delegation ([1906348](https://github.com/alma-oss/spirit-design-system/commit/19063488c43c2545bdd0afef1af9b1c756cfd3e7))
- **web:** prevent long options from overflowing full-width `DropdownPopover` ([8ab56d8](https://github.com/alma-oss/spirit-design-system/commit/8ab56d85fa52bc4e36ac25da85af8deab09ceed5))
- **web:** raise `TooltipPopover` above dropdown content #DS-2794 ([f69729f](https://github.com/alma-oss/spirit-design-system/commit/f69729f1dffabeffe0a09f07e9d781e5de97d2b9)), references [#DS-2794](https://github.com/alma-oss/spirit-design-system/issues/DS-2794)
- **web:** raise `UNSTABLE_Combobox` stacking when popover is open #DS-2771 ([a71fd0d](https://github.com/alma-oss/spirit-design-system/commit/a71fd0da75dca22df4b62f78bed4560a8c4f4b14)), references [#DS-2771](https://github.com/alma-oss/spirit-design-system/issues/DS-2771)
- **web:** resolve Modal's dismiss target via closest() ([5fa760f](https://github.com/alma-oss/spirit-design-system/commit/5fa760f8591a66c2fe2744959778fc55d9eda0fa))
- **web:** resolve Modal's dismiss target via closest() in onClick too ([6af2777](https://github.com/alma-oss/spirit-design-system/commit/6af27777f9633c91c835a3fa509adb5c26a0d74e))
- **web:** resolve pre-existing TypeScript errors in SegmentedControl and Config ([26b84bf](https://github.com/alma-oss/spirit-design-system/commit/26b84bf651b3320ff7d27c07cbdec85564ed9239))
- **web:** scan autoloaders on DOMContentLoaded when readyState is 'interactive' ([d0f4af1](https://github.com/alma-oss/spirit-design-system/commit/d0f4af1dfef91e2f54d2b918fe47d88379d2b7bc))

### Documentation

- **repo:** document Figma icon sync and register commit scope ([6bb18c8](https://github.com/alma-oss/spirit-design-system/commit/6bb18c814b18fa29c0c9b551824c96c8bc2879ab))
- **web-react:** add `File` uploading progress demo #DS-2724 ([c8c0685](https://github.com/alma-oss/spirit-design-system/commit/c8c068557690ad87f9300ad95be7e3335fec7c4a)), references [#DS-2724](https://github.com/alma-oss/spirit-design-system/issues/DS-2724)
- **web-react:** group Card, FileUpload, and Footer composition stories #DS-2724 ([52bc129](https://github.com/alma-oss/spirit-design-system/commit/52bc129ec1cef129c6a297e6477c6560ef0d2f67)), references [#DS-2724](https://github.com/alma-oss/spirit-design-system/issues/DS-2724)
- **web:** add listbox presentation to `UNSTABLE_Picker` ([60894c9](https://github.com/alma-oss/spirit-design-system/commit/60894c954c283b0ba8d2ff698c196f4091cb63c9))

### Code Refactoring

- **web:** extract helper demo content to preview.html #DS-2777 ([b27eae6](https://github.com/alma-oss/spirit-design-system/commit/b27eae69cf280072148806956475a4c73e5e650c)), references [#DS-2777](https://github.com/alma-oss/spirit-design-system/issues/DS-2777)
- **web:** remove unused _method param from enableToggleAutoloader ([060725e](https://github.com/alma-oss/spirit-design-system/commit/060725e0fc1fee4d3425ac46f0ce5a0624c892bf)), references [PR#2911-c-PRRC_kwDOFqk-Ps7v_W3e](https://github.com/PR/issues/2911-c-PRRC_kwDOFqk-Ps7v_W3e)
- **web:** reuse kebabToTitleCase from common package ([c93964e](https://github.com/alma-oss/spirit-design-system/commit/c93964e4144003d896ad1deace7c8d4e8f659627))
- **web:** use built-in globSync in scss tests ([1adc211](https://github.com/alma-oss/spirit-design-system/commit/1adc211da261a4302ad9bc4a9719dc0e22d5d009))

### Tests

- **web:** add regression test for aria-selected not leaking onto tabpanel ([ae0d044](https://github.com/alma-oss/spirit-design-system/commit/ae0d04472f05f2859756a1746f37a9c518864d7b))
- **web:** verify Dropdown auto-close ordering under delegation ([711ce30](https://github.com/alma-oss/spirit-design-system/commit/711ce302bfa4ea3df00dff190a24a6f64a363166))

## [5.1.0](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-web%405.0.3...%40alma-oss%2Fspirit-web%405.1.0) (2026-09-02)

### Features

- **web-react:** introduce `UNSTABLE_Combobox` component #DS-2304 ([d10670e](https://github.com/alma-oss/spirit-design-system/commit/d10670e9c01438e658fc4ceea3d1b5ead3c07a96)), references [#DS-2304](https://github.com/alma-oss/spirit-design-system/issues/DS-2304)
- **web-react:** introduce `UNSTABLE_DisplayHeading` #DS-2779 ([bc5e2de](https://github.com/alma-oss/spirit-design-system/commit/bc5e2de72c7e1f6dc1c71c134d60f9c2fa2c2469)), references [#DS-2779](https://github.com/alma-oss/spirit-design-system/issues/DS-2779)
- **web:** add Combobox Locations SplitTag demo and nested stacking #DS-2708 ([566e8ef](https://github.com/alma-oss/spirit-design-system/commit/566e8ef69332a7725aa079cff00b73c14330c099)), references [#DS-2708](https://github.com/alma-oss/spirit-design-system/issues/DS-2708)
- **web:** add keyboard navigation to Dropdown #DS-1609 ([9089d81](https://github.com/alma-oss/spirit-design-system/commit/9089d81d9e617d2d2767ec23f7d66ad01b0e986b)), references [#DS-1609](https://github.com/alma-oss/spirit-design-system/issues/DS-1609)
- **web:** add UNSTABLE_SplitTag styles and demo ([118a112](https://github.com/alma-oss/spirit-design-system/commit/118a112706469065b59d313e322a093b25c9bb53))
- **web:** delegate Combobox Escape handling to Dropdown #DS-1609 ([c6db4a6](https://github.com/alma-oss/spirit-design-system/commit/c6db4a6cefe06b45c134296105a0cc083422b9a4)), references [#DS-1609](https://github.com/alma-oss/spirit-design-system/issues/DS-1609)
- **web:** introduce `.text-italic` helper #DS-2725 ([fef3712](https://github.com/alma-oss/spirit-design-system/commit/fef3712783054721a36f3f970e72d22f93e9f2b9)), references [#DS-2725](https://github.com/alma-oss/spirit-design-system/issues/DS-2725)
- **web:** style `Pagination` links with radius tokens and disabled state #DS-2684 ([327841b](https://github.com/alma-oss/spirit-design-system/commit/327841b9bbb0739a3c8728bb97468da24bb5a24c)), references [#DS-2684](https://github.com/alma-oss/spirit-design-system/issues/DS-2684)

### Bug Fixes

- **web:** align `UNSTABLE_Combobox` demo and docs with React #DS-2304 ([b8f0cd4](https://github.com/alma-oss/spirit-design-system/commit/b8f0cd46705d15a1614c430b98d841161bd76e2b)), references [#DS-2304](https://github.com/alma-oss/spirit-design-system/issues/DS-2304)
- **web:** inherit nested `Tag` radius from `InputContainer` #DS-2710 ([62f6f8f](https://github.com/alma-oss/spirit-design-system/commit/62f6f8fdd7ee941966f0bf48574cbc0782a2484e)), references [#DS-2710](https://github.com/alma-oss/spirit-design-system/issues/DS-2710)

### Styles

- reformat for updated prettier/eslint rules ([ebab4f0](https://github.com/alma-oss/spirit-design-system/commit/ebab4f05f1d41dae1230e17b1151a4e781982c8c))

### Code Refactoring

- **web-react:** replace `ControlButton` dismiss with `CloseButton` in `File`, `Item`, and `Tag` ([71e69fd](https://github.com/alma-oss/spirit-design-system/commit/71e69fd44672a4615651c1a342834ccb8dfcf483)), references [#DS-2705](https://github.com/alma-oss/spirit-design-system/issues/DS-2705)

## [5.0.3](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web@5.0.2...@alma-oss/spirit-web@5.0.3) (2026-08-07)

### Bug Fixes

- **web,web-react:** hide Avatar from AT, remove aria-label from div variant #DS-2677, closes [#DS-2677](https://github.com/alma-oss/spirit-design-system/issues/DS-2677)

### Documentation

- **web, web-react:** add `Collapse` alternative to `Checkbox` consent example #DS-2681, closes [#DS-2681](https://github.com/alma-oss/spirit-design-system/issues/DS-2681)
- **web, web-react:** add `Collapse` alternative to `Toggle` consent example #DS-2681, closes [#DS-2681](https://github.com/alma-oss/spirit-design-system/issues/DS-2681)
- **web,web-react:** use unique aria-label for Navigation landmark in demos #DS-2677, closes [#DS-2677](https://github.com/alma-oss/spirit-design-system/issues/DS-2677)

### Code Refactoring

- **web-react, web:** use `CloseButton` in `Picker` tag removal #DS-2703, closes [#DS-2703](https://github.com/alma-oss/spirit-design-system/issues/DS-2703)

## [5.0.2](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web@5.0.1...@alma-oss/spirit-web@5.0.2) (2026-07-29)

### Bug Fixes

- **demo:** fix order of icons in the Button loading state #DS-2674, closes [#DS-2674](https://github.com/alma-oss/spirit-design-system/issues/DS-2674)
- **demo:** omit href from Collapse tertiary trigger button #DS-2675, closes [#DS-2675](https://github.com/alma-oss/spirit-design-system/issues/DS-2675)
- **web:** add missing margin utility class generation #DS-2682, closes [#DS-2682](https://github.com/alma-oss/spirit-design-system/issues/DS-2682)
- **web:** set only correct min-height in Tag #DS-2690, closes [#DS-2690](https://github.com/alma-oss/spirit-design-system/issues/DS-2690)

### Documentation

- **repo:** use commit subjects for 5.0.0 backwards-incompatible updates #DS-2683, closes [#DS-2683](https://github.com/alma-oss/spirit-design-system/issues/DS-2683)
- **web:** make partial-conflict components renderable in docsite preview, closes [#DS-2221](https://github.com/alma-oss/spirit-design-system/issues/DS-2221)
- **web:** make rest of the components renderable in docsite preview, closes [#DS-2221](https://github.com/alma-oss/spirit-design-system/issues/DS-2221)

## [5.0.1](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web@5.0.0...@alma-oss/spirit-web@5.0.1) (2026-07-13)

### Bug Fixes

- **web, web-react:** use stretch alignment for FieldGroup children flex wrap

### Chores

- **repo:** remove ai co-author trailers from changelogs #DS-2670, closes [#DS-2670](https://github.com/alma-oss/spirit-design-system/issues/DS-2670)

## [5.0.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web@4.8.0...@alma-oss/spirit-web@5.0.0) (2026-07-08)

### ⚠ BREAKING CHANGES

- **web:** align Item with design changes #DS-2554
- **web:** set proper disabled color of the icon in the UNSTABLE_PickerTrigger
- **web,web-react:** align File and FileUpload with design changes #DS-2554
- **web:** do not apply styles for pseudo-classes if Checkbox, Toggle or Item is disabled
- **web:** keep same padding in both axes of the TextArea
- **web:** enlarge gap between icon and label in the Item
- **web:** fix invalid paths to the close icon
- **web,web-react:** drop examples with emphasized label in the Toggle and Checkbox
- **web,web-react:** remove formFieldMode and vertical spacing from form field components
- **web,web-react:** replace `link-stretched` with `element-stretched` helper class #DS-2653
- **web:** align inline form field components with new typography tokens #DS-2554
- **web:** align form field components with new typography tokens #DS-2554
- **web:** align Pagination with new design #DS-2554
- **web:** align `Tag` with new design #DS-2554
- **web:** align `Tabs` with new design #DS-2554
- **web:** align `Navigation` with new design #DS-2554
- **web:** align `Breadcrumbs` with new design #DS-2554
- **web:** align `Tooltip` with new design #DS-2554
- **web:** align `Toast` with new design #DS-2554
- **web:** align SegmentedControl sizes with action typography tokens #DS-2554
- **web:** align Alert sizes with caption typography tokens #DS-2554
- **web:** align `Avatar` with new design #DS-2554
- **web:** align `Pill` with new design #DS-2554
- **web:** align `Accordion` with new design #DS-2554
- **web:** align `Button` sizes with action typography tokens #DS-2554
- **web,web-react:** use padding for Checkbox, Radio, and Toggle vertical spacings
- **web,web-react:** expose `DrawerPanel` composition sub-components #DS-2656
- **web:** switch Toggle to composition and move its styles to the input only #DS-564
- **web,web-react:** replace `TooltipCloseButton` button with `ControlButton`
- **web,web-react:** replace `ToastBar` close button with `ControlButton` #DS-2216
- **web,web-react:** replace `Button` with `ControlButton` in `ModalCloseButton` #DS-2216
- **web,web-react:** replace `DrawerCloseButton` with `ControlButton` in `Drawer` #DS-2216
- **web:** switch Radio to composition and move its styles to the input only #DS-564
- **web:** switch Checkbox to composition and move its styles to the input only #DS-564
- **web,web-react:** compose Item content with slots #DS-2586
- **web,web-react:** use disabled utility for disabled color-scheme states #DS-2468
- **repo:** drop support for Node.js v20 and require Node.js v22 #DS-2597
- **web:** stabilize FileUpload and File, remove FileUploader #DS-2592
- **web:** unify toggle html order with checkbox #DS-2322
- **web:** introduce NavigationItem slots #DS-2523
- **web:** remove enable-v5-container-block-formatting-context feature flag
- **web,web-react:** remove `ControlButton` expanded size scale feature flag #DS-2216
- **web:** remove Stack StackItem backwards-compat CSS #DS-2639
- **design-tokens,web:** rename component tokens from `header` to `navigation` #DS-2589
- **web:** stabilize UNSTABLE_Header and remove deprecated Header scss
- **web:** remove unblocked SCSS deprecations #DS-2633
- **web:** replace `get-variable-if-exists` with relevant token #DS-2633
- **web:** update `UNSTABLE_Picker` design #DS-2503
- **web,web-react:** rename ScrollView's arrows to controls #DS-2271
- **web:** introduce fill and outline variants to form fields #DS-2502
- **design-tokens,web:** rename Form Field Filled tokens to Fill #DS-2502
- **web,web-react:** remove inline modifier from `ValidationText` components
- **web,web-react:** drop has prefix from Stack CSS modifiers #DS-1916
- **web,web-react:** derive `ControlButton` colors from color scheme #DS-2591
- **web:** derive dynamic colors from color schemes #DS-2590
- **web,web-react:** replace check-plain with success icon for success state #DS-2098
- **web:** update typography in ValidationText to use regular weight #DS-2472
- **web,web-react:** the Icon now inherits composition size unless it explicitly overrides it
- **web,web-react:** migrate `Tag` to color schemes #DS-2456
- **web,web-react:** migrate `Button` and `ButtonLink` to color schemes
- **web,web-react:** migrate `TooltipPopover` to neutral color-scheme
- **web,web-react:** migrate `Alert` to color schemes
- **web,web-react:** use `InputContainer` in `UNSTABLE_Picker` #DS-564
- **web,web-react:** remove deprecated `isBlock` prop from Button and ButtonLink #DS-1897
- **web:** migrate ToastBar to color schemes
- **web:** add color-scheme scss helpers and pill component overrides
- **web:** use InputContainer in TextArea #DS-564
- **web:** use InputAddon and InputContainer in Select #DS-1668
- **web:** introduce InputContainer and InputAddon components #DS-1668
- **web:** drop FieldGroup styles and use Flex and border utility #DS-564
- **web,web-react:** drop `Tag` appearance feature flag #DS-2456
- **web,web-react:** remove deprecated `row` direction value from `Flex` #DS-1629
- **web:** simplify Slider styles #DS-564
- **web:** require `InputDetails--disabled` for disabled details #DS-2496
- **web:** unify CSS placement in Dropdown and Tooltip #DS-1104
- **web:** replace custom validation text with ValidationText component #DS-2397
- **web,demo:** replace custom label elements with Label component #DS-2395
- **web:** introduce auto gap in Button and ControlButton #DS-2344

### Features

- **web,web-react:** add Flex--inline modifier and isInline prop
- **web,web-react:** add support for selected color variant in Icon component
- **web,web-react:** align Card with new design #DS-2576 #DS-2554, closes [#DS-2576](https://github.com/alma-oss/spirit-design-system/issues/DS-2576) [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web,web-react:** align File and FileUpload with design changes #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web,web-react:** align File and FileUpload with design changes #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web,web-react:** derive `ControlButton` colors from color scheme #DS-2591, closes [#DS-2591](https://github.com/alma-oss/spirit-design-system/issues/DS-2591)
- **web,web-react:** drop `Tag` appearance feature flag #DS-2456, closes [#DS-2456](https://github.com/alma-oss/spirit-design-system/issues/DS-2456)
- **web,web-react:** expose `DrawerPanel` composition sub-components #DS-2656, closes [#DS-2656](https://github.com/alma-oss/spirit-design-system/issues/DS-2656)
- **web,web-react:** introduce `tagProps` for customizing Tag elements in the Picker
- **web,web-react:** introduce startAddon and endAddon props on TextField #DS-2549, closes [#DS-2549](https://github.com/alma-oss/spirit-design-system/issues/DS-2549)
- **web,web-react:** make `Tag` interactive via `elementType="button"` / `"a"` #DS-2456, closes [#DS-2456](https://github.com/alma-oss/spirit-design-system/issues/DS-2456)
- **web,web-react:** make form components fluid by default
- **web,web-react:** migrate `Alert` to color schemes
- **web,web-react:** migrate `Button` and `ButtonLink` to color schemes
- **web,web-react:** migrate `Tag` to color schemes #DS-2456, closes [#DS-2456](https://github.com/alma-oss/spirit-design-system/issues/DS-2456)
- **web,web-react:** migrate `TooltipPopover` to neutral color-scheme
- **web,web-react:** remove `ControlButton` expanded size scale feature flag #DS-2216, closes [#DS-2216](https://github.com/alma-oss/spirit-design-system/issues/DS-2216)
- **web,web-react:** remove deprecated `isBlock` prop from Button and ButtonLink #DS-1897, closes [#DS-1897](https://github.com/alma-oss/spirit-design-system/issues/DS-1897)
- **web,web-react:** replace `Button` with `ControlButton` in `ModalCloseButton` #DS-2216, closes [#DS-2216](https://github.com/alma-oss/spirit-design-system/issues/DS-2216)
- **web,web-react:** replace `DrawerCloseButton` with `ControlButton` in `Drawer` #DS-2216, closes [#DS-2216](https://github.com/alma-oss/spirit-design-system/issues/DS-2216)
- **web,web-react:** replace `ToastBar` close button with `ControlButton` #DS-2216, closes [#DS-2216](https://github.com/alma-oss/spirit-design-system/issues/DS-2216)
- **web,web-react:** replace `TooltipCloseButton` button with `ControlButton`
- **web,web-react:** replace check-plain with success icon for success state #DS-2098, closes [#DS-2098](https://github.com/alma-oss/spirit-design-system/issues/DS-2098)
- **web:** add color-scheme scss helpers and pill component overrides
- **web:** align `Accordion` with new design #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align `Avatar` with new design #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align `Breadcrumbs` with new design #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align `Button` sizes with action typography tokens #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align `Navigation` with new design #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align `Pill` with new design #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align `Tabs` with new design #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align `Tag` with new design #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align `Toast` with new design #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align `Tooltip` with new design #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align Alert sizes with caption typography tokens #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align form field components with new typography tokens #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align inline form field components with new typography tokens #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align Item with design changes #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align Pagination with new design #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align SegmentedControl sizes with action typography tokens #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** derive dynamic colors from color schemes #DS-2590, closes [#DS-2590](https://github.com/alma-oss/spirit-design-system/issues/DS-2590)
- **web:** drop FieldGroup styles and use Flex and border utility #DS-564, closes [#DS-564](https://github.com/alma-oss/spirit-design-system/issues/DS-564)
- **web:** enable spirit/no-xlink-href lint rule
- **web:** extract helperText css to separate component #DS-2396, closes [#DS-2396](https://github.com/alma-oss/spirit-design-system/issues/DS-2396)
- **web:** introduce `cursor-pointer` helper class #DS-2653, closes [#DS-2653](https://github.com/alma-oss/spirit-design-system/issues/DS-2653)
- **web:** introduce `element-stretched` helper class #DS-2653, closes [#DS-2653](https://github.com/alma-oss/spirit-design-system/issues/DS-2653)
- **web:** introduce auto gap in Button and ControlButton #DS-2344, closes [#DS-2344](https://github.com/alma-oss/spirit-design-system/issues/DS-2344)
- **web:** introduce InputContainer and InputAddon components #DS-1668, closes [#DS-1668](https://github.com/alma-oss/spirit-design-system/issues/DS-1668)
- **web:** introduce Label component #DS-2395, closes [#DS-2395](https://github.com/alma-oss/spirit-design-system/issues/DS-2395)
- **web:** introduce NavigationItem slots #DS-2523, closes [#DS-2523](https://github.com/alma-oss/spirit-design-system/issues/DS-2523)
- **web:** introduce UNSTABLE_Combobox #DS-1609, closes [#DS-1609](https://github.com/alma-oss/spirit-design-system/issues/DS-1609)
- **web:** introduce ValidationText component #DS-2397, closes [#DS-2397](https://github.com/alma-oss/spirit-design-system/issues/DS-2397)
- **web:** migrate ToastBar to color schemes
- **web:** require `InputDetails--disabled` for disabled details #DS-2496, closes [#DS-2496](https://github.com/alma-oss/spirit-design-system/issues/DS-2496)
- **web:** set default Icon size in InputAddon #DS-2549, closes [#DS-2549](https://github.com/alma-oss/spirit-design-system/issues/DS-2549)
- **web:** set proper disabled color of the icon in the UNSTABLE_PickerTrigger
- **web:** simplify Slider styles #DS-564, closes [#DS-564](https://github.com/alma-oss/spirit-design-system/issues/DS-564)
- **web:** stabilize FileUpload and File, remove FileUploader #DS-2592, closes [#DS-2592](https://github.com/alma-oss/spirit-design-system/issues/DS-2592)
- **web:** stabilize UNSTABLE_Header and remove deprecated Header scss
- **web:** unify CSS placement in Dropdown and Tooltip #DS-1104, closes [#DS-1104](https://github.com/alma-oss/spirit-design-system/issues/DS-1104)
- **web:** update `UNSTABLE_Picker` design #DS-2503, closes [#DS-2503](https://github.com/alma-oss/spirit-design-system/issues/DS-2503)
- **web:** update design tokens
- **web:** use responsive units for PartnerLogo's image

### Bug Fixes

- **design-tokens,web:** rename Form Field Filled tokens to Fill #DS-2502, closes [#DS-2502](https://github.com/alma-oss/spirit-design-system/issues/DS-2502)
- **web,web-react:** dropdown placement default in context and modal placement demo
- **web,web-react:** make File, FileUpload and Picker work with detached form subcomponents
- **web,web-react:** simplify Item SCSS and use utility classes for bg and text
- **web,web-react:** use padding for Checkbox, Radio, and Toggle vertical spacings
- **web:** add missing `.Icon` class to SVG sprite elements
- **web:** add position relative to Item
- **web:** close dropdown when moving focus up in picker demo
- **web:** do not apply styles for pseudo-classes if Checkbox, Toggle or Item is disabled
- **web:** enlarge gap between icon and label in the Item
- **web:** keep same padding in both axes of the TextArea
- **web:** make `box` variant default of `Label` component and update demos
- **web:** remove unused mixins and variables
- **web:** update typography in ValidationText to use regular weight #DS-2472, closes [#DS-2472](https://github.com/alma-oss/spirit-design-system/issues/DS-2472)
- **web:** vertically center icon in Accordion item

### Documentation

- **repo:** complete v5 migration audit before release merge
- **repo:** document inherit link migration in the Alert #DS-2379, closes [#DS-2379](https://github.com/alma-oss/spirit-design-system/issues/DS-2379)
- **web, web-react:** update form field components docs #DS-2653, closes [#DS-2653](https://github.com/alma-oss/spirit-design-system/issues/DS-2653)
- **web,web-react:** do not apply typography styles on the text inside InputDetails
- **web,web-react:** drop examples with emphasized label in the Toggle and Checkbox
- **web,web-react:** update picker demo tags
- **web,web-react:** use small buttons in the Header
- **web:** add action typography demo #DS-2663, closes [#DS-2663](https://github.com/alma-oss/spirit-design-system/issues/DS-2663)
- **web:** add caption typography demo #DS-2664, closes [#DS-2664](https://github.com/alma-oss/spirit-design-system/issues/DS-2664)
- **web:** add demo with new typography styles
- **web:** add HelperText component demo page #DS-2396, closes [#DS-2396](https://github.com/alma-oss/spirit-design-system/issues/DS-2396)
- **web:** add Icon class to all svg elements in component demos
- **web:** add missing space before self-closing tag in SVG elements
- **web:** fix HTML structure in the Dropdown demo
- **web:** fix inconsistent spacing in `Picker` demo
- **web:** fix invalid paths to the close icon
- **web:** remove `link-inverted` from Tooltip demo
- **web:** replace deprecated xlink:href with href in component demos, closes [#DS-2487](https://github.com/alma-oss/spirit-design-system/issues/DS-2487)
- **web:** update design tokens
- **web:** update Label demo page

### Chores

- **repo:** drop support for Node.js v20 and require Node.js v22 #DS-2597, closes [#DS-2597](https://github.com/alma-oss/spirit-design-system/issues/DS-2597)

### Code Refactoring

- **demo:** wrap Stack children in StackItem #DS-2639, closes [#DS-2639](https://github.com/alma-oss/spirit-design-system/issues/DS-2639)
- **design-tokens,web:** rename component tokens from `header` to `navigation` #DS-2589, closes [#DS-2589](https://github.com/alma-oss/spirit-design-system/issues/DS-2589)
- **repo:** replace deprecated Flex's direction values in Footer demos #DS-1629, closes [#DS-1629](https://github.com/alma-oss/spirit-design-system/issues/DS-1629)
- **web,demo:** replace custom label elements with Label component #DS-2395, closes [#DS-2395](https://github.com/alma-oss/spirit-design-system/issues/DS-2395)
- **web,web-react:** compose Item content with slots #DS-2586, closes [#DS-2586](https://github.com/alma-oss/spirit-design-system/issues/DS-2586)
- **web,web-react:** drop has prefix from Stack CSS modifiers #DS-1916, closes [#DS-1916](https://github.com/alma-oss/spirit-design-system/issues/DS-1916)
- **web,web-react:** remove deprecated `row` direction value from `Flex` #DS-1629, closes [#DS-1629](https://github.com/alma-oss/spirit-design-system/issues/DS-1629)
- **web,web-react:** remove formFieldMode and vertical spacing from form field components
- **web,web-react:** remove inline modifier from `ValidationText` components
- **web,web-react:** remove stale deprecation leftovers
- **web,web-react:** rename ScrollView's arrows to controls #DS-2271, closes [#DS-2271](https://github.com/alma-oss/spirit-design-system/issues/DS-2271)
- **web,web-react:** replace `link-stretched` with `element-stretched` helper class #DS-2653, closes [#DS-2653](https://github.com/alma-oss/spirit-design-system/issues/DS-2653)
- **web,web-react:** the Icon now inherits composition size if it not overrides it itself
- **web,web-react:** use `InputContainer` in `UNSTABLE_Picker` #DS-564, closes [#DS-564](https://github.com/alma-oss/spirit-design-system/issues/DS-564)
- **web,web-react:** use disabled utility for disabled color-scheme states #DS-2468, closes [#DS-2468](https://github.com/alma-oss/spirit-design-system/issues/DS-2468)
- **web:** introduce fill and outline variants to form fields #DS-2502, closes [#DS-2502](https://github.com/alma-oss/spirit-design-system/issues/DS-2502)
- **web:** make `Label--item` self-contained and drop redundant `Label--inline`
- **web:** remove enable-v5-container-block-formatting-context feature flag
- **web:** remove needless pseudo-element from interactive `Tag`
- **web:** remove Stack StackItem backwards-compat CSS #DS-2639, closes [#DS-2639](https://github.com/alma-oss/spirit-design-system/issues/DS-2639)
- **web:** remove unblocked SCSS deprecations #DS-2633, closes [#DS-2633](https://github.com/alma-oss/spirit-design-system/issues/DS-2633)
- **web:** replace `get-variable-if-exists` with relevant token #DS-2633, closes [#DS-2633](https://github.com/alma-oss/spirit-design-system/issues/DS-2633)
- **web:** replace custom validation text with ValidationText component #DS-2397, closes [#DS-2397](https://github.com/alma-oss/spirit-design-system/issues/DS-2397)
- **web:** replace deprecated xlink:href with href in Toast, closes [#DS-2487](https://github.com/alma-oss/spirit-design-system/issues/DS-2487)
- **web:** switch Checkbox to composition and move its styles to the input only #DS-564, closes [#DS-564](https://github.com/alma-oss/spirit-design-system/issues/DS-564)
- **web:** switch Radio to composition and move its styles to the input only #DS-564, closes [#DS-564](https://github.com/alma-oss/spirit-design-system/issues/DS-564)
- **web:** switch Toggle to composition and move its styles to the input only #DS-564, closes [#DS-564](https://github.com/alma-oss/spirit-design-system/issues/DS-564)
- **web:** unify toggle html order with checkbox #DS-2322, closes [#DS-2322](https://github.com/alma-oss/spirit-design-system/issues/DS-2322)
- **web:** use InputAddon and InputContainer in Select #DS-1668, closes [#DS-1668](https://github.com/alma-oss/spirit-design-system/issues/DS-1668)
- **web:** use InputContainer in TextArea #DS-564, closes [#DS-564](https://github.com/alma-oss/spirit-design-system/issues/DS-564)
- **web:** use Label, HelperText and ValidationText in FileUpload, File and Picker

### Tests

- **web:** add visual snapshot tests for CSS helpers
- **web:** replace deprecated xlink:href with href in test fixtures, closes [#DS-2487](https://github.com/alma-oss/spirit-design-system/issues/DS-2487)

## [4.8.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web@4.7.0...@alma-oss/spirit-web@4.8.0) (2026-07-01)

### Features

- **web:** add shake animation helper with demo controls #DS-2564, closes [#DS-2564](https://github.com/alma-oss/spirit-design-system/issues/DS-2564)
- **web:** add upload-disabled file upload state

### Bug Fixes

- **web:** fix `Toast` z-index with css variable override #DS-2579, closes [#DS-2579](https://github.com/alma-oss/spirit-design-system/issues/DS-2579)
- **web:** fix truncation of UNSTABLE_File's label #DS-2658, closes [#DS-2658](https://github.com/alma-oss/spirit-design-system/issues/DS-2658)

### Documentation

- **repo:** add px-to-rem conversion guide and update package READMEs #DS-2393, closes [#DS-2393](https://github.com/alma-oss/spirit-design-system/issues/DS-2393)
- **web:** update `Skeleton` and `Modal` docs and demo to use rem #DS-2393, closes [#DS-2393](https://github.com/alma-oss/spirit-design-system/issues/DS-2393)

## [4.7.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web@4.6.0...@alma-oss/spirit-web@4.7.0) (2026-06-02)

### Features

- **web, web-react:** add popoverProps and labelProps to Picker #DS-2568, closes [#DS-2568](https://github.com/alma-oss/spirit-design-system/issues/DS-2568)

### Styles

- **web:** reformat html due to empty spaces

## [4.6.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web@4.5.0...@alma-oss/spirit-web@4.6.0) (2026-05-21)

### Features

- **web:** deprecate FileUploader component and subcomponents #DS-2444, closes [#DS-2444](https://github.com/alma-oss/spirit-design-system/issues/DS-2444)

## [4.5.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web@4.4.0...@alma-oss/spirit-web@4.5.0) (2026-05-15)

### Features

- **web-react:** add Picker examples #DS-2504, closes [#DS-2504](https://github.com/alma-oss/spirit-design-system/issues/DS-2504)
- **web:** introduce unstable Table component
- **web:** replace px with rem #DS-2392, closes [#DS-2392](https://github.com/alma-oss/spirit-design-system/issues/DS-2392)

### Bug Fixes

- **demo:** fix icon in File upload success validation text

### Documentation

- **web:** introduce composition for Card article #DS-2406, closes [#DS-2406](https://github.com/alma-oss/spirit-design-system/issues/DS-2406)
- **web:** introduce composition for Card article #DS-2406, closes [#DS-2406](https://github.com/alma-oss/spirit-design-system/issues/DS-2406)
- **web:** make Accordion renderable in docsite preview, closes [#DS-2221](https://github.com/alma-oss/spirit-design-system/issues/DS-2221)
- **web:** make some components renderable in docsite preview

### Chores

- **web:** bundle linked spirit-common sources via Rollup #DS-2392, closes [#DS-2392](https://github.com/alma-oss/spirit-design-system/issues/DS-2392)
- **web:** set correct build order when running type check

### Code Refactoring

- **web:** improve Table header

## [4.4.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web@4.3.1...@alma-oss/spirit-web@4.4.0) (2026-04-13)

### Features

- **web-react:** allow `Heading` or `Text` as card title alternative #DS-2441 ([cfc220b](https://github.com/alma-oss/spirit-design-system/commit/cfc220b4262b7be0fa0bdbb279404d53989582af)), closes [#DS-2441](https://github.com/alma-oss/spirit-design-system/issues/DS-2441)
- **web-react:** introduce counter to textarea #DS-2300 ([6ef377d](https://github.com/alma-oss/spirit-design-system/commit/6ef377d7e30ad7dcd3166cbc343855e857fbb30d)), closes [#DS-2300](https://github.com/alma-oss/spirit-design-system/issues/DS-2300)
- **web, web-react:** add `ControlButton` expanded size scale behind feature flag #DS-2452 ([ffbd017](https://github.com/alma-oss/spirit-design-system/commit/ffbd017ad6983a70df9f2175375ddcbce1394cf9)), closes [#DS-2452](https://github.com/alma-oss/spirit-design-system/issues/DS-2452)
- **web, web-react:** introduce feature flag for new `Tag` appearance #DS-2455 ([5ca290f](https://github.com/alma-oss/spirit-design-system/commit/5ca290f717b964849d1b7819469dbe8bc167ec4f)), closes [#DS-2455](https://github.com/alma-oss/spirit-design-system/issues/DS-2455)
- **web,web-react:** disabled state with ControlButton ([57d2757](https://github.com/alma-oss/spirit-design-system/commit/57d27579fe0d478f68b3793ab88a7f3604a4cbf1))
- **web:** add color scheme utility class generation #DS-2269 ([0508057](https://github.com/alma-oss/spirit-design-system/commit/0508057a620190df99d6155acc6429b69a53ebab)), closes [#DS-2269](https://github.com/alma-oss/spirit-design-system/issues/DS-2269)
- **web:** add FieldDetails component #DS-2454 ([1af2569](https://github.com/alma-oss/spirit-design-system/commit/1af25691bd694fcf06e53a3b71a3abf9b47c3e34)), closes [#DS-2454](https://github.com/alma-oss/spirit-design-system/issues/DS-2454)
- **web:** introduce `UNSTABLE_Picker` component #DS-2358 ([5b2055d](https://github.com/alma-oss/spirit-design-system/commit/5b2055dc254c5046e71321b7825822b03e50fc67)), closes [#DS-2358](https://github.com/alma-oss/spirit-design-system/issues/DS-2358)
- **web:** introduce counter to textarea #DS-2300 ([4fd7dca](https://github.com/alma-oss/spirit-design-system/commit/4fd7dca7cf1b19d32c05acf4e8e36f24b9eb070d)), closes [#DS-2300](https://github.com/alma-oss/spirit-design-system/issues/DS-2300)
- **web:** introduce FileUpload component #DS-2400 ([15df4c8](https://github.com/alma-oss/spirit-design-system/commit/15df4c8b41192ec298ab35083c42888230ec786b)), closes [#DS-2400](https://github.com/alma-oss/spirit-design-system/issues/DS-2400)
- **web:** introduce non-modal Dialog and Drawer ([debbf11](https://github.com/alma-oss/spirit-design-system/commit/debbf112a5122cc8f249d7d299b6c31ec4b1519f))
- **web:** introduce UNSTABLE_File #DS-2401 ([9ac29d9](https://github.com/alma-oss/spirit-design-system/commit/9ac29d91ab4e8b733dc0ae6ae26be1fbcd4f3648)), closes [#DS-2401](https://github.com/alma-oss/spirit-design-system/issues/DS-2401)
- **web:** make dynamic color coefficients configurable via CSS vars and add playground ([4d75a32](https://github.com/alma-oss/spirit-design-system/commit/4d75a32f2a99aa96241e5dbea61236b6126c5a41))

### Bug Fixes

- **web:** override `Heading` hover underline on `CardLink` ([591b347](https://github.com/alma-oss/spirit-design-system/commit/591b347095124e4f988a48244c13a92132da6ff0))
- **web:** remove double hyphen from link CSS vars ([bc9ed23](https://github.com/alma-oss/spirit-design-system/commit/bc9ed23bbd0126fa0bc63541aaaa8043eb2a3806))
- **web:** replace deprecated sass if() function with [@if](https://github.com/if) directive ([99e4a09](https://github.com/alma-oss/spirit-design-system/commit/99e4a0913c30a5febe0215436d04eb8754935a28))

### Documentation

- **web:** demonstrate usage UNSTABLE_FileUpload + UNSTABLE_File #DS-2401 ([6915539](https://github.com/alma-oss/spirit-design-system/commit/6915539a4446ee3233bf99977cf64f949412ebb2)), closes [#DS-2401](https://github.com/alma-oss/spirit-design-system/issues/DS-2401)
- **web:** fix typo in the label's for attribute ([9a99a4d](https://github.com/alma-oss/spirit-design-system/commit/9a99a4defa09d5ca857d89b8e8183cb8fd98adc9))

### Chores

- **repo:** introduce HTML eslint config #DS-2492 ([3639a2e](https://github.com/alma-oss/spirit-design-system/commit/3639a2ec06dbaea4181704137af636cc30ee8e7d)), closes [#DS-2492](https://github.com/alma-oss/spirit-design-system/issues/DS-2492)
- **web:** remove silenced deprecation for Sass `mixed-decls` ([9e67174](https://github.com/alma-oss/spirit-design-system/commit/9e67174552fbdf758025ed5fb75f0757396d7de7))

### Styles

- **repo:** require empty line before expect statement ([01e37c6](https://github.com/alma-oss/spirit-design-system/commit/01e37c692852a697b2768b41e0dd03e77d2a21fb))
- **web:** migrate Sass inline `if` function to Sass block `[@if](https://github.com/if)` function ([fae3330](https://github.com/alma-oss/spirit-design-system/commit/fae3330ba4fdeaff11d50fe4623a3594edf3b012))

### Code Refactoring

- **web:** remove UNSTABLE_Attachment #DS-2489 ([e484fab](https://github.com/alma-oss/spirit-design-system/commit/e484fab4fca3ce29d1f7f0319d9b002acd408832)), closes [#DS-2489](https://github.com/alma-oss/spirit-design-system/issues/DS-2489)

## [4.3.1](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web@4.3.0...@alma-oss/spirit-web@4.3.1) (2026-03-05)

**Note:** Version bump only for package @alma-oss/spirit-web

## [4.3.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web@4.2.0...@alma-oss/spirit-web@4.3.0) (2026-03-04)

### Features

- **web-react:** add 'inherit' color option to Link component to support color inheritance #DS-2372 ([6e3ade3](https://github.com/alma-oss/spirit-design-system/commit/6e3ade3d0916246bed380b82ed22dbecb3364082)), closes [#DS-2372](https://github.com/alma-oss/spirit-design-system/issues/DS-2372)
- **web-react:** introduce unstable file uploader and attachment #DS-2403 ([a19e1a0](https://github.com/alma-oss/spirit-design-system/commit/a19e1a0d725e1c33cc5120d2e960e4323967948f)), closes [#DS-2403](https://github.com/alma-oss/spirit-design-system/issues/DS-2403)
- **web:** add 'link-inherit' helper class to support color inheritance of link #DS-2372 ([8ac7a8e](https://github.com/alma-oss/spirit-design-system/commit/8ac7a8e346e14d164eb6c1bee071d0463c1cb207)), closes [#DS-2372](https://github.com/alma-oss/spirit-design-system/issues/DS-2372)
- **web:** add list reset to Accordion #DS-2365 ([0f0c694](https://github.com/alma-oss/spirit-design-system/commit/0f0c6942bb2855e0423e304156333a4b9e1f3cf1)), closes [#DS-2365](https://github.com/alma-oss/spirit-design-system/issues/DS-2365)
- **web:** add selected state background to Item #DS-2423 ([a52e8a1](https://github.com/alma-oss/spirit-design-system/commit/a52e8a1fefa5285a2d507bb2fffeccdd79295e24)), closes [#DS-2423](https://github.com/alma-oss/spirit-design-system/issues/DS-2423)

### Chores

- **repo:** ignore `.coverage` directory globally ([986e3f2](https://github.com/alma-oss/spirit-design-system/commit/986e3f2c8ccf3f88733eefe6266093b5e269a236))
- **repo:** use catalog instead of package versions ([ddc85ee](https://github.com/alma-oss/spirit-design-system/commit/ddc85ee6813cfa80f69873f07fc1068aaf0a96d9))
- **vscode:** add vscode settings for jest extensions ([73bb896](https://github.com/alma-oss/spirit-design-system/commit/73bb8964afc0871f4e09dafb2f6b87c172504a40))

### Code Refactoring

- **repo:** use localName instead of tagName for element type assertions ([0fd1b52](https://github.com/alma-oss/spirit-design-system/commit/0fd1b5239566f9264af9fbf12eab10ee527b1461))

## [4.2.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web@4.1.1...@alma-oss/spirit-web@4.2.0) (2026-02-20)

### Features

- **web,web-react:** introduce alignmentY to Card ([ad89187](https://github.com/alma-oss/spirit-design-system/commit/ad8918702d125657b3141926528d9ea51813eb9f))
- **web:** introduce responsive sizes in Avatar #DS-2386 ([cedd0e1](https://github.com/alma-oss/spirit-design-system/commit/cedd0e14e5bd0af8f6a0dd81e2121e9edc8aedea)), closes [#DS-2386](https://github.com/alma-oss/spirit-design-system/issues/DS-2386)
- **web:** introduce sizes for NavigationAvatar #DS-2387 ([be42d05](https://github.com/alma-oss/spirit-design-system/commit/be42d05526043f65da452e2bde47983397fee3b8)), closes [#DS-2387](https://github.com/alma-oss/spirit-design-system/issues/DS-2387)

### Bug Fixes

- **deps:** update dependency stylelint to v16.26.1 ([3989e82](https://github.com/alma-oss/spirit-design-system/commit/3989e8264fcd142845b0ae7435d90799187ac965))
- **jest-config:** add ts-node for TypeScript config files ([e63ed80](https://github.com/alma-oss/spirit-design-system/commit/e63ed80e532205105301ece3ff97d4626e6f399f))
- **web:** add asymmetrical responsive `Button` demo variant #DS-2311 ([ba15b29](https://github.com/alma-oss/spirit-design-system/commit/ba15b29160dae89310ad5c09979fd65084d7d414)), closes [#DS-2311](https://github.com/alma-oss/spirit-design-system/issues/DS-2311)
- **web:** Ignore Typescript error due to updated dependencies ([4bae8df](https://github.com/alma-oss/spirit-design-system/commit/4bae8df6a48e0277b62c6c4ef78035325a8953be))
- **web:** set correct CSS default to SkeletonShape radius ([bafa1e6](https://github.com/alma-oss/spirit-design-system/commit/bafa1e643b461f09da6b14ae51fe1485ea526c7d))

### Documentation

- **repo:** add preload="metadata" to video elements for consistent loading ([de58c5c](https://github.com/alma-oss/spirit-design-system/commit/de58c5cced2687528677bc2f467c9eb942c5556b))
- **repo:** migrate links in changelogs ([9feea1b](https://github.com/alma-oss/spirit-design-system/commit/9feea1b51b44ba7a7e99f73b50e311c6ea6d6f46)), closes [#DS-1626](https://github.com/alma-oss/spirit-design-system/issues/DS-1626)
- **web, web-react:** document responsive `Button` and `ButtonLink` #DS-2311 ([052faa9](https://github.com/alma-oss/spirit-design-system/commit/052faa9810aa12dd155ca9b39b6d06354a2babf3)), closes [#DS-2311](https://github.com/alma-oss/spirit-design-system/issues/DS-2311)
- **web:** migrate links to alma-oss github organization ([65f70c8](https://github.com/alma-oss/spirit-design-system/commit/65f70c884e72810311c566c6b5b497df8f52323f)), closes [#DS-1626](https://github.com/alma-oss/spirit-design-system/issues/DS-1626)
- **web:** reformat malformed changelog ([a20930b](https://github.com/alma-oss/spirit-design-system/commit/a20930b1027f52f6b10e4196b64a02e5a37b17dd))
- **web:** unify Dropdown icon sizes in the Navigation ([25ff99a](https://github.com/alma-oss/spirit-design-system/commit/25ff99ac96f31de4c57a8d57afaad28b968ad913))
- **web:** unify label of Log In button in the UNSTABLE_Header ([e326ca8](https://github.com/alma-oss/spirit-design-system/commit/e326ca8b00c8c919f77cf55db1bdecef02faa970))
- **web:** use base64 images in web FileUploader, instead of picsum, to unify with react ([de77fab](https://github.com/alma-oss/spirit-design-system/commit/de77fab3a7b6965914e54b45b0f8c3bbd96e3189))
- **web:** use Icon class in Pagination demo ([2a0893b](https://github.com/alma-oss/spirit-design-system/commit/2a0893b457849e1278a05ed03ab5637d671be7ce))

### Dependencies

- Update dependency typescript to v5.8.3 ([6ae7ebc](https://github.com/alma-oss/spirit-design-system/commit/6ae7ebc8acf23c0237a000de719f7b5a522c1eee))

### Chores

- **deps:** update all non-major dependencies ([e568ea0](https://github.com/alma-oss/spirit-design-system/commit/e568ea051d0b4b216646d09193aeb033dcc2ccf6))
- **deps:** update build tools non-major ([8db171a](https://github.com/alma-oss/spirit-design-system/commit/8db171a2f9dc811a16b4bbb088063bb26ade237e))
- **deps:** update compile tools non-major ([95f1928](https://github.com/alma-oss/spirit-design-system/commit/95f192895d74c15473c3da4df3738d8eb89d9d9a))
- **deps:** update eslint plugins and configs non-major ([5f56654](https://github.com/alma-oss/spirit-design-system/commit/5f5665474d2ad3e1f2729bfe51ff6f7be1b934c7))
- **deps:** update types non-major ([b1c747b](https://github.com/alma-oss/spirit-design-system/commit/b1c747b6eb1ab3b31fc0be2877ecf240cc2698f4))
- **repo:** delete last residuals of the Twig package ([d439ea5](https://github.com/alma-oss/spirit-design-system/commit/d439ea55d912a32fb83a87a7aa899cd40f013f57))
- **repo:** enable provenance publishing ([6d9078d](https://github.com/alma-oss/spirit-design-system/commit/6d9078d27a6c762872f798a200767c44189acbce)), closes [#DS-2171](https://github.com/alma-oss/spirit-design-system/issues/DS-2171)
- **repo:** migrate packages repository url to alma-oss github organization ([ff2e427](https://github.com/alma-oss/spirit-design-system/commit/ff2e427a97da8d1e42b386e1701905ec203770a4)), closes [#DS-1626](https://github.com/alma-oss/spirit-design-system/issues/DS-1626)

### Styles

- **repo:** reformat code after prettier package upgrade ([eafcce5](https://github.com/alma-oss/spirit-design-system/commit/eafcce50df23ebf6095556c27dbbff4d81b16857))

### Tests

- **repo:** normalize vizual inconsistencies in e2e tests ([e0e4e1e](https://github.com/alma-oss/spirit-design-system/commit/e0e4e1e5849fe9ef5359657cfe3450f8d0b56b57))
- **repo:** replace external media in the Card component with local encoded data ([bb81716](https://github.com/alma-oss/spirit-design-system/commit/bb81716c1aae8999737dab452531040d4feb6413))

## [4.1.1](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web@4.1.0...@alma-oss/spirit-web@4.1.1) (2026-02-04)

### Features

- **web:** accessibility - connect badge with PricingPlan heading #DS-2180 ([e00eb2f](https://github.com/alma-oss/spirit-design-system/commit/e00eb2f)), closes [#DS-2180](https://github.com/alma-oss/spirit-design-system/issues/DS-2180)
- **web:** introduce responsive Button Symmetrical classes #DS-2311 ([f1c655f](https://github.com/alma-oss/spirit-design-system/commit/f1c655f)), closes [#DS-2311](https://github.com/alma-oss/spirit-design-system/issues/DS-2311)
- **web:** introduce responsive ControlButton Symmetrical classes #DS-2311 ([514c7e5](https://github.com/alma-oss/spirit-design-system/commit/514c7e5)), closes [#DS-2311](https://github.com/alma-oss/spirit-design-system/issues/DS-2311)
- **web:** add `inputPosition` prop to `Checkbox`, `Radio`, and `Toggle` #DS-2312 ([9d081e5](https://github.com/alma-oss/spirit-design-system/commit/9d081e5)), closes [#DS-2312](https://github.com/alma-oss/spirit-design-system/issues/DS-2312)

### Bug Fixes

- **web:** do not log @debug in SCSS tests, add tests to check the warning #DS-2323 ([b022b1b](https://github.com/alma-oss/spirit-design-system/commit/b022b1b)), closes [#DS-2323](https://github.com/alma-oss/spirit-design-system/issues/DS-2323)
- **web:** remove unneeded eslint-disable and add new one where needed ([550cdc1](https://github.com/alma-oss/spirit-design-system/commit/550cdc1))

### Documentation

- **web:** introduce Breakpoint dictionary and link it in READMEs ([bf67ed9](https://github.com/alma-oss/spirit-design-system/commit/bf67ed9))

<a name="4.1.0"></a>

# [4.1.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web@4.0.1...@alma-oss/spirit-web@4.1.0) (2026-01-21)

### Bug Fixes

- **web:** Trigger Modal dismiss buttons via keyboard [#DS-2070](https://github.com/alma-oss/spirit-design-system/issues/DS-2070) ([195f5f1](https://github.com/alma-oss/spirit-design-system/commit/195f5f1))

### Documentation

- **web:** Order of the ScrollView demos has been swapped [#DS-2239](https://github.com/alma-oss/spirit-design-system/issues/DS-2239) ([a247fd1](https://github.com/alma-oss/spirit-design-system/commit/a247fd1))
- **web:** Update Footer README.md [#DS-2133](https://github.com/alma-oss/spirit-design-system/issues/DS-2133) ([3484c19](https://github.com/alma-oss/spirit-design-system/commit/3484c19))

### Features

- **web:** Introduce new helper classes to control visibility by `aria-checked` [#DS-596](https://github.com/alma-oss/spirit-design-system/issues/DS-596) ([632d276](https://github.com/alma-oss/spirit-design-system/commit/632d276))

**Note:** Version bump only for package @alma-oss/spirit-web

<a name="4.0.1"></a>

## [4.0.1](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web@4.0.0...@alma-oss/spirit-web@4.0.1) (2025-12-19)

### Chores

- **web:** Fix unresolved workspace protocol ([a5129e2](https://github.com/alma-oss/spirit-design-system/commit/a5129e2))

### Documentation

- **repo:** Clean badly generated change logs ([f254af8](https://github.com/alma-oss/spirit-design-system/commit/f254af8))

**Note:** Version bump only for package @alma-oss/spirit-web

<a name="4.0.0"></a>

# 4.0.0 (2025-12-15)

### BREAKING CHANGES

- **repo:** Drop support for Node.js v18 ([6eebd75](https://github.com/alma-oss/spirit-design-system/commit/6eebd75))
- **web:** Change package npm organization to alma-oss ([1895eee](https://github.com/alma-oss/spirit-design-system/commit/1895eee)), closes [#DS-2173](https://github.com/alma-oss/spirit-design-system/issues/DS-2173)

**Note:** Version bump only for package @alma-oss/spirit-web

<a name="3.23.0"></a>

# [3.23.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.22.0...@lmc-eu/spirit-web@3.23.0) (2025-12-15)

### Documentation

- **web, web-react:** Comprehensive guideline for text truncation DS-1912 ([751809a](https://github.com/alma-oss/spirit-design-system/commit/751809a))

### Features

- **web, web-react:** Introduce new text wrap modes [#DS-2292](https://github.com/alma-oss/spirit-design-system/issues/DS-2292) ([69a6cac](https://github.com/alma-oss/spirit-design-system/commit/69a6cac))
- **web:** Automatic Icon size in Avatar [#DS-2274](https://github.com/alma-oss/spirit-design-system/issues/DS-2274) ([f00c24a](https://github.com/alma-oss/spirit-design-system/commit/f00c24a))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.22.0"></a>

# [3.22.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.21.0...@lmc-eu/spirit-web@3.22.0) (2025-12-09)

### Bug Fixes

- **demo:** Fix sticky footer in demo, unify layouts and fix ScrollView page overflow ([c41a205](https://github.com/alma-oss/spirit-design-system/commit/c41a205))

### Dependencies

- Update types non-major ([bde3118](https://github.com/alma-oss/spirit-design-system/commit/bde3118))

### Features

- **web:** Enable Sass generation of responsive variant classes [#DS-2248](https://github.com/alma-oss/spirit-design-system/issues/DS-2248) ([ac41cfc](https://github.com/alma-oss/spirit-design-system/commit/ac41cfc))
- **web:** Introduce size for Timeline [#DS-2248](https://github.com/alma-oss/spirit-design-system/issues/DS-2248) ([4471859](https://github.com/alma-oss/spirit-design-system/commit/4471859))
- **web:** Link PricingPlan heading with action button [#DS-2178](https://github.com/alma-oss/spirit-design-system/issues/DS-2178) ([0b05c5b](https://github.com/alma-oss/spirit-design-system/commit/0b05c5b))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.21.0"></a>

# [3.21.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.20.0...@lmc-eu/spirit-web@3.21.0) (2025-12-01)

### Dependencies

- Update dependency eslint to v9 ([fce4f22](https://github.com/alma-oss/spirit-design-system/commit/fce4f22))
- Update dependency glob to v10.5.0 [SECURITY] ([a51afa8](https://github.com/alma-oss/spirit-design-system/commit/a51afa8))

### Features

- **web:** Add focus trigger support to Tooltip component [#DS-2055](https://github.com/alma-oss/spirit-design-system/issues/DS-2055) ([3693b7e](https://github.com/alma-oss/spirit-design-system/commit/3693b7e))
- **web:** Responsive size for IconBox [#DS-2033](https://github.com/alma-oss/spirit-design-system/issues/DS-2033) ([e0d6dd2](https://github.com/alma-oss/spirit-design-system/commit/e0d6dd2))

### Styles

- **repo:** Use eslint prettier configuration instead of the plugin ([3befaea](https://github.com/alma-oss/spirit-design-system/commit/3befaea))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.20.0"></a>

# [3.20.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.19.0...@lmc-eu/spirit-web@3.20.0) (2025-11-12)

### Bug Fixes

- **web:** Lower selector of button link helper to apply the link color ([d29c67a](https://github.com/alma-oss/spirit-design-system/commit/d29c67a))
- **web:** Remove static fallbacks from the `dynamic-color-background` helper ([e5cd184](https://github.com/alma-oss/spirit-design-system/commit/e5cd184))
- **web:** Use button in Collapse more trigger demo ([9600439](https://github.com/alma-oss/spirit-design-system/commit/9600439))

### Code Refactoring

- **web:** Remove padding from EmptyState [#2249](https://github.com/alma-oss/spirit-design-system/issues/2249) ([2ce85fe](https://github.com/alma-oss/spirit-design-system/commit/2ce85fe))

### Features

- **web-react:** Add neutral color support to `Box` component [#DS-2189](https://github.com/alma-oss/spirit-design-system/issues/DS-2189) ([fc65a42](https://github.com/alma-oss/spirit-design-system/commit/fc65a42))
- **web-react:** Introduce `ControlButton` component [#DS-2189](https://github.com/alma-oss/spirit-design-system/issues/DS-2189) ([e33d212](https://github.com/alma-oss/spirit-design-system/commit/e33d212))
- **web,web-react:** Add fit and background color props to CardMedia [#DS-2113](https://github.com/alma-oss/spirit-design-system/issues/DS-2113) ([abd2f1d](https://github.com/alma-oss/spirit-design-system/commit/abd2f1d))
- **web:** Allow `ControlButton` to apply background color in the default state ([123a0fe](https://github.com/alma-oss/spirit-design-system/commit/123a0fe))
- **web:** Introduce `ControlButton` component [#DS-2188](https://github.com/alma-oss/spirit-design-system/issues/DS-2188) ([5f20585](https://github.com/alma-oss/spirit-design-system/commit/5f20585))
- **web:** Introduce helper class to ensure minimum tap target size [#DS-2188](https://github.com/alma-oss/spirit-design-system/issues/DS-2188) ([76c1e4f](https://github.com/alma-oss/spirit-design-system/commit/76c1e4f))
- **web:** Introduce ScrollView Arrows [#DS-2117](https://github.com/alma-oss/spirit-design-system/issues/DS-2117) ([63d3fa0](https://github.com/alma-oss/spirit-design-system/commit/63d3fa0))
- **web:** Introduce utility classes for neutral text and background colors [#DS-2188](https://github.com/alma-oss/spirit-design-system/issues/DS-2188) ([bd97881](https://github.com/alma-oss/spirit-design-system/commit/bd97881))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.19.0"></a>

# [3.19.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.18.0...@lmc-eu/spirit-web@3.19.0) (2025-10-22)

### Bug Fixes

- **web:** Inherit text color in reset buttons [#DS-1705](https://github.com/alma-oss/spirit-design-system/issues/DS-1705) ([7bfc0a9](https://github.com/alma-oss/spirit-design-system/commit/7bfc0a9))

### Chores

- **repo:** Disable usage of ESLint config flat style by packages ([0ab8596](https://github.com/alma-oss/spirit-design-system/commit/0ab8596))
- **web:** Update `sass-embedded` from 1.89.0 to 1.93.2 ([6b643ae](https://github.com/alma-oss/spirit-design-system/commit/6b643ae))

### Dependencies

- Update all non-major dependencies ([5b7a7d9](https://github.com/alma-oss/spirit-design-system/commit/5b7a7d9))

### Features

- **web:** Add feature flag to suppress margin-collapsing when using Container [#DS-1905](https://github.com/alma-oss/spirit-design-system/issues/DS-1905) ([f68cda9](https://github.com/alma-oss/spirit-design-system/commit/f68cda9))
- **web:** Change min-width of PricingPlan [#DS-2197](https://github.com/alma-oss/spirit-design-system/issues/DS-2197) ([07ac34b](https://github.com/alma-oss/spirit-design-system/commit/07ac34b))
- **web:** Introduce dynamic background colors [#DS-1705](https://github.com/alma-oss/spirit-design-system/issues/DS-1705) ([d3cfb42](https://github.com/alma-oss/spirit-design-system/commit/d3cfb42))
- **web:** Introduce dynamic border color helper [#DS-2188](https://github.com/alma-oss/spirit-design-system/issues/DS-2188) ([a39b4f5](https://github.com/alma-oss/spirit-design-system/commit/a39b4f5))

### Styles

- **web:** Migrate ESLint config to flat config style ([eaec1ec](https://github.com/alma-oss/spirit-design-system/commit/eaec1ec))

### Tests

- **web:** Update sass-true expect after sass-embedded upgrade ([1275b50](https://github.com/alma-oss/spirit-design-system/commit/1275b50))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.18.0"></a>

# [3.18.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.17.0...@lmc-eu/spirit-web@3.18.0) (2025-09-24)

### Bug Fixes

- **web:** Add fallback handling for missing token keys [#DS-2167](https://github.com/alma-oss/spirit-design-system/issues/DS-2167) ([da4ef83](https://github.com/alma-oss/spirit-design-system/commit/da4ef83))

### Features

- **web:** Update headline emphasis [#DS-2020](https://github.com/alma-oss/spirit-design-system/issues/DS-2020) ([819d785](https://github.com/alma-oss/spirit-design-system/commit/819d785))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.17.0"></a>

# [3.17.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.16.0...@lmc-eu/spirit-web@3.17.0) (2025-09-17)

### Bug Fixes

- **web,web-react:** Close HTML dialog after all Modal or Drawer transitions are done [#DS-2050](https://github.com/alma-oss/spirit-design-system/issues/DS-2050) ([0d4d339](https://github.com/alma-oss/spirit-design-system/commit/0d4d339))
- **web:** Adjust icon sizes in button component [#DS-1876](https://github.com/alma-oss/spirit-design-system/issues/DS-1876) ([c5e3bf5](https://github.com/alma-oss/spirit-design-system/commit/c5e3bf5))

### Documentation

- **repo:** Provide SkipLink in the docs to navigate directly to the main content [#DS-1862](https://github.com/alma-oss/spirit-design-system/issues/DS-1862) ([6391f99](https://github.com/alma-oss/spirit-design-system/commit/6391f99))

### Features

- **web-react:** Generate types and constants directly from tokens [#DS-1650](https://github.com/alma-oss/spirit-design-system/issues/DS-1650) ([8b42ecc](https://github.com/alma-oss/spirit-design-system/commit/8b42ecc))
- **web:** Generate CSS directly from tokens [#DS-1650](https://github.com/alma-oss/spirit-design-system/issues/DS-1650) ([9122d40](https://github.com/alma-oss/spirit-design-system/commit/9122d40))
- **web:** Introduce SkipLink component [#DS-1862](https://github.com/alma-oss/spirit-design-system/issues/DS-1862) ([6707858](https://github.com/alma-oss/spirit-design-system/commit/6707858))
- **web:** Introduce timeline [#DS-2019](https://github.com/alma-oss/spirit-design-system/issues/DS-2019) ([e86ef59](https://github.com/alma-oss/spirit-design-system/commit/e86ef59))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.16.0"></a>

# [3.16.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.15.1...@lmc-eu/spirit-web@3.16.0) (2025-09-08)

### Bug Fixes

- **web:** Improve Dialog animations using new CSS overlay transition and @starting-style [#DS-2066](https://github.com/alma-oss/spirit-design-system/issues/DS-2066) ([80b95cd](https://github.com/alma-oss/spirit-design-system/commit/80b95cd))
- **web:** Typo in utility class name ([dda6db9](https://github.com/alma-oss/spirit-design-system/commit/dda6db9))

### Features

- **web:** Introduce new text utilities for text wrapping a word breaking ([2eaf571](https://github.com/alma-oss/spirit-design-system/commit/2eaf571))
- **web:** Introduce one breakpoint only display utilities [#DS-1957](https://github.com/alma-oss/spirit-design-system/issues/DS-1957) ([9c31cf5](https://github.com/alma-oss/spirit-design-system/commit/9c31cf5))
- **web:** Use newly introduced button radii tokens in the Button component [#DS-2100](https://github.com/alma-oss/spirit-design-system/issues/DS-2100) ([ac0be1a](https://github.com/alma-oss/spirit-design-system/commit/ac0be1a))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.15.1"></a>

## [3.15.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.15.0...@lmc-eu/spirit-web@3.15.1) (2025-08-27)

Miscellaneous changes

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.15.0"></a>

# [3.15.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.14.0...@lmc-eu/spirit-web@3.15.0) (2025-08-15)

### Code Refactoring

- **web:** Use `informative` color as fallback for highlighted `PricingPlan` ([74e3ec9](https://github.com/alma-oss/spirit-design-system/commit/74e3ec9))

### Features

- **web:** Introduce color prop to Icon component [#DS-2010](https://github.com/alma-oss/spirit-design-system/issues/DS-2010) ([c3fc992](https://github.com/alma-oss/spirit-design-system/commit/c3fc992))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.14.0"></a>

# [3.14.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.13.0...@lmc-eu/spirit-web@3.14.0) (2025-07-25)

### Code Refactoring

- **web:** Remove a recent "fix" of `Matrix` rendering in Safari [#DS-2051](https://github.com/alma-oss/spirit-design-system/issues/DS-2051) ([070252c](https://github.com/alma-oss/spirit-design-system/commit/070252c))

### Features

- **web:** Enlarge PricingPlanHeader title and apply bottom offset [#DS-2046](https://github.com/alma-oss/spirit-design-system/issues/DS-2046) ([6e2dd87](https://github.com/alma-oss/spirit-design-system/commit/6e2dd87))
- **web:** Expand `Matrix` width to 100% of its container to match the behavior of `Grid` ([1406b69](https://github.com/alma-oss/spirit-design-system/commit/1406b69))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.13.0"></a>

# [3.13.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.12.0...@lmc-eu/spirit-web@3.13.0) (2025-07-24)

### Bug Fixes

- **web:** Prevent creating a new stacking context in the Matrix [#DS-2051](https://github.com/alma-oss/spirit-design-system/issues/DS-2051) ([b02cd14](https://github.com/alma-oss/spirit-design-system/commit/b02cd14))

### Features

- **web-react,web:** Extend PricingPlan demo about showcase with Modal inside Matrix [#DS-2051](https://github.com/alma-oss/spirit-design-system/issues/DS-2051) ([9818b35](https://github.com/alma-oss/spirit-design-system/commit/9818b35))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.12.0"></a>

# [3.12.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.11.0...@lmc-eu/spirit-web@3.12.0) (2025-07-23)

### Bug Fixes

- **web:** Fix `PricingPlan` header rows randomly collapsing in a single-column `Matrix` in Safari ([11cbcca](https://github.com/alma-oss/spirit-design-system/commit/11cbcca))
- **web:** PricingPlanBody dl, dt refactor [#DS-2022](https://github.com/alma-oss/spirit-design-system/issues/DS-2022) ([3ead6e2](https://github.com/alma-oss/spirit-design-system/commit/3ead6e2))

### Features

- **web,web-react:** Introduce Modal additional info to PricingPlan Features [#DS-2050](https://github.com/alma-oss/spirit-design-system/issues/DS-2050) ([1653928](https://github.com/alma-oss/spirit-design-system/commit/1653928))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.11.0"></a>

# [3.11.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.10.0...@lmc-eu/spirit-web@3.11.0) (2025-06-30)

### Bug Fixes

- **web:** Handle selecting inside and releasing click outside the Modal ([f62f1ea](https://github.com/alma-oss/spirit-design-system/commit/f62f1ea)), closes [#2086](https://github.com/alma-oss/spirit-design-system/issues/2086)

### Chores

- **repo:** Remove unnecessary dependencies from main `package.json` ([82b71e3](https://github.com/alma-oss/spirit-design-system/commit/82b71e3)), closes [#203](https://github.com/alma-oss/spirit-design-system/issues/203)

### Code Refactoring

- **web:** Improve validation of dictionary configs ([3df8264](https://github.com/alma-oss/spirit-design-system/commit/3df8264))

### Dependencies

- Update dependency jest to v30 ([b4d753c](https://github.com/alma-oss/spirit-design-system/commit/b4d753c))

### Documentation

- **web:** Document edge-to-edge horizontal scrolling with `ScrollView` [#DS-1922](https://github.com/alma-oss/spirit-design-system/issues/DS-1922) ([3af46fa](https://github.com/alma-oss/spirit-design-system/commit/3af46fa))

### Features

- **web-twig:** Introduce sizes for `Select`, `TextArea`, and `TextField` [#DS-1904](https://github.com/alma-oss/spirit-design-system/issues/DS-1904) ([3575351](https://github.com/alma-oss/spirit-design-system/commit/3575351))
- **web:** Add Tooltip to PricingPlan [#DS-1998](https://github.com/alma-oss/spirit-design-system/issues/DS-1998) ([e4174f0](https://github.com/alma-oss/spirit-design-system/commit/e4174f0))
- **web:** Change color of the UNSTABLE_Header's border [#DS-1734](https://github.com/alma-oss/spirit-design-system/issues/DS-1734) ([e97dce9](https://github.com/alma-oss/spirit-design-system/commit/e97dce9))
- **web:** Get ready for highlighting a `PricingPlan` with any accent color ([f2fcea4](https://github.com/alma-oss/spirit-design-system/commit/f2fcea4))
- **web:** Introduce `PricingPlan` component to create pricing overviews [#DS-1922](https://github.com/alma-oss/spirit-design-system/issues/DS-1922) ([77397ca](https://github.com/alma-oss/spirit-design-system/commit/77397ca))
- **web:** Introduce new responsive border radii for form fields [#DS-1875](https://github.com/alma-oss/spirit-design-system/issues/DS-1875) ([88c90d7](https://github.com/alma-oss/spirit-design-system/commit/88c90d7))
- **web:** Introduce sizes for `Select`, `TextArea`, and `TextField` [#DS-1689](https://github.com/alma-oss/spirit-design-system/issues/DS-1689) ([5614135](https://github.com/alma-oss/spirit-design-system/commit/5614135))
- **web:** Introduce text helper for dotted underline [#DS-1949](https://github.com/alma-oss/spirit-design-system/issues/DS-1949) ([e649263](https://github.com/alma-oss/spirit-design-system/commit/e649263))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.10.0"></a>

# [3.10.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.9.1...@lmc-eu/spirit-web@3.10.0) (2025-06-09)

### Bug Fixes

- **web:** Changed order due to updated dependencies ([f933831](https://github.com/alma-oss/spirit-design-system/commit/f933831))
- **web:** Check if utility values list is not empty before generating ([29d6e77](https://github.com/alma-oss/spirit-design-system/commit/29d6e77))

### Dependencies

- Update all non-major dependencies ([e4ed61a](https://github.com/alma-oss/spirit-design-system/commit/e4ed61a))

### Documentation

- **repo:** Fix bad links in the documentation ([af02fd4](https://github.com/alma-oss/spirit-design-system/commit/af02fd4))
- **repo:** Fix migration files link casing ([ffa8d8f](https://github.com/alma-oss/spirit-design-system/commit/ffa8d8f))
- **web:** Add more details to the documentation of horizontal `ScrollView` ([2f2503d](https://github.com/alma-oss/spirit-design-system/commit/2f2503d))

### Features

- **web:** Add background gradient to Box component [#DS-1887](https://github.com/alma-oss/spirit-design-system/issues/DS-1887) ([9743d8d](https://github.com/alma-oss/spirit-design-system/commit/9743d8d))
- **web:** Add background gradient utility class [#DS-1887](https://github.com/alma-oss/spirit-design-system/issues/DS-1887) ([0f5a162](https://github.com/alma-oss/spirit-design-system/commit/0f5a162))
- **web:** Generate emotion utilities [#DS-1910](https://github.com/alma-oss/spirit-design-system/issues/DS-1910) ([711b825](https://github.com/alma-oss/spirit-design-system/commit/711b825))
- **web:** Introduce `Matrix` component to create aligned component layouts [#DS-1922](https://github.com/alma-oss/spirit-design-system/issues/DS-1922) ([0aaac5c](https://github.com/alma-oss/spirit-design-system/commit/0aaac5c))
- **web:** Introduce new approaches how to achieve block Button [#DS-944](https://github.com/alma-oss/spirit-design-system/issues/DS-944) ([bec6424](https://github.com/alma-oss/spirit-design-system/commit/bec6424))
- **web:** Introduce new property `hasBottomDivider` to `UNSTABLE_Header` [#DS-1839](https://github.com/alma-oss/spirit-design-system/issues/DS-1839) ([6f58260](https://github.com/alma-oss/spirit-design-system/commit/6f58260))
- **web:** Introduce text color prop to the Box [#DS-1782](https://github.com/alma-oss/spirit-design-system/issues/DS-1782) ([2010c8f](https://github.com/alma-oss/spirit-design-system/commit/2010c8f))
- **web:** Responsive `size` property for `PartnerLogo` [#DS-1919](https://github.com/alma-oss/spirit-design-system/issues/DS-1919) ([aad5d96](https://github.com/alma-oss/spirit-design-system/commit/aad5d96))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.9.1"></a>

## [3.9.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.9.0...@lmc-eu/spirit-web@3.9.1) (2025-05-13)

### Bug Fixes

- **web:** Do not export `border-focus` as utility class ([909b02a](https://github.com/alma-oss/spirit-design-system/commit/909b02a))

### Code Refactoring

- **web:** Hover background for a moment overlaps the active background tweak [#DS-1902](https://github.com/alma-oss/spirit-design-system/issues/DS-1902) ([bf0ad55](https://github.com/alma-oss/spirit-design-system/commit/bf0ad55))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.9.0"></a>

# [3.9.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.8.0...@lmc-eu/spirit-web@3.9.0) (2025-05-12)

### Bug Fixes

- **web, web-react:** Make individual items in vertical `Flex` reflect `alignmentX` [#DS-1820](https://github.com/alma-oss/spirit-design-system/issues/DS-1820) ([9eae352](https://github.com/alma-oss/spirit-design-system/commit/9eae352))
- **web,web-react,web-twig:** Remove aria-selected and role from TabLink [#DS-1851](https://github.com/alma-oss/spirit-design-system/issues/DS-1851) ([eabfc6f](https://github.com/alma-oss/spirit-design-system/commit/eabfc6f))
- **web:** Prevent password toggle icon from expanding the `TextField` ([803b813](https://github.com/alma-oss/spirit-design-system/commit/803b813))
- **web:** Update `Drawer` width according to the latest design ([6b4d10b](https://github.com/alma-oss/spirit-design-system/commit/6b4d10b))

### Chores

- **web,web-react:** Improve demos to be accessibility compatible [#DS-1851](https://github.com/alma-oss/spirit-design-system/issues/DS-1851) ([22190ea](https://github.com/alma-oss/spirit-design-system/commit/22190ea))

### Code Refactoring

- **web:** Refactor component size variants to use custom properties for typography [#DS-1689](https://github.com/alma-oss/spirit-design-system/issues/DS-1689) ([2abfa73](https://github.com/alma-oss/spirit-design-system/commit/2abfa73))
- **web:** Refactor SegmentedControl [#DS-1657](https://github.com/alma-oss/spirit-design-system/issues/DS-1657) ([7409cee](https://github.com/alma-oss/spirit-design-system/commit/7409cee))

### Documentation

- **web:** Custom Sass functions and mixins are for internal usage only [#DS-1883](https://github.com/alma-oss/spirit-design-system/issues/DS-1883) ([b40603b](https://github.com/alma-oss/spirit-design-system/commit/b40603b))

### Features

- **web,web-react,web-twig:** Add tabindex to ScrollView [#DS-1851](https://github.com/alma-oss/spirit-design-system/issues/DS-1851) ([3452dcf](https://github.com/alma-oss/spirit-design-system/commit/3452dcf))
- **web:** Introduce utility classes for new accent colors [#DS-1773](https://github.com/alma-oss/spirit-design-system/issues/DS-1773) ([2c0ac70](https://github.com/alma-oss/spirit-design-system/commit/2c0ac70))
- **web:** Set correct aria in SegmentedControl with Tooltip [#DS-1851](https://github.com/alma-oss/spirit-design-system/issues/DS-1851) ([bb373fe](https://github.com/alma-oss/spirit-design-system/commit/bb373fe))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.8.0"></a>

# [3.8.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.7.0...@lmc-eu/spirit-web@3.8.0) (2025-04-11)

### Bug Fixes

- **web:** Default of isMultiple when maxUploadedFiles > 1 [#DS-1693](https://github.com/alma-oss/spirit-design-system/issues/DS-1693) ([3ec9a87](https://github.com/alma-oss/spirit-design-system/commit/3ec9a87))
- **web:** SegmentedControl isn't initialised occasionally ([bc74c6a](https://github.com/alma-oss/spirit-design-system/commit/bc74c6a))

### Code Refactoring

- **web, web-react:** Introduce Shape Variant dictionary and use it for `NavigationAction` ([20a21b5](https://github.com/alma-oss/spirit-design-system/commit/20a21b5))
- **web:** Remove label wrap from Checkbox, Radio, and Toggle ([a7b7c9d](https://github.com/alma-oss/spirit-design-system/commit/a7b7c9d)), closes [#DS-1703](https://github.com/alma-oss/spirit-design-system/issues/DS-1703)

### Documentation

- **web:** Warn when `border-style` is set without border color and width [#DS-1799](https://github.com/alma-oss/spirit-design-system/issues/DS-1799) ([6eeddf0](https://github.com/alma-oss/spirit-design-system/commit/6eeddf0))

### Features

- **web, web-react:** Introduce Fill Variant dictionary [#DS-1606](https://github.com/alma-oss/spirit-design-system/issues/DS-1606) ([9f5e6b5](https://github.com/alma-oss/spirit-design-system/commit/9f5e6b5))
- **web:** Introduce isFluid prop for PartnerLogo [#DS-1767](https://github.com/alma-oss/spirit-design-system/issues/DS-1767) ([4c1309a](https://github.com/alma-oss/spirit-design-system/commit/4c1309a))
- **web:** Introduce responsive border radius for Box component [#DS-1798](https://github.com/alma-oss/spirit-design-system/issues/DS-1798) ([59113a6](https://github.com/alma-oss/spirit-design-system/commit/59113a6))
- **web:** Introduce responsive utility classes for border radius [#DS-1798](https://github.com/alma-oss/spirit-design-system/issues/DS-1798) ([6af205e](https://github.com/alma-oss/spirit-design-system/commit/6af205e))
- **web:** Introduce Segmented Control [#DS-1606](https://github.com/alma-oss/spirit-design-system/issues/DS-1606) ([b5169bd](https://github.com/alma-oss/spirit-design-system/commit/b5169bd))

### Styles

- **web:** Change indentation of SegmentedControl demo to spaces ([60d000b](https://github.com/alma-oss/spirit-design-system/commit/60d000b))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.7.0"></a>

# [3.7.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.6.0...@lmc-eu/spirit-web@3.7.0) (2025-03-26)

### Bug Fixes

- Password field button role switch has valid attribute aria-checked instead of aria-pressed ([a122f28](https://github.com/alma-oss/spirit-design-system/commit/a122f28))
- **web:** Prevent Skeleton SCSS from failing if tokens are not found [#DS-1692](https://github.com/alma-oss/spirit-design-system/issues/DS-1692) ([7e1e829](https://github.com/alma-oss/spirit-design-system/commit/7e1e829))
- **web:** Type errors during Symfony Encore build ([ba6fea5](https://github.com/alma-oss/spirit-design-system/commit/ba6fea5))

### Chores

- **repo:** Add missing deps required by Jest ([953b70e](https://github.com/alma-oss/spirit-design-system/commit/953b70e))
- **web:** Temporarily silence Sass warnings for mixed declarations ([502bd71](https://github.com/alma-oss/spirit-design-system/commit/502bd71))
- **web:** Use Jest setup file to extend matchers ([a72e8be](https://github.com/alma-oss/spirit-design-system/commit/a72e8be))

### Code Refactoring

- **web, web-react:** Display multiple combinations for the Box component demo ([816ec48](https://github.com/alma-oss/spirit-design-system/commit/816ec48)), closes [#DS-1797](https://github.com/alma-oss/spirit-design-system/issues/DS-1797)
- **web:** Get ready for upcoming upgrade of Stylelint config ([0c2aa70](https://github.com/alma-oss/spirit-design-system/commit/0c2aa70))

### Dependencies

- Pin dependencies ([76493df](https://github.com/alma-oss/spirit-design-system/commit/76493df))
- Update all non-major dependencies ([7f19a02](https://github.com/alma-oss/spirit-design-system/commit/7f19a02))
- Upgrade dependency @types/node to 20.17.24 ([ab95347](https://github.com/alma-oss/spirit-design-system/commit/ab95347))

### Documentation

- **web:** Introduce Box's border radius example ([5e4ae4a](https://github.com/alma-oss/spirit-design-system/commit/5e4ae4a)), closes [#DS-1797](https://github.com/alma-oss/spirit-design-system/issues/DS-1797)

### Features

- **web:** Introduce Icon has Responsive Size [#DS-1634](https://github.com/alma-oss/spirit-design-system/issues/DS-1634) ([26205cf](https://github.com/alma-oss/spirit-design-system/commit/26205cf))
- **web:** Introduce StackItem component [#DS-1095](https://github.com/alma-oss/spirit-design-system/issues/DS-1095) ([c032936](https://github.com/alma-oss/spirit-design-system/commit/c032936))
- **web:** Introduce styling prop textAlignment [#DS-1691](https://github.com/alma-oss/spirit-design-system/issues/DS-1691) ([0af17f7](https://github.com/alma-oss/spirit-design-system/commit/0af17f7))
- **web:** Stabilization of Slider [#DS-1697](https://github.com/alma-oss/spirit-design-system/issues/DS-1697) ([1010af8](https://github.com/alma-oss/spirit-design-system/commit/1010af8))
- **web:** Stabilization of the EmptyState component [#DS-1694](https://github.com/alma-oss/spirit-design-system/issues/DS-1694) ([587333c](https://github.com/alma-oss/spirit-design-system/commit/587333c))
- **web:** Stabilization of Toggle [#DS-1696](https://github.com/alma-oss/spirit-design-system/issues/DS-1696) ([e5f2643](https://github.com/alma-oss/spirit-design-system/commit/e5f2643))

### Styles

- **web:** Reformat files after Prettier update ([a06e4ef](https://github.com/alma-oss/spirit-design-system/commit/a06e4ef))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.6.0"></a>

# [3.6.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.5.0...@lmc-eu/spirit-web@3.6.0) (2025-02-27)

### Bug Fixes

- **web-react:** Remove `focus` from available border colors ([10e9b26](https://github.com/alma-oss/spirit-design-system/commit/10e9b26))
- **web:** Use correct order of padding and margin in utilities [#DS-1641](https://github.com/alma-oss/spirit-design-system/issues/DS-1641) ([8a3253e](https://github.com/alma-oss/spirit-design-system/commit/8a3253e))
- **web:** Use CSS type instead of React CSS properties ([3093bc2](https://github.com/alma-oss/spirit-design-system/commit/3093bc2))

### Documentation

- **web:** Update SplitButton demo to match react demo ([ccb623c](https://github.com/alma-oss/spirit-design-system/commit/ccb623c))

### Features

- **web:** Introduce Container Sizes [#DS-1674](https://github.com/alma-oss/spirit-design-system/issues/DS-1674) ([380294e](https://github.com/alma-oss/spirit-design-system/commit/380294e))
- **web:** Introduce Section component and use it on all demos [#DS-1641](https://github.com/alma-oss/spirit-design-system/issues/DS-1641) ([c3d9e2f](https://github.com/alma-oss/spirit-design-system/commit/c3d9e2f))
- **web:** Introduce ValidationText has Icons [#DS-1676](https://github.com/alma-oss/spirit-design-system/issues/DS-1676) ([4458f4a](https://github.com/alma-oss/spirit-design-system/commit/4458f4a))

### Styles

- **web:** Use sharable ESlint config ([b892ed0](https://github.com/alma-oss/spirit-design-system/commit/b892ed0))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.5.0"></a>

# [3.5.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.4.0...@lmc-eu/spirit-web@3.5.0) (2025-02-21)

### Bug Fixes

- **web:** Rename `NavigationLink` component to `NavigationAction` ([1b6d363](https://github.com/alma-oss/spirit-design-system/commit/1b6d363))

### Documentation

- **web:** Showcase Header with Navigation and Dropdown [#DS-1411](https://github.com/alma-oss/spirit-design-system/issues/DS-1411) ([e6146d7](https://github.com/alma-oss/spirit-design-system/commit/e6146d7))
- **web:** Tidy up Drawer demo ([967fa83](https://github.com/alma-oss/spirit-design-system/commit/967fa83))
- **web:** Use correct Flex reversed class in Empty State ([4f4ea63](https://github.com/alma-oss/spirit-design-system/commit/4f4ea63))

### Features

- **web:** Add more complex Header examples [#DS-1627](https://github.com/alma-oss/spirit-design-system/issues/DS-1627) ([486f9aa](https://github.com/alma-oss/spirit-design-system/commit/486f9aa))
- **web:** Deprecate Header component [#DS-1598](https://github.com/alma-oss/spirit-design-system/issues/DS-1598) ([ea6feb9](https://github.com/alma-oss/spirit-design-system/commit/ea6feb9))
- **web:** Introduce `alignment` to `Dropdown` component [#DS-1411](https://github.com/alma-oss/spirit-design-system/issues/DS-1411) ([1425fb4](https://github.com/alma-oss/spirit-design-system/commit/1425fb4))
- **web:** Introduce `button-unstyled` helper ([96b6304](https://github.com/alma-oss/spirit-design-system/commit/96b6304))
- **web:** Introduce `NavigationItem` subcomponent [#DS-1411](https://github.com/alma-oss/spirit-design-system/issues/DS-1411) ([575f6a4](https://github.com/alma-oss/spirit-design-system/commit/575f6a4))
- **web:** Introduce Drawer component [#DS-1580](https://github.com/alma-oss/spirit-design-system/issues/DS-1580) ([45c7f55](https://github.com/alma-oss/spirit-design-system/commit/45c7f55))
- **web:** Introduce Navigation and NavigationLink components [#DS-1551](https://github.com/alma-oss/spirit-design-system/issues/DS-1551) [#DS-1530](https://github.com/alma-oss/spirit-design-system/issues/DS-1530) ([ae30052](https://github.com/alma-oss/spirit-design-system/commit/ae30052))
- **web:** Introduce NavigationAvatar subcomponent [#DS-1666](https://github.com/alma-oss/spirit-design-system/issues/DS-1666) ([3bbb4da](https://github.com/alma-oss/spirit-design-system/commit/3bbb4da))
- **web:** Introduce SplitButton component [#DS-1605](https://github.com/alma-oss/spirit-design-system/issues/DS-1605) ([0d890e4](https://github.com/alma-oss/spirit-design-system/commit/0d890e4))
- **web:** Introduce UNSTABLE Header component [#DS-1523](https://github.com/alma-oss/spirit-design-system/issues/DS-1523) ([decfe02](https://github.com/alma-oss/spirit-design-system/commit/decfe02))
- **web:** Introduce variants to NavigationAction [#DS-1672](https://github.com/alma-oss/spirit-design-system/issues/DS-1672) ([0306e9b](https://github.com/alma-oss/spirit-design-system/commit/0306e9b))
- **web:** Introduce Vertical Navigation [#DS-1627](https://github.com/alma-oss/spirit-design-system/issues/DS-1627) ([6df1421](https://github.com/alma-oss/spirit-design-system/commit/6df1421))
- **web:** Refactor Accessibility expanded helpers to prevent wrong inheritance ([3ac6ad0](https://github.com/alma-oss/spirit-design-system/commit/3ac6ad0))
- **web:** Remove UNSTABLE_ActionLayout component [#DS-1562](https://github.com/alma-oss/spirit-design-system/issues/DS-1562) ([2b8b259](https://github.com/alma-oss/spirit-design-system/commit/2b8b259))
- **web:** Update NavigationAction expanded style ([06ed98a](https://github.com/alma-oss/spirit-design-system/commit/06ed98a))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.4.0"></a>

# [3.4.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.3.0...@lmc-eu/spirit-web@3.4.0) (2025-02-12)

### Dependencies

- Update build tools non-major ([cc520b6](https://github.com/alma-oss/spirit-design-system/commit/cc520b6))
- Update dependency rollup to v4.34.6 ([01bc1d4](https://github.com/alma-oss/spirit-design-system/commit/01bc1d4))
- Update dependency typescript to v5.7.3 ([31fa021](https://github.com/alma-oss/spirit-design-system/commit/31fa021))

### Features

- **web:** Introduce Skeleton component [#DS-1625](https://github.com/alma-oss/spirit-design-system/issues/DS-1625) ([1cc7fb4](https://github.com/alma-oss/spirit-design-system/commit/1cc7fb4))
- **web:** Stabilization of Avatar [#DS-1677](https://github.com/alma-oss/spirit-design-system/issues/DS-1677) ([8d16770](https://github.com/alma-oss/spirit-design-system/commit/8d16770))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.3.0"></a>

# [3.3.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.2.0...@lmc-eu/spirit-web@3.3.0) (2025-01-30)

### Dependencies

- Update all non-major dependencies ([a6df4f7](https://github.com/alma-oss/spirit-design-system/commit/a6df4f7))
- Update stylelint non-major ([63261a7](https://github.com/alma-oss/spirit-design-system/commit/63261a7))

### Features

- **web, web-twig, web-react:** Deprecate UNSTABLE_ActionLayout ([eb4d82d](https://github.com/alma-oss/spirit-design-system/commit/eb4d82d))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.2.0"></a>

# [3.2.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.1.0...@lmc-eu/spirit-web@3.2.0) (2025-01-27)

### Bug Fixes

- **web, web-react, e2e:** Flex reverse dictionary changes ([fd239fd](https://github.com/alma-oss/spirit-design-system/commit/fd239fd))
- **web:** Add missing presentation role to Tabs Item [#DS-1653](https://github.com/alma-oss/spirit-design-system/issues/DS-1653) ([f25d377](https://github.com/alma-oss/spirit-design-system/commit/f25d377))
- **web:** Add SVG Avatar to CardFooter demo ([bbb3eec](https://github.com/alma-oss/spirit-design-system/commit/bbb3eec))
- **web:** Fix inverted colors in Spinner demo [#DS-1545](https://github.com/alma-oss/spirit-design-system/issues/DS-1545) ([ace49e9](https://github.com/alma-oss/spirit-design-system/commit/ace49e9))
- **web:** Radio button with multiple line label [#DS-1664](https://github.com/alma-oss/spirit-design-system/issues/DS-1664) ([103693e](https://github.com/alma-oss/spirit-design-system/commit/103693e))
- **web:** Wrap `Card` demos in Containers ([4c3e3a3](https://github.com/alma-oss/spirit-design-system/commit/4c3e3a3))

### Code Refactoring

- **repo:** Use sharable typescript-config-spirit in tsconfig files ([b53a603](https://github.com/alma-oss/spirit-design-system/commit/b53a603))
- **web, web-react, web-twig:** `UNSTABLE_EmptyState` use `ActionGroup` component ([e25b290](https://github.com/alma-oss/spirit-design-system/commit/e25b290))
- **web:** Refactor `EmptyState` CSS ([f591d3f](https://github.com/alma-oss/spirit-design-system/commit/f591d3f))

### Dependencies

- Update all non-major dependencies ([b59c923](https://github.com/alma-oss/spirit-design-system/commit/b59c923))

### Documentation

- **web:** Add Info about file size calculation in FileUploader [#DS-993](https://github.com/alma-oss/spirit-design-system/issues/DS-993) ([a70de9d](https://github.com/alma-oss/spirit-design-system/commit/a70de9d))
- **web:** Add more info about GridItem attributes [#DS-1032](https://github.com/alma-oss/spirit-design-system/issues/DS-1032) ([3c3143f](https://github.com/alma-oss/spirit-design-system/commit/3c3143f))

### Features

- **web:** Extend Flex direction by reverse value ([8731ef1](https://github.com/alma-oss/spirit-design-system/commit/8731ef1))
- **web:** Introduce Box component [#DS-1595](https://github.com/alma-oss/spirit-design-system/issues/DS-1595) ([e90e101](https://github.com/alma-oss/spirit-design-system/commit/e90e101))

### Styles

- **repo:** Get rid of all heading capitalization ignore comments in docs ([e2c358b](https://github.com/alma-oss/spirit-design-system/commit/e2c358b))
- **repo:** Set up markdown linting base on new version and apply it ([e4e4c4b](https://github.com/alma-oss/spirit-design-system/commit/e4e4c4b)), closes [#1828](https://github.com/alma-oss/spirit-design-system/issues/1828)

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.1.0"></a>

# [3.1.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.0.0...@lmc-eu/spirit-web@3.1.0) (2024-12-16)

### Bug Fixes

- **web:** Prevent SVG inside `PartnerLogo` from overflowing [#DS-1560](https://github.com/alma-oss/spirit-design-system/issues/DS-1560) ([0e32b8e](https://github.com/alma-oss/spirit-design-system/commit/0e32b8e))

### Chores

- **web:** Allow duplicate headings in docs ([6cc4a43](https://github.com/alma-oss/spirit-design-system/commit/6cc4a43))

### Code Refactoring

- **web:** Collapse API attribute changed ([7e87c6a](https://github.com/alma-oss/spirit-design-system/commit/7e87c6a))

### Documentation

- Add missing migration links to packages ([9a96b53](https://github.com/alma-oss/spirit-design-system/commit/9a96b53))
- **web:** Add link to list with all deprecations ([f3934c6](https://github.com/alma-oss/spirit-design-system/commit/f3934c6)), closes [#DS-1215](https://github.com/alma-oss/spirit-design-system/issues/DS-1215)
- **web:** Delete forgotten close button notice in the `Toast` README ([6535952](https://github.com/alma-oss/spirit-design-system/commit/6535952))
- **web:** Move Container into Section in all components ([96e3bae](https://github.com/alma-oss/spirit-design-system/commit/96e3bae))

### Features

- **web:** Add minimalistic footer demo [#DS-1574](https://github.com/alma-oss/spirit-design-system/issues/DS-1574) ([e1751e2](https://github.com/alma-oss/spirit-design-system/commit/e1751e2))
- **web:** Introduce `Card` component [#DS-1397](https://github.com/alma-oss/spirit-design-system/issues/DS-1397) ([ae879d0](https://github.com/alma-oss/spirit-design-system/commit/ae879d0))
- **web:** Introduce Fluid Container ([5f4f321](https://github.com/alma-oss/spirit-design-system/commit/5f4f321))
- **web:** Introduce responsive layouts of `Card` [#DS-1559](https://github.com/alma-oss/spirit-design-system/issues/DS-1559) ([2ec34e8](https://github.com/alma-oss/spirit-design-system/commit/2ec34e8))

### Styles

- **common, codemods, analytics, design-tokens:** Fix docs by markdown linter ([f5941f7](https://github.com/alma-oss/spirit-design-system/commit/f5941f7))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.0.0"></a>

# [3.0.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.0.0-alpha.5...@lmc-eu/spirit-web@3.0.0) (2024-11-25)

Miscellaneous changes

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.0.0-alpha.5"></a>

# [3.0.0-alpha.5](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.0.0-alpha.4...@lmc-eu/spirit-web@3.0.0-alpha.5) (2024-11-25)

### BREAKING CHANGES

- **web:** Wrap list with validation text ([d124c80](https://github.com/alma-oss/spirit-design-system/commit/d124c80)), closes [#DS-1255](https://github.com/alma-oss/spirit-design-system/issues/DS-1255)

### Features

- **web:** Introduce Plain Button [#DS-1454](https://github.com/alma-oss/spirit-design-system/issues/DS-1454) ([48d9db9](https://github.com/alma-oss/spirit-design-system/commit/48d9db9))

**Note:** Version bump only for package @lmc-eu/spirit-web

# [3.0.0-alpha.4](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.0.0-alpha.3...@lmc-eu/spirit-web@3.0.0-alpha.4) (2024-11-13)

### Dependencies

- Update all non-major dependencies

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.0.0-alpha.3"></a>

# [3.0.0-alpha.3](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.0.0-alpha.2...@lmc-eu/spirit-web@3.0.0-alpha.3) (2024-11-13)

### BREAKING CHANGES

- **web:** Replace spacing with spacing-x and spacing-y property in Flex [#DS-1427](https://github.com/alma-oss/spirit-design-system/issues/DS-1427) ([824d76d](https://github.com/alma-oss/spirit-design-system/commit/824d76d))

### Code Refactoring

- **web:** Abstract spacing tools to generate any custom properties cascade [#DS-1546](https://github.com/alma-oss/spirit-design-system/issues/DS-1546) ([b4ff1ad](https://github.com/alma-oss/spirit-design-system/commit/b4ff1ad))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.0.0-alpha.2"></a>

# [3.0.0-alpha.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.0.0-alpha.1...@lmc-eu/spirit-web@3.0.0-alpha.2) (2024-11-06)

### Dependencies

- Update all non-major dependencies

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.0.0-alpha.1"></a>

# [3.0.0-alpha.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@3.0.0-alpha.0...@lmc-eu/spirit-web@3.0.0-alpha.1) (2024-11-06)

### BREAKING CHANGES

- **web:** Add the option to allow visited state in Link [#DS-1501](https://github.com/alma-oss/spirit-design-system/issues/DS-1501) ([6504f54](https://github.com/alma-oss/spirit-design-system/commit/6504f54))

### Code Refactoring

- **web:** Unify generation of responsive spacing and alignment in layout components [#DS-1423](https://github.com/alma-oss/spirit-design-system/issues/DS-1423) ([e20f3a9](https://github.com/alma-oss/spirit-design-system/commit/e20f3a9))

### Documentation

- **web:** Document usage of the updated design tokens and themes [#DS-1489](https://github.com/alma-oss/spirit-design-system/issues/DS-1489) ([19372da](https://github.com/alma-oss/spirit-design-system/commit/19372da))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="3.0.0-alpha.0"></a>

# [3.0.0-alpha.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@2.5.1...@lmc-eu/spirit-web@3.0.0-alpha.0) (2024-10-17)

### BREAKING CHANGES

- **web:** Button has isSymmetrical prop instead of isSquare [#DS-1484](https://github.com/alma-oss/spirit-design-system/issues/DS-1484) ([04a6ebb](https://github.com/alma-oss/spirit-design-system/commit/04a6ebb))
- **web:** Introduce themes and use new design tokens for foundations [#DS-1431](https://github.com/alma-oss/spirit-design-system/issues/DS-1431) ([72be637](https://github.com/alma-oss/spirit-design-system/commit/72be637))
- **web:** Remove action colors from Pill and switch it to v3 design tokens [#DS-1446](https://github.com/alma-oss/spirit-design-system/issues/DS-1446) ([2b02fae](https://github.com/alma-oss/spirit-design-system/commit/2b02fae))
- **web:** Remove inverted variant of `ProductLogo` [#DS-1450](https://github.com/alma-oss/spirit-design-system/issues/DS-1450) ([4b7a72c](https://github.com/alma-oss/spirit-design-system/commit/4b7a72c))
- **web:** Switch `Header` component to v3 design tokens [#DS-1453](https://github.com/alma-oss/spirit-design-system/issues/DS-1453) ([840c28a](https://github.com/alma-oss/spirit-design-system/commit/840c28a))
- **web:** Switch Button to v3 design tokens and remove inverted variant [#DS-1445](https://github.com/alma-oss/spirit-design-system/issues/DS-1445) ([81cf2e6](https://github.com/alma-oss/spirit-design-system/commit/81cf2e6))
- **web:** Switch FieldGroup component to v3 design tokens and improve alignment [#DS-1447](https://github.com/alma-oss/spirit-design-system/issues/DS-1447) ([34c8e89](https://github.com/alma-oss/spirit-design-system/commit/34c8e89))
- **web:** Switch Link and typography helpers to v3 design tokens [#DS-1451](https://github.com/alma-oss/spirit-design-system/issues/DS-1451) ([24c2a4b](https://github.com/alma-oss/spirit-design-system/commit/24c2a4b))
- **web:** Switch TextField component to v3 design tokens [#DS-1447](https://github.com/alma-oss/spirit-design-system/issues/DS-1447) ([d461a25](https://github.com/alma-oss/spirit-design-system/commit/d461a25))
- **web:** Switch Toast component to v3 design tokens [#DS-1446](https://github.com/alma-oss/spirit-design-system/issues/DS-1446) ([fa4d505](https://github.com/alma-oss/spirit-design-system/commit/fa4d505))
- **web:** Toast JS plugin linkProps changed to underlined ([556a8b6](https://github.com/alma-oss/spirit-design-system/commit/556a8b6)), closes [#DS-1509](https://github.com/alma-oss/spirit-design-system/issues/DS-1509)

### Documentation

- **form-validations,web,web-react:** Redesign the demo app [#DS-1479](https://github.com/alma-oss/spirit-design-system/issues/DS-1479) ([2a2e309](https://github.com/alma-oss/spirit-design-system/commit/2a2e309))
- **web,web-react,web-twig:** Switch Grid spacing tokens to v3 structure ([7cd1186](https://github.com/alma-oss/spirit-design-system/commit/7cd1186))
- **web,web-react,web-twig:** Switch to v3 spacings in Tabs [#DS-1444](https://github.com/alma-oss/spirit-design-system/issues/DS-1444) ([9c2603e](https://github.com/alma-oss/spirit-design-system/commit/9c2603e))

### Features

- **web:** Class modifier `hasSafeAreaDisabled` changed to `safeArea` in `PartnerLogo` class ([82f52f9](https://github.com/alma-oss/spirit-design-system/commit/82f52f9)), closes [#DS-1373](https://github.com/alma-oss/spirit-design-system/issues/DS-1373)
- **web:** Introduce background image urls generator to themes [#DS-1447](https://github.com/alma-oss/spirit-design-system/issues/DS-1447) ([fdb4666](https://github.com/alma-oss/spirit-design-system/commit/fdb4666))
- **web:** Stabilization of PartnerLogo component [#DS-1443](https://github.com/alma-oss/spirit-design-system/issues/DS-1443) ([2ef188b](https://github.com/alma-oss/spirit-design-system/commit/2ef188b))
- **web:** Stabilization of ProductLogo component [#DS-1374](https://github.com/alma-oss/spirit-design-system/issues/DS-1374) ([4999797](https://github.com/alma-oss/spirit-design-system/commit/4999797))
- **web:** Switch `Breadcrumbs` component to v3 design tokens [#DS-1450](https://github.com/alma-oss/spirit-design-system/issues/DS-1450) ([d075c90](https://github.com/alma-oss/spirit-design-system/commit/d075c90))
- **web:** Switch Accordion component to v3 design tokens [#DS-1451](https://github.com/alma-oss/spirit-design-system/issues/DS-1451) ([5132059](https://github.com/alma-oss/spirit-design-system/commit/5132059))
- **web:** Switch Alert component to v3 design tokens [#DS-1446](https://github.com/alma-oss/spirit-design-system/issues/DS-1446) ([b9bd0a0](https://github.com/alma-oss/spirit-design-system/commit/b9bd0a0))
- **web:** Switch Avatar component to v3 design tokens [#DS-1450](https://github.com/alma-oss/spirit-design-system/issues/DS-1450) ([49d725f](https://github.com/alma-oss/spirit-design-system/commit/49d725f))
- **web:** Switch Checkbox component to v3 design tokens [#DS-1447](https://github.com/alma-oss/spirit-design-system/issues/DS-1447) ([c2044e4](https://github.com/alma-oss/spirit-design-system/commit/c2044e4))
- **web:** Switch Collapse, Divider, Stack, ActionLayout & EmptyState to v3 design tokens [#DS-1444](https://github.com/alma-oss/spirit-design-system/issues/DS-1444) ([97d85cf](https://github.com/alma-oss/spirit-design-system/commit/97d85cf))
- **web:** Switch Container and Grid styles to v3 design tokens structure ([59a52fe](https://github.com/alma-oss/spirit-design-system/commit/59a52fe))
- **web:** Switch Dropdown component to v3 design tokens [#DS-1450](https://github.com/alma-oss/spirit-design-system/issues/DS-1450) ([f842d23](https://github.com/alma-oss/spirit-design-system/commit/f842d23))
- **web:** Switch FileUploader component to v3 design tokens [#DS-1448](https://github.com/alma-oss/spirit-design-system/issues/DS-1448) ([d9c9802](https://github.com/alma-oss/spirit-design-system/commit/d9c9802))
- **web:** Switch Flex component to v3 design tokens [#DS-1444](https://github.com/alma-oss/spirit-design-system/issues/DS-1444) ([4ee25aa](https://github.com/alma-oss/spirit-design-system/commit/4ee25aa))
- **web:** Switch Footer component to v3 design tokens ([345cb66](https://github.com/alma-oss/spirit-design-system/commit/345cb66))
- **web:** Switch Item component to v3 design tokens [#DS-1451](https://github.com/alma-oss/spirit-design-system/issues/DS-1451) ([8040a5e](https://github.com/alma-oss/spirit-design-system/commit/8040a5e))
- **web:** Switch Modal component to v3 design tokens [#DS-1452](https://github.com/alma-oss/spirit-design-system/issues/DS-1452) ([58bda05](https://github.com/alma-oss/spirit-design-system/commit/58bda05))
- **web:** Switch Pagination component to v3 design tokens [#DS-1450](https://github.com/alma-oss/spirit-design-system/issues/DS-1450) ([d23d984](https://github.com/alma-oss/spirit-design-system/commit/d23d984))
- **web:** Switch PartnerLogo component to v3 design tokens [#DS-1450](https://github.com/alma-oss/spirit-design-system/issues/DS-1450) ([098acd4](https://github.com/alma-oss/spirit-design-system/commit/098acd4))
- **web:** Switch Radio component to v3 design tokens [#DS-1447](https://github.com/alma-oss/spirit-design-system/issues/DS-1447) ([b7131be](https://github.com/alma-oss/spirit-design-system/commit/b7131be))
- **web:** Switch ScrollView component to v3 design tokens [#DS-1451](https://github.com/alma-oss/spirit-design-system/issues/DS-1451) ([9b8cfef](https://github.com/alma-oss/spirit-design-system/commit/9b8cfef))
- **web:** Switch Select component to v3 design tokens [#DS-1447](https://github.com/alma-oss/spirit-design-system/issues/DS-1447) ([347ebc1](https://github.com/alma-oss/spirit-design-system/commit/347ebc1))
- **web:** Switch Slider component to v3 design tokens [#DS-1449](https://github.com/alma-oss/spirit-design-system/issues/DS-1449) ([c0b284d](https://github.com/alma-oss/spirit-design-system/commit/c0b284d))
- **web:** Switch Tabs to v3 design tokens [#DS-1444](https://github.com/alma-oss/spirit-design-system/issues/DS-1444) ([9b4bdb9](https://github.com/alma-oss/spirit-design-system/commit/9b4bdb9))
- **web:** Switch Tag component to v3 design tokens [#DS-1445](https://github.com/alma-oss/spirit-design-system/issues/DS-1445) ([039bf73](https://github.com/alma-oss/spirit-design-system/commit/039bf73))
- **web:** Switch TextArea component to v3 design tokens [#DS-1447](https://github.com/alma-oss/spirit-design-system/issues/DS-1447) ([5e29977](https://github.com/alma-oss/spirit-design-system/commit/5e29977))
- **web:** Switch Toggle component to v3 design tokens [#DS-1449](https://github.com/alma-oss/spirit-design-system/issues/DS-1449) ([d9a4123](https://github.com/alma-oss/spirit-design-system/commit/d9a4123))
- **web:** Switch Tooltip component to v3 design tokens [#DS-1451](https://github.com/alma-oss/spirit-design-system/issues/DS-1451) ([e8b8877](https://github.com/alma-oss/spirit-design-system/commit/e8b8877))

### Styles

- **web:** Fix selector order and undefined check in Toast component ([5ff547c](https://github.com/alma-oss/spirit-design-system/commit/5ff547c))

### Tests

- Temporarily disable all visual tests and SCSS loading ([080683f](https://github.com/alma-oss/spirit-design-system/commit/080683f))
- **web:** Allow SASS Unit tests to run again ([087e6d0](https://github.com/alma-oss/spirit-design-system/commit/087e6d0))

<a name="2.5.2"></a>

## [2.5.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@2.5.1...@lmc-eu/spirit-web@2.5.2) (2024-11-22)

### Dependencies

- Update all non-major dependencies ([188c30d](https://github.com/alma-oss/spirit-design-system/commit/188c30d))
- Update all non-major dependencies ([da33775](https://github.com/alma-oss/spirit-design-system/commit/da33775))
- **web, web-react, web-twig:** Implement sass-embedded library ([07df504](https://github.com/alma-oss/spirit-design-system/commit/07df504))

### Documentation

- **repo:** Fix typo in contribution guidelines ([efe71c9](https://github.com/alma-oss/spirit-design-system/commit/efe71c9))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="2.5.1"></a>

## [2.5.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@2.5.0...@lmc-eu/spirit-web@2.5.1) (2024-10-17)

### Chores

- **web:** Use `outDir` to corectly setup output directory ([2182419](https://github.com/alma-oss/spirit-design-system/commit/2182419))

### Dependencies

- Update all non-major dependencies ([949b633](https://github.com/alma-oss/spirit-design-system/commit/949b633))
- Update dependency @rollup/plugin-typescript to v12 ([fb46f50](https://github.com/alma-oss/spirit-design-system/commit/fb46f50))
- **web, web-react:** Move `@rollup/plugin-replace` to workspaces ([9bafc0c](https://github.com/alma-oss/spirit-design-system/commit/9bafc0c))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="2.5.0"></a>

# [2.5.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@2.4.0...@lmc-eu/spirit-web@2.5.0) (2024-10-14)

### Bug Fixes

- **web:** Use `alt` and `<title>` in `UNSTABLE_PartnerLogo` and `UNSTABLE_ProductLogo` ([8a0f0cc](https://github.com/alma-oss/spirit-design-system/commit/8a0f0cc))

### Dependencies

- Pin dependencies ([8570d79](https://github.com/alma-oss/spirit-design-system/commit/8570d79))
- **repo:** Add missing required dependencies by other packages ([2ae9e26](https://github.com/alma-oss/spirit-design-system/commit/2ae9e26))
- **repo:** Switch from deprecated rollup-plugin-terser to @rollup/plugin-terser ([2050811](https://github.com/alma-oss/spirit-design-system/commit/2050811))
- Update all non-major dependencies ([97f71bd](https://github.com/alma-oss/spirit-design-system/commit/97f71bd))

### Features

- **web:** Introduce `Footer` composition [#DS-1419](https://github.com/alma-oss/spirit-design-system/issues/DS-1419) ([b04f824](https://github.com/alma-oss/spirit-design-system/commit/b04f824))
- **web:** Update demo for footer component ([c9d35e3](https://github.com/alma-oss/spirit-design-system/commit/c9d35e3))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="2.4.0"></a>

# [2.4.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@2.3.0...@lmc-eu/spirit-web@2.4.0) (2024-09-09)

### Bug Fixes

- **web:** Remove change of `AccordionHeader` background on non-hover devices ([c55256f](https://github.com/alma-oss/spirit-design-system/commit/c55256f))

### Dependencies

- Pin dependency @types/eslint to 9.6.0 ([0198202](https://github.com/alma-oss/spirit-design-system/commit/0198202))
- Update all non-major dependencies ([ec96d80](https://github.com/alma-oss/spirit-design-system/commit/ec96d80))
- Update all non-major dependencies ([bca6b32](https://github.com/alma-oss/spirit-design-system/commit/bca6b32))
- Update dependency stylelint to v16 ([e3b7ae6](https://github.com/alma-oss/spirit-design-system/commit/e3b7ae6))

### Features

- **web:** Add `spacing` property to `Grid` [#DS-1388](https://github.com/alma-oss/spirit-design-system/issues/DS-1388) ([c088cd0](https://github.com/alma-oss/spirit-design-system/commit/c088cd0))
- **web:** Add alignmentX and alignmentY classes to Grid component [#DS-1414](https://github.com/alma-oss/spirit-design-system/issues/DS-1414) ([e5d834c](https://github.com/alma-oss/spirit-design-system/commit/e5d834c))
- **web:** Add responsive variants to breakout-container helper [#DS-1386](https://github.com/alma-oss/spirit-design-system/issues/DS-1386) ([cc622c3](https://github.com/alma-oss/spirit-design-system/commit/cc622c3))
- **web:** Add spacing property to Tabs component [#DS-1315](https://github.com/alma-oss/spirit-design-system/issues/DS-1315) ([c5018a5](https://github.com/alma-oss/spirit-design-system/commit/c5018a5))
- **web:** Introduce `Flex` layout component [#DS-1415](https://github.com/alma-oss/spirit-design-system/issues/DS-1415) ([1e0571b](https://github.com/alma-oss/spirit-design-system/commit/1e0571b))
- **web:** Introduce new class to remove link underlining ([185c8b1](https://github.com/alma-oss/spirit-design-system/commit/185c8b1))

### Styles

- **web:** Apply markdonw linting rules ([07aafa1](https://github.com/alma-oss/spirit-design-system/commit/07aafa1))
- **web:** Apply stylistic rules ([2cd0f17](https://github.com/alma-oss/spirit-design-system/commit/2cd0f17))

### Tests

- **web:** Update SCSS link generator tests with new token values ([2cc2b49](https://github.com/alma-oss/spirit-design-system/commit/2cc2b49))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="2.3.0"></a>

# [2.3.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@2.2.0...@lmc-eu/spirit-web@2.3.0) (2024-07-24)

### Bug Fixes

- **web,web-react:** Ensure `Slider` renders correctly with non-zero `min` values ([ebd606c](https://github.com/alma-oss/spirit-design-system/commit/ebd606c))
- **web:** Use UNSTABLE_Section instead of docs-Section ([4b1532c](https://github.com/alma-oss/spirit-design-system/commit/4b1532c))

### Code Refactoring

- **demo:** Switch from `docs-Section` to `UNSTABLE_Section` component ([44cfab9](https://github.com/alma-oss/spirit-design-system/commit/44cfab9))

### Documentation

- Change relative path to absolute path in md [#DS-1364](https://github.com/alma-oss/spirit-design-system/issues/DS-1364) ([ebd2b3f](https://github.com/alma-oss/spirit-design-system/commit/ebd2b3f))

### Features

- **web-react:** Introduce UNSTABLE_PartnerLogo component [#DS-1356](https://github.com/alma-oss/spirit-design-system/issues/DS-1356) ([79f55b4](https://github.com/alma-oss/spirit-design-system/commit/79f55b4))
- **web:** Introduce Divider component [#DS-1391](https://github.com/alma-oss/spirit-design-system/issues/DS-1391) ([028998b](https://github.com/alma-oss/spirit-design-system/commit/028998b))
- **web:** Introduce UNSTABLE Toggle component [#DS-1345](https://github.com/alma-oss/spirit-design-system/issues/DS-1345) ([100ad5e](https://github.com/alma-oss/spirit-design-system/commit/100ad5e))
- **web:** Introduce UNSTABLE_PartnerLogo component [#DS-1356](https://github.com/alma-oss/spirit-design-system/issues/DS-1356) ([96f5595](https://github.com/alma-oss/spirit-design-system/commit/96f5595))
- **web:** Introduce UNSTABLE_ProductLogo component [#DS-1350](https://github.com/alma-oss/spirit-design-system/issues/DS-1350) ([e7eed31](https://github.com/alma-oss/spirit-design-system/commit/e7eed31))
- **web:** Introduce UNSTABLE_Section component ([1dd8a6f](https://github.com/alma-oss/spirit-design-system/commit/1dd8a6f))
- **web:** ModalHeader hide close button prop DS-1063 ([ebb878c](https://github.com/alma-oss/spirit-design-system/commit/ebb878c))

### Tests

- **e2e:** Create test for opened Modal components ([305b252](https://github.com/alma-oss/spirit-design-system/commit/305b252))
- **web-react:** Fix & Enable Tooltip visual tests ([26c38bd](https://github.com/alma-oss/spirit-design-system/commit/26c38bd))
- **web:** Fix & Enable Tooltip visual tests ([6e9b711](https://github.com/alma-oss/spirit-design-system/commit/6e9b711))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="2.2.0"></a>

# [2.2.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@2.1.0...@lmc-eu/spirit-web@2.2.0) (2024-06-26)

### Bug Fixes

- **web:** Id of Checkbox component indeterminate demo ([84ec8e8](https://github.com/alma-oss/spirit-design-system/commit/84ec8e8))

### Chores

- **web:** Use sharable Stylelint configuration ([7cb66fd](https://github.com/alma-oss/spirit-design-system/commit/7cb66fd))

### Code Refactoring

- **web-react:** Change ID naming to kebab-case ([5d601af](https://github.com/alma-oss/spirit-design-system/commit/5d601af))
- **web-twig:** Update UNSTABLE_EmptyState according to design [#DS-1311](https://github.com/alma-oss/spirit-design-system/issues/DS-1311) ([09aa447](https://github.com/alma-oss/spirit-design-system/commit/09aa447))
- **web:** Change ID naming to kebab-case ([1a07fa4](https://github.com/alma-oss/spirit-design-system/commit/1a07fa4))
- **web:** Update UNSTABLE_EmptyState according to design [#DS-1311](https://github.com/alma-oss/spirit-design-system/issues/DS-1311) ([8773c2c](https://github.com/alma-oss/spirit-design-system/commit/8773c2c))

### Dependencies

- Update all non-major dependencies ([7876fb8](https://github.com/alma-oss/spirit-design-system/commit/7876fb8))
- Update all non-major dependencies ([2ece372](https://github.com/alma-oss/spirit-design-system/commit/2ece372))
- Update dependency postcss-cli to v11 ([345dd33](https://github.com/alma-oss/spirit-design-system/commit/345dd33))
- Update dependency rollup to v4 ([c611d09](https://github.com/alma-oss/spirit-design-system/commit/c611d09))
- Update dependency sass-true to v8 ([62b8481](https://github.com/alma-oss/spirit-design-system/commit/62b8481))

### Documentation

- **web, web-react:** Emphasize the UNSTABLE component warning ([3c0f2e1](https://github.com/alma-oss/spirit-design-system/commit/3c0f2e1))
- **web:** Add documentation and demo for ActionLayout component [#DS-1310](https://github.com/alma-oss/spirit-design-system/issues/DS-1310) ([538dfb9](https://github.com/alma-oss/spirit-design-system/commit/538dfb9))
- **web:** Add documentation and demo for EmptyState component [#DS-1310](https://github.com/alma-oss/spirit-design-system/issues/DS-1310) ([4d9962e](https://github.com/alma-oss/spirit-design-system/commit/4d9962e))
- **web:** Improve Divider Readme [#DS-1304](https://github.com/alma-oss/spirit-design-system/issues/DS-1304) ([171eadc](https://github.com/alma-oss/spirit-design-system/commit/171eadc))
- **web:** Link feature flags documentation to the web package readme ([c7fbbbd](https://github.com/alma-oss/spirit-design-system/commit/c7fbbbd))

### Features

- **web-react:** Introduce UNSTABLE_Avatar component [#DS-1324](https://github.com/alma-oss/spirit-design-system/issues/DS-1324) ([d36d9fa](https://github.com/alma-oss/spirit-design-system/commit/d36d9fa))
- **web:** Adjust the `UNSTABLE_Slider` component according to the design [#DS-1330](https://github.com/alma-oss/spirit-design-system/issues/DS-1330) ([187e0e5](https://github.com/alma-oss/spirit-design-system/commit/187e0e5))
- **web:** Introduce ActionLayout component [#DS-1311](https://github.com/alma-oss/spirit-design-system/issues/DS-1311) ([a87be23](https://github.com/alma-oss/spirit-design-system/commit/a87be23))
- **web:** Introduce UNSTABLE_Avatar component [#DS-1323](https://github.com/alma-oss/spirit-design-system/issues/DS-1323) ([2e82388](https://github.com/alma-oss/spirit-design-system/commit/2e82388))
- **web:** Introduce unstable_EmptyState component [#DS-1308](https://github.com/alma-oss/spirit-design-system/issues/DS-1308) ([e82f73d](https://github.com/alma-oss/spirit-design-system/commit/e82f73d))
- **web:** Introduce UNSTABLE_Slider component [#DS-1321](https://github.com/alma-oss/spirit-design-system/issues/DS-1321) ([273123d](https://github.com/alma-oss/spirit-design-system/commit/273123d))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="2.1.0"></a>

# [2.1.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@2.0.0...@lmc-eu/spirit-web@2.1.0) (2024-06-12)

### Features

- **web:** Introduce UNSTABLE_Divider component [#DS-1302](https://github.com/alma-oss/spirit-design-system/issues/DS-1302) ([635fb5d](https://github.com/alma-oss/spirit-design-system/commit/635fb5d))

### Styles

- **repo:** Replace unicode "heavy check mark" with "check mark" ([32f2d76](https://github.com/alma-oss/spirit-design-system/commit/32f2d76))
- **web:** Apply import sorting ESLint rule [#DS-1101](https://github.com/alma-oss/spirit-design-system/issues/DS-1101) ([1aaac3a](https://github.com/alma-oss/spirit-design-system/commit/1aaac3a))
- **web:** Reformat codebase using Prettier v3 ([5f2d6e4](https://github.com/alma-oss/spirit-design-system/commit/5f2d6e4))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="2.0.0"></a>

# [2.0.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.15.0...@lmc-eu/spirit-web@2.0.0) (2024-06-10)

### BREAKING CHANGES

- **repo:** Drop support for Node.js v16 ([08788be](https://github.com/alma-oss/spirit-design-system/commit/08788be)), closes [#DS-466](https://github.com/alma-oss/spirit-design-system/issues/DS-466)
- **web-twig:** Tooltip plugin support only TooltipFloatingUI ([215dd2c](https://github.com/alma-oss/spirit-design-system/commit/215dd2c))
- **web:** Add component prefix to CSS variables [#DS-1105](https://github.com/alma-oss/spirit-design-system/issues/DS-1105) ([f1b8d32](https://github.com/alma-oss/spirit-design-system/commit/f1b8d32))
- **web:** Enhance custom height and max height options of `ModalDialog` [#DS-1134](https://github.com/alma-oss/spirit-design-system/issues/DS-1134) ([b9f819a](https://github.com/alma-oss/spirit-design-system/commit/b9f819a))
- **web:** Enhance the Dropdown shadow and remove its feature flag [#DS-1067](https://github.com/alma-oss/spirit-design-system/issues/DS-1067) ([cf740bb](https://github.com/alma-oss/spirit-design-system/commit/cf740bb))
- **web:** Pagination Item has the same minimal width as Button [#DS-1030](https://github.com/alma-oss/spirit-design-system/issues/DS-1030) ([abad96f](https://github.com/alma-oss/spirit-design-system/commit/abad96f))
- **web:** Remove `HeaderDesktopActions` slots in favor of `isAtEnd` modifier [#DS-1059](https://github.com/alma-oss/spirit-design-system/issues/DS-1059) ([55e1b19](https://github.com/alma-oss/spirit-design-system/commit/55e1b19))
- **web:** Remove Dropdown and Tooltip non-flow-relative placements [#DS-1138](https://github.com/alma-oss/spirit-design-system/issues/DS-1138) ([8963279](https://github.com/alma-oss/spirit-design-system/commit/8963279))
- **web:** Remove Dropdown combined placement classes [#DS-1139](https://github.com/alma-oss/spirit-design-system/issues/DS-1139) ([17a5884](https://github.com/alma-oss/spirit-design-system/commit/17a5884))
- **web:** Remove feature class for bordered Alert [#DS-1230](https://github.com/alma-oss/spirit-design-system/issues/DS-1230) ([25e4ea8](https://github.com/alma-oss/spirit-design-system/commit/25e4ea8))
- **web:** Remove feature flag for controlled placement of `Tooltip` [#DS-1182](https://github.com/alma-oss/spirit-design-system/issues/DS-1182) ([ae651d8](https://github.com/alma-oss/spirit-design-system/commit/ae651d8))
- **web:** Remove feature flag for the uniform `Modal` variant [#DS-1181](https://github.com/alma-oss/spirit-design-system/issues/DS-1181) ([1788306](https://github.com/alma-oss/spirit-design-system/commit/1788306))
- **web:** Remove GridSpan component [#DS-1244](https://github.com/alma-oss/spirit-design-system/issues/DS-1244) ([dd8bf34](https://github.com/alma-oss/spirit-design-system/commit/dd8bf34))
- **web:** Remove placement classes [#DS-1183](https://github.com/alma-oss/spirit-design-system/issues/DS-1183) ([12a965f](https://github.com/alma-oss/spirit-design-system/commit/12a965f))
- **web:** Rename Dropdown classes [#DS-1248](https://github.com/alma-oss/spirit-design-system/issues/DS-1248) ([56dbbe8](https://github.com/alma-oss/spirit-design-system/commit/56dbbe8))
- **web:** Tooltip className changes [#DS-1267](https://github.com/alma-oss/spirit-design-system/issues/DS-1267) ([e0b5c2c](https://github.com/alma-oss/spirit-design-system/commit/e0b5c2c))
- **web:** Tooltip plugin support only TooltipFloatingUI ([79e798d](https://github.com/alma-oss/spirit-design-system/commit/79e798d))
- **web:** Turn off scrolling inside `ModalDialog` by default [#DS-1184](https://github.com/alma-oss/spirit-design-system/issues/DS-1184) ([2a93f40](https://github.com/alma-oss/spirit-design-system/commit/2a93f40))

### Bug Fixes

- **web:** Change max width for dismissible tooltip ([abb0421](https://github.com/alma-oss/spirit-design-system/commit/abb0421))

### Code Refactoring

- **web:** Improve `Tooltip` CSS since the position is only controlled by Floating UI [#DS-1267](https://github.com/alma-oss/spirit-design-system/issues/DS-1267) ([f2aab61](https://github.com/alma-oss/spirit-design-system/commit/f2aab61))
- **web:** Refactor placement transformation to allow input of logical placements ([8719647](https://github.com/alma-oss/spirit-design-system/commit/8719647))

### Documentation

- **repo:** Introduce new Migration Guide structure and prepare WIP guides for new versions [#DS-1218](https://github.com/alma-oss/spirit-design-system/issues/DS-1218) ([63ab3f1](https://github.com/alma-oss/spirit-design-system/commit/63ab3f1))
- **web:** Improve ModalDialog expandedOnMobile documentation [#DS-1201](https://github.com/alma-oss/spirit-design-system/issues/DS-1201) ([f860dcd](https://github.com/alma-oss/spirit-design-system/commit/f860dcd))
- **web:** The alert role has been removed for Alert component [#DS-1175](https://github.com/alma-oss/spirit-design-system/issues/DS-1175) ([55ed7db](https://github.com/alma-oss/spirit-design-system/commit/55ed7db))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.15.0"></a>

# [1.15.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.14.0...@lmc-eu/spirit-web@1.15.0) (2024-06-03)

### Bug Fixes

- **web:** FileUploader `isRequired` prop only marks label ([76ccd52](https://github.com/alma-oss/spirit-design-system/commit/76ccd52))

### Dependencies

- Update all non-major dependencies ([d0625a8](https://github.com/alma-oss/spirit-design-system/commit/d0625a8))

### Features

- **web-react:** Add autoclose feature to Toast component ([ef7b36c](https://github.com/alma-oss/spirit-design-system/commit/ef7b36c))
- **web-react:** Add Message and Link for ToastBar [#DS-1213](https://github.com/alma-oss/spirit-design-system/issues/DS-1213) ([e60fabb](https://github.com/alma-oss/spirit-design-system/commit/e60fabb))
- **web-twig:** Add Message and Link for ToastBar [#DS-1213](https://github.com/alma-oss/spirit-design-system/issues/DS-1213) ([d0f9663](https://github.com/alma-oss/spirit-design-system/commit/d0f9663))
- **web:** Add autoclose feature to Toast component ([d33c5a8](https://github.com/alma-oss/spirit-design-system/commit/d33c5a8))
- **web:** Add Message and Link for ToastBar [#DS-1213](https://github.com/alma-oss/spirit-design-system/issues/DS-1213) ([0a497a6](https://github.com/alma-oss/spirit-design-system/commit/0a497a6))

### Tests

- **web:** Remove unnecessary stylelint disable and rename sass-true module ([17013fd](https://github.com/alma-oss/spirit-design-system/commit/17013fd))
- **web:** Use jest-config-spirit common preset ([5d29885](https://github.com/alma-oss/spirit-design-system/commit/5d29885))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.14.0"></a>

# [1.14.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.13.1...@lmc-eu/spirit-web@1.14.0) (2024-05-20)

### Code Refactoring

- **web:** Use configurable base layout for demo ([7b92d18](https://github.com/alma-oss/spirit-design-system/commit/7b92d18))
- **web:** Use configurable header template for demo ([300c9b8](https://github.com/alma-oss/spirit-design-system/commit/300c9b8))
- **web:** Use configurable plain layout for demo ([af454ca](https://github.com/alma-oss/spirit-design-system/commit/af454ca))
- **web:** Use default layout of demo app ([12facaf](https://github.com/alma-oss/spirit-design-system/commit/12facaf))
- **web:** Use new partials structure for demo ([ae78a17](https://github.com/alma-oss/spirit-design-system/commit/ae78a17))
- **web:** Use tabs from demo layout partials ([0af263e](https://github.com/alma-oss/spirit-design-system/commit/0af263e))

### Dependencies

- Update all non-major dependencies ([7b34614](https://github.com/alma-oss/spirit-design-system/commit/7b34614))

### Features

- **web:** Introduce bulk `Toast` queue clearing [#DS-1222](https://github.com/alma-oss/spirit-design-system/issues/DS-1222) ([d54b6ea](https://github.com/alma-oss/spirit-design-system/commit/d54b6ea))
- **web:** Introduce stacking of the `Toast` queue ([d331d79](https://github.com/alma-oss/spirit-design-system/commit/d331d79))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.13.1"></a>

## [1.13.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.13.0...@lmc-eu/spirit-web@1.13.1) (2024-04-24)

### Bug Fixes

- **web:** `Dropdown` can now be placed inside a non-scrollable `Modal` [#DS-939](https://github.com/alma-oss/spirit-design-system/issues/DS-939) ([641f5a4](https://github.com/alma-oss/spirit-design-system/commit/641f5a4))
- **web:** Use correct overflow CSS variable in ModalDialog [#DS-939](https://github.com/alma-oss/spirit-design-system/issues/DS-939) ([2788887](https://github.com/alma-oss/spirit-design-system/commit/2788887))

### Chores

- **repo:** Add missing jest dependency ([f313886](https://github.com/alma-oss/spirit-design-system/commit/f313886))
- **repo:** Fix Nx settings by running `nx repair` ([4f0bc02](https://github.com/alma-oss/spirit-design-system/commit/4f0bc02))
- **repo:** Migrate to Yarn Modern ([f20e36a](https://github.com/alma-oss/spirit-design-system/commit/f20e36a)), closes [#264](https://github.com/alma-oss/spirit-design-system/issues/264)

### Code Refactoring

- **ci:** Yarn no longer supports `pre*` and `post*` scripts ([44b8f1c](https://github.com/alma-oss/spirit-design-system/commit/44b8f1c))

### Dependencies

- Pin dependencies ([91f46eb](https://github.com/alma-oss/spirit-design-system/commit/91f46eb))
- Update all non-major dependencies ([1a4adb6](https://github.com/alma-oss/spirit-design-system/commit/1a4adb6))
- Update all non-major dependencies ([10774a2](https://github.com/alma-oss/spirit-design-system/commit/10774a2))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.13.0"></a>

# [1.13.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.12.0...@lmc-eu/spirit-web@1.13.0) (2024-04-11)

### Chores

- **ci:** Remove deploy to GitHub pages in favor of the Netlify app ([b3558c0](https://github.com/alma-oss/spirit-design-system/commit/b3558c0))
- **web:** Customize demos for Docs app ([3ddeef9](https://github.com/alma-oss/spirit-design-system/commit/3ddeef9))
- **web:** Remove configuration for the demo app ([bd8183d](https://github.com/alma-oss/spirit-design-system/commit/bd8183d))

### Dependencies

- Update all non-major dependencies ([b971d44](https://github.com/alma-oss/spirit-design-system/commit/b971d44))

### Documentation

- **repo:** Deploy Docs app to Netlify ([23d0455](https://github.com/alma-oss/spirit-design-system/commit/23d0455))
- **repo:** How to setup and start this project ([b6ec3a7](https://github.com/alma-oss/spirit-design-system/commit/b6ec3a7))
- **repo:** Rebrand to Alma Career ([4a9a28b](https://github.com/alma-oss/spirit-design-system/commit/4a9a28b))
- **web:** List Deprecations in the web package [#DS-1043](https://github.com/alma-oss/spirit-design-system/issues/DS-1043) ([3b9499d](https://github.com/alma-oss/spirit-design-system/commit/3b9499d))

### Features

- **web-twig:** Introduce the `Toast` component [#DS-1115](https://github.com/alma-oss/spirit-design-system/issues/DS-1115) ([ee9789d](https://github.com/alma-oss/spirit-design-system/commit/ee9789d))
- **web:** Deprecate Grid Span in favor of Grid Item [#DS-1041](https://github.com/alma-oss/spirit-design-system/issues/DS-1041) ([6b2ebe0](https://github.com/alma-oss/spirit-design-system/commit/6b2ebe0))
- **web:** Introduce `Toast` JavaScript plugin [#DS-1115](https://github.com/alma-oss/spirit-design-system/issues/DS-1115) ([1ab3f7f](https://github.com/alma-oss/spirit-design-system/commit/1ab3f7f))
- **web:** Print all design tokens as CSS root variables [#DS-1200](https://github.com/alma-oss/spirit-design-system/issues/DS-1200) ([b0a7ee7](https://github.com/alma-oss/spirit-design-system/commit/b0a7ee7))

### Tests

- **web:** Add tests for Toast component ([2d63d05](https://github.com/alma-oss/spirit-design-system/commit/2d63d05))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.12.0"></a>

# [1.12.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.11.0...@lmc-eu/spirit-web@1.12.0) (2024-03-11)

### Bug Fixes

- **web:** Dropdown autoclose option should be strictly checked ([b8966a4](https://github.com/alma-oss/spirit-design-system/commit/b8966a4)), closes [#DS-1157](https://github.com/alma-oss/spirit-design-system/issues/DS-1157)

### Documentation

- **web:** Do not list components that don't have index.html on Demo homepage [#DS-1185](https://github.com/alma-oss/spirit-design-system/issues/DS-1185) ([7162a16](https://github.com/alma-oss/spirit-design-system/commit/7162a16))
- **web:** Dropdown demo with disabled autoclose should be disabled ([0bd9836](https://github.com/alma-oss/spirit-design-system/commit/0bd9836)), closes [#DS-1157](https://github.com/alma-oss/spirit-design-system/issues/DS-1157)
- **web:** Use danger icon for danger color in Alert and Toast ([3324d6b](https://github.com/alma-oss/spirit-design-system/commit/3324d6b))

### Features

- **web:** Add Bordered Alert Feature Flag and showcase it in Demo ([b5ff0f5](https://github.com/alma-oss/spirit-design-system/commit/b5ff0f5)), closes [#DS-1156](https://github.com/alma-oss/spirit-design-system/issues/DS-1156)
- **web:** Introduce the `Toast` component [#DS-1112](https://github.com/alma-oss/spirit-design-system/issues/DS-1112) ([07742b8](https://github.com/alma-oss/spirit-design-system/commit/07742b8))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.11.0"></a>

# [1.11.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.10.0...@lmc-eu/spirit-web@1.11.0) (2024-02-20)

### Chores

- **web:** Set `sass` as optional peer dependency ([a680690](https://github.com/alma-oss/spirit-design-system/commit/a680690)), closes [#DS-1162](https://github.com/alma-oss/spirit-design-system/issues/DS-1162)

### Documentation

- **web, web-react, web-twig:** Fix the `aria-controls` ID references in examples ([2a7c1aa](https://github.com/alma-oss/spirit-design-system/commit/2a7c1aa))
- **web:** Add demo with Tooltip on Icon element ([fae7fde](https://github.com/alma-oss/spirit-design-system/commit/fae7fde))
- **web:** Fix Sass implementation notes ([24054e1](https://github.com/alma-oss/spirit-design-system/commit/24054e1))

### Features

- **web:** Deprecate Dropdown non flow and modifier placement DS-1132 ([28ef059](https://github.com/alma-oss/spirit-design-system/commit/28ef059))
- **web:** Tooltip hover ([dfd1dd1](https://github.com/alma-oss/spirit-design-system/commit/dfd1dd1))
- **web:** Unify naming in SCSS, use padding or gap [#DS-782](https://github.com/alma-oss/spirit-design-system/issues/DS-782) ([eab44eb](https://github.com/alma-oss/spirit-design-system/commit/eab44eb))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.10.0"></a>

# [1.10.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.9.0...@lmc-eu/spirit-web@1.10.0) (2024-02-07)

### Code Refactoring

- **web:** Change `Modal` positioning from fixed position to margins ([26a8289](https://github.com/alma-oss/spirit-design-system/commit/26a8289))

### Features

- **web:** Introduce option to disable scrolling inside `Modal` [#DS-732](https://github.com/alma-oss/spirit-design-system/issues/DS-732) ([e3c385a](https://github.com/alma-oss/spirit-design-system/commit/e3c385a))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.9.0"></a>

# [1.9.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.8.0...@lmc-eu/spirit-web@1.9.0) (2024-01-30)

### Bug Fixes

- **web:** Check if controlled placement on Tooltip is also undefined ([049ebf7](https://github.com/alma-oss/spirit-design-system/commit/049ebf7))

### Chores

- **web,web-react:** Hide Vite HMR overlay ([66bb64a](https://github.com/alma-oss/spirit-design-system/commit/66bb64a))
- **web,web-twig,web-react:** Unify demo differences in components [#DS-660](https://github.com/alma-oss/spirit-design-system/issues/DS-660) ([db7426e](https://github.com/alma-oss/spirit-design-system/commit/db7426e))

### Dependencies

- **web:** Adding peer FloatingUI dependency to web package.json ([6484314](https://github.com/alma-oss/spirit-design-system/commit/6484314))

### Documentation

- **web, web-twig, web-react:** Clarify that `Modal` can be stacked, but not nested in the DOM ([16f3b70](https://github.com/alma-oss/spirit-design-system/commit/16f3b70))

### Features

- **demo,web,web-react,form-validations:** Set font-display to block in google fonts load ([258d9e9](https://github.com/alma-oss/spirit-design-system/commit/258d9e9))
- **web-react:** Introduce vertical alignment options for `Modal` [#DS-940](https://github.com/alma-oss/spirit-design-system/issues/DS-940) ([67e2594](https://github.com/alma-oss/spirit-design-system/commit/67e2594))
- **web:** Add FloatingUI support to Tooltip components ([40887b2](https://github.com/alma-oss/spirit-design-system/commit/40887b2))
- **web:** Introduce vertical alignment options for `Modal` [#DS-940](https://github.com/alma-oss/spirit-design-system/issues/DS-940) ([966f44e](https://github.com/alma-oss/spirit-design-system/commit/966f44e))
- **web:** New CSS variable for Tooltip maxWidth ([1db03e9](https://github.com/alma-oss/spirit-design-system/commit/1db03e9))

### Tests

- **web:** Adding test for tooltip config attribute ([274bab6](https://github.com/alma-oss/spirit-design-system/commit/274bab6))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.8.0"></a>

# [1.8.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.7.0...@lmc-eu/spirit-web@1.8.0) (2024-01-17)

### Features

- **web-react:** Introduce optional uniform appearance of `Modal` [#DS-1091](https://github.com/alma-oss/spirit-design-system/issues/DS-1091) ([531a9d9](https://github.com/alma-oss/spirit-design-system/commit/531a9d9))

### Reverts

- **web:** Move `common` files back to the package ([08eb968](https://github.com/alma-oss/spirit-design-system/commit/08eb968))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.7.0"></a>

# [1.7.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.6.0...@lmc-eu/spirit-web@1.7.0) (2024-01-12)

### Bug Fixes

- **web:** Remove `will-change` from `Modal` to prevent high memory consumption ([a907e23](https://github.com/alma-oss/spirit-design-system/commit/a907e23))
- **web:** Simplify scroll blocking used by `Modal` and `OffCanvas` to CSS-only solution [#DS-1124](https://github.com/alma-oss/spirit-design-system/issues/DS-1124) ([e9277ea](https://github.com/alma-oss/spirit-design-system/commit/e9277ea))

### Chores

- **web:** Build desing tokens only if they do not exists ([e3eee15](https://github.com/alma-oss/spirit-design-system/commit/e3eee15))
- **web:** Require `sass` from v1.57.0 above due to `string.split` ([cf65e20](https://github.com/alma-oss/spirit-design-system/commit/cf65e20))
- **web:** Use common local server configuration ([6846b69](https://github.com/alma-oss/spirit-design-system/commit/6846b69)), closes [#DS-1093](https://github.com/alma-oss/spirit-design-system/issues/DS-1093)

### Code Refactoring

- **web:** Use `warning` utility instead of `console.warn` ([bf4e899](https://github.com/alma-oss/spirit-design-system/commit/bf4e899))

### Dependencies

- Pin dependencies ([1906e75](https://github.com/alma-oss/spirit-design-system/commit/1906e75))
- Update all non-major dependencies ([67f8357](https://github.com/alma-oss/spirit-design-system/commit/67f8357))
- Update all non-major dependencies ([8acf2e7](https://github.com/alma-oss/spirit-design-system/commit/8acf2e7))
- Update all non-major dependencies ([04252f1](https://github.com/alma-oss/spirit-design-system/commit/04252f1))

### Documentation

- **web:** Record our convention for CSS and JS selectors to avoid confusion ([bfa569f](https://github.com/alma-oss/spirit-design-system/commit/bfa569f))
- **web:** Update Dropdown demo with Item usage [#DS-956](https://github.com/alma-oss/spirit-design-system/issues/DS-956) ([1209da8](https://github.com/alma-oss/spirit-design-system/commit/1209da8))
- **web:** Use dash instead of underscore for `id` and `name` attribute values in `Modal` docs ([cbe878b](https://github.com/alma-oss/spirit-design-system/commit/cbe878b))

### Features

- **web:** Extend Tooltip Floating UI example, deprecate CSS modifiers and side corners names ([02c3ddf](https://github.com/alma-oss/spirit-design-system/commit/02c3ddf)), closes [#DS-618](https://github.com/alma-oss/spirit-design-system/issues/DS-618)
- **web:** Introduce custom Stack spacing [#DS-1079](https://github.com/alma-oss/spirit-design-system/issues/DS-1079) ([72e58ec](https://github.com/alma-oss/spirit-design-system/commit/72e58ec))
- **web:** Introduce optional uniform appearance of `Modal` [#DS-1091](https://github.com/alma-oss/spirit-design-system/issues/DS-1091) ([8eefa26](https://github.com/alma-oss/spirit-design-system/commit/8eefa26))

### Styles

- **web:** Fix lint errors and warnings ([feeda8f](https://github.com/alma-oss/spirit-design-system/commit/feeda8f))

### Tests

- **repo:** Use common configuration for server endpoints ([a057101](https://github.com/alma-oss/spirit-design-system/commit/a057101)), closes [#DS-1093](https://github.com/alma-oss/spirit-design-system/issues/DS-1093)

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.6.0"></a>

# [1.6.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.5.1...@lmc-eu/spirit-web@1.6.0) (2023-12-05)

### Bug Fixes

- **web:** FileUploader error message changed to be same across all ([0ee008b](https://github.com/alma-oss/spirit-design-system/commit/0ee008b))
- **web:** Make Item, Checkbox Item and Radio Item full width ([3bf097c](https://github.com/alma-oss/spirit-design-system/commit/3bf097c))
- **web:** Refactor `Accordion` styles to fully support theming via design tokens [#DS-1074](https://github.com/alma-oss/spirit-design-system/issues/DS-1074) ([ac0fec6](https://github.com/alma-oss/spirit-design-system/commit/ac0fec6))

### Features

- **web:** Introduce Item component [#DS-1047](https://github.com/alma-oss/spirit-design-system/issues/DS-1047) ([684560d](https://github.com/alma-oss/spirit-design-system/commit/684560d))

### Tests

- **web:** Fixed test to expect updated error message ([1d0d80f](https://github.com/alma-oss/spirit-design-system/commit/1d0d80f))
- **web:** Introduce SASS unit tests ([7b88d4c](https://github.com/alma-oss/spirit-design-system/commit/7b88d4c))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.5.1"></a>

## [1.5.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.5.0...@lmc-eu/spirit-web@1.5.1) (2023-11-18)

Miscellaneous changes

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.5.0"></a>

# [1.5.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.4.0...@lmc-eu/spirit-web@1.5.0) (2023-11-15)

### Bug Fixes

- **web, web-twig:** FileUploader changed selectors in JS plugin ([967d5a4](https://github.com/alma-oss/spirit-design-system/commit/967d5a4))
- **web:** Disable text decoration changes for disabled links ([c01055a](https://github.com/alma-oss/spirit-design-system/commit/c01055a))

### Chores

- **ci:** Build packages before running tests ([e310181](https://github.com/alma-oss/spirit-design-system/commit/e310181))
- **web:** Build design tokens before building examples ([e4d9586](https://github.com/alma-oss/spirit-design-system/commit/e4d9586))
- **web:** Change design-tokens path in scripts ([d3e14a2](https://github.com/alma-oss/spirit-design-system/commit/d3e14a2))
- **web:** Do not deploy Offcanvas component as it is empty ([c18effd](https://github.com/alma-oss/spirit-design-system/commit/c18effd))

### Code Refactoring

- **web:** FileUploader imageObjectFit data attr changed to style ([0b21067](https://github.com/alma-oss/spirit-design-system/commit/0b21067))
- **web:** Offcanvas uses design token instead of hardcoded value ([f4ce7b0](https://github.com/alma-oss/spirit-design-system/commit/f4ce7b0)), closes [#DS-1012](https://github.com/alma-oss/spirit-design-system/issues/DS-1012)

### Dependencies

- Update all non-major dependencies ([828bc68](https://github.com/alma-oss/spirit-design-system/commit/828bc68))

### Documentation

- **web, web-twig, web-react:** Document ModalHeader and ModalFooter usage recommendations [#DS-1033](https://github.com/alma-oss/spirit-design-system/issues/DS-1033) ([403cc0b](https://github.com/alma-oss/spirit-design-system/commit/403cc0b))
- **web,web-twig,web-react:** Add interactive demo of `Dropdown` placements [#DS-1037](https://github.com/alma-oss/spirit-design-system/issues/DS-1037) ([deb054c](https://github.com/alma-oss/spirit-design-system/commit/deb054c))
- **web,web-twig,web-react:** Make use of new `GridItem` component in `Tooltip` placement examples ([81d9952](https://github.com/alma-oss/spirit-design-system/commit/81d9952))
- **web:** FileUploaderAttachment documentation update ([728f31b](https://github.com/alma-oss/spirit-design-system/commit/728f31b))
- **web:** Introduce Offcanvas readme and bind it to the Header ([16dff9a](https://github.com/alma-oss/spirit-design-system/commit/16dff9a)), closes [#DS-1012](https://github.com/alma-oss/spirit-design-system/issues/DS-1012)
- **web:** Put pure CSS examples of `Tooltip` in line so they are usable in more viewport sizes ([753867a](https://github.com/alma-oss/spirit-design-system/commit/753867a))
- **web:** Showcase placement valuse on Tooltip demo ([1aa8b5c](https://github.com/alma-oss/spirit-design-system/commit/1aa8b5c)), closes [#DS-923](https://github.com/alma-oss/spirit-design-system/issues/DS-923)

### Features

- **web:** Add breakpoint tokens to root CSS variables ([a16707e](https://github.com/alma-oss/spirit-design-system/commit/a16707e))
- **web:** Add Feature flag to enable enhanced Dropdown shadow [#DS-963](https://github.com/alma-oss/spirit-design-system/issues/DS-963) ([c59507b](https://github.com/alma-oss/spirit-design-system/commit/c59507b))
- **web:** All JS plugins can now load configuration ([0836854](https://github.com/alma-oss/spirit-design-system/commit/0836854))
- **web:** Allow combining links and buttons in `HeaderDesktopActions` ([14f8ee5](https://github.com/alma-oss/spirit-design-system/commit/14f8ee5))
- **web:** Enable `<button>` elements to be styled as links ([89809e8](https://github.com/alma-oss/spirit-design-system/commit/89809e8))
- **web:** Introduce Config class for loading configuration ([08916d9](https://github.com/alma-oss/spirit-design-system/commit/08916d9)), closes [#DS-1012](https://github.com/alma-oss/spirit-design-system/issues/DS-1012)
- **web:** Offcanvas plugin can load breakpoint option ([79108ab](https://github.com/alma-oss/spirit-design-system/commit/79108ab)), closes [#DS-1012](https://github.com/alma-oss/spirit-design-system/issues/DS-1012)

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.4.0"></a>

# [1.4.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.3.0...@lmc-eu/spirit-web@1.4.0) (2023-11-02)

### Bug Fixes

- **web:** Increase image quality of FileUploader image preview ([ccbd6c0](https://github.com/alma-oss/spirit-design-system/commit/ccbd6c0)), closes [#DS-1039](https://github.com/alma-oss/spirit-design-system/issues/DS-1039)
- **web:** Recalculate FileUploader image preview by crop values ([1d9ed7d](https://github.com/alma-oss/spirit-design-system/commit/1d9ed7d)), closes [#DS-1038](https://github.com/alma-oss/spirit-design-system/issues/DS-1038)

### Features

- **web:** Attachment image preview object fit [#DS-1005](https://github.com/alma-oss/spirit-design-system/issues/DS-1005) ([90ecd0e](https://github.com/alma-oss/spirit-design-system/commit/90ecd0e))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.3.0"></a>

# [1.3.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.2.2...@lmc-eu/spirit-web@1.3.0) (2023-10-25)

### Dependencies

- Update all non-major dependencies ([e7b6413](https://github.com/alma-oss/spirit-design-system/commit/e7b6413))
- Update all non-major dependencies ([f8e1a11](https://github.com/alma-oss/spirit-design-system/commit/f8e1a11))
- Update dependency @lmc-eu/browserslist-config to v2 ([29d7a59](https://github.com/alma-oss/spirit-design-system/commit/29d7a59))
- Update dependency @lmc-eu/stylelint-config to v7 ([ff26da7](https://github.com/alma-oss/spirit-design-system/commit/ff26da7))

### Documentation

- **web, web-react, web-twig:** Dealing with text truncate in Breadcrumb ([d15fd1b](https://github.com/alma-oss/spirit-design-system/commit/d15fd1b)), closes [#DS-960](https://github.com/alma-oss/spirit-design-system/issues/DS-960)
- **web:** Add CDN links for quick usage of the `spirit-web` package ([93577b2](https://github.com/alma-oss/spirit-design-system/commit/93577b2))
- **web:** Explain abbreviation in the Accessibility section ([73a80f2](https://github.com/alma-oss/spirit-design-system/commit/73a80f2))
- **web:** FileUploader - Support for crop image [#DS-954](https://github.com/alma-oss/spirit-design-system/issues/DS-954) ([0cb30d5](https://github.com/alma-oss/spirit-design-system/commit/0cb30d5))
- **web:** Remove unexisting `Icon` class ([02bb9ff](https://github.com/alma-oss/spirit-design-system/commit/02bb9ff))
- **web:** Switch sides of the icon in Breadcrumbs ([9cfc538](https://github.com/alma-oss/spirit-design-system/commit/9cfc538))
- **web:** Unify component examples in demos [#DS-979](https://github.com/alma-oss/spirit-design-system/issues/DS-979) ([bba851d](https://github.com/alma-oss/spirit-design-system/commit/bba851d))

### Features

- **web-react:** Introduce Grid Item component [#DS-961](https://github.com/alma-oss/spirit-design-system/issues/DS-961) ([2cf07c9](https://github.com/alma-oss/spirit-design-system/commit/2cf07c9))
- **web:** Add disabled backdrop click option to Modal component ([ef1f268](https://github.com/alma-oss/spirit-design-system/commit/ef1f268))
- **web:** FileUploader - Support for crop image [#DS-954](https://github.com/alma-oss/spirit-design-system/issues/DS-954) ([3c94b1c](https://github.com/alma-oss/spirit-design-system/commit/3c94b1c))
- **web:** Introduce Grid Item component [#DS-961](https://github.com/alma-oss/spirit-design-system/issues/DS-961) ([23bce0f](https://github.com/alma-oss/spirit-design-system/commit/23bce0f))
- **web:** Introduce Placement dictionary and use it in `Dropdown` and `Tooltip` [#DS-923](https://github.com/alma-oss/spirit-design-system/issues/DS-923) ([3cd80e6](https://github.com/alma-oss/spirit-design-system/commit/3cd80e6))
- **web:** Showcase noninteractive breadcrumbs item [#DS-957](https://github.com/alma-oss/spirit-design-system/issues/DS-957) ([4af0774](https://github.com/alma-oss/spirit-design-system/commit/4af0774))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.2.2"></a>

## [1.2.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.2.1...@lmc-eu/spirit-web@1.2.2) (2023-09-26)

### Bug Fixes

- **web,web-twig:** Fix `Button` flickering during spinner animation in Firefox ([f3cfd93](https://github.com/alma-oss/spirit-design-system/commit/f3cfd93))
- **web:** Prevent Stack with inner dividers from removing vertical padding of outer items ([e32b945](https://github.com/alma-oss/spirit-design-system/commit/e32b945))

### Code Refactoring

- **web:** Use demo package css instead of own ([1db1d90](https://github.com/alma-oss/spirit-design-system/commit/1db1d90))

### Documentation

- **web-react:** Add Collapse demo [#DS-893](https://github.com/alma-oss/spirit-design-system/issues/DS-893) ([d3cd38c](https://github.com/alma-oss/spirit-design-system/commit/d3cd38c))
- **web, web-react, web-twig:** Unify `Modal` READMEs ([f126dca](https://github.com/alma-oss/spirit-design-system/commit/f126dca))
- **web:** Add Collapse demo [#DS-893](https://github.com/alma-oss/spirit-design-system/issues/DS-893) ([b73811e](https://github.com/alma-oss/spirit-design-system/commit/b73811e))
- **web:** Add Icons demo [#DS-900](https://github.com/alma-oss/spirit-design-system/issues/DS-900) ([e59b123](https://github.com/alma-oss/spirit-design-system/commit/e59b123))
- **web:** Add Link demo [#DS-901](https://github.com/alma-oss/spirit-design-system/issues/DS-901) ([108d295](https://github.com/alma-oss/spirit-design-system/commit/108d295))
- **web:** Add Modal demo [#DS-902](https://github.com/alma-oss/spirit-design-system/issues/DS-902) ([92a97f4](https://github.com/alma-oss/spirit-design-system/commit/92a97f4))
- **web:** Add Pagination demo DS-903 ([8db680a](https://github.com/alma-oss/spirit-design-system/commit/8db680a))
- **web:** Add Pill demo [#DS-904](https://github.com/alma-oss/spirit-design-system/issues/DS-904) ([b63bf9e](https://github.com/alma-oss/spirit-design-system/commit/b63bf9e))
- **web:** Add Radio demo [#DS-905](https://github.com/alma-oss/spirit-design-system/issues/DS-905) ([546c714](https://github.com/alma-oss/spirit-design-system/commit/546c714))
- **web:** Add ScrollView demo [#DS-906](https://github.com/alma-oss/spirit-design-system/issues/DS-906) ([38004cf](https://github.com/alma-oss/spirit-design-system/commit/38004cf))
- **web:** Add Spinner demo [#DS-907](https://github.com/alma-oss/spirit-design-system/issues/DS-907) ([4860146](https://github.com/alma-oss/spirit-design-system/commit/4860146))
- **web:** Add Stack demo [#DS-908](https://github.com/alma-oss/spirit-design-system/issues/DS-908) ([a2d8b85](https://github.com/alma-oss/spirit-design-system/commit/a2d8b85))
- **web:** Add Tabs demo [#DS-909](https://github.com/alma-oss/spirit-design-system/issues/DS-909) ([254afeb](https://github.com/alma-oss/spirit-design-system/commit/254afeb))
- **web:** Add Tag demo [#DS-911](https://github.com/alma-oss/spirit-design-system/issues/DS-911) ([e1debbf](https://github.com/alma-oss/spirit-design-system/commit/e1debbf))
- **web:** Add Text demo [#DS-911](https://github.com/alma-oss/spirit-design-system/issues/DS-911) ([01211cb](https://github.com/alma-oss/spirit-design-system/commit/01211cb))
- **web:** Add TextArea demo [#DS-912](https://github.com/alma-oss/spirit-design-system/issues/DS-912) ([17eb911](https://github.com/alma-oss/spirit-design-system/commit/17eb911))
- **web:** Add TextField demo [#DS-913](https://github.com/alma-oss/spirit-design-system/issues/DS-913) ([a34e914](https://github.com/alma-oss/spirit-design-system/commit/a34e914))
- **web:** Add Tooltip demo [#DS-914](https://github.com/alma-oss/spirit-design-system/issues/DS-914) ([3dd7c3b](https://github.com/alma-oss/spirit-design-system/commit/3dd7c3b))
- **web:** Removing subtitles about using JS plugin ([28113e9](https://github.com/alma-oss/spirit-design-system/commit/28113e9))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.2.1"></a>

## [1.2.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.2.0...@lmc-eu/spirit-web@1.2.1) (2023-09-06)

### Bug Fixes

- **web:** Add missing event call in FileUploader event handler [#DS-938](https://github.com/alma-oss/spirit-design-system/issues/DS-938) ([714f626](https://github.com/alma-oss/spirit-design-system/commit/714f626))
- **web:** Debounce in ScrollView now trigger correctly during scrolling ([b5911df](https://github.com/alma-oss/spirit-design-system/commit/b5911df))
- **web:** Use `unknown` instead of `any` type in Transitions ([7fa47fd](https://github.com/alma-oss/spirit-design-system/commit/7fa47fd))

### Dependencies

- Update all non-major dependencies ([2ed3156](https://github.com/alma-oss/spirit-design-system/commit/2ed3156))

### Documentation

- **web:** Add Breadcrumbs demo [#DS-981](https://github.com/alma-oss/spirit-design-system/issues/DS-981) ([8390b10](https://github.com/alma-oss/spirit-design-system/commit/8390b10))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.2.0"></a>

# [1.2.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.1.0...@lmc-eu/spirit-web@1.2.0) (2023-08-23)

### Bug Fixes

- **web:** Drop support of Windows high contrast mode in `Radio` to fix antialiasing issues ([8d80269](https://github.com/alma-oss/spirit-design-system/commit/8d80269))
- **web:** Prevent underline in ButtonLink in the active state ([7c8b27a](https://github.com/alma-oss/spirit-design-system/commit/7c8b27a))
- **web:** Remove unused data attribute in Accordion [#DS-883](https://github.com/alma-oss/spirit-design-system/issues/DS-883) ([fcfb261](https://github.com/alma-oss/spirit-design-system/commit/fcfb261))
- **web:** Set correct order of hover, focus and active states in CSS ([6bcf3cf](https://github.com/alma-oss/spirit-design-system/commit/6bcf3cf))
- **web:** Use gap in Stack with spacing and without dividers [#DS-880](https://github.com/alma-oss/spirit-design-system/issues/DS-880) ([04fe707](https://github.com/alma-oss/spirit-design-system/commit/04fe707))

### Dependencies

- Update all non-major dependencies ([acba328](https://github.com/alma-oss/spirit-design-system/commit/acba328))
- Update dependency @testing-library/jest-dom to v6 ([d21b678](https://github.com/alma-oss/spirit-design-system/commit/d21b678))

### Documentation

- **form-validations, web, web-twig, web-react:** Unify unicode characters in API tables ([8c837eb](https://github.com/alma-oss/spirit-design-system/commit/8c837eb))
- **web-react, web-twig:** Unify the syntax of enums in API tables ([f83e9ac](https://github.com/alma-oss/spirit-design-system/commit/f83e9ac))
- **web, web-react:** Unify the syntax of boolean and string props ([8449ae8](https://github.com/alma-oss/spirit-design-system/commit/8449ae8))
- **web, web-twig:** Unify column names in API tables ([b33b8ff](https://github.com/alma-oss/spirit-design-system/commit/b33b8ff))
- **web:** Add missing JS plugin info to TextField Password Toggle [#DS-870](https://github.com/alma-oss/spirit-design-system/issues/DS-870) ([3975c19](https://github.com/alma-oss/spirit-design-system/commit/3975c19))

### Features

- **web-twig:** Add support of image preview and edit button to FileUploaderAttachment [#DS-851](https://github.com/alma-oss/spirit-design-system/issues/DS-851) ([401c399](https://github.com/alma-oss/spirit-design-system/commit/401c399))
- **web:** FileUploader Image attachment preview ([350aeee](https://github.com/alma-oss/spirit-design-system/commit/350aeee))
- **web:** Set image preview dataset on the attachment instead on the list [#DS-851](https://github.com/alma-oss/spirit-design-system/issues/DS-851) ([89daf60](https://github.com/alma-oss/spirit-design-system/commit/89daf60))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.1.0"></a>

# [1.1.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@1.0.0...@lmc-eu/spirit-web@1.1.0) (2023-08-09)

### Bug Fixes

- **web:** Fix ModalDialog unset box-sizing [#DS-878](https://github.com/alma-oss/spirit-design-system/issues/DS-878) ([8392bbc](https://github.com/alma-oss/spirit-design-system/commit/8392bbc))

### Chores

- **web:** Remove `readdirSync` because it is defined but never used ([5de1ef4](https://github.com/alma-oss/spirit-design-system/commit/5de1ef4))

### Code Refactoring

- **web:** Function is banned type, use FunctionConstructor instead ([716b067](https://github.com/alma-oss/spirit-design-system/commit/716b067))

### Dependencies

- Update all non-major dependencies ([19335a3](https://github.com/alma-oss/spirit-design-system/commit/19335a3))

### Documentation

- **web, web-react, web-twig:** Minor typo fix ([be40478](https://github.com/alma-oss/spirit-design-system/commit/be40478))
- **web,web-twig:** Mark visual-only examples in `FileUploader` demo ([27b3533](https://github.com/alma-oss/spirit-design-system/commit/27b3533))
- **web,web-twig:** Showcase the fluid variant of `Select` ([3486a99](https://github.com/alma-oss/spirit-design-system/commit/3486a99))

### Features

- **web:** Extend `FileUploaderAttachment` with preview and custom actions slot ([768906f](https://github.com/alma-oss/spirit-design-system/commit/768906f))
- **web:** Introduce `FieldGroup` component [#DS-855](https://github.com/alma-oss/spirit-design-system/issues/DS-855) ([76b9a0f](https://github.com/alma-oss/spirit-design-system/commit/76b9a0f))

### Styles

- **web:** Fix JSDoc formatting in EventHandler ([9e20aba](https://github.com/alma-oss/spirit-design-system/commit/9e20aba))

### Tests

- **web-react:** Replace toThrowError() with its canonical name of toThrow() ([a84e5c1](https://github.com/alma-oss/spirit-design-system/commit/a84e5c1))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="1.0.0"></a>

# [1.0.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.50.1...@lmc-eu/spirit-web@1.0.0) (2023-07-21)

### BREAKING CHANGES

- **web:** Add `spirit` infix to data attr names for components and JS plugins [#DS-585](https://github.com/alma-oss/spirit-design-system/issues/DS-585) ([1a8acd9](https://github.com/alma-oss/spirit-design-system/commit/1a8acd9))
- **web:** Add underline to hover and active states to default links [#DS-650](https://github.com/alma-oss/spirit-design-system/issues/DS-650) ([6e83710](https://github.com/alma-oss/spirit-design-system/commit/6e83710))
- **web:** Composed Modal became Modal [#DS-592](https://github.com/alma-oss/spirit-design-system/issues/DS-592) ([369bbe1](https://github.com/alma-oss/spirit-design-system/commit/369bbe1))
- **web:** Remove `default` (now `neutral`) and `light` (`subtle`) `Tag` variants [#DS-648](https://github.com/alma-oss/spirit-design-system/issues/DS-648) ([273aa26](https://github.com/alma-oss/spirit-design-system/commit/273aa26))
- **web:** Remove `error` state from Checkbox, Radio, TextField, and TextArea [#DS-677](https://github.com/alma-oss/spirit-design-system/issues/DS-677) ([813d9c3](https://github.com/alma-oss/spirit-design-system/commit/813d9c3))
- **web:** Remove `fullWidth` and `data-breakpoint` modifiers from `Dropdown` [#DS-588](https://github.com/alma-oss/spirit-design-system/issues/DS-588) ([31296ea](https://github.com/alma-oss/spirit-design-system/commit/31296ea)), closes [#935](https://github.com/alma-oss/spirit-design-system/issues/935), [#935](https://github.com/alma-oss/spirit-design-system/issues/935), [#935](https://github.com/alma-oss/spirit-design-system/issues/935)
- **web:** Remove deprecated `Header` component [#653](https://github.com/alma-oss/spirit-design-system/issues/653) ([c730a62](https://github.com/alma-oss/spirit-design-system/commit/c730a62)), closes [#935](https://github.com/alma-oss/spirit-design-system/issues/935), [#935](https://github.com/alma-oss/spirit-design-system/issues/935)
- **web:** Remove modal body padding feature class [#DS-863](https://github.com/alma-oss/spirit-design-system/issues/DS-863) ([462a245](https://github.com/alma-oss/spirit-design-system/commit/462a245))
- **web:** Rename `CheckboxField` to `Checkbox` [#DS-522](https://github.com/alma-oss/spirit-design-system/issues/DS-522) ([5270040](https://github.com/alma-oss/spirit-design-system/commit/5270040))
- **web:** Rename `message` to `validationText` in Form Fields [#DS-676](https://github.com/alma-oss/spirit-design-system/issues/DS-676) ([44a9fd7](https://github.com/alma-oss/spirit-design-system/commit/44a9fd7))
- **web:** Rename `RadioField` to `Radio` [#DS-521](https://github.com/alma-oss/spirit-design-system/issues/DS-521) ([c5219d1](https://github.com/alma-oss/spirit-design-system/commit/c5219d1))
- **web:** Rename `validator_message` to `validation_text` [#DS-838](https://github.com/alma-oss/spirit-design-system/issues/DS-838) ([bef2d7a](https://github.com/alma-oss/spirit-design-system/commit/bef2d7a))
- **web:** Rename ScrollView `indicators` class to `overflowDecorators` [#DS-825](https://github.com/alma-oss/spirit-design-system/issues/DS-825) ([d7b8026](https://github.com/alma-oss/spirit-design-system/commit/d7b8026))
- **web:** Set `Stack` default spacing to zero [#DS-741](https://github.com/alma-oss/spirit-design-system/issues/DS-741) ([27deefc](https://github.com/alma-oss/spirit-design-system/commit/27deefc))
- **web:** Update `TextField` and `TextArea` default disabled style [#DS-649](https://github.com/alma-oss/spirit-design-system/issues/DS-649) ([3ddf8c2](https://github.com/alma-oss/spirit-design-system/commit/3ddf8c2))

### Documentation

- **web:** Introduce migration guide for v1 refs [#DS-800](https://github.com/alma-oss/spirit-design-system/issues/DS-800) ([884ad9d](https://github.com/alma-oss/spirit-design-system/commit/884ad9d))
- **web:** Remove deprecation reference from Select README ([38f0189](https://github.com/alma-oss/spirit-design-system/commit/38f0189))
- **web:** Unify TextArea demo with Twig ([e90904b](https://github.com/alma-oss/spirit-design-system/commit/e90904b))

### Features

- **web:** Unify FileUploaderInput and Attachment paddings with design [#DS-859](https://github.com/alma-oss/spirit-design-system/issues/DS-859) ([3840d0a](https://github.com/alma-oss/spirit-design-system/commit/3840d0a))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.50.1"></a>

## [0.50.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.50.0...@lmc-eu/spirit-web@0.50.1) (2023-07-21)

### Bug Fixes

- **web:** Fix FileUploader Drag and Drop and duplicated validation messages ([5fdd298](https://github.com/alma-oss/spirit-design-system/commit/5fdd298)), closes [#DS-848](https://github.com/alma-oss/spirit-design-system/issues/DS-848)

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.50.0"></a>

# [0.50.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.49.1...@lmc-eu/spirit-web@0.50.0) (2023-07-02)

### Documentation

- **web:** Rename FileUloader's validation message data element ([f5a76a8](https://github.com/alma-oss/spirit-design-system/commit/f5a76a8))

### Features

- **web:** Allow FileUploader to customize error messages ([027f2aa](https://github.com/alma-oss/spirit-design-system/commit/027f2aa))
- **web:** Display validation text on FileUploader ([5b5bf30](https://github.com/alma-oss/spirit-design-system/commit/5b5bf30))

### Tests

- **web:** Add missing tests for FileUploader methods ([42c0289](https://github.com/alma-oss/spirit-design-system/commit/42c0289))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.49.1"></a>

## [0.49.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.49.0...@lmc-eu/spirit-web@0.49.1) (2023-06-29)

### Bug Fixes

- **web:** Escape attachment file name in FileUploader ([6142be3](https://github.com/alma-oss/spirit-design-system/commit/6142be3))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.49.0"></a>

# [0.49.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.48.0...@lmc-eu/spirit-web@0.49.0) (2023-06-28)

### Bug Fixes

- **web:** FileUploader can pick files with special characters in name ([72ee61e](https://github.com/alma-oss/spirit-design-system/commit/72ee61e)), closes [#DS-830](https://github.com/alma-oss/spirit-design-system/issues/DS-830)
- **web:** FileUploader cannot remove files with same names ([40fa603](https://github.com/alma-oss/spirit-design-system/commit/40fa603)), closes [#DS-830](https://github.com/alma-oss/spirit-design-system/issues/DS-830)
- **web:** Keep the `name` attribute on `FileUploader` input when the file queue is empty [#DS-829](https://github.com/alma-oss/spirit-design-system/issues/DS-829) ([f70ee93](https://github.com/alma-oss/spirit-design-system/commit/f70ee93))
- **web:** Match the name and function of the expand-on-mobile toggle in `Modal` ([f51f50d](https://github.com/alma-oss/spirit-design-system/commit/f51f50d))
- **web:** Modal close on mobile safari [#DS-824](https://github.com/alma-oss/spirit-design-system/issues/DS-824) ([ff9226f](https://github.com/alma-oss/spirit-design-system/commit/ff9226f))

### Code Refactoring

- **web:** Use inset in CSS instead of separate values ([f74a9ec](https://github.com/alma-oss/spirit-design-system/commit/f74a9ec))

### Dependencies

- Update all non-major dependencies ([ba23f3d](https://github.com/alma-oss/spirit-design-system/commit/ba23f3d))
- Update all non-major dependencies ([c70b276](https://github.com/alma-oss/spirit-design-system/commit/c70b276))

### Documentation

- **web:** Change example IDs of `Modal` demos to be descriptive and order independent ([2d27e41](https://github.com/alma-oss/spirit-design-system/commit/2d27e41))
- **web:** Minor improvements of `FileUploader` docs ([fc3fc78](https://github.com/alma-oss/spirit-design-system/commit/fc3fc78))
- **web:** Why is the event listener not passive by default ([1841edb](https://github.com/alma-oss/spirit-design-system/commit/1841edb)), closes [#DS-824](https://github.com/alma-oss/spirit-design-system/issues/DS-824)

### Features

- **web:** Make the preferred height and max height of `Modal` customizable [#DS-723](https://github.com/alma-oss/spirit-design-system/issues/DS-723) ([cfe63fd](https://github.com/alma-oss/spirit-design-system/commit/cfe63fd))
- **web:** Redo accessibility features of Pagination ([d4598ac](https://github.com/alma-oss/spirit-design-system/commit/d4598ac))
- **web:** Reset default button styles for Pagination Link ([16281f9](https://github.com/alma-oss/spirit-design-system/commit/16281f9))

### Styles

- **web:** Use `go to` as a correct word form ([a79ff22](https://github.com/alma-oss/spirit-design-system/commit/a79ff22))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.48.0"></a>

# [0.48.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.47.0...@lmc-eu/spirit-web@0.48.0) (2023-06-11)

### Bug Fixes

- **web:** Fix `ScrollView` collapsing in Safari [#DS-808](https://github.com/alma-oss/spirit-design-system/issues/DS-808) ([34c915b](https://github.com/alma-oss/spirit-design-system/commit/34c915b))

### Code Refactoring

- **web:** Reorganize CSS helpers and create a standalone preview for each [#DS-821](https://github.com/alma-oss/spirit-design-system/issues/DS-821) ([409c892](https://github.com/alma-oss/spirit-design-system/commit/409c892))

### Documentation

- **web,web-react,web-twig:** Improve Demo Header [#DS-821](https://github.com/alma-oss/spirit-design-system/issues/DS-821) ([c168eea](https://github.com/alma-oss/spirit-design-system/commit/c168eea))
- **web,web-twig:** Wrap `Alert` demos into sections and add Icons demo ([2408053](https://github.com/alma-oss/spirit-design-system/commit/2408053)), closes [#309](https://github.com/alma-oss/spirit-design-system/issues/309), [#DS-668](https://github.com/alma-oss/spirit-design-system/issues/DS-668)
- **web:** Demonstrate the composition of `Modal` and `ScrollView` [#DS-808](https://github.com/alma-oss/spirit-design-system/issues/DS-808) ([10c8e04](https://github.com/alma-oss/spirit-design-system/commit/10c8e04))
- **web:** Document how to add a placeholder to the Select [#DS-810](https://github.com/alma-oss/spirit-design-system/issues/DS-810) ([784c435](https://github.com/alma-oss/spirit-design-system/commit/784c435))

### Features

- **web-react:** Introduce Select component [#DS-789](https://github.com/alma-oss/spirit-design-system/issues/DS-789) ([8cc74f9](https://github.com/alma-oss/spirit-design-system/commit/8cc74f9))
- **web,web-twig:** Add vertical padding to `ModalBody` [#DS-763](https://github.com/alma-oss/spirit-design-system/issues/DS-763) ([2e668c7](https://github.com/alma-oss/spirit-design-system/commit/2e668c7))
- **web:** Add disabled state to the FileUploaderInput [#DS-772](https://github.com/alma-oss/spirit-design-system/issues/DS-772) ([676b8ab](https://github.com/alma-oss/spirit-design-system/commit/676b8ab))
- **web:** Enable customization of `ScrollView` shadows via custom properties ([68b0a67](https://github.com/alma-oss/spirit-design-system/commit/68b0a67))
- **web:** Introduce Select component [#DS-788](https://github.com/alma-oss/spirit-design-system/issues/DS-788) ([10b2b54](https://github.com/alma-oss/spirit-design-system/commit/10b2b54))
- **web:** Introduce Select component [#DS-788](https://github.com/alma-oss/spirit-design-system/issues/DS-788) ([b7ce696](https://github.com/alma-oss/spirit-design-system/commit/b7ce696))
- **web:** Let link in Alert inherit its color ([bcd628f](https://github.com/alma-oss/spirit-design-system/commit/bcd628f))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.47.0"></a>

# [0.47.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.46.0...@lmc-eu/spirit-web@0.47.0) (2023-05-29)

### Bug Fixes

- **web:** `FileUploader` focus visibility ([cfd5ba8](https://github.com/alma-oss/spirit-design-system/commit/cfd5ba8))
- **web:** Add missing validation text styling for CheckboxField ([95f3855](https://github.com/alma-oss/spirit-design-system/commit/95f3855))

### Features

- **web,web-react,web-twig:** Allow multiline message in CheckboxField [#DS-735](https://github.com/alma-oss/spirit-design-system/issues/DS-735) ([395af3d](https://github.com/alma-oss/spirit-design-system/commit/395af3d))
- **web,web-react,web-twig:** Allow multiline message in TextArea [#DS-738](https://github.com/alma-oss/spirit-design-system/issues/DS-738) ([9759666](https://github.com/alma-oss/spirit-design-system/commit/9759666))
- **web,web-react,web-twig:** Allow multiline message in TextField [#DS-734](https://github.com/alma-oss/spirit-design-system/issues/DS-734) ([81b0882](https://github.com/alma-oss/spirit-design-system/commit/81b0882))
- **web,web-react,web-twig:** Allow multiline validationText in FileUploaderInput [#DS-737](https://github.com/alma-oss/spirit-design-system/issues/DS-737) ([6724d7a](https://github.com/alma-oss/spirit-design-system/commit/6724d7a))
- **web:** Enhance `ScrollView` scrolling indicators to be shadows, borders, or both [#DS-796](https://github.com/alma-oss/spirit-design-system/issues/DS-796) ([cd329ca](https://github.com/alma-oss/spirit-design-system/commit/cd329ca))
- **web:** Introduce `ScrollView` component [#DS-449](https://github.com/alma-oss/spirit-design-system/issues/DS-449) ([4d7265b](https://github.com/alma-oss/spirit-design-system/commit/4d7265b))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.46.0"></a>

# [0.46.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.45.0...@lmc-eu/spirit-web@0.46.0) (2023-05-18)

### Bug Fixes

- **web:** Add the missing `spirit` prefix to `FileUploader`s `data-populate-field` [#DS-684](https://github.com/alma-oss/spirit-design-system/issues/DS-684) ([07320d5](https://github.com/alma-oss/spirit-design-system/commit/07320d5))
- **web:** Maximum number of files in the queue during drag and drop ([2adbbda](https://github.com/alma-oss/spirit-design-system/commit/2adbbda))
- **web:** Remove additional whitespace added by template tag ([0aa6824](https://github.com/alma-oss/spirit-design-system/commit/0aa6824))

### Features

- **web-react:** Hiding input when the queue is full [#DS-730](https://github.com/alma-oss/spirit-design-system/issues/DS-730) ([159152b](https://github.com/alma-oss/spirit-design-system/commit/159152b))
- **web-twig:** Hiding input when the queue is full [#DS-730](https://github.com/alma-oss/spirit-design-system/issues/DS-730) ([2612484](https://github.com/alma-oss/spirit-design-system/commit/2612484))
- **web-twig:** Introduce `FileUploader` component [#DS-684](https://github.com/alma-oss/spirit-design-system/issues/DS-684) ([bd85a04](https://github.com/alma-oss/spirit-design-system/commit/bd85a04))
- **web:** Add AutoResize JS plugin to make TextArea autoresize [#DS-320](https://github.com/alma-oss/spirit-design-system/issues/DS-320) ([a667bbf](https://github.com/alma-oss/spirit-design-system/commit/a667bbf))
- **web:** FileUploader onDrop validation [#DS-724](https://github.com/alma-oss/spirit-design-system/issues/DS-724) ([e89b767](https://github.com/alma-oss/spirit-design-system/commit/e89b767))
- **web:** Hiding input when the queue is full [#DS-730](https://github.com/alma-oss/spirit-design-system/issues/DS-730) ([1595537](https://github.com/alma-oss/spirit-design-system/commit/1595537))
- **web:** Improve `FileUploader` states, attachment border radius, and icon color [#DS-729](https://github.com/alma-oss/spirit-design-system/issues/DS-729) ([7fd2e35](https://github.com/alma-oss/spirit-design-system/commit/7fd2e35))
- **web:** Introduction of JS for FileUploader component [#DS-682](https://github.com/alma-oss/spirit-design-system/issues/DS-682) ([c79319b](https://github.com/alma-oss/spirit-design-system/commit/c79319b))
- **web:** Rename divider classes according to the Figma documentation ([38e8263](https://github.com/alma-oss/spirit-design-system/commit/38e8263)), closes [#DS-571](https://github.com/alma-oss/spirit-design-system/issues/DS-571)
- **web:** Use logical properties to apply borders in Stack direct descendants [#JALL-107](https://github.com/alma-oss/spirit-design-system/issues/JALL-107) ([1c38dbe](https://github.com/alma-oss/spirit-design-system/commit/1c38dbe))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.45.0"></a>

# [0.45.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.44.0...@lmc-eu/spirit-web@0.45.0) (2023-04-17)

### Bug Fixes

- **web:** Remove useless script in Item index ([18025a4](https://github.com/alma-oss/spirit-design-system/commit/18025a4))

### Code Refactoring

- **web:** Improve deprecation message [#DS-662](https://github.com/alma-oss/spirit-design-system/issues/DS-662) ([6b44efa](https://github.com/alma-oss/spirit-design-system/commit/6b44efa))
- **web:** Improve form-fields variables naming [#DS-662](https://github.com/alma-oss/spirit-design-system/issues/DS-662) ([1c42c11](https://github.com/alma-oss/spirit-design-system/commit/1c42c11))

### Documentation

- **web:** Example for stacked Modal component ([90461b8](https://github.com/alma-oss/spirit-design-system/commit/90461b8))
- **web:** Fix target in stacked Modal ([11a4948](https://github.com/alma-oss/spirit-design-system/commit/11a4948))
- **web:** Update recommended way to prefix CSS classes [#DS-627](https://github.com/alma-oss/spirit-design-system/issues/DS-627) ([69d54b0](https://github.com/alma-oss/spirit-design-system/commit/69d54b0))

### Features

- **web:** Add feature class to make links correctly underlined [#DS-516](https://github.com/alma-oss/spirit-design-system/issues/DS-516) ([dbc0076](https://github.com/alma-oss/spirit-design-system/commit/dbc0076))
- **web:** Extend Stack component [#JALL-107](https://github.com/alma-oss/spirit-design-system/issues/JALL-107) ([07d5bc9](https://github.com/alma-oss/spirit-design-system/commit/07d5bc9))
- **web:** Introduce `FileUploader` component [#DS-664](https://github.com/alma-oss/spirit-design-system/issues/DS-664) ([0a6c4f9](https://github.com/alma-oss/spirit-design-system/commit/0a6c4f9))
- **web:** Introduce deprecation class `spirit-v1-stack-no-default-gap` for `Stack` component ([f8daf72](https://github.com/alma-oss/spirit-design-system/commit/f8daf72))
- **web:** Introduce loading state to Button, add css vars to dictionaries and animations [#DS-640](https://github.com/alma-oss/spirit-design-system/issues/DS-640) ([0f96be5](https://github.com/alma-oss/spirit-design-system/commit/0f96be5))
- **web:** Introduce Spinner component [#DS-639](https://github.com/alma-oss/spirit-design-system/issues/DS-639) ([6f9064b](https://github.com/alma-oss/spirit-design-system/commit/6f9064b))
- **web:** Prevent scrolling while the dialog is open [#DS-191](https://github.com/alma-oss/spirit-design-system/issues/DS-191) ([6ad875f](https://github.com/alma-oss/spirit-design-system/commit/6ad875f))
- **web:** Rename Text Color dictionary to Action Link and introduce correct Text Color one [#DS-639](https://github.com/alma-oss/spirit-design-system/issues/DS-639) ([4ee0395](https://github.com/alma-oss/spirit-design-system/commit/4ee0395))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.44.0"></a>

# [0.44.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.43.0...@lmc-eu/spirit-web@0.44.0) (2023-03-21)

### Bug Fixes

- **web:** RadioField label in disabled state ([8cf9229](https://github.com/alma-oss/spirit-design-system/commit/8cf9229))
- **web:** Remove Tabs trigger focus causing weird scroll placement [#DS-630](https://github.com/alma-oss/spirit-design-system/issues/DS-630) ([de78fbf](https://github.com/alma-oss/spirit-design-system/commit/de78fbf))

### Documentation

- **web:** Paragraph indentation and typos ([e1c462f](https://github.com/alma-oss/spirit-design-system/commit/e1c462f))

### Features

- **web-twig:** Introduce new `Header` with subcomponents [#DS-248](https://github.com/alma-oss/spirit-design-system/issues/DS-248) ([9f5b7c4](https://github.com/alma-oss/spirit-design-system/commit/9f5b7c4))
- **web:** Add feature class to enable v1 disabled state style in TextArea and TextField [#DS-641](https://github.com/alma-oss/spirit-design-system/issues/DS-641) ([b909378](https://github.com/alma-oss/spirit-design-system/commit/b909378))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.43.0"></a>

# [0.43.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.42.0...@lmc-eu/spirit-web@0.43.0) (2023-03-08)

### Bug Fixes

- **web:** Fix link Button color on hover, focus and active ([3e4b572](https://github.com/alma-oss/spirit-design-system/commit/3e4b572))
- **web:** Password toggle missing event target ([e32a86e](https://github.com/alma-oss/spirit-design-system/commit/e32a86e))
- **web:** Set correct order of pseudo classes on Pagination link [#DS-629](https://github.com/alma-oss/spirit-design-system/issues/DS-629) ([ae26d0b](https://github.com/alma-oss/spirit-design-system/commit/ae26d0b))

### Code Refactoring

- **web:** Redo color dictionaries and their generation in components ([2476486](https://github.com/alma-oss/spirit-design-system/commit/2476486))

### Features

- **web-react:** TextField and TextArea helper text [#DS-597](https://github.com/alma-oss/spirit-design-system/issues/DS-597) ([b0aa2de](https://github.com/alma-oss/spirit-design-system/commit/b0aa2de))
- **web-react:** Validation state dictionary [#DS-590](https://github.com/alma-oss/spirit-design-system/issues/DS-590) ([bb495da](https://github.com/alma-oss/spirit-design-system/commit/bb495da))
- **web-twig:** Align dictionaries [#DS-628](https://github.com/alma-oss/spirit-design-system/issues/DS-628) ([061275a](https://github.com/alma-oss/spirit-design-system/commit/061275a))
- **web-twig:** Validation state dictionary [#DS-590](https://github.com/alma-oss/spirit-design-system/issues/DS-590) ([4d2f048](https://github.com/alma-oss/spirit-design-system/commit/4d2f048))
- **web:** Add `setVar` and `eq` helpers to Vite ([04f3eda](https://github.com/alma-oss/spirit-design-system/commit/04f3eda))
- **web:** Align dictionaries [#DS-628](https://github.com/alma-oss/spirit-design-system/issues/DS-628) ([ef46efa](https://github.com/alma-oss/spirit-design-system/commit/ef46efa))
- **web:** Introduce new `Header` with subcomponents [#DS-424](https://github.com/alma-oss/spirit-design-system/issues/DS-424) ([8b3fe19](https://github.com/alma-oss/spirit-design-system/commit/8b3fe19))
- **web:** Introduce new `Offcanvas` plugin derived from the `Header` plugin (refs [#DS-240](https://github.com/alma-oss/spirit-design-system/issues/DS-240)) ([cb35ffd](https://github.com/alma-oss/spirit-design-system/commit/cb35ffd))
- **web:** TextField and TextArea helper text [#DS-597](https://github.com/alma-oss/spirit-design-system/issues/DS-597) ([00712b8](https://github.com/alma-oss/spirit-design-system/commit/00712b8))
- **web:** Update Tag - Color and Size dictionaries, deprecate `default` and add subtle prop [#DS-442](https://github.com/alma-oss/spirit-design-system/issues/DS-442) ([e183574](https://github.com/alma-oss/spirit-design-system/commit/e183574))
- **web:** Use Dictionaries in Button component - add all emotion colors and small size [#DS-436](https://github.com/alma-oss/spirit-design-system/issues/DS-436) ([af95c8b](https://github.com/alma-oss/spirit-design-system/commit/af95c8b))
- **web:** Validation state dictionary [#DS-590](https://github.com/alma-oss/spirit-design-system/issues/DS-590) ([ea79db2](https://github.com/alma-oss/spirit-design-system/commit/ea79db2))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.42.0"></a>

# [0.42.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.41.1...@lmc-eu/spirit-web@0.42.0) (2023-02-17)

### Bug Fixes

- **web:** Disable automatic changes of text size in mobile Safari ([c318614](https://github.com/alma-oss/spirit-design-system/commit/c318614))
- **web:** In `Modal`, make only text selectable to prevent interaction glitches in Chrome ([93f760c](https://github.com/alma-oss/spirit-design-system/commit/93f760c))

### Chores

- **web:** Run PostCSS and Autoprefixer also in development mode ([2b6708b](https://github.com/alma-oss/spirit-design-system/commit/2b6708b))

### Code Refactoring

- **web:** Keep transition settings in a single place (to make their way to design tokens easy) ([5a3a554](https://github.com/alma-oss/spirit-design-system/commit/5a3a554))
- **web:** Make Alert icons in demo same as it is in design ([71858e8](https://github.com/alma-oss/spirit-design-system/commit/71858e8))
- **web:** Simplify JS plugins with right use of this.element ([211f282](https://github.com/alma-oss/spirit-design-system/commit/211f282))

### Dependencies

- Update all non-major dependencies ([fa43a3a](https://github.com/alma-oss/spirit-design-system/commit/fa43a3a))

### Features

- **web:** Allow JS plugin to find component by selector ([0d5e7fb](https://github.com/alma-oss/spirit-design-system/commit/0d5e7fb))
- **web:** Component triggers can find target element by target dataset ([c651c30](https://github.com/alma-oss/spirit-design-system/commit/c651c30))
- **web:** Display backdrop for native dialog element ([b9a10f6](https://github.com/alma-oss/spirit-design-system/commit/b9a10f6))
- **web:** Introduce `Modal` subcomponents [#DS-505](https://github.com/alma-oss/spirit-design-system/issues/DS-505) ([213262f](https://github.com/alma-oss/spirit-design-system/commit/213262f))
- **web:** Introduce Action Color Dictionary and use it in Pill component [#DS-574](https://github.com/alma-oss/spirit-design-system/issues/DS-574) ([1fa0b91](https://github.com/alma-oss/spirit-design-system/commit/1fa0b91))
- **web:** Introduce Text Color Dictionary and use it in Link helper [#DS-573](https://github.com/alma-oss/spirit-design-system/issues/DS-573) ([25a8303](https://github.com/alma-oss/spirit-design-system/commit/25a8303))

### Styles

- **web:** Add support for backdrop pseudo-element for legacy modal ([bbb7413](https://github.com/alma-oss/spirit-design-system/commit/bbb7413))
- **web:** Removed unused legacy Modal\_\_backdrop class ([4cc6ec1](https://github.com/alma-oss/spirit-design-system/commit/4cc6ec1))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.41.1"></a>

## [0.41.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.41.0...@lmc-eu/spirit-web@0.41.1) (2023-02-13)

### Dependencies

- Update dependency @lmc-eu/stylelint-config to v6 ([32caf4a](https://github.com/alma-oss/spirit-design-system/commit/32caf4a))
- Update dependency @rollup/plugin-typescript to v11 ([d72bc29](https://github.com/alma-oss/spirit-design-system/commit/d72bc29))
- Update dependency stylelint to v15 ([55f379a](https://github.com/alma-oss/spirit-design-system/commit/55f379a))
- Update dependency stylelint-order to v6 ([91e09c1](https://github.com/alma-oss/spirit-design-system/commit/91e09c1))
- Update dependency vite to v4 ([7fa207c](https://github.com/alma-oss/spirit-design-system/commit/7fa207c))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.41.0"></a>

# [0.41.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.40.0...@lmc-eu/spirit-web@0.41.0) (2023-02-09)

### Chores

- **web:** Build individual JavaScript plugins ([f7ef0e3](https://github.com/alma-oss/spirit-design-system/commit/f7ef0e3))
- **web:** Disable generation of declaration files for bundles ([f5aebd9](https://github.com/alma-oss/spirit-design-system/commit/f5aebd9))

### Code Refactoring

- **web:** Solve circular dependency by relocating functions by context ([02df356](https://github.com/alma-oss/spirit-design-system/commit/02df356))

### Dependencies

- Update all non-major dependencies ([190529b](https://github.com/alma-oss/spirit-design-system/commit/190529b))

### Documentation

- **web:** How works Data and Programmatic API ([13cdfe5](https://github.com/alma-oss/spirit-design-system/commit/13cdfe5))

### Features

- **web:** Introduce Emotion Color Dictionary and use it in Alert component [#DS-555](https://github.com/alma-oss/spirit-design-system/issues/DS-555) ([175a09d](https://github.com/alma-oss/spirit-design-system/commit/175a09d))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.40.0"></a>

# [0.40.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.39.1...@lmc-eu/spirit-web@0.40.0) (2023-02-06)

### Features

- **web:** Deprecate `fullWidth` class in Dropdown component ([6f9bf3a](https://github.com/alma-oss/spirit-design-system/commit/6f9bf3a))
- **web:** Introduce fullWithMode functionality to Dropdown ([9c9167f](https://github.com/alma-oss/spirit-design-system/commit/9c9167f))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.39.1"></a>

## [0.39.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.39.0...@lmc-eu/spirit-web@0.39.1) (2023-02-01)

Miscellaneous changes

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.39.0"></a>

# [0.39.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.38.0...@lmc-eu/spirit-web@0.39.0) (2023-01-29)

### Bug Fixes

- **web:** Collapse content flashing when page loads [#DS-538](https://github.com/alma-oss/spirit-design-system/issues/DS-538) ([9f21660](https://github.com/alma-oss/spirit-design-system/commit/9f21660))

### Documentation

- **web, web-react:** Fix external links in README's ([6384a5d](https://github.com/alma-oss/spirit-design-system/commit/6384a5d))
- **web:** Improve `Accordion` README and demo preview ([9ac9124](https://github.com/alma-oss/spirit-design-system/commit/9ac9124))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.38.0"></a>

# [0.38.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.37.0...@lmc-eu/spirit-web@0.38.0) (2023-01-16)

### Chores

- **web:** Mark package as side-effect free ([67d900c](https://github.com/alma-oss/spirit-design-system/commit/67d900c))

### Documentation

- **web:** Fix misleading headline in the `Collapse` demo ([35dd370](https://github.com/alma-oss/spirit-design-system/commit/35dd370))

### Features

- **web:** Make all plugins and utils available for building on product ([206fc25](https://github.com/alma-oss/spirit-design-system/commit/206fc25))

### Reverts

- **web:** Mark package as side-effect free ([9224133](https://github.com/alma-oss/spirit-design-system/commit/9224133))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.37.0"></a>

# [0.37.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.36.0...@lmc-eu/spirit-web@0.37.0) (2023-01-10)

### Bug Fixes

- **web:** Fix Accordion arrow stacking context [#DS-527](https://github.com/alma-oss/spirit-design-system/issues/DS-527) ([db86857](https://github.com/alma-oss/spirit-design-system/commit/db86857))
- **web:** Only show `Item` background during interactions on hover-enabled devices ([342d688](https://github.com/alma-oss/spirit-design-system/commit/342d688))

### Features

- **web:** Collapse toggle with variable content [#DS-501](https://github.com/alma-oss/spirit-design-system/issues/DS-501) ([2e466f2](https://github.com/alma-oss/spirit-design-system/commit/2e466f2))
- **web:** Disable tap highlight on inputs in mobile Safari ([bfde960](https://github.com/alma-oss/spirit-design-system/commit/bfde960))
- **web:** Set foundation typography directly on body tag [#DS-523](https://github.com/alma-oss/spirit-design-system/issues/DS-523) ([bc3c766](https://github.com/alma-oss/spirit-design-system/commit/bc3c766))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.36.0"></a>

# [0.36.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.35.0...@lmc-eu/spirit-web@0.36.0) (2022-12-26)

### Bug Fixes

- **web:** Fix Accordion styles [DS-494, DS-499, DS-500] ([e3779c6](https://github.com/alma-oss/spirit-design-system/commit/e3779c6))
- **web:** Prevent from dropdown content overflow outside its container ([3501c91](https://github.com/alma-oss/spirit-design-system/commit/3501c91))
- **web:** Remove block margin from form field of type Item ([f7b9327](https://github.com/alma-oss/spirit-design-system/commit/f7b9327))

### Features

- **web:** Set all cursors in global cursors settings ([d141a9e](https://github.com/alma-oss/spirit-design-system/commit/d141a9e))
- **web:** Set RadioField and CheckboxField cursors to pointer, except in disabled state ([b48a63e](https://github.com/alma-oss/spirit-design-system/commit/b48a63e))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.35.0"></a>

# [0.35.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.34.0...@lmc-eu/spirit-web@0.35.0) (2022-12-16)

### Bug Fixes

- **web:** Fix RadioField input to more comply with the design ([9afa036](https://github.com/alma-oss/spirit-design-system/commit/9afa036))

### Documentation

- **contributing:** Addition to readme and contribution files ([692d7df](https://github.com/alma-oss/spirit-design-system/commit/692d7df))
- **contributing:** Updating readme and contribution files ([6f7dc73](https://github.com/alma-oss/spirit-design-system/commit/6f7dc73))

### Features

- **web:** Add Item variant to RadioField and CheckboxField [#DS-364](https://github.com/alma-oss/spirit-design-system/issues/DS-364) ([5043c07](https://github.com/alma-oss/spirit-design-system/commit/5043c07))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.34.0"></a>

# [0.34.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.33.0...@lmc-eu/spirit-web@0.34.0) (2022-12-08)

### Bug Fixes

- **web:** Collapse implementation fixes ([d3c8093](https://github.com/alma-oss/spirit-design-system/commit/d3c8093))
- **web:** Modification of the Collapse component toggling behavior, Collapse example ([c53f776](https://github.com/alma-oss/spirit-design-system/commit/c53f776))

### Features

- **web-twig:** Collapse Twig properties update, tests, documentation ([3bdf57d](https://github.com/alma-oss/spirit-design-system/commit/3bdf57d))
- **web:** Introduction of Accordion CSS+JS ([d3a10d3](https://github.com/alma-oss/spirit-design-system/commit/d3a10d3))
- **web:** Make `Pagination` component inline to enable horizontal alignment [#JALL-37](https://github.com/alma-oss/spirit-design-system/issues/JALL-37) ([aa5949f](https://github.com/alma-oss/spirit-design-system/commit/aa5949f))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.33.0"></a>

# [0.33.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.32.0...@lmc-eu/spirit-web@0.33.0) (2022-11-30)

### Bug Fixes

- **web:** Incorrect naming and sorting of assets in preview [#DS-421](https://github.com/alma-oss/spirit-design-system/issues/DS-421) ([3d91997](https://github.com/alma-oss/spirit-design-system/commit/3d91997))
- **web:** Order top-level CSS layers by selector specificity ([db63fb1](https://github.com/alma-oss/spirit-design-system/commit/db63fb1))

### Dependencies

- Pin dependencies ([d5c1a51](https://github.com/alma-oss/spirit-design-system/commit/d5c1a51))
- Update dependency @rollup/plugin-typescript to v9 ([1fe2089](https://github.com/alma-oss/spirit-design-system/commit/1fe2089))
- Update dependency jest to v29 ([d7e3dc9](https://github.com/alma-oss/spirit-design-system/commit/d7e3dc9))
- Update dependency jest-environment-jsdom to v29 ([f7342b1](https://github.com/alma-oss/spirit-design-system/commit/f7342b1))
- Update dependency rollup to v3 ([5da2bd2](https://github.com/alma-oss/spirit-design-system/commit/5da2bd2))

### Features

- **web:** Introduce TextArea component [#DS-319](https://github.com/alma-oss/spirit-design-system/issues/DS-319) ([8e14ddd](https://github.com/alma-oss/spirit-design-system/commit/8e14ddd))
- **web:** Unify styles for form field components ([b7aa908](https://github.com/alma-oss/spirit-design-system/commit/b7aa908))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.32.0"></a>

# [0.32.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.31.0...@lmc-eu/spirit-web@0.32.0) (2022-11-07)

### Dependencies

- Update all non-major dependencies ([48cac89](https://github.com/alma-oss/spirit-design-system/commit/48cac89))

### Features

- **web:** Add utility classes for border radius using radii tokens [#JALL-53](https://github.com/alma-oss/spirit-design-system/issues/JALL-53) ([b362c31](https://github.com/alma-oss/spirit-design-system/commit/b362c31))
- **web:** Implementation of Dropdown component [#DS-393](https://github.com/alma-oss/spirit-design-system/issues/DS-393) ([61c244d](https://github.com/alma-oss/spirit-design-system/commit/61c244d))
- **web:** Update Button colors - disabled text and background colors, extend examples [#DS-418](https://github.com/alma-oss/spirit-design-system/issues/DS-418) ([7ae8495](https://github.com/alma-oss/spirit-design-system/commit/7ae8495))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.31.0"></a>

# [0.31.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.30.0...@lmc-eu/spirit-web@0.31.0) (2022-10-25)

### Bug Fixes

- **web:** Collapse example and breakpoint updates [#DS-275](https://github.com/alma-oss/spirit-design-system/issues/DS-275) ([8ad0b2b](https://github.com/alma-oss/spirit-design-system/commit/8ad0b2b))
- **web:** Collapse example utility class [#DS-275](https://github.com/alma-oss/spirit-design-system/issues/DS-275) ([b8bf7c4](https://github.com/alma-oss/spirit-design-system/commit/b8bf7c4))
- **web:** Collapse minor updates [#DS-275](https://github.com/alma-oss/spirit-design-system/issues/DS-275) ([565c032](https://github.com/alma-oss/spirit-design-system/commit/565c032))
- **web:** Collapse style linter fix [#DS-275](https://github.com/alma-oss/spirit-design-system/issues/DS-275) ([78bd715](https://github.com/alma-oss/spirit-design-system/commit/78bd715))

### Features

- **web:** Add brand colors to text and background utilities ([95b676f](https://github.com/alma-oss/spirit-design-system/commit/95b676f))
- **web:** Collapse web implementation [#DS-275](https://github.com/alma-oss/spirit-design-system/issues/DS-275) ([2362be7](https://github.com/alma-oss/spirit-design-system/commit/2362be7))
- **web:** Implementation updates and tests [#DS-275](https://github.com/alma-oss/spirit-design-system/issues/DS-275) ([3b09991](https://github.com/alma-oss/spirit-design-system/commit/3b09991))
- **web:** Updates and fixes from comments [#DS-275](https://github.com/alma-oss/spirit-design-system/issues/DS-275) ([4e15ede](https://github.com/alma-oss/spirit-design-system/commit/4e15ede))
- **web:** Updates by comments [#DS-275](https://github.com/alma-oss/spirit-design-system/issues/DS-275) ([f4b9b01](https://github.com/alma-oss/spirit-design-system/commit/f4b9b01))
- **web:** Updates, Fixes, API [#DS-275](https://github.com/alma-oss/spirit-design-system/issues/DS-275) ([7ae0399](https://github.com/alma-oss/spirit-design-system/commit/7ae0399))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.30.0"></a>

# [0.30.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.29.0...@lmc-eu/spirit-web@0.30.0) (2022-10-14)

### Features

- **web:** Add display grid utility classes (refs [#FP-2166](https://github.com/alma-oss/spirit-design-system/issues/FP-2166)) ([adce1ad](https://github.com/alma-oss/spirit-design-system/commit/adce1ad))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.29.0"></a>

# [0.29.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.28.0...@lmc-eu/spirit-web@0.29.0) (2022-10-13)

### BREAKING CHANGES

- **web:** Update Pill variants - remove secondary and add emotion colors [#DS-408](https://github.com/alma-oss/spirit-design-system/issues/DS-408) ([8f9ef2e](https://github.com/alma-oss/spirit-design-system/commit/8f9ef2e))

### Dependencies

- Pin dependency @lmc-eu/stylelint-config to 5.0.0 ([674a405](https://github.com/alma-oss/spirit-design-system/commit/674a405))

### Features

- **web:** Introduce `Dropdown` component (refs [#DS-326](https://github.com/alma-oss/spirit-design-system/issues/DS-326)) ([8b323fc](https://github.com/alma-oss/spirit-design-system/commit/8b323fc))

### Styles

- **web:** Upgrade stylelint config and fix errors [#DS-322](https://github.com/alma-oss/spirit-design-system/issues/DS-322) ([4df87da](https://github.com/alma-oss/spirit-design-system/commit/4df87da))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.28.0"></a>

# [0.28.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.27.0...@lmc-eu/spirit-web@0.28.0) (2022-10-03)

### BREAKING CHANGES

- Remove `narrow` preset of `Grid` in favour of product-specific layouts ([64f5588](https://github.com/alma-oss/spirit-design-system/commit/64f5588))

### Bug Fixes

- **web:** Fix underlined Link ([abe7e55](https://github.com/alma-oss/spirit-design-system/commit/abe7e55))

### Features

- **web:** Introduce `Pagination` component (refs [#DS-314](https://github.com/alma-oss/spirit-design-system/issues/DS-314)) ([e3b707d](https://github.com/alma-oss/spirit-design-system/commit/e3b707d))
- **web:** Introduce Grid Span to enable responsively centered content over multiple `Grid` columns ([e1f7584](https://github.com/alma-oss/spirit-design-system/commit/e1f7584))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.27.0"></a>

# [0.27.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.26.0...@lmc-eu/spirit-web@0.27.0) (2022-09-22)

### BREAKING CHANGES

- **web:** Button must have set a size variant [#DS-318](https://github.com/alma-oss/spirit-design-system/issues/DS-318) ([4ef5e85](https://github.com/alma-oss/spirit-design-system/commit/4ef5e85))

### Bug Fixes

- **web:** Add styles for large square Button [#DS-318](https://github.com/alma-oss/spirit-design-system/issues/DS-318) ([db30e09](https://github.com/alma-oss/spirit-design-system/commit/db30e09))

### Code Refactoring

- **web:** Remove duplicated styles ([04e2cad](https://github.com/alma-oss/spirit-design-system/commit/04e2cad))

### Features

- **web:** Set vite components and icons using directories and files in repository ([f3df9df](https://github.com/alma-oss/spirit-design-system/commit/f3df9df))
- **web:** Use new grid-columns token ([54390b5](https://github.com/alma-oss/spirit-design-system/commit/54390b5))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.26.0"></a>

# [0.26.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.25.0...@lmc-eu/spirit-web@0.26.0) (2022-09-15)

### BREAKING CHANGES

- **web:** Remove `Button__icon` class as we don't use it and don't need it ([7816699](https://github.com/alma-oss/spirit-design-system/commit/7816699))
- **web:** Remove Icon component as we don't need any styles added to the SVG ([3b5fd99](https://github.com/alma-oss/spirit-design-system/commit/3b5fd99))

### Bug Fixes

- **web:** Fix `RadioField` state in forced-colors mode ([78dee50](https://github.com/alma-oss/spirit-design-system/commit/78dee50))

### Dependencies

- Update all non-major dependencies ([264c250](https://github.com/alma-oss/spirit-design-system/commit/264c250))

### Features

- **web:** Add basic spin animation helper ([e6dfed1](https://github.com/alma-oss/spirit-design-system/commit/e6dfed1))
- **web:** Add five columns option to Grid ([7d41817](https://github.com/alma-oss/spirit-design-system/commit/7d41817))
- **web:** Add interactions foundation with button svg pointer reset ([d94b3d5](https://github.com/alma-oss/spirit-design-system/commit/d94b3d5))
- **web:** Add property size to the Button [#DS-318](https://github.com/alma-oss/spirit-design-system/issues/DS-318) ([71804fa](https://github.com/alma-oss/spirit-design-system/commit/71804fa))
- **web:** Update Breadcrumbs' last item's theme color (refs [#DS-313](https://github.com/alma-oss/spirit-design-system/issues/DS-313)) ([7f53b42](https://github.com/alma-oss/spirit-design-system/commit/7f53b42))
- **web:** Use Icon in Alert and add centered variant [#DS-304](https://github.com/alma-oss/spirit-design-system/issues/DS-304) ([3e4afd7](https://github.com/alma-oss/spirit-design-system/commit/3e4afd7))
- **web:** Use Icon in Breadcrumbs [#DS-305](https://github.com/alma-oss/spirit-design-system/issues/DS-305) ([2be2b92](https://github.com/alma-oss/spirit-design-system/commit/2be2b92))
- **web:** Use Icon in Button [#DS-305](https://github.com/alma-oss/spirit-design-system/issues/DS-305) ([70479de](https://github.com/alma-oss/spirit-design-system/commit/70479de))
- **web:** Use Icon in Header [#DS-305](https://github.com/alma-oss/spirit-design-system/issues/DS-305) ([c1814ed](https://github.com/alma-oss/spirit-design-system/commit/c1814ed))
- **web:** Use Icon in Modal [#DS-305](https://github.com/alma-oss/spirit-design-system/issues/DS-305) ([2ba6478](https://github.com/alma-oss/spirit-design-system/commit/2ba6478))
- **web:** Use Icon in TextField [#DS-305](https://github.com/alma-oss/spirit-design-system/issues/DS-305) ([6b7e4d1](https://github.com/alma-oss/spirit-design-system/commit/6b7e4d1))
- **web:** Use Icon in Tooltip [#DS-305](https://github.com/alma-oss/spirit-design-system/issues/DS-305) ([89460a3](https://github.com/alma-oss/spirit-design-system/commit/89460a3))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.25.0"></a>

# [0.25.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.24.0...@lmc-eu/spirit-web@0.25.0) (2022-08-31)

### Bug Fixes

- **web:** Move `check-plain` icon to Code Icons from Design section [#DS-286](https://github.com/alma-oss/spirit-design-system/issues/DS-286) ([c0dec39](https://github.com/alma-oss/spirit-design-system/commit/c0dec39))

### Dependencies

- Update all non-major dependencies ([28d33a2](https://github.com/alma-oss/spirit-design-system/commit/28d33a2))

### Documentation

- **web:** Improve previews for both development and Supernova context ([653b618](https://github.com/alma-oss/spirit-design-system/commit/653b618))
- **web:** Improve READMEs to better work in Supernova context ([0b9046e](https://github.com/alma-oss/spirit-design-system/commit/0b9046e))

### Features

- Add shx package to cross-platform commands ([9c358ef](https://github.com/alma-oss/spirit-design-system/commit/9c358ef))
- **web:** Introduce `Breadcrumbs` component (refs [#DS-302](https://github.com/alma-oss/spirit-design-system/issues/DS-302)) ([b02a140](https://github.com/alma-oss/spirit-design-system/commit/b02a140))
- **web:** Introduce Icon component [#DS-286](https://github.com/alma-oss/spirit-design-system/issues/DS-286) ([a74088d](https://github.com/alma-oss/spirit-design-system/commit/a74088d))
- **web:** Introduce RadioField component ([a574dbd](https://github.com/alma-oss/spirit-design-system/commit/a574dbd))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.24.0"></a>

# [0.24.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.23.0...@lmc-eu/spirit-web@0.24.0) (2022-08-10)

### Dependencies

- Update all non-major dependencies to v7.18.10 ([b4306fb](https://github.com/alma-oss/spirit-design-system/commit/b4306fb))

### Features

- **web:** Introduce `informative` variant to `Alert` [#DS-274](https://github.com/alma-oss/spirit-design-system/issues/DS-274) ([1115756](https://github.com/alma-oss/spirit-design-system/commit/1115756))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.23.0"></a>

# [0.23.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.22.1...@lmc-eu/spirit-web@0.23.0) (2022-07-30)

### Dependencies

- Update all non-major dependencies ([8e53fff](https://github.com/alma-oss/spirit-design-system/commit/8e53fff))

### Documentation

- **web:** Add favicon to web demo ([cfb9842](https://github.com/alma-oss/spirit-design-system/commit/cfb9842))

### Features

- **web:** Introduce `Tooltip` component ([352fe7e](https://github.com/alma-oss/spirit-design-system/commit/352fe7e))
- **web:** Introduce Tooltip component JS plugin ([ec26ff2](https://github.com/alma-oss/spirit-design-system/commit/ec26ff2))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.22.1"></a>

## [0.22.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.22.0...@lmc-eu/spirit-web@0.22.1) (2022-07-19)

### Dependencies

- Update all non-major dependencies ([2dd4292](https://github.com/alma-oss/spirit-design-system/commit/2dd4292))
- Update all non-major dependencies ([c3efcf9](https://github.com/alma-oss/spirit-design-system/commit/c3efcf9))
- Update dependency postcss-cli to v10 ([169cedd](https://github.com/alma-oss/spirit-design-system/commit/169cedd))
- Update dependency vite to v3 ([533dca5](https://github.com/alma-oss/spirit-design-system/commit/533dca5))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.22.0"></a>

# [0.22.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.21.0...@lmc-eu/spirit-web@0.22.0) (2022-07-07)

### Dependencies

- Pin dependencies ([8ba1b24](https://github.com/alma-oss/spirit-design-system/commit/8ba1b24))
- Update all non-major dependencies ([4429cf1](https://github.com/alma-oss/spirit-design-system/commit/4429cf1))
- Update all non-major dependencies ([8b2c9a9](https://github.com/alma-oss/spirit-design-system/commit/8b2c9a9))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.21.0"></a>

# [0.21.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.20.0...@lmc-eu/spirit-web@0.21.0) (2022-06-23)

### Bug Fixes

- **web:** Find related header nav element base on data target attribute ([7a9cf1e](https://github.com/alma-oss/spirit-design-system/commit/7a9cf1e))
- **web:** Force animation when injecting backdrop (refs [#DS-218](https://github.com/alma-oss/spirit-design-system/issues/DS-218)) ([33842a2](https://github.com/alma-oss/spirit-design-system/commit/33842a2))
- **web:** Remove `is-open` class correctly from nav element ([8d93eff](https://github.com/alma-oss/spirit-design-system/commit/8d93eff))

### Chores

- Move tsconfigs to package root ([ed4b357](https://github.com/alma-oss/spirit-design-system/commit/ed4b357))
- **repo:** Speed up monorepo scripts using Nx (refs [#265](https://github.com/alma-oss/spirit-design-system/issues/265)) ([6c9e828](https://github.com/alma-oss/spirit-design-system/commit/6c9e828))
- **web:** Fix deploy to GH pages by making links relative to root ([cc00881](https://github.com/alma-oss/spirit-design-system/commit/cc00881))
- **web:** Fix missing helpers example on github pages ([be30348](https://github.com/alma-oss/spirit-design-system/commit/be30348))

### Code Refactoring

- **web:** Introduce global types for html elements ([42c1209](https://github.com/alma-oss/spirit-design-system/commit/42c1209))

### Dependencies

- Update all non-major dependencies ([493b4d7](https://github.com/alma-oss/spirit-design-system/commit/493b4d7))
- Update dependency @types/jest to v28 ([d98405d](https://github.com/alma-oss/spirit-design-system/commit/d98405d))

### Features

- **web:** Add `list-unstyled` helper class for unstyled lists ([47c97c7](https://github.com/alma-oss/spirit-design-system/commit/47c97c7))
- **web:** Introduce Javascript plugin for Tabs component (refs [#DS-231](https://github.com/alma-oss/spirit-design-system/issues/DS-231)) ([51a962c](https://github.com/alma-oss/spirit-design-system/commit/51a962c))
- **web:** Introduce support class name for active Tab (refs [#DS-231](https://github.com/alma-oss/spirit-design-system/issues/DS-231)) ([943a690](https://github.com/alma-oss/spirit-design-system/commit/943a690))
- **web:** Introduce Tab component [#DS-230](https://github.com/alma-oss/spirit-design-system/issues/DS-230) ([a72fa80](https://github.com/alma-oss/spirit-design-system/commit/a72fa80))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.20.0"></a>

# [0.20.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.19.0...@lmc-eu/spirit-web@0.20.0) (2022-06-06)

### Bug Fixes

- **web:** Add missing interaction state class to `Button` variants ([6d75335](https://github.com/alma-oss/spirit-design-system/commit/6d75335))
- **web:** Ignore `build` directory when using ESLint ([7089029](https://github.com/alma-oss/spirit-design-system/commit/7089029))

### Chores

- **ci:** Do not run Netlify deploy when upgrading dependencies ([70ab5cb](https://github.com/alma-oss/spirit-design-system/commit/70ab5cb))
- **ci:** Use @swc to speed up Jest tests ([93e1614](https://github.com/alma-oss/spirit-design-system/commit/93e1614))
- **web:** Build examples out of development files ([1213451](https://github.com/alma-oss/spirit-design-system/commit/1213451))
- **web:** Change build includePaths to source code ([ff6a901](https://github.com/alma-oss/spirit-design-system/commit/ff6a901))
- **web:** Change examples output build directory to `build` ([4cc9260](https://github.com/alma-oss/spirit-design-system/commit/4cc9260))
- **web:** Deploy configuration file for Netlify builds ([1ad1ac4](https://github.com/alma-oss/spirit-design-system/commit/1ad1ac4))
- **web:** Make demo accessible in local network during development ([4d968b9](https://github.com/alma-oss/spirit-design-system/commit/4d968b9))

### Code Refactoring

- **web:** Leverage custom properties for `Container` padding to make it easily accessible ([c4370dd](https://github.com/alma-oss/spirit-design-system/commit/c4370dd))

### Dependencies

- Update all non-major dependencies ([a7990c7](https://github.com/alma-oss/spirit-design-system/commit/a7990c7))
- Update all non-major dependencies ([2de1f66](https://github.com/alma-oss/spirit-design-system/commit/2de1f66))

### Features

- **web:** Add auto option to mx and my utilities ([a83e1a4](https://github.com/alma-oss/spirit-design-system/commit/a83e1a4))
- **web:** Add simple Modal component [#DS-211](https://github.com/alma-oss/spirit-design-system/issues/DS-211) ([05547e9](https://github.com/alma-oss/spirit-design-system/commit/05547e9))
- **web:** Introduce breakout helper and mixin to expand content out of `Container` ([a011b80](https://github.com/alma-oss/spirit-design-system/commit/a011b80))
- **web:** Introduce Pill component [#DS-243](https://github.com/alma-oss/spirit-design-system/issues/DS-243) ([1323802](https://github.com/alma-oss/spirit-design-system/commit/1323802))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.19.0"></a>

# [0.19.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.18.0...@lmc-eu/spirit-web@0.19.0) (2022-05-19)

### BREAKING CHANGES

- **web:** Add Tag sizes and change Tag API [#DS-245](https://github.com/alma-oss/spirit-design-system/issues/DS-245) ([e351ba5](https://github.com/alma-oss/spirit-design-system/commit/e351ba5))

### Bug Fixes

- **web:** Reset vertical margin of `Stack` children ([fd32094](https://github.com/alma-oss/spirit-design-system/commit/fd32094))
- **web:** Update `TextField` label color according to design changes ([593ba7e](https://github.com/alma-oss/spirit-design-system/commit/593ba7e))

### Chores

- **web:** Create and extend layout template in component examples ([d4feb8b](https://github.com/alma-oss/spirit-design-system/commit/d4feb8b))
- **web:** Setup the dev server for local development ([d9e4232](https://github.com/alma-oss/spirit-design-system/commit/d9e4232))

### Code Refactoring

- **web:** Move JS handler initialization into separate function ([4841599](https://github.com/alma-oss/spirit-design-system/commit/4841599))
- **web:** Reduce specificity of shared bottom margin to make overrides easier ([3e459e3](https://github.com/alma-oss/spirit-design-system/commit/3e459e3))

### Dependencies

- Update all non-major dependencies ([02f8247](https://github.com/alma-oss/spirit-design-system/commit/02f8247))
- Update all non-major dependencies ([1cefb14](https://github.com/alma-oss/spirit-design-system/commit/1cefb14))

### Documentation

- **web:** Introduce start scripts and document them ([3d44cd0](https://github.com/alma-oss/spirit-design-system/commit/3d44cd0))

### Features

- **web:** Add `.link-stretched` helper class and mixin ([4fc9792](https://github.com/alma-oss/spirit-design-system/commit/4fc9792))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.18.0"></a>

# [0.18.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.17.0...@lmc-eu/spirit-web@0.18.0) (2022-05-02)

### Bug Fixes

- **web:** Vertically align content of text elements in `Header` to center ([11a8077](https://github.com/alma-oss/spirit-design-system/commit/11a8077))

### Dependencies

- Update all non-major dependencies ([d6efb47](https://github.com/alma-oss/spirit-design-system/commit/d6efb47))

### Documentation

- **web:** Better way to describe how to use JS plugins individually ([663be5f](https://github.com/alma-oss/spirit-design-system/commit/663be5f))

### Features

- **web:** Add support for TextField's size attribute [#DS-154](https://github.com/alma-oss/spirit-design-system/issues/DS-154) ([c5e55b8](https://github.com/alma-oss/spirit-design-system/commit/c5e55b8))
- **web:** Allow styling of `TextField` validation messages via data attribute selector ([6c9c124](https://github.com/alma-oss/spirit-design-system/commit/6c9c124))
- **web:** Fix formatting [#DS-155](https://github.com/alma-oss/spirit-design-system/issues/DS-155) ([b94863b](https://github.com/alma-oss/spirit-design-system/commit/b94863b))
- **web:** Introduce text helper for truncating single- and multiline texts [#DS-209](https://github.com/alma-oss/spirit-design-system/issues/DS-209) ([9d0cac7](https://github.com/alma-oss/spirit-design-system/commit/9d0cac7))
- **web:** Support JS interaction classes for `Button` and `TextField` components ([9c99031](https://github.com/alma-oss/spirit-design-system/commit/9c99031))
- **web:** Supported TextField's type attribute values [#DS-155](https://github.com/alma-oss/spirit-design-system/issues/DS-155) ([4fc52a9](https://github.com/alma-oss/spirit-design-system/commit/4fc52a9))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.17.0"></a>

# [0.17.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.16.0...@lmc-eu/spirit-web@0.17.0) (2022-04-28)

### BREAKING CHANGES

- Set correct grid narrow span on tablet, should spread 10 columns instead of 8 ([2c4bcba](https://github.com/alma-oss/spirit-design-system/commit/2c4bcba))

### Code Refactoring

- **web:** Remove unnecessary comments in Password and Header ([584d277](https://github.com/alma-oss/spirit-design-system/commit/584d277))

### Dependencies

- **repo:** Install `jest-environment-jsdom` which is required by jest@28 ([ebae8d1](https://github.com/alma-oss/spirit-design-system/commit/ebae8d1))
- Update all non-major dependencies ([c0817e6](https://github.com/alma-oss/spirit-design-system/commit/c0817e6))
- Update dependency babel-jest to v28 ([cd71a29](https://github.com/alma-oss/spirit-design-system/commit/cd71a29))

### Features

- **web:** Add Image css helpers ([93a6002](https://github.com/alma-oss/spirit-design-system/commit/93a6002))
- **web:** Introduce JavaScript handler for Password toggle (refs [#DS-171](https://github.com/alma-oss/spirit-design-system/issues/DS-171)) ([223c4f7](https://github.com/alma-oss/spirit-design-system/commit/223c4f7))
- **web:** Store component handler instances in a map (refs [#DS-171](https://github.com/alma-oss/spirit-design-system/issues/DS-171)) ([13adbb5](https://github.com/alma-oss/spirit-design-system/commit/13adbb5))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.16.0"></a>

# [0.16.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.15.0...@lmc-eu/spirit-web@0.16.0) (2022-04-25)

### Bug Fixes

- CheckboxField label interaction [#DS-179](https://github.com/alma-oss/spirit-design-system/issues/DS-179) ([9240a52](https://github.com/alma-oss/spirit-design-system/commit/9240a52))

### Chores

- **web:** Add missing peer dependencies ([5a11424](https://github.com/alma-oss/spirit-design-system/commit/5a11424))

### Code Refactoring

- **web:** Use typescript for javascript handlers ([fb84cd3](https://github.com/alma-oss/spirit-design-system/commit/fb84cd3))

### Dependencies

- Update all non-major dependencies ([db90539](https://github.com/alma-oss/spirit-design-system/commit/db90539))

### Documentation

- **web:** Document prefixing of CSS class names [#DS-143](https://github.com/alma-oss/spirit-design-system/issues/DS-143) ([18d8be8](https://github.com/alma-oss/spirit-design-system/commit/18d8be8))

### Features

- **web:** Add focus shadow to CheckboxField and TextField ([4a57c8e](https://github.com/alma-oss/spirit-design-system/commit/4a57c8e))
- **web:** Introduce javascript handlers for web components ([611e520](https://github.com/alma-oss/spirit-design-system/commit/611e520))
- **web:** Style password toggle [#DS-192](https://github.com/alma-oss/spirit-design-system/issues/DS-192) ([9867f32](https://github.com/alma-oss/spirit-design-system/commit/9867f32))

### Styles

- **web:** Introduce ESlint for javascript handlers ([77bbcaf](https://github.com/alma-oss/spirit-design-system/commit/77bbcaf))

### Tests

- **web:** Ignore code coverage reports ([0a95775](https://github.com/alma-oss/spirit-design-system/commit/0a95775))
- **web:** Introduce tests for javascript handlers ([dbbc762](https://github.com/alma-oss/spirit-design-system/commit/dbbc762))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.15.0"></a>

# [0.15.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.14.0...@lmc-eu/spirit-web@0.15.0) (2022-04-13)

### BREAKING CHANGES

- **web:** Remove bottom margin from last-child elements ([582545f](https://github.com/alma-oss/spirit-design-system/commit/582545f))

### Code Refactoring

- **web:** Move SASS styles into `scss` directory (refs [#255](https://github.com/alma-oss/spirit-design-system/issues/255)) ([b6532eb](https://github.com/alma-oss/spirit-design-system/commit/b6532eb))

### Dependencies

- Update all non-major dependencies ([9f7e5df](https://github.com/alma-oss/spirit-design-system/commit/9f7e5df))

### Documentation

- **design-tokens:** Add missing node_modules in sass loader configuration ([ddb40e7](https://github.com/alma-oss/spirit-design-system/commit/ddb40e7))

### Features

- **web:** Add helper for hiding text visually ([1f11fc6](https://github.com/alma-oss/spirit-design-system/commit/1f11fc6))
- **web:** Introduce `Header` component [#DS-163](https://github.com/alma-oss/spirit-design-system/issues/DS-163) ([96d22e4](https://github.com/alma-oss/spirit-design-system/commit/96d22e4))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.14.0"></a>

# [0.14.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.13.0...@lmc-eu/spirit-web@0.14.0) (2022-04-08)

### BREAKING CHANGES

- Remove PasswordField in favor of TextField, add email type to TextField [#DS-182](https://github.com/alma-oss/spirit-design-system/issues/DS-182) ([4ff5966](https://github.com/alma-oss/spirit-design-system/commit/4ff5966))

### Bug Fixes

- **web:** Make the TextField fluid again ([d89f16b](https://github.com/alma-oss/spirit-design-system/commit/d89f16b))

### Dependencies

- Update all non-major dependencies ([127f300](https://github.com/alma-oss/spirit-design-system/commit/127f300))

### Features

- **web:** Add text and background color utilities [#DS-189](https://github.com/alma-oss/spirit-design-system/issues/DS-189) ([5d04f2b](https://github.com/alma-oss/spirit-design-system/commit/5d04f2b))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.13.0"></a>

# [0.13.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.12.0...@lmc-eu/spirit-web@0.13.0) (2022-03-31)

### Bug Fixes

- **web:** Stretch input to entire container ([717343d](https://github.com/alma-oss/spirit-design-system/commit/717343d))

### Dependencies

- Update all non-major dependencies ([211daef](https://github.com/alma-oss/spirit-design-system/commit/211daef))
- Update dependency @lmc-eu/stylelint-config to v4 ([53c825b](https://github.com/alma-oss/spirit-design-system/commit/53c825b))

### Features

- **web:** Introduce fluid modificator for text field component ([2bf4832](https://github.com/alma-oss/spirit-design-system/commit/2bf4832))

### Styles

- **web:** Respect community `value-keyword-case` for currentcolor ([1d86c6c](https://github.com/alma-oss/spirit-design-system/commit/1d86c6c))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.12.0"></a>

# [0.12.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.11.0...@lmc-eu/spirit-web@0.12.0) (2022-03-28)

### Features

- **web:** Add Cursor settings with disabled state and use it in links and Button ([4340e16](https://github.com/alma-oss/spirit-design-system/commit/4340e16))
- **web:** Add Link helpers [#DS-137](https://github.com/alma-oss/spirit-design-system/issues/DS-137) ([5b634b8](https://github.com/alma-oss/spirit-design-system/commit/5b634b8))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.11.0"></a>

# [0.11.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.10.0...@lmc-eu/spirit-web@0.11.0) (2022-03-22)

### Bug Fixes

- **web:** Fix foundation normalize path ([4ac9042](https://github.com/alma-oss/spirit-design-system/commit/4ac9042))
- **web:** Fix Square Button width and show it in examples, fixes [#193](https://github.com/alma-oss/spirit-design-system/issues/193) ([b6dc9ac](https://github.com/alma-oss/spirit-design-system/commit/b6dc9ac))

### Dependencies

- Update all non-major dependencies ([3fd178b](https://github.com/alma-oss/spirit-design-system/commit/3fd178b))
- Update all non-major dependencies ([f464e89](https://github.com/alma-oss/spirit-design-system/commit/f464e89))
- Update dependency @lmc-eu/stylelint-config to v3.0.1 ([f43d4f6](https://github.com/alma-oss/spirit-design-system/commit/f43d4f6))
- Update dependency stylelint to v14 ([cf14c4b](https://github.com/alma-oss/spirit-design-system/commit/cf14c4b))
- Update dependency stylelint-order to v5 ([97664aa](https://github.com/alma-oss/spirit-design-system/commit/97664aa))

### Features

- **web:** Add svg escape tool and use non base64 encoded svg in Checkboxfield [#DS-177](https://github.com/alma-oss/spirit-design-system/issues/DS-177) ([9a46cca](https://github.com/alma-oss/spirit-design-system/commit/9a46cca))
- **web:** Add Utilities classes for display, margins, paddings and text align [#DS-166](https://github.com/alma-oss/spirit-design-system/issues/DS-166) ([ebfe8be](https://github.com/alma-oss/spirit-design-system/commit/ebfe8be))
- **web:** Introduce Alert component (refs [#DS-164](https://github.com/alma-oss/spirit-design-system/issues/DS-164)) ([0665fca](https://github.com/alma-oss/spirit-design-system/commit/0665fca))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.10.0"></a>

# [0.10.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.9.0...@lmc-eu/spirit-web@0.10.0) (2022-03-11)

### Bug Fixes

- **web:** ButtonLink prevent text-decoration underline ([6fdcd6e](https://github.com/alma-oss/spirit-design-system/commit/6fdcd6e))

### Dependencies

- Update all non-major dependencies ([2e73df7](https://github.com/alma-oss/spirit-design-system/commit/2e73df7))
- Update all non-major dependencies ([1e0fa1e](https://github.com/alma-oss/spirit-design-system/commit/1e0fa1e))

### Features

- Update Button variant colors and add new inverted variant [#DS-148](https://github.com/alma-oss/spirit-design-system/issues/DS-148) ([d66afb0](https://github.com/alma-oss/spirit-design-system/commit/d66afb0))
- **web:** Add Stack component for vertical spacing [#DS-165](https://github.com/alma-oss/spirit-design-system/issues/DS-165) ([4a87e6a](https://github.com/alma-oss/spirit-design-system/commit/4a87e6a))
- **web:** Introduce CheckboxField component (refs [#DS-136](https://github.com/alma-oss/spirit-design-system/issues/DS-136)) ([a24ac0c](https://github.com/alma-oss/spirit-design-system/commit/a24ac0c))
- **web:** Introduce foundation CSS layer [#DS-173](https://github.com/alma-oss/spirit-design-system/issues/DS-173) ([d87c08c](https://github.com/alma-oss/spirit-design-system/commit/d87c08c))
- **web:** Introduce helpers and add typography classes [#DS-167](https://github.com/alma-oss/spirit-design-system/issues/DS-167) ([cefc694](https://github.com/alma-oss/spirit-design-system/commit/cefc694))
- **web:** Introduce PasswordField component [#DS-149](https://github.com/alma-oss/spirit-design-system/issues/DS-149) ([a273829](https://github.com/alma-oss/spirit-design-system/commit/a273829))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.9.0"></a>

# [0.9.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.8.0...@lmc-eu/spirit-web@0.9.0) (2022-02-26)

### Bug Fixes

- Set default template columns to grid narrow variant [#DS-156](https://github.com/alma-oss/spirit-design-system/issues/DS-156) ([bd10f93](https://github.com/alma-oss/spirit-design-system/commit/bd10f93))

### Chores

- **release:** Publish [ci-skip] ([a11c055](https://github.com/alma-oss/spirit-design-system/commit/a11c055))

### Dependencies

- Update all non-major dependencies ([cd7de25](https://github.com/alma-oss/spirit-design-system/commit/cd7de25))
- Update dependency @lmc-eu/stylelint-config to v3 ([18cfc75](https://github.com/alma-oss/spirit-design-system/commit/18cfc75))

### Features

- Implement Grid component to spirit-web and showcase it in demo ([329b28b](https://github.com/alma-oss/spirit-design-system/commit/329b28b))
- Implement TextField component ([455930a](https://github.com/alma-oss/spirit-design-system/commit/455930a))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.8.0"></a>

# [0.8.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.7.0...@lmc-eu/spirit-web@0.8.0) (2022-02-18)

### Chores

- Add missing Stylelint Prettier Config ([81ee920](https://github.com/alma-oss/spirit-design-system/commit/81ee920))
- Prefer javascript for configuration if possible ([328d6f1](https://github.com/alma-oss/spirit-design-system/commit/328d6f1))

### Dependencies

- Bump @lmc-eu/stylelint-config from 1.0.4 to 2.0.2 ([5989cd1](https://github.com/alma-oss/spirit-design-system/commit/5989cd1))
- Bump postcss-cli from 8.3.1 to 9.1.0 ([0b06bce](https://github.com/alma-oss/spirit-design-system/commit/0b06bce))
- Pin dependencies ([1b35871](https://github.com/alma-oss/spirit-design-system/commit/1b35871))
- Pin dependencies ([dc33b40](https://github.com/alma-oss/spirit-design-system/commit/dc33b40))
- Update all non-major dependencies ([7203ccb](https://github.com/alma-oss/spirit-design-system/commit/7203ccb))
- Update all non-major dependencies ([a2289eb](https://github.com/alma-oss/spirit-design-system/commit/a2289eb))

### Documentation

- Improve docs for both users and contributors ([2c37796](https://github.com/alma-oss/spirit-design-system/commit/2c37796))

### Features

- Implement Container component to spirit-web and showcase it in demo ([e05b367](https://github.com/alma-oss/spirit-design-system/commit/e05b367))
- **web:** DS-132 Add disabled class for ButtonLink component ([ce3e8dd](https://github.com/alma-oss/spirit-design-system/commit/ce3e8dd))

### Styles

- Reformat changelogs using Prettier ([2491f02](https://github.com/alma-oss/spirit-design-system/commit/2491f02))

**Note:** Version bump only for package @lmc-eu/spirit-web

<a name="0.7.0"></a>

## [0.7.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.6.0...@lmc-eu/spirit-web@0.7.0) (2022-01-12)

### Documentation

- **license:** Include license file ([8f0af0a](https://github.com/alma-oss/spirit-design-system/commit/8f0af0a))
- **web:** Include changelog ([4c54b86](https://github.com/alma-oss/spirit-design-system/commit/4c54b86))

### Features

- Split border tokens and subtract border width value from button paddings ([dfbf6ac](https://github.com/alma-oss/spirit-design-system/commit/dfbf6ac))

### Styles

- Reformat codebase using code formatter ([a2abf71](https://github.com/alma-oss/spirit-design-system/commit/a2abf71))

<a name="0.6.0"></a>

## [0.6.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.5.0...@lmc-eu/spirit-web@0.6.0) (2021-12-21)

### Documentation

- Deploy examples instead of Storybook to GitHub Pages [#DS-76](https://github.com/alma-oss/spirit-design-system/issues/DS-76) ([7d9607a](https://github.com/alma-oss/spirit-design-system/commit/7d9607a))

### Features

- Add CSS modificator block into Button ([4d24fbc](https://github.com/alma-oss/spirit-design-system/commit/4d24fbc))
- Update react implementation of Button ([e20ffcb](https://github.com/alma-oss/spirit-design-system/commit/e20ffcb))

<a name="0.5.0"></a>

## [0.5.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.4.5...@lmc-eu/spirit-web@0.5.0) (2021-12-03)

### BREAKING CHANGES

- Remove default prefix from CSS class names to make it opt-in ([d064f94](https://github.com/alma-oss/spirit-design-system/commit/d064f94))

<a name="0.4.5"></a>

## [0.4.5](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.4.4...@lmc-eu/spirit-web@0.4.5) (2021-12-02)

### Bug Fixes

- **web:** Declare `font-family` for `Tag` so it doesn't rely on inheritance ([01da25a](https://github.com/alma-oss/spirit-design-system/commit/01da25a))

### Features

- Update button style. Add new font-weight token ([c142c2e](https://github.com/alma-oss/spirit-design-system/commit/c142c2e))
- Update color palette according to Figma and use same naming ([87266da](https://github.com/alma-oss/spirit-design-system/commit/87266da))

<a name="0.4.4"></a>

## [0.4.4](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.4.3...@lmc-eu/spirit-web@0.4.4) (2021-11-24)

**Note**: Version bump only for package @lmc-eu/spirit-web

<a name="0.4.3"></a>

## [0.4.3](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.4.2...@lmc-eu/spirit-web@0.4.3) (2021-11-13)

### Chores

- Declare path to repository in package.json ([d337221](https://github.com/alma-oss/spirit-design-system/commit/d337221))

<a name="0.4.2"></a>

## [0.4.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.4.1...@lmc-eu/spirit-web@0.4.2) (2021-10-21)

**Note**: Version bump only for package @lmc-eu/spirit-web

<a name="0.4.1"></a>

## [0.4.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.4.0...@lmc-eu/spirit-web@0.4.1) (2021-10-20)

### BREAKING CHANGES

- Remove product specific design tokens and CSS from Spirit packages ([0767891](https://github.com/alma-oss/spirit-design-system/commit/0767891))
  - They will be managed by product teams.
  - Change Jobs demo to custom branding example with overridden design tokens and a Sass pipeline.
- Disallow components customization ([8dbf281](https://github.com/alma-oss/spirit-design-system/commit/8dbf281))

### Documenation

- Document work with design tokens for contributors ([72de615](https://github.com/alma-oss/spirit-design-system/commit/72de615))

<a name="0.4.0"></a>

## [0.4.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.3.0...@lmc-eu/spirit-web@0.4.0) (2021-10-07)

**Note**: Version bump only for package @lmc-eu/spirit-web

<a name="0.3.0"></a>

## [0.3.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.2.0...@lmc-eu/spirit-web@0.3.0) (2021-09-30)

### BREAKING CHANGES

- Prefix replaceable Sass modules with `@` to mark their special loading behavior ([ea775bd](https://github.com/alma-oss/spirit-design-system/commit/ea775bd))

<a name="0.2.0"></a>

## [0.2.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web@0.1.0...@lmc-eu/spirit-web@0.2.0) (2021-09-22)

### Features

- Add Tag component to web package ([f305cc7](https://github.com/alma-oss/spirit-design-system/commit/f305cc7))

<a name="0.1.0"></a>

## 0.1.0 (2021-09-20)

### Code Refactoring

- Keep source for publishing in `dist` directory in all packages ([31cc3af](https://github.com/alma-oss/spirit-design-system/commit/31cc3af))

### Chores

- Call `yarn` instead of `npm run` in all npm scripts ([313b135](https://github.com/alma-oss/spirit-design-system/commit/313b135))
- Cross-link monorepo packages with `*` and simplify cross-package paths in npm scripts ([35690d2](https://github.com/alma-oss/spirit-design-system/commit/35690d2))

### Documention

- Update main `README` to be in sync with code ([489f241](https://github.com/alma-oss/spirit-design-system/commit/489f241))

### Features

- Introduce branding to the `web` package ([c42bb53](https://github.com/alma-oss/spirit-design-system/commit/c42bb53))
- Introduce `spirit-web` package with `Button` component and add example usage ([7df8dbb](https://github.com/alma-oss/spirit-design-system/commit/7df8dbb))
