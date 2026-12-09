# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [5.7.0](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-web-react%405.6.0...%40alma-oss%2Fspirit-web-react%405.7.0) (2026-12-09)

### Features

- **web-react:** add `textWordBreak` prop to `Tag` #DS-2891 ([1b21fe7](https://github.com/alma-oss/spirit-design-system/commit/1b21fe7b0eea2ff99510042d08130433e9cfc135)), references [#DS-2891](https://github.com/alma-oss/spirit-design-system/issues/DS-2891)
- **web, web-react:** position `CardLogo` in `CardMedia` corner on mobile behind flag #DS-2954 ([2943310](https://github.com/alma-oss/spirit-design-system/commit/2943310cecbf2f4fd0a03ae041f0d6ab730a2da6)), references [#DS-2954](https://github.com/alma-oss/spirit-design-system/issues/DS-2954)

### Bug Fixes

- **web-react:** render type="button" on button `Item` #DS-2961 ([cfe0a2d](https://github.com/alma-oss/spirit-design-system/commit/cfe0a2df256ba6b717ca1749f4add52f45ca6c12)), references [#DS-2961](https://github.com/alma-oss/spirit-design-system/issues/DS-2961)
- **web-react:** wrap long selected tags in `UNSTABLE_Combobox` and `UNSTABLE_Picker` #DS-2891 ([22a9bfa](https://github.com/alma-oss/spirit-design-system/commit/22a9bfaff12b07155b738b29af9e500beba4f804)), references [#DS-2891](https://github.com/alma-oss/spirit-design-system/issues/DS-2891)

### Documentation

- **docsite:** add missing component pages from supernova #DS-2936 ([03f183e](https://github.com/alma-oss/spirit-design-system/commit/03f183ed8ebc3ccab52d6137968bae340b590a13)), references [#DS-2936](https://github.com/alma-oss/spirit-design-system/issues/DS-2936)
- **docsite:** address component documentation review #DS-2936 ([e0a5da5](https://github.com/alma-oss/spirit-design-system/commit/e0a5da50303d88f0a081761b35f7f167940e079b)), references [#DS-2936](https://github.com/alma-oss/spirit-design-system/issues/DS-2936)
- **repo:** rewrite agent instructions and add nested `AGENTS.md` files #DS-2893 ([d06d761](https://github.com/alma-oss/spirit-design-system/commit/d06d761a180a6497c716066804886710fdd4588f)), references [#DS-2893](https://github.com/alma-oss/spirit-design-system/issues/DS-2893)
- **web-react:** add card employer gallery composition #DS-2910 ([9b596a2](https://github.com/alma-oss/spirit-design-system/commit/9b596a2dbff648780f44ef5e86bcef81feb49073)), references [#DS-2910](https://github.com/alma-oss/spirit-design-system/issues/DS-2910)
- **web,web-react:** add `Drawer` example with `ScrollView` #DS-2958 ([cc22f74](https://github.com/alma-oss/spirit-design-system/commit/cc22f749cf2e20dc19527113b6eae93902c61fa6)), references [#DS-2958](https://github.com/alma-oss/spirit-design-system/issues/DS-2958)

### Chores

- bump React 19.3 and migrate to @types/react 19 #DS-2933 ([dabc16e](https://github.com/alma-oss/spirit-design-system/commit/dabc16ea2ef999f06eb524a96f399040bcc2fee9)), references [#DS-2933](https://github.com/alma-oss/spirit-design-system/issues/DS-2933)
- **repo:** align wcag version to 2.2 AA #DS-2935 ([27826a8](https://github.com/alma-oss/spirit-design-system/commit/27826a88bc06b0b2688bd1ba69b730e090602817)), references [#DS-2935](https://github.com/alma-oss/spirit-design-system/issues/DS-2935)
- **repo:** point jira links at cloud ([987caa0](https://github.com/alma-oss/spirit-design-system/commit/987caa08c51f3ba555db2d57d61a16cccb392293))
- **web-react:** warn on inline styles and unsafe props in demos ([d33a7a6](https://github.com/alma-oss/spirit-design-system/commit/d33a7a6c8b6804fc76d671c9103828575a8c3ce2))

### Code Refactoring

- **web-react:** drop obsolete ts-ignore for icons import ([015fb20](https://github.com/alma-oss/spirit-design-system/commit/015fb20347366a193879c540293d6b770dfb871b))
- **web:** extract local color getters and setters into tools/local #DS-2749 ([f7c5e02](https://github.com/alma-oss/spirit-design-system/commit/f7c5e028d3601a96bf6bcd534a67ca3229ce796d)), references [#DS-2749](https://github.com/alma-oss/spirit-design-system/issues/DS-2749)

### Tests

- **repo:** update e2e snapshots for long tag text demos #DS-2891 ([79bf97a](https://github.com/alma-oss/spirit-design-system/commit/79bf97ad404bd576c4bb23786a12e11de2b59068)), references [#DS-2891](https://github.com/alma-oss/spirit-design-system/issues/DS-2891)
- **web-react:** prefer accessible queries over test ids #DS-2056 ([c6db7cd](https://github.com/alma-oss/spirit-design-system/commit/c6db7cdb7336b9dc85a0e53d9535807b44047786)), references [#DS-2056](https://github.com/alma-oss/spirit-design-system/issues/DS-2056)

## [5.6.0](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-web-react%405.5.0...%40alma-oss%2Fspirit-web-react%405.6.0) (2026-11-13)

### Features

- **docsite:** add header and playground to component pages ([c426f0f](https://github.com/alma-oss/spirit-design-system/commit/c426f0f305d6bb039ab026b1eb2bb25bad0970db))
- **web-react:** add figma code connect for 7 components #DS-2707 ([a4a7677](https://github.com/alma-oss/spirit-design-system/commit/a4a7677d2416b9c0f2e97dba3bdaaf126759bde9)), references [#DS-2707](https://github.com/alma-oss/spirit-design-system/issues/DS-2707)
- **web-react:** add toolbar to `Navigation` #DS-2750 ([9788b67](https://github.com/alma-oss/spirit-design-system/commit/9788b6766f2b56d0f9977ab5d0b21da6ef9d4dd8)), references [#DS-2750](https://github.com/alma-oss/spirit-design-system/issues/DS-2750)
- **web-react:** introduce experimental `UNSTABLE_EyebrowText` ([9717a81](https://github.com/alma-oss/spirit-design-system/commit/9717a81572daa5cc1ea04d23919723e4dbfadc75))
- **web-react:** replace hasClearButton with startSlot/endSlot addons on UNSTABLE_Combobox #DS-2789 ([fc9c6d6](https://github.com/alma-oss/spirit-design-system/commit/fc9c6d672a1c9d4d1c04bd1be8fd5fb562f4845e)), references [#DS-2789](https://github.com/alma-oss/spirit-design-system/issues/DS-2789)
- **web,web-react:** add `size` to remaining form fields #DS-2852 ([7682c97](https://github.com/alma-oss/spirit-design-system/commit/7682c97235686fa21b5989f4706b837ddf75d592)), references [#DS-2852](https://github.com/alma-oss/spirit-design-system/issues/DS-2852)

### Bug Fixes

- **web-react:** apply `Section` padding overrides over all size breakpoints #DS-2756 ([6eaabc6](https://github.com/alma-oss/spirit-design-system/commit/6eaabc61f48f4c2f7b9fb0ab58002fe274efa161)), references [#DS-2756](https://github.com/alma-oss/spirit-design-system/issues/DS-2756)
- **web,web-react:** span `Card` footer divider full width without expanded media #DS-2912 ([118249e](https://github.com/alma-oss/spirit-design-system/commit/118249ee3f3e702a92b94dec55fa9227ffb852a0)), references [#DS-2912](https://github.com/alma-oss/spirit-design-system/issues/DS-2912)

### Documentation

- **docsite:** improve component categorization #DS-2650 ([506e7c8](https://github.com/alma-oss/spirit-design-system/commit/506e7c84877150f531c58ea63e047f89946d79ec)), references [#DS-2650](https://github.com/alma-oss/spirit-design-system/issues/DS-2650)
- **repo, web, web-react:** introduce `Box`, `Tile` and `Card` decision tree #DS-2784 ([696f1cd](https://github.com/alma-oss/spirit-design-system/commit/696f1cd614847d2ef551878624a515535f81a62c)), references [#DS-2784](https://github.com/alma-oss/spirit-design-system/issues/DS-2784)
- **web-react:** drop the card background TODO now that boxed `Card` declares it #DS-2749 ([c032d1f](https://github.com/alma-oss/spirit-design-system/commit/c032d1fb4d8c690143eaff8686a2bd2293146635)), references [#DS-2749](https://github.com/alma-oss/spirit-design-system/issues/DS-2749)
- **web, web-react:** add `Section` semantics guidance #DS-2780 ([9caec06](https://github.com/alma-oss/spirit-design-system/commit/9caec06bde56d706fee826b487a853352695fe20)), references [#DS-2780](https://github.com/alma-oss/spirit-design-system/issues/DS-2780)
- **web, web-react:** document `Grid` sidebar layout and source order #DS-2755 ([e2683eb](https://github.com/alma-oss/spirit-design-system/commit/e2683eb29d46f339612b638109da51ae3c08b400)), references [#DS-2755](https://github.com/alma-oss/spirit-design-system/issues/DS-2755)
- **web,web-react:** improve `Card` README #DS-2754 ([62c9507](https://github.com/alma-oss/spirit-design-system/commit/62c9507903913b65a60f994a7eaa8e935fe187b6)), references [#DS-2754](https://github.com/alma-oss/spirit-design-system/issues/DS-2754)
- **web,web-react:** place `ProgressBar` outside busy and live regions ([f969ec4](https://github.com/alma-oss/spirit-design-system/commit/f969ec4df5f1be9b5f240607990fc88289d9d5a1))
- **web,web-react:** refine `ProgressBar` busy region guidance ([e6cad7f](https://github.com/alma-oss/spirit-design-system/commit/e6cad7f3f2d36ce0d2555d6a1da18a5f660ed1f7))

### Chores

- **web-react:** replace external placeholder images with local ones ([d9c0c99](https://github.com/alma-oss/spirit-design-system/commit/d9c0c99e28cb57a3616a62efa22316c5bd412835))

### Styles

- **docsite:** format component playground files ([f54435e](https://github.com/alma-oss/spirit-design-system/commit/f54435e493cd2a7f616f610b02f50e2d9669b117))
- **web-react:** fix documentation content according to the textlint rules ([1267faa](https://github.com/alma-oss/spirit-design-system/commit/1267faa19336f10717d93e5be6f13ae5c16ca461))

### Code Refactoring

- **docsite:** move component categories to a yaml file #DS-2650 ([e9ab322](https://github.com/alma-oss/spirit-design-system/commit/e9ab322c76fe1f1a70a4128e3287dab8d8f47e10)), references [#DS-2650](https://github.com/alma-oss/spirit-design-system/issues/DS-2650)

### Tests

- **web-react:** add `aria-describedby` and `aria-details` a11y tests #DS-2497 ([0903f12](https://github.com/alma-oss/spirit-design-system/commit/0903f120b8c458d785946a95a927cde276c0a6b1)), references [#DS-2497](https://github.com/alma-oss/spirit-design-system/issues/DS-2497)

## [5.5.0](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-web-react%405.4.0...%40alma-oss%2Fspirit-web-react%405.5.0) (2026-10-19)

### Features

- **web-react:** add `boxShadow` prop to `Box` #DS-2774 ([7fac525](https://github.com/alma-oss/spirit-design-system/commit/7fac525535467318c17dc3df7a98e555dd80414b)), references [#DS-2774](https://github.com/alma-oss/spirit-design-system/issues/DS-2774)
- **web-react:** add `TranslatableString` and component string resolver #DS-2209 ([9d72fcc](https://github.com/alma-oss/spirit-design-system/commit/9d72fcc10b8f8677b857ae49bd08cbef3e366ee5)), references [#DS-2209](https://github.com/alma-oss/spirit-design-system/issues/DS-2209)
- **web-react:** add per-corner border radius to `Box` #DS-2831 ([225760e](https://github.com/alma-oss/spirit-design-system/commit/225760e2d97ab9f9faebaba42ca00a8d83b2edf8)), references [#DS-2831](https://github.com/alma-oss/spirit-design-system/issues/DS-2831)
- **web-react:** add translatable `strings` and required string props #DS-2209 ([8634eca](https://github.com/alma-oss/spirit-design-system/commit/8634eca5c9af91920d878b0ad094e98a4a2147e3)), references [#DS-2209](https://github.com/alma-oss/spirit-design-system/issues/DS-2209)
- **web-react:** deprecate old component string props #DS-2209 ([2f6c0cf](https://github.com/alma-oss/spirit-design-system/commit/2f6c0cf9412ea75d805f5d940affc46c0e0eb2ab)), references [#DS-2209](https://github.com/alma-oss/spirit-design-system/issues/DS-2209)
- **web-react:** match translation defaults to `strings` #DS-2209 ([6a43915](https://github.com/alma-oss/spirit-design-system/commit/6a43915d852f0e6adc9e455fc60eaadea15ab88a)), references [#DS-2209](https://github.com/alma-oss/spirit-design-system/issues/DS-2209)

### Bug Fixes

- **web-react:** fix Code Connect issues found in review #DS-2701 ([e81e349](https://github.com/alma-oss/spirit-design-system/commit/e81e349bdaca0c6f26e78953fad96123d8f667fd)), closes [#DS-2701](https://github.com/alma-oss/spirit-design-system/issues/DS-2701), references [#2970](https://github.com/alma-oss/spirit-design-system/issues/2970)
- **web-react:** omit `ContextualHelp` when the label is hidden #DS-2845 ([91740c1](https://github.com/alma-oss/spirit-design-system/commit/91740c1e41f272e8b540019e82066d88b58d716c)), references [#DS-2845](https://github.com/alma-oss/spirit-design-system/issues/DS-2845)

### Documentation

- **repo:** introduce color schemes guide #DS-2795 ([5c92114](https://github.com/alma-oss/spirit-design-system/commit/5c921148f238a004bcccd211dc32cf2cac98c666)), references [#DS-2795](https://github.com/alma-oss/spirit-design-system/issues/DS-2795)
- **repo:** renumber adrs so each number is unique #DS-2795 ([aa7a34e](https://github.com/alma-oss/spirit-design-system/commit/aa7a34eac134b5258cb1b780a17e3eab3d1f17eb)), references [#DS-2795](https://github.com/alma-oss/spirit-design-system/issues/DS-2795)
- **web-react:** use `boxShadow` on `Box` in CV builder examples #DS-2774 ([fbf3030](https://github.com/alma-oss/spirit-design-system/commit/fbf3030f64ba2806c563894e4524f56675e29126)), references [#DS-2774](https://github.com/alma-oss/spirit-design-system/issues/DS-2774)
- **web,web-react:** document Icon size inheritance in Button, ControlButton and InputAddon #DS-2556 ([1217288](https://github.com/alma-oss/spirit-design-system/commit/121728822b8884d578a811772c1313c2fe5662f4)), references [#DS-2556](https://github.com/alma-oss/spirit-design-system/issues/DS-2556)

### Chores

- **repo:** stop wrapping eslint-config-spirit in compat.extends ([18905b0](https://github.com/alma-oss/spirit-design-system/commit/18905b059f348f0cbac5c597908e543afdb8f4e6))
- **repo:** stop wrapping spirit style/prettier in compat.extends ([58b1a0d](https://github.com/alma-oss/spirit-design-system/commit/58b1a0d7cc729a6fc5f8a823b1def7e1ebce9e65))

### Styles

- **web-react:** rename disabled jest rule to namespaced plugin ([f19bb7f](https://github.com/alma-oss/spirit-design-system/commit/f19bb7f68d3ef6b276b79fdb420447af8affbe5d))

### Code Refactoring

- **web-react:** migrate Spinner–ToastBar Code Connect files to Template API #DS-2701 ([0694b16](https://github.com/alma-oss/spirit-design-system/commit/0694b16a8f126bb48f4c8775495044bf19e2cdc3)), references [#DS-2701](https://github.com/alma-oss/spirit-design-system/issues/DS-2701)
- **web-react:** migrate Toggle–ValidationText Code Connect files to Template API #DS-2701 ([b5518ad](https://github.com/alma-oss/spirit-design-system/commit/b5518ad877fc112ed8ed19ee1435b34c77fe5d5a)), references [#DS-2701](https://github.com/alma-oss/spirit-design-system/issues/DS-2701)

### Tests

- **web-react:** cover `strings.splitTag` overrides #DS-2209 ([debc201](https://github.com/alma-oss/spirit-design-system/commit/debc201372d7865ab3e9d0ffec697deb91d35641)), references [#DS-2209](https://github.com/alma-oss/spirit-design-system/issues/DS-2209)

## [5.4.0](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-web-react%405.3.0...%40alma-oss%2Fspirit-web-react%405.4.0) (2026-10-02)

### Features

- **web-react:** add `contextualHelp` prop to `UNSTABLE_Combobox` #DS-2794 ([9d7b0f7](https://github.com/alma-oss/spirit-design-system/commit/9d7b0f7c4444f44d5c8606b0ebb47b2d54b95936)), references [#DS-2794](https://github.com/alma-oss/spirit-design-system/issues/DS-2794)
- **web-react:** add `contextualHelp` prop to `UNSTABLE_Picker` #DS-2794 ([c0749f9](https://github.com/alma-oss/spirit-design-system/commit/c0749f966384fef5ea73bb3f8f820f928c674ffb)), references [#DS-2794](https://github.com/alma-oss/spirit-design-system/issues/DS-2794)
- **web-react:** add `useThrottledValue` hook #DS-2724 ([b80cdb2](https://github.com/alma-oss/spirit-design-system/commit/b80cdb2014b6ed52c3354ccb0398aa1a7d66eb2f)), references [#DS-2724](https://github.com/alma-oss/spirit-design-system/issues/DS-2724)
- **web-react:** add ModalHeader/ModalFooter Code Connect templates #DS-2701 ([ad8d4cc](https://github.com/alma-oss/spirit-design-system/commit/ad8d4ccccb311b398210505053ff490d47cc7035)), references [#DS-2701](https://github.com/alma-oss/spirit-design-system/issues/DS-2701)
- **web-react:** compose File extra content via children #DS-2724 ([00cfd5c](https://github.com/alma-oss/spirit-design-system/commit/00cfd5cbb9ab670dc6a7e92f74812fc1f219dc01)), references [#DS-2724](https://github.com/alma-oss/spirit-design-system/issues/DS-2724)
- **web-react:** introduce `ContextualHelp` component #DS-2794 ([d154408](https://github.com/alma-oss/spirit-design-system/commit/d15440868a133378aedc1cb3592f901fd2f0686d)), references [#DS-2794](https://github.com/alma-oss/spirit-design-system/issues/DS-2794)
- **web-react:** introduce `ProgressBar` component #DS-2724 ([e883291](https://github.com/alma-oss/spirit-design-system/commit/e883291b6595711bc7d752211a29f2b6cd4539e3)), references [#DS-2724](https://github.com/alma-oss/spirit-design-system/issues/DS-2724)
- **web-react:** introduce `UNSTABLE_Tile` component #DS-2785 ([c66bc61](https://github.com/alma-oss/spirit-design-system/commit/c66bc61dd60b67da6ce2db73c9da884af9c3b1e1)), references [#DS-2785](https://github.com/alma-oss/spirit-design-system/issues/DS-2785)
- **web,web-react:** add `Label` size variants and deprecate bare typography #DS-2651 ([49b156f](https://github.com/alma-oss/spirit-design-system/commit/49b156ffa131e17396d79402d8b0d01d827f5e52)), references [#DS-2651](https://github.com/alma-oss/spirit-design-system/issues/DS-2651)
- **web,web-react:** allow pixel or percentage `Skeleton` dimensions #DS-2517 ([0d2e3d5](https://github.com/alma-oss/spirit-design-system/commit/0d2e3d5b14e253fd781837dfb3e999b38422fa85)), references [#DS-2517](https://github.com/alma-oss/spirit-design-system/issues/DS-2517)
- **web,web-react:** introduce sizes for `Item` #DS-2812 ([cfbd322](https://github.com/alma-oss/spirit-design-system/commit/cfbd322527b3f894c8fa91e68b49f33aef5d59a9)), references [#DS-2812](https://github.com/alma-oss/spirit-design-system/issues/DS-2812)

### Bug Fixes

- **web-react:** add default type for button for TooltipTrigger #DS-2772 ([13bfca3](https://github.com/alma-oss/spirit-design-system/commit/13bfca376d8fbf84eb49002d6d205d9e5d02ba12)), references [#DS-2772](https://github.com/alma-oss/spirit-design-system/issues/DS-2772)
- **web-react:** add missing preview/index.ts for 4 components ([5a68d3d](https://github.com/alma-oss/spirit-design-system/commit/5a68d3d63147737ac82bed8229aa93baba5d2a7b)), references [#2812](https://github.com/alma-oss/spirit-design-system/issues/2812)
- **web-react:** replace deprecated props and inline css in layout templates #DS-2788 ([1773915](https://github.com/alma-oss/spirit-design-system/commit/1773915cba1bf2912bb504a2e259d9cdc246b784)), references [#DS-2788](https://github.com/alma-oss/spirit-design-system/issues/DS-2788)

### Documentation

- **docsite:** add Canonical Pages extracted from supernova #DS-2778 ([e13ecc9](https://github.com/alma-oss/spirit-design-system/commit/e13ecc9b2cd15fc12b474a8f9f0d828286636b51)), references [#DS-2778](https://github.com/alma-oss/spirit-design-system/issues/DS-2778)
- **repo:** refresh `figma-to-code` skill for current v5 APIs ([3f35de5](https://github.com/alma-oss/spirit-design-system/commit/3f35de5edafc26103c12fddff63b062db401c2af))
- **web-react:** add `File` uploading progress demo #DS-2724 ([c8c0685](https://github.com/alma-oss/spirit-design-system/commit/c8c068557690ad87f9300ad95be7e3335fec7c4a)), references [#DS-2724](https://github.com/alma-oss/spirit-design-system/issues/DS-2724)
- **web-react:** add CV editor driving license and work experience pages #DS-2769 ([2c22cc0](https://github.com/alma-oss/spirit-design-system/commit/2c22cc08a29a22226f3db507de417f3e6f9e8924)), references [#DS-2769](https://github.com/alma-oss/spirit-design-system/issues/DS-2769)
- **web-react:** add draft CV builder edit screen example page #DS-2746 ([433c525](https://github.com/alma-oss/spirit-design-system/commit/433c525093254dc4330b0506982027697cf41cf1)), references [#DS-2746](https://github.com/alma-oss/spirit-design-system/issues/DS-2746)
- **web-react:** add draft CV builder publish screen example page #DS-2765 ([6e86974](https://github.com/alma-oss/spirit-design-system/commit/6e8697446913f1531bc83c711b70bf72e0f00781)), references [#DS-2765](https://github.com/alma-oss/spirit-design-system/issues/DS-2765)
- **web-react:** add simulated validation errors to CV editor #DS-2766 ([6f17f60](https://github.com/alma-oss/spirit-design-system/commit/6f17f60a50ea0d0d4579c73d34a7672798ecd455)), references [#DS-2766](https://github.com/alma-oss/spirit-design-system/issues/DS-2766)
- **web-react:** add upload progress variants to modal crop FileUpload example #DS-2724 ([395dd07](https://github.com/alma-oss/spirit-design-system/commit/395dd07a607af4fd9a7b467e156dc5ae190e6042)), references [#DS-2724](https://github.com/alma-oss/spirit-design-system/issues/DS-2724)
- **web-react:** group Card, FileUpload, and Footer composition stories #DS-2724 ([52bc129](https://github.com/alma-oss/spirit-design-system/commit/52bc129ec1cef129c6a297e6477c6560ef0d2f67)), references [#DS-2724](https://github.com/alma-oss/spirit-design-system/issues/DS-2724)
- **web-react:** introduce layout templates generated from figma ([74fadaf](https://github.com/alma-oss/spirit-design-system/commit/74fadaf6ec51127124bf74403c325a953c67ff78))

### Chores

- **web-react:** fix figma module resolution for TypeScript and ESLint #DS-2701 ([c72472c](https://github.com/alma-oss/spirit-design-system/commit/c72472cba445298dd6ef29696798da498dff64d7)), closes [#DS-2701](https://github.com/alma-oss/spirit-design-system/issues/DS-2701)

### Code Refactoring

- **web-react:** migrate Accordion–Card Code Connect files to Template API #DS-2701 ([64b57ee](https://github.com/alma-oss/spirit-design-system/commit/64b57ee210689e3aa4f0c605274e5c0d00e71bcd)), references [#DS-2701](https://github.com/alma-oss/spirit-design-system/issues/DS-2701)
- **web-react:** migrate Checkbox–HelperText Code Connect files to Template API #DS-2701 ([14eb3c1](https://github.com/alma-oss/spirit-design-system/commit/14eb3c1b57d18427e24e5708141a82fa1dd85ed0)), references [#DS-2701](https://github.com/alma-oss/spirit-design-system/issues/DS-2701)
- **web-react:** migrate Icon–Modal Code Connect files to Template API #DS-2701 ([910fb6b](https://github.com/alma-oss/spirit-design-system/commit/910fb6b1544694236fae9aa8c965817c5240a684)), references [#DS-2701](https://github.com/alma-oss/spirit-design-system/issues/DS-2701)
- **web-react:** migrate Pagination–Slider Code Connect files to Template API #DS-2701 ([20e88c7](https://github.com/alma-oss/spirit-design-system/commit/20e88c7d44fb1b219f2cfb20ff8eb6c4a9092d55)), references [#DS-2701](https://github.com/alma-oss/spirit-design-system/issues/DS-2701)
- **web-react:** update figma config #DS-2701 ([9b27a0d](https://github.com/alma-oss/spirit-design-system/commit/9b27a0d3d7a0a41ee219f8db32331e4616e585b6)), references [#DS-2701](https://github.com/alma-oss/spirit-design-system/issues/DS-2701)

## [5.3.0](https://github.com/alma-oss/spirit-design-system/compare/%40alma-oss%2Fspirit-web-react%405.2.1...%40alma-oss%2Fspirit-web-react%405.3.0) (2026-09-02)

### Features

- **web-react:** add `isStretched` prop to `ControlButton` ([2231ff8](https://github.com/alma-oss/spirit-design-system/commit/2231ff8f05ffc0d0d566fddc3755c8b957838fa8))
- **web-react:** add context support for split tag composition ([a91984a](https://github.com/alma-oss/spirit-design-system/commit/a91984acf81ff456f29ee9b56d21936c64886067))
- **web-react:** add namespace groups to PropsContext #DS-2447 ([5fbe9bc](https://github.com/alma-oss/spirit-design-system/commit/5fbe9bc8fe8bd066445e5d77bce2ccd126d08331)), references [#DS-2447](https://github.com/alma-oss/spirit-design-system/issues/DS-2447)
- **web-react:** add namespaced context props to PropsContext #DS-2447 ([d0e4449](https://github.com/alma-oss/spirit-design-system/commit/d0e44490a694326d037e177f3e1d65e6be2969fc)), references [#DS-2447](https://github.com/alma-oss/spirit-design-system/issues/DS-2447)
- **web-react:** add UNSTABLE_SplitTag component ([26fd3a0](https://github.com/alma-oss/spirit-design-system/commit/26fd3a005790519a0342bcfbbd49717b9bc5ccf9))
- **web-react:** adopt selection pattern for Picker and Combobox #DS-2698 ([915be05](https://github.com/alma-oss/spirit-design-system/commit/915be05199070615f48226d6958f2024d3fae5b9)), references [#DS-2698](https://github.com/alma-oss/spirit-design-system/issues/DS-2698)
- **web-react:** enable `NavigationAvatar` as dropdown trigger via context ([6a7b6ef](https://github.com/alma-oss/spirit-design-system/commit/6a7b6efe828e2aac41402399482aad7a9840e9a3))
- **web-react:** expose extensible group contexts for shared props ([a0d02dd](https://github.com/alma-oss/spirit-design-system/commit/a0d02dd367add2ef507f24026b612e003bba13ed))
- **web-react:** introduce `fontWeight` and `isItalic`, deprecate `emphasis` #DS-2725 ([3e5e3b6](https://github.com/alma-oss/spirit-design-system/commit/3e5e3b69201d4cabd72eaa797e16a6ad6de55f08)), references [#DS-2725](https://github.com/alma-oss/spirit-design-system/issues/DS-2725)
- **web-react:** introduce `UNSTABLE_Combobox` component #DS-2304 ([d10670e](https://github.com/alma-oss/spirit-design-system/commit/d10670e9c01438e658fc4ceea3d1b5ead3c07a96)), references [#DS-2304](https://github.com/alma-oss/spirit-design-system/issues/DS-2304)
- **web-react:** introduce `UNSTABLE_ComboboxSplitTag` for select segments #DS-2708 ([044bdb2](https://github.com/alma-oss/spirit-design-system/commit/044bdb2c56e316cd89d787eedca02ded8770faa1)), references [#DS-2708](https://github.com/alma-oss/spirit-design-system/issues/DS-2708)
- **web-react:** introduce `UNSTABLE_DisplayHeading` #DS-2779 ([bc5e2de](https://github.com/alma-oss/spirit-design-system/commit/bc5e2de72c7e1f6dc1c71c134d60f9c2fa2c2469)), references [#DS-2779](https://github.com/alma-oss/spirit-design-system/issues/DS-2779)
- **web-react:** introduce Collection pattern for Picker and Combobox #DS-2699 ([5bb0668](https://github.com/alma-oss/spirit-design-system/commit/5bb066847b04f6347ae21d7b32e0a6ebbe291284)), references [#DS-2699](https://github.com/alma-oss/spirit-design-system/issues/DS-2699)
- **web-react:** introduce disclosure hooks ([0bbb23b](https://github.com/alma-oss/spirit-design-system/commit/0bbb23bebcb5cc0c63b5b183db8bdf58f3940dac)), references [#DS-2519](https://github.com/alma-oss/spirit-design-system/issues/DS-2519)
- **web-react:** make `PaginationLink` generic and deprecate `PaginationButtonLink` #DS-2684 ([ff9a041](https://github.com/alma-oss/spirit-design-system/commit/ff9a041ad10b51e36f8f42f209b74e86fba0bd17)), references [#DS-2684](https://github.com/alma-oss/spirit-design-system/issues/DS-2684)
- **web-react:** support SplitTag selection in `UNSTABLE_Combobox` #DS-2708 ([92304cd](https://github.com/alma-oss/spirit-design-system/commit/92304cdb822dda450e8056be080717babb6afca1)), references [#DS-2708](https://github.com/alma-oss/spirit-design-system/issues/DS-2708)

### Bug Fixes

- **web:** align `UNSTABLE_Combobox` demo and docs with React #DS-2304 ([b8f0cd4](https://github.com/alma-oss/spirit-design-system/commit/b8f0cd46705d15a1614c430b98d841161bd76e2b)), references [#DS-2304](https://github.com/alma-oss/spirit-design-system/issues/DS-2304)

### Documentation

- **storybook:** move `UNSTABLE_Table` stories under experimental ([b046b5e](https://github.com/alma-oss/spirit-design-system/commit/b046b5ed8d76e958f7a5b3058ad4f90cc5013464))
- **web-react:** add Combobox Examples compositions #DS-2708 ([34dd7b6](https://github.com/alma-oss/spirit-design-system/commit/34dd7b61fc303116e8bbf0e2f4b9f96064e1c895)), references [#DS-2708](https://github.com/alma-oss/spirit-design-system/issues/DS-2708)
- **web-react:** add draft CV editor example page #DS-2720 ([9c2aab7](https://github.com/alma-oss/spirit-design-system/commit/9c2aab70d85a2c9cac633a7b6d26917ffbb9e30c)), references [#DS-2720](https://github.com/alma-oss/spirit-design-system/issues/DS-2720)
- **web-react:** add shared and inherited props section ([a260f9e](https://github.com/alma-oss/spirit-design-system/commit/a260f9e3cc6a198d6bcb8f5c66e6d5bd9095d342))
- **web-react:** cross-link component docs to shared and inherited props ([07a316d](https://github.com/alma-oss/spirit-design-system/commit/07a316d1a10ace50a1143196bac4a622867b4aa9))

### Styles

- reformat for updated prettier/eslint rules ([ebab4f0](https://github.com/alma-oss/spirit-design-system/commit/ebab4f05f1d41dae1230e17b1151a4e781982c8c))

### Code Refactoring

- **web-react:** add filterDOMProps utility to prevent non-DOM props leaking onto elements ([d9a8892](https://github.com/alma-oss/spirit-design-system/commit/d9a889259724c48547e0dd440a3de68688822d6b))
- **web-react:** consume namespaced context props in components #DS-2447 ([808c335](https://github.com/alma-oss/spirit-design-system/commit/808c3353ce8e6c1a9b15688af247f22ccc3b16df)), references [#DS-2447](https://github.com/alma-oss/spirit-design-system/issues/DS-2447)
- **web-react:** extract shared `useSelectionGridKeyboard` hook #DS-2304 ([8c9fc92](https://github.com/alma-oss/spirit-design-system/commit/8c9fc924fb60a084458db204c5ffea91cb78e831)), references [#DS-2304](https://github.com/alma-oss/spirit-design-system/issues/DS-2304)
- **web-react:** integrate disclosure hooks into Collapse component ([dee638e](https://github.com/alma-oss/spirit-design-system/commit/dee638e988fc2ce4f21813de31e4654e08fa6af1))
- **web-react:** replace `ControlButton` dismiss with `CloseButton` in `File`, `Item`, and `Tag` ([71e69fd](https://github.com/alma-oss/spirit-design-system/commit/71e69fd44672a4615651c1a342834ccb8dfcf483)), references [#DS-2705](https://github.com/alma-oss/spirit-design-system/issues/DS-2705)
- **web-react:** update Collapse demos to use useDisclosureState ([61b28f4](https://github.com/alma-oss/spirit-design-system/commit/61b28f40220e878f3e88716575b2af02f5a541ff))

### Tests

- **web-react:** add iconNamePropTest for components with icon-name props #DS-771 ([2426c2c](https://github.com/alma-oss/spirit-design-system/commit/2426c2c6e0e436124abbd90c5952120409f87c94)), references [#DS-771](https://github.com/alma-oss/spirit-design-system/issues/DS-771)
- **web-react:** update context-props tests and demos for namespacing #DS-2447 ([03dc058](https://github.com/alma-oss/spirit-design-system/commit/03dc058279d6fcf951caf297ecba5e1e2703689f)), references [#DS-2447](https://github.com/alma-oss/spirit-design-system/issues/DS-2447)

## [5.2.1](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web-react@5.2.0...@alma-oss/spirit-web-react@5.2.1) (2026-08-07)

### Bug Fixes

- **web,web-react:** hide Avatar from AT, remove aria-label from div variant #DS-2677, closes [#DS-2677](https://github.com/alma-oss/spirit-design-system/issues/DS-2677)

### Documentation

- **web, web-react:** add `Collapse` alternative to `Checkbox` consent example #DS-2681, closes [#DS-2681](https://github.com/alma-oss/spirit-design-system/issues/DS-2681)
- **web, web-react:** add `Collapse` alternative to `Toggle` consent example #DS-2681, closes [#DS-2681](https://github.com/alma-oss/spirit-design-system/issues/DS-2681)
- **web,web-react:** use unique aria-label for Navigation landmark in demos #DS-2677, closes [#DS-2677](https://github.com/alma-oss/spirit-design-system/issues/DS-2677)

### Code Refactoring

- **web-react, web:** use `CloseButton` in `Picker` tag removal #DS-2703, closes [#DS-2703](https://github.com/alma-oss/spirit-design-system/issues/DS-2703)

## [5.2.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web-react@5.1.0...@alma-oss/spirit-web-react@5.2.0) (2026-07-29)

### Features

- **web-react:** update Figma Code Connect for various components #DS-2668, closes [#DS-2668](https://github.com/alma-oss/spirit-design-system/issues/DS-2668)

### Bug Fixes

- **storybook:** fix Chromatic build failing on FCC story files #DS-2668, closes [#DS-2668](https://github.com/alma-oss/spirit-design-system/issues/DS-2668)

### Documentation

- **repo:** use commit subjects for 5.0.0 backwards-incompatible updates #DS-2683, closes [#DS-2683](https://github.com/alma-oss/spirit-design-system/issues/DS-2683)
- **web-react:** make partial-conflict components renderable in docsite preview, closes [#DS-2221](https://github.com/alma-oss/spirit-design-system/issues/DS-2221)
- **web-react:** make rest of the components renderable in docsite preview, closes [#DS-2221](https://github.com/alma-oss/spirit-design-system/issues/DS-2221)

## [5.1.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web-react@5.0.0...@alma-oss/spirit-web-react@5.1.0) (2026-07-13)

### Features

- **web-react:** introduce `spacing` prop for ButtonLink to set gap #DS-2344, closes [#DS-2344](https://github.com/alma-oss/spirit-design-system/issues/DS-2344)

### Bug Fixes

- **web-react:** add missing export of the CharacterCounter component
- **web, web-react:** use stretch alignment for FieldGroup children flex wrap

### Chores

- **repo:** remove ai co-author trailers from changelogs #DS-2670, closes [#DS-2670](https://github.com/alma-oss/spirit-design-system/issues/DS-2670)

## [5.0.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web-react@4.9.0...@alma-oss/spirit-web-react@5.0.0) (2026-07-08)

### ⚠ BREAKING CHANGES

- **web,web-react:** align File and FileUpload with design changes #DS-2554
- **web,web-react:** drop examples with emphasized label in the Toggle and Checkbox
- **web,web-react:** remove formFieldMode and vertical spacing from form field components
- **web,web-react:** replace `link-stretched` with `element-stretched` helper class #DS-2653
- **web:** align Pagination with new design #DS-2554
- **web-react:** align `Toast` with new design #DS-2554
- **web:** align `Tag` with new design #DS-2554
- **web:** align `Navigation` with new design #DS-2554
- **web:** align `Button` sizes with action typography tokens #DS-2554
- **web,web-react:** use padding for Checkbox, Radio, and Toggle vertical spacings
- **web-react:** remove `hideOnCollapse` from `UncontrolledCollapse`
- **web,web-react:** expose `DrawerPanel` composition sub-components #DS-2656
- **web-react:** add `CloseButton` and remove component-specific close buttons #DS-2216
- **web-react:** update Toggle component to use composition #DS-564
- **web,web-react:** replace `TooltipCloseButton` button with `ControlButton`
- **web,web-react:** replace `ToastBar` close button with `ControlButton` #DS-2216
- **web,web-react:** replace `Button` with `ControlButton` in `ModalCloseButton` #DS-2216
- **web,web-react:** replace `DrawerCloseButton` with `ControlButton` in `Drawer` #DS-2216
- **web-react:** update Radio component to use composition #DS-564
- **web-react:** update Checkbox component to use composition
- **web,web-react:** compose Item content with slots #DS-2586
- **web,web-react:** use disabled utility for disabled color-scheme states #DS-2468
- **repo:** drop support for Node.js v20 and require Node.js v22 #DS-2597
- **web-react:** stabilize FileUpload and File, remove FileUploader #DS-2592
- **web-react:** introduce NavigationItem slots #DS-2523
- **web,web-react:** remove `ControlButton` expanded size scale feature flag #DS-2216
- **web-react:** remove Stack StackItem deprecation notice #DS-2639
- **web-react:** stabilize UNSTABLE_Header and remove deprecated Header
- **web,web-react:** rename ScrollView's arrows to controls #DS-2271
- **web,web-react:** remove inline modifier from `ValidationText` components
- **web-react:** rename hasValidationStateIcon to validationStateIcon #DS-2490
- **web,web-react:** drop has prefix from Stack CSS modifiers #DS-1916
- **web,web-react:** derive `ControlButton` colors from color scheme #DS-2591
- **web,web-react:** replace check-plain with success icon for success state #DS-2098
- **web:** update typography in ValidationText to use regular weight #DS-2472
- **web,web-react:** the Icon now inherits composition size unless it explicitly overrides it
- **web,web-react:** migrate `Tag` to color schemes #DS-2456
- **web,web-react:** migrate `Button` and `ButtonLink` to color schemes
- **web,web-react:** migrate `TooltipPopover` to neutral color-scheme
- **web,web-react:** migrate `Alert` to color schemes
- **web,web-react:** use `InputContainer` in `UNSTABLE_Picker` #DS-564
- **web,web-react:** remove deprecated `isBlock` prop from Button and ButtonLink #DS-1897
- **web:** use InputContainer in TextArea #DS-564
- **web,web-react:** drop `Tag` appearance feature flag #DS-2456
- **web,web-react:** remove deprecated `row` direction value from `Flex` #DS-1629

### Features

- **demo:** stabilize Header component references
- **web-react:** add `CloseButton` and remove component-specific close buttons #DS-2216, closes [#DS-2216](https://github.com/alma-oss/spirit-design-system/issues/DS-2216)
- **web-react:** add color scheme classes to ToastBar
- **web-react:** add color scheme utilities and update pill and tag
- **web-react:** add dropdown popover keyboard support #DS-2501, closes [#DS-2501](https://github.com/alma-oss/spirit-design-system/issues/DS-2501)
- **web-react:** add isStretched prop to extend clickable area of Link
- **web-react:** align `Toast` with new design #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web-react:** allow ControlButton size inheritance #DS-2549, closes [#DS-2549](https://github.com/alma-oss/spirit-design-system/issues/DS-2549)
- **web-react:** enable spirit/no-xlink-href lint rule
- **web-react:** introduce `ActionText` component #DS-2663, closes [#DS-2663](https://github.com/alma-oss/spirit-design-system/issues/DS-2663)
- **web-react:** introduce `CaptionText` component #DS-2664, closes [#DS-2664](https://github.com/alma-oss/spirit-design-system/issues/DS-2664)
- **web-react:** introduce `spacing` prop for Button, ButtonLink & ControlButton to set gap #DS-2344, closes [#DS-2344](https://github.com/alma-oss/spirit-design-system/issues/DS-2344)
- **web-react:** introduce NavigationItem slots #DS-2523, closes [#DS-2523](https://github.com/alma-oss/spirit-design-system/issues/DS-2523)
- **web-react:** introduce outline variant to form fields #DS-2502, closes [#DS-2502](https://github.com/alma-oss/spirit-design-system/issues/DS-2502)
- **web-react:** rename hasValidationStateIcon to validationStateIcon #DS-2490, closes [#DS-2490](https://github.com/alma-oss/spirit-design-system/issues/DS-2490)
- **web-react:** stabilize FileUpload and File, remove FileUploader #DS-2592, closes [#DS-2592](https://github.com/alma-oss/spirit-design-system/issues/DS-2592)
- **web-react:** stabilize UNSTABLE_Header and remove deprecated Header
- **web-react:** update Checkbox component to use composition
- **web-react:** update Radio component to use composition #DS-564, closes [#DS-564](https://github.com/alma-oss/spirit-design-system/issues/DS-564)
- **web-react:** update Toggle component to use composition #DS-564, closes [#DS-564](https://github.com/alma-oss/spirit-design-system/issues/DS-564)
- **web-react:** use placement helpers in Dropdown and Tooltip #DS-1104, closes [#DS-1104](https://github.com/alma-oss/spirit-design-system/issues/DS-1104)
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
- **web:** align `Button` sizes with action typography tokens #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align `Navigation` with new design #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align `Tag` with new design #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)
- **web:** align Pagination with new design #DS-2554, closes [#DS-2554](https://github.com/alma-oss/spirit-design-system/issues/DS-2554)

### Bug Fixes

- **web-react:** fix `File` naming collision in modal image preview story
- **web-react:** placement offset from CSS variable and guard Floating UI coords in Tooltip
- **web-react:** resolve type error in `UncontrolledSplitButton` icon name prop
- **web-react:** unify ButtonLink demos with Button
- **web-react:** use correct generic type E instead of T in Button and ControlButton
- **web,web-react:** dropdown placement default in context and modal placement demo
- **web,web-react:** make File, FileUpload and Picker work with detached form subcomponents
- **web,web-react:** simplify Item SCSS and use utility classes for bg and text
- **web,web-react:** use padding for Checkbox, Radio, and Toggle vertical spacings
- **web:** add missing `.Icon` class to SVG sprite elements
- **web:** update typography in ValidationText to use regular weight #DS-2472, closes [#DS-2472](https://github.com/alma-oss/spirit-design-system/issues/DS-2472)

### Documentation

- **repo:** complete v5 migration audit before release merge
- update references and migration guides for Header stabilization
- **web-react:** make FieldGroup radio and checkbox demos interactive
- **web-react:** replace deprecated xlink:href with href in component docs, closes [#DS-2487](https://github.com/alma-oss/spirit-design-system/issues/DS-2487)
- **web, web-react:** update form field components docs #DS-2653, closes [#DS-2653](https://github.com/alma-oss/spirit-design-system/issues/DS-2653)
- **web,web-react:** do not apply typography styles on the text inside InputDetails
- **web,web-react:** drop examples with emphasized label in the Toggle and Checkbox
- **web,web-react:** update picker demo tags
- **web,web-react:** use small buttons in the Header
- **web:** fix inconsistent spacing in `Picker` demo

### Chores

- **repo:** drop support for Node.js v20 and require Node.js v22 #DS-2597, closes [#DS-2597](https://github.com/alma-oss/spirit-design-system/issues/DS-2597)

### Code Refactoring

- **demo:** remove ContainerBlockFormattingContext demo
- **demo:** wrap Stack children in StackItem #DS-2639, closes [#DS-2639](https://github.com/alma-oss/spirit-design-system/issues/DS-2639)
- **repo:** replace deprecated Flex's direction values in Footer demos #DS-1629, closes [#DS-1629](https://github.com/alma-oss/spirit-design-system/issues/DS-1629)
- **web-react:** align `InputDetails` disabled state with context #DS-2496, closes [#DS-2496](https://github.com/alma-oss/spirit-design-system/issues/DS-2496)
- **web-react:** extract `HelperText` and move `useAriaIds` to shared hooks #DS-2398, closes [#DS-2398](https://github.com/alma-oss/spirit-design-system/issues/DS-2398)
- **web-react:** introduce standalone `ValidationText` and update all components #DS-2398, closes [#DS-2398](https://github.com/alma-oss/spirit-design-system/issues/DS-2398)
- **web-react:** remove `hideOnCollapse` from `UncontrolledCollapse`
- **web-react:** remove Stack StackItem deprecation notice #DS-2639, closes [#DS-2639](https://github.com/alma-oss/spirit-design-system/issues/DS-2639)
- **web-react:** rename formFieldVariant to formFieldMode across components
- **web-react:** standalone `Label`, merge context without spreading to DOM #DS-2398, closes [#DS-2398](https://github.com/alma-oss/spirit-design-system/issues/DS-2398)
- **web-react:** unify toggle dom order with checkbox #DS-2322, closes [#DS-2322](https://github.com/alma-oss/spirit-design-system/issues/DS-2322)
- **web-react:** use Flex and utilities instead of own FieldGroup styles #DS-564, closes [#DS-564](https://github.com/alma-oss/spirit-design-system/issues/DS-564)
- **web-react:** use InputContainer and InputAddon in form fields #DS-2548, closes [#DS-2548](https://github.com/alma-oss/spirit-design-system/issues/DS-2548)
- **web-react:** use updated Slider styles #DS-564, closes [#DS-564](https://github.com/alma-oss/spirit-design-system/issues/DS-564)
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
- **web:** use InputContainer in TextArea #DS-564, closes [#DS-564](https://github.com/alma-oss/spirit-design-system/issues/DS-564)

### Tests

- **demo:** use stabilized File Upload components in React Image Crop demo
- **web-react:** expand ValidationText test coverage
- **web-react:** remove deprecated xmlns:xlink from valid SVG attributes, closes [#DS-2487](https://github.com/alma-oss/spirit-design-system/issues/DS-2487)
- **web-react:** simplify `colorSchemePropsTest` — one prop per test

## [4.9.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web-react@4.8.0...@alma-oss/spirit-web-react@4.9.0) (2026-07-01)

### Features

- **web-react:** convert `SkeletonShape` width/height output from px to rem #DS-2393, closes [#DS-2393](https://github.com/alma-oss/spirit-design-system/issues/DS-2393)
- **web-react:** support interaction-only upload disabled mode

### Bug Fixes

- **web-react:** fix truncation of UNSTABLE_File's label #DS-2658, closes [#DS-2658](https://github.com/alma-oss/spirit-design-system/issues/DS-2658)
- **web:** fix `Toast` z-index with css variable override #DS-2579, closes [#DS-2579](https://github.com/alma-oss/spirit-design-system/issues/DS-2579)

### Documentation

- **repo:** add px-to-rem conversion guide and update package READMEs #DS-2393, closes [#DS-2393](https://github.com/alma-oss/spirit-design-system/issues/DS-2393)
- **storybook:** introduce file upload composition #DS-2577, closes [#DS-2577](https://github.com/alma-oss/spirit-design-system/issues/DS-2577)
- **web-react:** document rem usage in `Icon`, `Skeleton`, `Modal`, `TextArea` #DS-2393, closes [#DS-2393](https://github.com/alma-oss/spirit-design-system/issues/DS-2393)

## [4.8.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web-react@4.7.0...@alma-oss/spirit-web-react@4.8.0) (2026-06-02)

### Features

- **web, web-react:** add popoverProps and labelProps to Picker #DS-2568, closes [#DS-2568](https://github.com/alma-oss/spirit-design-system/issues/DS-2568)

### Code Refactoring

- **web-react:** use Grid and Stack in `UNSTABLE_FileUpload` demos

## [4.7.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web-react@4.6.1...@alma-oss/spirit-web-react@4.7.0) (2026-05-21)

### Features

- **web-react:** deprecate FileUploader component and subcomponents #DS-2444, closes [#DS-2444](https://github.com/alma-oss/spirit-design-system/issues/DS-2444)

### Documentation

- **web-react:** update missing prop on PickerItem

### Chores

- **web-react:** fix subpath type declarations not resolving, closes [#DS-2561](https://github.com/alma-oss/spirit-design-system/issues/DS-2561)

## [4.6.1](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web-react@4.6.0...@alma-oss/spirit-web-react@4.6.1) (2026-05-18)

### Bug Fixes

- **web-react:** fix type for containerProps #DS-2561, closes [#DS-2561](https://github.com/alma-oss/spirit-design-system/issues/DS-2561)

## [4.6.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web-react@4.5.0...@alma-oss/spirit-web-react@4.6.0) (2026-05-15)

### Features

- **web-react:** add `I18nProvider` and merged translations #DS-2210, closes [#DS-2210](https://github.com/alma-oss/spirit-design-system/issues/DS-2210)
- **web-react:** add Picker examples #DS-2504, closes [#DS-2504](https://github.com/alma-oss/spirit-design-system/issues/DS-2504)
- **web-react:** introduce CardArticle in Figma Code Connect #DS-2406, closes [#DS-2406](https://github.com/alma-oss/spirit-design-system/issues/DS-2406)
- **web-react:** introduce unstable Table component
- **web-react:** replace px with rem #DS-2392, closes [#DS-2392](https://github.com/alma-oss/spirit-design-system/issues/DS-2392)

### Bug Fixes

- **web-react:** add disabled class for ControlButton when UNSTABLE_File is disabled
- **web-react:** export ToastContext
- **web-react:** extend Table demos to cover all web demos
- **web-react:** fix invalid Figma Code Connect for various components
- **web-react:** switch specificity of style utilities and escape hatches, closes [#DS-2234](https://github.com/alma-oss/spirit-design-system/issues/DS-2234)

### Documentation

- **web-react:** add missing files and directories to component's file hierarchy
- **web-react:** introduce composition for Card article #DS-2406, closes [#DS-2406](https://github.com/alma-oss/spirit-design-system/issues/DS-2406)
- **web-react:** make Accordion renderable in docsite preview, closes [#DS-2222](https://github.com/alma-oss/spirit-design-system/issues/DS-2222)
- **web-react:** make all components renderable in docsite preview
- **web-react:** pilot move of figma connection to stories

### Chores

- **repo:** enforce empty line before expect groups in tests

### Styles

- **web-react:** unify the notation for classes in style props hooks

### Code Refactoring

- **web-react:** remove TransferProps from components
- **web-react:** rename defaultLabels to defaultTranslations #DS-2210, closes [#DS-2210](https://github.com/alma-oss/spirit-design-system/issues/DS-2210)

## [4.5.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web-react@4.4.2...@alma-oss/spirit-web-react@4.5.0) (2026-04-13)

### Features

- **web-react:** add FieldDetails component #DS-2454 ([f4d21fc](https://github.com/alma-oss/spirit-design-system/commit/f4d21fc03e846a02768efebb805eab4e0ae2ce28)), closes [#DS-2454](https://github.com/alma-oss/spirit-design-system/issues/DS-2454)
- **web-react:** align DropdownPopover props with standard div attributes #DS-2359 ([496f632](https://github.com/alma-oss/spirit-design-system/commit/496f6325d895aabbca27dd3a601e157c449f674f)), closes [#DS-2359](https://github.com/alma-oss/spirit-design-system/issues/DS-2359)
- **web-react:** align UNSTABLE_FileUpload with web package #DS-2489 ([57aa680](https://github.com/alma-oss/spirit-design-system/commit/57aa6806061e8ab956cd0c14b15d416e5e69d30c)), closes [#DS-2489](https://github.com/alma-oss/spirit-design-system/issues/DS-2489)
- **web-react:** allow `Heading` or `Text` as card title alternative #DS-2441 ([cfc220b](https://github.com/alma-oss/spirit-design-system/commit/cfc220b4262b7be0fa0bdbb279404d53989582af)), closes [#DS-2441](https://github.com/alma-oss/spirit-design-system/issues/DS-2441)
- **web-react:** implement RouterProvider context to components ([7ad5b0b](https://github.com/alma-oss/spirit-design-system/commit/7ad5b0b2dbd153dd7cba2065682a5a3f477b2226))
- **web-react:** introduce counter to textarea #DS-2300 ([6ef377d](https://github.com/alma-oss/spirit-design-system/commit/6ef377d7e30ad7dcd3166cbc343855e857fbb30d)), closes [#DS-2300](https://github.com/alma-oss/spirit-design-system/issues/DS-2300)
- **web-react:** introduce Picker component #DS-2359 ([9fd982e](https://github.com/alma-oss/spirit-design-system/commit/9fd982e3fd30e22ae71a42c64ae4efbd034712f2)), closes [#DS-2359](https://github.com/alma-oss/spirit-design-system/issues/DS-2359)
- **web-react:** introduce RouterProvider for client-side routing ([30e0845](https://github.com/alma-oss/spirit-design-system/commit/30e0845d25b3f92ea19ea31b8e678cf958007253))
- **web-react:** introduce UNSTABLE_File #DS-2489 ([0ecdef2](https://github.com/alma-oss/spirit-design-system/commit/0ecdef29ec1549cfd0490a8128a523cf872f8343)), closes [#DS-2489](https://github.com/alma-oss/spirit-design-system/issues/DS-2489)
- **web-react:** introduce useSelectionState hook #DS-2359 ([9fdb233](https://github.com/alma-oss/spirit-design-system/commit/9fdb23305c2863e34bf4326f304e2feb2a2a0028)), closes [#DS-2359](https://github.com/alma-oss/spirit-design-system/issues/DS-2359)
- **web, web-react:** add `ControlButton` expanded size scale behind feature flag #DS-2452 ([ffbd017](https://github.com/alma-oss/spirit-design-system/commit/ffbd017ad6983a70df9f2175375ddcbce1394cf9)), closes [#DS-2452](https://github.com/alma-oss/spirit-design-system/issues/DS-2452)
- **web, web-react:** introduce feature flag for new `Tag` appearance #DS-2455 ([5ca290f](https://github.com/alma-oss/spirit-design-system/commit/5ca290f717b964849d1b7819469dbe8bc167ec4f)), closes [#DS-2455](https://github.com/alma-oss/spirit-design-system/issues/DS-2455)
- **web,web-react:** disabled state with ControlButton ([57d2757](https://github.com/alma-oss/spirit-design-system/commit/57d27579fe0d478f68b3793ab88a7f3604a4cbf1))

### Bug Fixes

- **web-react:** component Button elementType vs Stack PropsContext ([867829c](https://github.com/alma-oss/spirit-design-system/commit/867829cb0209bfc0556e724bb08ffc723830a564))
- **web-react:** normalize CardLink typings to PolymorphicComponent ([03176fe](https://github.com/alma-oss/spirit-design-system/commit/03176fe0d3a32315d0edf55502ea0fa7cd5875fb))
- **web-react:** remove name attribute from fileuploader root div #DS-1594 ([f5dd4e6](https://github.com/alma-oss/spirit-design-system/commit/f5dd4e6b7efa8978c4f7c65a82df03e9e0272885)), closes [#DS-1594](https://github.com/alma-oss/spirit-design-system/issues/DS-1594)

### Documentation

- **web-react:** standardize README code examples #DS-2421 ([7ed66db](https://github.com/alma-oss/spirit-design-system/commit/7ed66dbf93033a1d4a49bfdb07b0d3df59ead511)), closes [#DS-2421](https://github.com/alma-oss/spirit-design-system/issues/DS-2421)

### Chores

- **repo:** introduce HTML eslint config #DS-2492 ([3639a2e](https://github.com/alma-oss/spirit-design-system/commit/3639a2ec06dbaea4181704137af636cc30ee8e7d)), closes [#DS-2492](https://github.com/alma-oss/spirit-design-system/issues/DS-2492)
- **web-react:** defined dependency on design tokens while type checking ([7c8376d](https://github.com/alma-oss/spirit-design-system/commit/7c8376d78091add503e81878258b5ea9f97d4c67))
- **web-react:** use nx for running lint script ([e97acdd](https://github.com/alma-oss/spirit-design-system/commit/e97acdd60e9e0122dbaa2cde9c27987baa9387ca))

### Styles

- **repo:** require empty line before expect statement ([01e37c6](https://github.com/alma-oss/spirit-design-system/commit/01e37c692852a697b2768b41e0dd03e77d2a21fb))
- **web-react:** remove ts ignore comments in demo files ([fecb723](https://github.com/alma-oss/spirit-design-system/commit/fecb72326f59a1f0baad252519b5c5a529a2dfc6))
- **web-react:** set lint dependency and remove unrelevant eslint ignores from demo files ([c760a08](https://github.com/alma-oss/spirit-design-system/commit/c760a081c5e24f3e752ec5be9afad4b75fa51ecc))
- **web-react:** use framework package instead of reanderer package in stories ([1651620](https://github.com/alma-oss/spirit-design-system/commit/16516202ee85d84cbca5785c090f369775377774))

### Code Refactoring

- **web-react:** remove UNSTABLE_Attachment #DS-2489 ([51872e9](https://github.com/alma-oss/spirit-design-system/commit/51872e99b5dc260761adead1b7c9c099050abef6)), closes [#DS-2489](https://github.com/alma-oss/spirit-design-system/issues/DS-2489)
- **web-react:** unify approach to aria id references using useAriaIdRefs hook ([fdb5d9c](https://github.com/alma-oss/spirit-design-system/commit/fdb5d9ce37af6e5e9be9b2d343496bce9804cf2a))

### Tests

- **e2e:** update visual regression test for UNSTABLE_File ([cb2f173](https://github.com/alma-oss/spirit-design-system/commit/cb2f1734dfe411edf8cc3ec7f4d782b4b3fc68d9))
- **web-react:** use localName instead of tagName in element assertions ([b625378](https://github.com/alma-oss/spirit-design-system/commit/b625378dc9f3cdcb84d8b086f956b199f8b7f1eb))

## [4.4.2](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web-react@4.4.1...@alma-oss/spirit-web-react@4.4.2) (2026-03-05)

**Note:** Version bump only for package @alma-oss/spirit-web-react

## [4.4.1](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web-react@4.4.0...@alma-oss/spirit-web-react@4.4.1) (2026-03-04)

### Chores

- **web-react:** typo in script flag ([d7e2fdf](https://github.com/alma-oss/spirit-design-system/commit/d7e2fdfa868fa5746bb053b2b11d73c72bc2b497))

## [4.4.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web-react@4.3.0...@alma-oss/spirit-web-react@4.4.0) (2026-03-04)

### Features

- **web-react:** add 'inherit' color option to Link component to support color inheritance #DS-2372 ([6e3ade3](https://github.com/alma-oss/spirit-design-system/commit/6e3ade3d0916246bed380b82ed22dbecb3364082)), closes [#DS-2372](https://github.com/alma-oss/spirit-design-system/issues/DS-2372)
- **web-react:** add selectedDecorator to Item #DS-2423 ([8700434](https://github.com/alma-oss/spirit-design-system/commit/87004341fe552b16ba7665ea0a05e9f5336d7459)), closes [#DS-2423](https://github.com/alma-oss/spirit-design-system/issues/DS-2423)
- **web-react:** inherit elementType from `Stack` to `StackItem` when list ([6898144](https://github.com/alma-oss/spirit-design-system/commit/6898144cbd01d89179dd1eeb37e0719a73f917e9))
- **web-react:** introduce unstable file uploader and attachment #DS-2403 ([a19e1a0](https://github.com/alma-oss/spirit-design-system/commit/a19e1a0d725e1c33cc5120d2e960e4323967948f)), closes [#DS-2403](https://github.com/alma-oss/spirit-design-system/issues/DS-2403)

### Bug Fixes

- **web-react:** missing ref on Alert component ([6a473a5](https://github.com/alma-oss/spirit-design-system/commit/6a473a58a66b14ce27517104786a03fbb21616fb))

### Documentation

- **web-react:** add list element types documentation for `Accordion` #DS-2365 ([ceaeddf](https://github.com/alma-oss/spirit-design-system/commit/ceaeddf2e981d23b7611dd20b2d48f2754e085f5)), closes [#DS-2365](https://github.com/alma-oss/spirit-design-system/issues/DS-2365)
- **web-react:** introduce Implementing From Figma section to React Readme #DS-2349 ([3866fe9](https://github.com/alma-oss/spirit-design-system/commit/3866fe957ff06565f44adc109149c7e96534e39f)), closes [#DS-2349](https://github.com/alma-oss/spirit-design-system/issues/DS-2349)
- **web-react:** use `raw` import of markdown in stories ([efcfc84](https://github.com/alma-oss/spirit-design-system/commit/efcfc843a37a4d1aa30f742c34698a92ddc32a1a))
- **web-react:** use MutationObserver for reliable has-drag-and-drop class removal ([c839aeb](https://github.com/alma-oss/spirit-design-system/commit/c839aeb9c495d4bf67dde1bf5a30a095b0bd8e48))

### Chores

- **repo:** ignore `.coverage` directory globally ([986e3f2](https://github.com/alma-oss/spirit-design-system/commit/986e3f2c8ccf3f88733eefe6266093b5e269a236))
- **repo:** use catalog instead of package versions ([ddc85ee](https://github.com/alma-oss/spirit-design-system/commit/ddc85ee6813cfa80f69873f07fc1068aaf0a96d9))
- **web-react:** add missing exports for FileUpload and Attachment components ([a59a53f](https://github.com/alma-oss/spirit-design-system/commit/a59a53fe49e6688a5a0abf0186c0317bf082a14c))
- **web-react:** migrate build system from webpack to Vite ([34c578a](https://github.com/alma-oss/spirit-design-system/commit/34c578a8c9e4239200388a8ccce0edb527b82a65))
- **web-react:** use correct script for prepack and postpack hooks ([2c38436](https://github.com/alma-oss/spirit-design-system/commit/2c38436794b820c680abc9dd1d1f679f80ce6998))

### Code Refactoring

- **repo:** use localName instead of tagName for element type assertions ([0fd1b52](https://github.com/alma-oss/spirit-design-system/commit/0fd1b5239566f9264af9fbf12eab10ee527b1461))

### Tests

- **web-react:** introduce custom element serializer to keep readable inline snapshots ([ada04cd](https://github.com/alma-oss/spirit-design-system/commit/ada04cd30db475347574bb6c764f7289c56e767c))

## [4.3.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web-react@4.2.1...@alma-oss/spirit-web-react@4.3.0) (2026-02-20)

### Features

- **web-react:** implement hook for default translations ([e0d9028](https://github.com/alma-oss/spirit-design-system/commit/e0d9028f8775aa228259a7ff23b5fe266b5baa25))
- **web-react:** introduce responsive sizes in Avatar #DS-2386 ([9c6192f](https://github.com/alma-oss/spirit-design-system/commit/9c6192f9a4901216c770053f2e3ea1c7ffda1bd4)), closes [#DS-2386](https://github.com/alma-oss/spirit-design-system/issues/DS-2386)
- **web-react:** introduce sizes for NavigationAvatar #DS-2387 ([f13ff45](https://github.com/alma-oss/spirit-design-system/commit/f13ff4500dd2e205a6043887599d301b5945885b)), closes [#DS-2387](https://github.com/alma-oss/spirit-design-system/issues/DS-2387)
- **web-react:** introduce useI18n hook and default translations ([1e9859c](https://github.com/alma-oss/spirit-design-system/commit/1e9859c24a88e8950f01cab855134fedff585a2d))
- **web,web-react:** introduce alignmentY to Card ([ad89187](https://github.com/alma-oss/spirit-design-system/commit/ad8918702d125657b3141926528d9ea51813eb9f))

### Bug Fixes

- **jest-config:** add ts-node for TypeScript config files ([e63ed80](https://github.com/alma-oss/spirit-design-system/commit/e63ed80e532205105301ece3ff97d4626e6f399f))
- **web-react:** add fallback timeout to ensure dialog closes #DS-2342 ([db26ec1](https://github.com/alma-oss/spirit-design-system/commit/db26ec1a4c0cc4a2ce799faf8324e6fd74f20f81)), closes [#DS-2342](https://github.com/alma-oss/spirit-design-system/issues/DS-2342)
- **web-react:** apply isEmpty check only to whitelisted style props ([7770c12](https://github.com/alma-oss/spirit-design-system/commit/7770c12eb6860dfb1c266896e98f90ab64233109)), closes [#DS-2405](https://github.com/alma-oss/spirit-design-system/issues/DS-2405)
- **web-react:** remove TransferProps from Alert #DS-2282 ([45308dd](https://github.com/alma-oss/spirit-design-system/commit/45308ddd69cd057158b975d9fd95adb63fbc18d7)), closes [#DS-2282](https://github.com/alma-oss/spirit-design-system/issues/DS-2282)
- **web-react:** update Figma file name in config ([6dd93e2](https://github.com/alma-oss/spirit-design-system/commit/6dd93e25538d99516239c6a4725fe5dbe15d35b5))
- **web-react:** update Tooltip isDismissible Figma prop name ([5f61015](https://github.com/alma-oss/spirit-design-system/commit/5f61015a4844053a3574561e3c09dc4a41ebb1b4))

### Documentation

- **repo:** add preload="metadata" to video elements for consistent loading ([de58c5c](https://github.com/alma-oss/spirit-design-system/commit/de58c5cced2687528677bc2f467c9eb942c5556b))
- **repo:** introduce documentation about E2E tests #DS-2320 ([f5b0db3](https://github.com/alma-oss/spirit-design-system/commit/f5b0db3569ef5177b5c5b29042cd851b2cb42440)), closes [#DS-2320](https://github.com/alma-oss/spirit-design-system/issues/DS-2320)
- **repo:** migrate links in changelogs ([9feea1b](https://github.com/alma-oss/spirit-design-system/commit/9feea1b51b44ba7a7e99f73b50e311c6ea6d6f46)), closes [#DS-1626](https://github.com/alma-oss/spirit-design-system/issues/DS-1626)
- **repo:** replace `jira.lmc.cz` with `almacareer.atlassian.net` links ([aab1d4f](https://github.com/alma-oss/spirit-design-system/commit/aab1d4f8dfb3026b08d6345d673d3a1844fb6008))
- **web-react:** fix Item `elementType` in UNSTABLE_Header ([3392d55](https://github.com/alma-oss/spirit-design-system/commit/3392d553cabc3883414c21b5c802ce740f31d7a9))
- **web-react:** introduce code style for typings ([f2cc6ef](https://github.com/alma-oss/spirit-design-system/commit/f2cc6eff51e124febb08234ff5b663a47ea6940d)), closes [#DS-2416](https://github.com/alma-oss/spirit-design-system/issues/DS-2416)
- **web-react:** migrate links to alma-oss github organization ([534e826](https://github.com/alma-oss/spirit-design-system/commit/534e82670be66768782f393e7de7c047c98b9afa)), closes [#DS-1626](https://github.com/alma-oss/spirit-design-system/issues/DS-1626)
- **web-react:** reformat malformed changelog ([f0766b1](https://github.com/alma-oss/spirit-design-system/commit/f0766b1a49b6fde3e3f638ce4f625277ac950120))
- **web-react:** set icon colors in markers in Timeline demo ([36fb058](https://github.com/alma-oss/spirit-design-system/commit/36fb058b05fb7b9c5b06ebd14810fe3e2c49328b))
- **web-react:** use correct color prop on Text component in EmptyState ([35b1140](https://github.com/alma-oss/spirit-design-system/commit/35b11409753cb3513b356b9c7af04d5ab8325a09))
- **web, web-react:** document responsive `Button` and `ButtonLink` #DS-2311 ([052faa9](https://github.com/alma-oss/spirit-design-system/commit/052faa9810aa12dd155ca9b39b6d06354a2babf3)), closes [#DS-2311](https://github.com/alma-oss/spirit-design-system/issues/DS-2311)

### Dependencies

- Update dependency typescript to v5.8.3 ([6ae7ebc](https://github.com/alma-oss/spirit-design-system/commit/6ae7ebc8acf23c0237a000de719f7b5a522c1eee))

### Chores

- **deps:** update all non-major dependencies ([e568ea0](https://github.com/alma-oss/spirit-design-system/commit/e568ea051d0b4b216646d09193aeb033dcc2ccf6))
- **deps:** update build tools non-major ([8db171a](https://github.com/alma-oss/spirit-design-system/commit/8db171a2f9dc811a16b4bbb088063bb26ade237e))
- **deps:** update compile tools non-major ([95f1928](https://github.com/alma-oss/spirit-design-system/commit/95f192895d74c15473c3da4df3738d8eb89d9d9a))
- **deps:** update dependency webpack to v5.104.1 [security] ([1066ef6](https://github.com/alma-oss/spirit-design-system/commit/1066ef62caf9e5a40fab356e5e6528af94775fab))
- **deps:** update eslint plugins and configs non-major ([5f56654](https://github.com/alma-oss/spirit-design-system/commit/5f5665474d2ad3e1f2729bfe51ff6f7be1b934c7))
- **deps:** update monorepo:storybook to v10.2.3 ([14cfcd6](https://github.com/alma-oss/spirit-design-system/commit/14cfcd6c5e1e08d912dcb0204e603d24f0a385e7))
- **deps:** update monorepo:storybook to v10.2.4 ([b674e7f](https://github.com/alma-oss/spirit-design-system/commit/b674e7fb412974515c97647b460f2faccc3ea29c))
- **deps:** update types non-major ([b1c747b](https://github.com/alma-oss/spirit-design-system/commit/b1c747b6eb1ab3b31fc0be2877ecf240cc2698f4))
- **repo:** delete last residuals of the Twig package ([d439ea5](https://github.com/alma-oss/spirit-design-system/commit/d439ea55d912a32fb83a87a7aa899cd40f013f57))
- **repo:** enable provenance publishing ([6d9078d](https://github.com/alma-oss/spirit-design-system/commit/6d9078d27a6c762872f798a200767c44189acbce)), closes [#DS-2171](https://github.com/alma-oss/spirit-design-system/issues/DS-2171)
- **repo:** migrate packages repository url to alma-oss github organization ([ff2e427](https://github.com/alma-oss/spirit-design-system/commit/ff2e427a97da8d1e42b386e1701905ec203770a4)), closes [#DS-1626](https://github.com/alma-oss/spirit-design-system/issues/DS-1626)
- **web-react:** add storybook dev dep due to missing types ([0525a59](https://github.com/alma-oss/spirit-design-system/commit/0525a5962a0d34d6821a45ecb5650b715e2471de))

### Styles

- **repo:** reformat code after prettier package upgrade ([eafcce5](https://github.com/alma-oss/spirit-design-system/commit/eafcce50df23ebf6095556c27dbbff4d81b16857))
- **web-react:** reconfigure `react-refresh` eslint plugin after upgrade ([85ac6fa](https://github.com/alma-oss/spirit-design-system/commit/85ac6fac6dfa771e69470c68da8649fe88593828))

### Code Refactoring

- **web-react:** fix issues in typings after dependency upgrades ([f9f1854](https://github.com/alma-oss/spirit-design-system/commit/f9f1854a06940b29d14e0da3282713048d1e5c53))
- **web-react:** introduce simplified polymorphic elementType prop with ref ([6706e06](https://github.com/alma-oss/spirit-design-system/commit/6706e06384948971b1aeaee2c83f3f8289315c37)), closes [#DS-2416](https://github.com/alma-oss/spirit-design-system/issues/DS-2416)
- **web-react:** migrate all components to polymorphic prop ([682486a](https://github.com/alma-oss/spirit-design-system/commit/682486ac8a3d84c1c28ac92c6e7fca696cae510b)), closes [#DS-2416](https://github.com/alma-oss/spirit-design-system/issues/DS-2416)
- **web-react:** more stricter types after package upgrades ([f76584e](https://github.com/alma-oss/spirit-design-system/commit/f76584e1f0434e63b6a95be5b1a831ec932d0fb2))
- **web-react:** retype non-polymorphic component using ref forwarding ([777b394](https://github.com/alma-oss/spirit-design-system/commit/777b3945bf78449eddac5fd1d2ab8c586a84491f))
- **web-react:** typescript generics normalization ([20d7ce6](https://github.com/alma-oss/spirit-design-system/commit/20d7ce647308b93f909b68957f6fa85610c8cb3d))
- **web-react:** unify naming for `constants.ts` file ([c59af29](https://github.com/alma-oss/spirit-design-system/commit/c59af29c1dc133db90b9cb5faf8102dceee7f643))

### Tests

- **repo:** normalize vizual inconsistencies in e2e tests ([e0e4e1e](https://github.com/alma-oss/spirit-design-system/commit/e0e4e1e5849fe9ef5359657cfe3450f8d0b56b57))
- **repo:** replace external media in the Card component with local encoded data ([bb81716](https://github.com/alma-oss/spirit-design-system/commit/bb81716c1aae8999737dab452531040d4feb6413))
- **web-react:** cover responsive Button with accessibility test #DS-2311 ([19b15d4](https://github.com/alma-oss/spirit-design-system/commit/19b15d4638159958979870641b0250e5e05078c3)), closes [#DS-2311](https://github.com/alma-oss/spirit-design-system/issues/DS-2311)

## [4.2.1](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web-react@4.2.0...@alma-oss/spirit-web-react@4.2.1) (2026-02-04)

### Features

- **web-react:** accessibility - connect badge with PricingPlan heading #DS-2180 ([83eb54f](https://github.com/alma-oss/spirit-design-system/commit/83eb54f2b))
- **web-react:** introduce Figma Code Connect in UNSTABLE_Header #DS-2343 ([8855ab4](https://github.com/alma-oss/spirit-design-system/commit/8855ab4ed))
- **web-react:** introduce Figma Code Connect to Accordion #DS-2343 ([e922ae7](https://github.com/alma-oss/spirit-design-system/commit/e922ae779))
- **web-react:** introduce `Hidden` component #DS-2311 ([030d4d8](https://github.com/alma-oss/spirit-design-system/commit/030d4d8f2))
- **web-react:** allow responsive isSymmetrical in ControlButton #DS-2311 ([81e8956](https://github.com/alma-oss/spirit-design-system/commit/81e895694))
- **web-react:** allow responsive isSymmetrical in Button and ButtonLink #DS-2311 ([680d1fa](https://github.com/alma-oss/spirit-design-system/commit/680d1fa8b))
- **web-react:** introduce Figma Code Connect to Card #DS-2343 ([da710a2](https://github.com/alma-oss/spirit-design-system/commit/da710a295))
- **web-react:** implement Figma Code Connect for FileUploader #DS-2343 ([43f36aa](https://github.com/alma-oss/spirit-design-system/commit/43f36aaa2))

### Bug Fixes

- **web-react:** clean up ESLint directives and improve code consistency across demo files ([d29fb2f](https://github.com/alma-oss/spirit-design-system/commit/d29fb2f0d))
- **web-react:** provide `aria-current="page"` for active PaginationLink #DS-2354 ([8cfd404](https://github.com/alma-oss/spirit-design-system/commit/8cfd4046c))
- **web-react:** minor fixes across Figma Code Connect files #DS-2343 ([4975057](https://github.com/alma-oss/spirit-design-system/commit/4975057f8))

### Code Refactoring

- **web-react:** use named imports for React and ReactDOM constructs #DS-2364 ([d6e08cd](https://github.com/alma-oss/spirit-design-system/commit/d6e08cddd))

### Styles

- **web-react:** create eslint rule for using underscore dangle for internal components ([13a0d5d](https://github.com/alma-oss/spirit-design-system/commit/13a0d5d9f))

<a name="4.2.0"></a>

# [4.2.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web-react@4.1.0...@alma-oss/spirit-web-react@4.2.0) (2026-01-21)

### Bug Fixes

- **web-react:** Allow ref in Box types [#DS-2321](https://github.com/alma-oss/spirit-design-system/issues/DS-2321) ([72f604b](https://github.com/alma-oss/spirit-design-system/commit/72f604b))
- **web-react:** Drop Transfer Props from Flex component [#DS-2282](https://github.com/alma-oss/spirit-design-system/issues/DS-2282) ([19c6ed1](https://github.com/alma-oss/spirit-design-system/commit/19c6ed1))
- **web-react:** Drop Transfer Props from Grid component [#DS-2282](https://github.com/alma-oss/spirit-design-system/issues/DS-2282) ([9d59f12](https://github.com/alma-oss/spirit-design-system/commit/9d59f12))
- **web-react:** ElementType fix in Accordion [#DS-2181](https://github.com/alma-oss/spirit-design-system/issues/DS-2181) ([72b6926](https://github.com/alma-oss/spirit-design-system/commit/72b6926))
- **web-react:** ElementType fix in Accordion [#DS-2181](https://github.com/alma-oss/spirit-design-system/issues/DS-2181) ([70f5ddd](https://github.com/alma-oss/spirit-design-system/commit/70f5ddd))
- **web-react:** Fix FCC with variants for Skeleton [#DS-2343](https://github.com/alma-oss/spirit-design-system/issues/DS-2343) ([73dc6c3](https://github.com/alma-oss/spirit-design-system/commit/73dc6c3))
- **web-react:** Prevent ScrollView arrows from scrolling beyond content bounds on iOS [#DS-2239](https://github.com/alma-oss/spirit-design-system/issues/DS-2239) ([0a37dc4](https://github.com/alma-oss/spirit-design-system/commit/0a37dc4))

### Chores

- **repo:** Upgrade Storybook to v10 [#DS-2141](https://github.com/alma-oss/spirit-design-system/issues/DS-2141) ([138a6dc](https://github.com/alma-oss/spirit-design-system/commit/138a6dc))
- **web-react:** Correct peer dependency versions after major release ([01300b6](https://github.com/alma-oss/spirit-design-system/commit/01300b6))
- **web-react:** Upgrade `@figma/code-connect` package [#DS-2343](https://github.com/alma-oss/spirit-design-system/issues/DS-2343) ([409e78f](https://github.com/alma-oss/spirit-design-system/commit/409e78f))

### Documentation

- **web-react:** Order of the ScrollView demos has been swapped [#DS-2239](https://github.com/alma-oss/spirit-design-system/issues/DS-2239) ([ccaed43](https://github.com/alma-oss/spirit-design-system/commit/ccaed43))

### Features

- **web-react:** Add Checkbox and Radio to Figma Code Connect [#DS-2297](https://github.com/alma-oss/spirit-design-system/issues/DS-2297) ([dc0850e](https://github.com/alma-oss/spirit-design-system/commit/dc0850e))
- **web-react:** Add default aria strings to components ([9c6525c](https://github.com/alma-oss/spirit-design-system/commit/9c6525c))
- **web-react:** Add EmptyState and FieldGroup to Figma Code Connect [#DS-2333](https://github.com/alma-oss/spirit-design-system/issues/DS-2333) ([515f212](https://github.com/alma-oss/spirit-design-system/commit/515f212))
- **web-react:** Add Figma Code Connect to ActionGroup and ControlButton [#DS-2333](https://github.com/alma-oss/spirit-design-system/issues/DS-2333) ([f4ef449](https://github.com/alma-oss/spirit-design-system/commit/f4ef449))
- **web-react:** Add Figma Code Connect to Drawer and Modal [#DS-2333](https://github.com/alma-oss/spirit-design-system/issues/DS-2333) ([bca539f](https://github.com/alma-oss/spirit-design-system/commit/bca539f))
- **web-react:** Add Figma Code Connect to Dropdown and SplitButton [#DS-2333](https://github.com/alma-oss/spirit-design-system/issues/DS-2333) ([cba09f4](https://github.com/alma-oss/spirit-design-system/commit/cba09f4))
- **web-react:** Add IconBox, PartnerLogo, ScrollView and Slider to Figma Code Connect [#DS-2297](https://github.com/alma-oss/spirit-design-system/issues/DS-2297) ([372bca3](https://github.com/alma-oss/spirit-design-system/commit/372bca3))
- **web-react:** Add Item to Figma Code Connect [#DS-2343](https://github.com/alma-oss/spirit-design-system/issues/DS-2343) ([86d003b](https://github.com/alma-oss/spirit-design-system/commit/86d003b))
- **web-react:** Add SegmentedControl, Skeleton and Toggle to Figma Code Connect [#DS-2333](https://github.com/alma-oss/spirit-design-system/issues/DS-2333) ([95d0f24](https://github.com/alma-oss/spirit-design-system/commit/95d0f24))
- **web-react:** Add Spinner, Stack and TextArea to Figma Code Connect [#DS-2297](https://github.com/alma-oss/spirit-design-system/issues/DS-2297) ([caa88d3](https://github.com/alma-oss/spirit-design-system/commit/caa88d3))
- **web-react:** Add Timeline to Figma Code Connect [#DS-2343](https://github.com/alma-oss/spirit-design-system/issues/DS-2343) ([daefcc0](https://github.com/alma-oss/spirit-design-system/commit/daefcc0))
- **web-react:** Allow elementType for Footer component [#DS-2133](https://github.com/alma-oss/spirit-design-system/issues/DS-2133) ([070a3b3](https://github.com/alma-oss/spirit-design-system/commit/070a3b3))
- **web-react:** Introduce Figma Code Connect to Tabs, Toast & Tooltip [#DS-2343](https://github.com/alma-oss/spirit-design-system/issues/DS-2343) ([70e964b](https://github.com/alma-oss/spirit-design-system/commit/70e964b))
- **web-react:** Properly mock icons in the unit tests [#DS-2123](https://github.com/alma-oss/spirit-design-system/issues/DS-2123) ([ce68b17](https://github.com/alma-oss/spirit-design-system/commit/ce68b17))

### Tests

- **web-react:** Use custom TypeScript configuration for resolving Jest config ([a81b01d](https://github.com/alma-oss/spirit-design-system/commit/a81b01d))

**Note:** Version bump only for package @alma-oss/spirit-web-react

<a name="4.1.0"></a>

# [4.1.0](https://github.com/alma-oss/spirit-design-system/compare/@alma-oss/spirit-web-react@4.0.0...@alma-oss/spirit-web-react@4.1.0) (2025-12-19)

### Bug Fixes

- **web-react:** Fix incorrect props in Box demos [#DS-2282](https://github.com/alma-oss/spirit-design-system/issues/DS-2282) ([dc10789](https://github.com/alma-oss/spirit-design-system/commit/dc10789))
- **web-react:** Remove TransferProps and refactor types of Avatar [#DS-2282](https://github.com/alma-oss/spirit-design-system/issues/DS-2282) ([a71491f](https://github.com/alma-oss/spirit-design-system/commit/a71491f))
- **web-react:** Use correct Polymorphic type and extend types for Box [#DS-2282](https://github.com/alma-oss/spirit-design-system/issues/DS-2282) ([df3f6ef](https://github.com/alma-oss/spirit-design-system/commit/df3f6ef))

### Documentation

- **repo:** Clean badly generated change logs ([f254af8](https://github.com/alma-oss/spirit-design-system/commit/f254af8))
- **web-react:** Component readme links ([2614229](https://github.com/alma-oss/spirit-design-system/commit/2614229))

### Features

- **web-react:** Abstract shared props between Text and Heading into shared type [#DS-2127](https://github.com/alma-oss/spirit-design-system/issues/DS-2127) ([c107f55](https://github.com/alma-oss/spirit-design-system/commit/c107f55))

**Note:** Version bump only for package @alma-oss/spirit-web-react

<a name="4.0.0"></a>

# 4.0.0 (2025-12-15)

### BREAKING CHANGES

- **repo:** Drop support for Node.js v18 ([6eebd75](https://github.com/alma-oss/spirit-design-system/commit/6eebd75))
- **web-react:** Change package npm organization to alma-oss ([3d5e52e](https://github.com/alma-oss/spirit-design-system/commit/3d5e52e)), closes [#DS-2173](https://github.com/alma-oss/spirit-design-system/issues/DS-2173)
- **web-react:** Drop support for React v17 ([b32d128](https://github.com/alma-oss/spirit-design-system/commit/b32d128))

**Note:** Version bump only for package @alma-oss/spirit-web-react

<a name="3.25.0"></a>

# [3.25.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.24.0...@lmc-eu/spirit-web-react@3.25.0) (2025-12-15)

### Documentation

- **web, web-react:** Comprehensive guideline for text truncation DS-1912 ([751809a](https://github.com/alma-oss/spirit-design-system/commit/751809a))

### Features

- **web-react:** Automatic Icon size in Avatar [#DS-2274](https://github.com/alma-oss/spirit-design-system/issues/DS-2274) ([a4ea50e](https://github.com/alma-oss/spirit-design-system/commit/a4ea50e))
- **web, web-react:** Introduce new text wrap modes [#DS-2292](https://github.com/alma-oss/spirit-design-system/issues/DS-2292) ([69a6cac](https://github.com/alma-oss/spirit-design-system/commit/69a6cac))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.24.0"></a>

# [3.24.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.23.0...@lmc-eu/spirit-web-react@3.24.0) (2025-12-09)

### Bug Fixes

- **demo:** Fix sticky footer in demo, unify layouts and fix ScrollView page overflow ([c41a205](https://github.com/alma-oss/spirit-design-system/commit/c41a205))

### Chores

- **web-react:** Update Figma Code Connect package ([d13c544](https://github.com/alma-oss/spirit-design-system/commit/d13c544))

### Code Refactoring

- **web-react:** Check for responsive value using utils in IconBox [#DS-2248](https://github.com/alma-oss/spirit-design-system/issues/DS-2248) ([4e094f4](https://github.com/alma-oss/spirit-design-system/commit/4e094f4))
- **web-react:** Get responsive value using utils in PartnerLogo [#DS-2217](https://github.com/alma-oss/spirit-design-system/issues/DS-2217) ([1f330eb](https://github.com/alma-oss/spirit-design-system/commit/1f330eb))

### Dependencies

- Update types non-major ([bde3118](https://github.com/alma-oss/spirit-design-system/commit/bde3118))

### Features

- **web-react:** Add Figma Code Connect for Breadcrumbs and Select components [#DS-2270](https://github.com/alma-oss/spirit-design-system/issues/DS-2270) ([c1fe198](https://github.com/alma-oss/spirit-design-system/commit/c1fe198))
- **web-react:** Add Figma Code Connect to TextField, HelperText, Label and ValidationText [#DS-2270](https://github.com/alma-oss/spirit-design-system/issues/DS-2270) ([3e51284](https://github.com/alma-oss/spirit-design-system/commit/3e51284))
- **web-react:** Implement Figma Code Connect for Footer [#DS-2270](https://github.com/alma-oss/spirit-design-system/issues/DS-2270) ([920e992](https://github.com/alma-oss/spirit-design-system/commit/920e992))
- **web-react:** Implement Figma Code Connect for Pagination [#DS-2297](https://github.com/alma-oss/spirit-design-system/issues/DS-2297) ([e56d24f](https://github.com/alma-oss/spirit-design-system/commit/e56d24f))
- **web-react:** Introduce size for Timeline [#DS-2248](https://github.com/alma-oss/spirit-design-system/issues/DS-2248) ([04d5887](https://github.com/alma-oss/spirit-design-system/commit/04d5887))
- **web-react:** Link PricingPlan heading with action button [#DS-2178](https://github.com/alma-oss/spirit-design-system/issues/DS-2178) ([0f5964d](https://github.com/alma-oss/spirit-design-system/commit/0f5964d))

### Tests

- **web-react:** Add accessibility tests for button and link components [#DS-2243](https://github.com/alma-oss/spirit-design-system/issues/DS-2243) ([fe7a202](https://github.com/alma-oss/spirit-design-system/commit/fe7a202))
- **web-react:** Add accessibility tests for form components [#DS-2243](https://github.com/alma-oss/spirit-design-system/issues/DS-2243) ([30cb49c](https://github.com/alma-oss/spirit-design-system/commit/30cb49c))
- **web-react:** Add accessibility tests for important accessibility components [#DS-2243](https://github.com/alma-oss/spirit-design-system/issues/DS-2243) ([a6ed6ba](https://github.com/alma-oss/spirit-design-system/commit/a6ed6ba))
- **web-react:** Add accessibility tests for interactive components [#DS-2243](https://github.com/alma-oss/spirit-design-system/issues/DS-2243) ([e0c4ad4](https://github.com/alma-oss/spirit-design-system/commit/e0c4ad4))
- **web-react:** Add accessibility tests for layout and semantic components [#DS-2243](https://github.com/alma-oss/spirit-design-system/issues/DS-2243) ([0c852b7](https://github.com/alma-oss/spirit-design-system/commit/0c852b7))
- **web-react:** Add accessibility tests for navigation components [#DS-2243](https://github.com/alma-oss/spirit-design-system/issues/DS-2243) ([a686a4d](https://github.com/alma-oss/spirit-design-system/commit/a686a4d))
- **web-react:** Add accessibility tests for overlay and dialog components [#DS-2243](https://github.com/alma-oss/spirit-design-system/issues/DS-2243) ([830c58b](https://github.com/alma-oss/spirit-design-system/commit/830c58b))
- **web-react:** Mock dialog element only for specific tests ([249cf95](https://github.com/alma-oss/spirit-design-system/commit/249cf95))
- **web-react:** Use diferent environments for SSR testing, not disbaling window object ([091427e](https://github.com/alma-oss/spirit-design-system/commit/091427e))
- **web-react:** Use rgb instead of named color and utility class instead of variable ([96378eb](https://github.com/alma-oss/spirit-design-system/commit/96378eb))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.23.0"></a>

# [3.23.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.22.0...@lmc-eu/spirit-web-react@3.23.0) (2025-12-01)

### Bug Fixes

- **web-react:** Missing `id` attribute in UNSAFE_Header props typings ([e1c2adb](https://github.com/alma-oss/spirit-design-system/commit/e1c2adb))
- **web-react:** Remove `use client` directive from barrel files ([453ed0a](https://github.com/alma-oss/spirit-design-system/commit/453ed0a)), closes [#DS-2293](https://github.com/alma-oss/spirit-design-system/issues/DS-2293)

### Chores

- **web-react:** Exclude Figma Code Connect files from build ([ed57084](https://github.com/alma-oss/spirit-design-system/commit/ed57084))

### Dependencies

- Update dependency eslint to v9 ([fce4f22](https://github.com/alma-oss/spirit-design-system/commit/fce4f22))
- Update dependency glob to v10.5.0 [SECURITY] ([a51afa8](https://github.com/alma-oss/spirit-design-system/commit/a51afa8))

### Documentation

- **web-react:** Provide `aria-label` to `UNSTABLE_HeaderLogo` which leads to the homepage [#DS-2177](https://github.com/alma-oss/spirit-design-system/issues/DS-2177) ([d197e7f](https://github.com/alma-oss/spirit-design-system/commit/d197e7f))

### Features

- **web-react:** Add focus trigger support to Tooltip component [#DS-2055](https://github.com/alma-oss/spirit-design-system/issues/DS-2055) ([485f9b3](https://github.com/alma-oss/spirit-design-system/commit/485f9b3))
- **web-react:** Responsive size for IconBox [#DS-2033](https://github.com/alma-oss/spirit-design-system/issues/DS-2033) ([a376456](https://github.com/alma-oss/spirit-design-system/commit/a376456))
- **web:** Responsive size for IconBox [#DS-2033](https://github.com/alma-oss/spirit-design-system/issues/DS-2033) ([e0d6dd2](https://github.com/alma-oss/spirit-design-system/commit/e0d6dd2))

### Styles

- **repo:** Use eslint prettier configuration instead of the plugin ([3befaea](https://github.com/alma-oss/spirit-design-system/commit/3befaea))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.22.0"></a>

# [3.22.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.21.0...@lmc-eu/spirit-web-react@3.22.0) (2025-11-12)

### Bug Fixes

- **web-react:** Change IconBox fallback prefix [#DS-2195](https://github.com/alma-oss/spirit-design-system/issues/DS-2195) ([1236b49](https://github.com/alma-oss/spirit-design-system/commit/1236b49))

### Code Refactoring

- **eslint:** Turn off rule for test files ([8135f9a](https://github.com/alma-oss/spirit-design-system/commit/8135f9a))
- **web-react:** Unify checking of horizontal direction ([474ef9a](https://github.com/alma-oss/spirit-design-system/commit/474ef9a))

### Features

- **web-react:** Add neutral color support to `Box` component [#DS-2189](https://github.com/alma-oss/spirit-design-system/issues/DS-2189) ([fc65a42](https://github.com/alma-oss/spirit-design-system/commit/fc65a42))
- **web-react:** Allow inline Collapse [#DS-2206](https://github.com/alma-oss/spirit-design-system/issues/DS-2206) ([c32da49](https://github.com/alma-oss/spirit-design-system/commit/c32da49))
- **web-react:** Introduce `ControlButton` component [#DS-2189](https://github.com/alma-oss/spirit-design-system/issues/DS-2189) ([e33d212](https://github.com/alma-oss/spirit-design-system/commit/e33d212))
- **web-react:** Introduce Figma Code Connect [#DS-2192](https://github.com/alma-oss/spirit-design-system/issues/DS-2192) ([247a0ab](https://github.com/alma-oss/spirit-design-system/commit/247a0ab))
- **web-react:** Introduce Figma Code Connect for Alert, Avatar, Divider, Pill and Tag [#DS-1898](https://github.com/alma-oss/spirit-design-system/issues/DS-1898) ([1ed3309](https://github.com/alma-oss/spirit-design-system/commit/1ed3309))
- **web-react:** Introduce ScrollView Arrows [#DS-2118](https://github.com/alma-oss/spirit-design-system/issues/DS-2118) ([ea411f9](https://github.com/alma-oss/spirit-design-system/commit/ea411f9))
- **web-react:** Stabilize Truncate component [#DS-1695](https://github.com/alma-oss/spirit-design-system/issues/DS-1695) ([dfd1ae9](https://github.com/alma-oss/spirit-design-system/commit/dfd1ae9))
- **web,web-react:** Add fit and background color props to CardMedia [#DS-2113](https://github.com/alma-oss/spirit-design-system/issues/DS-2113) ([abd2f1d](https://github.com/alma-oss/spirit-design-system/commit/abd2f1d))

### Styles

- **web-react:** Migrate ESLint config to flat config style ([b5746a4](https://github.com/alma-oss/spirit-design-system/commit/b5746a4))
- **web-react:** Remove forgotten `.eslintrc.js` config ([8afd559](https://github.com/alma-oss/spirit-design-system/commit/8afd559))

### Tests

- **web-react:** Introduce Accessibility tests for components ([1ce78d9](https://github.com/alma-oss/spirit-design-system/commit/1ce78d9))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.21.0"></a>

# [3.21.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.20.0...@lmc-eu/spirit-web-react@3.21.0) (2025-10-22)

### Bug Fixes

- **web-react:** Do not render `label` attribute on TextFieldBaseInput [#DS-2126](https://github.com/alma-oss/spirit-design-system/issues/DS-2126) ([b222ca3](https://github.com/alma-oss/spirit-design-system/commit/b222ca3))
- **web-react:** Function getElement second argument is now optional ([0bfd700](https://github.com/alma-oss/spirit-design-system/commit/0bfd700))
- **web-react:** Provide `defaultValue` property instead of `value` on the TextField [#DS-2126](https://github.com/alma-oss/spirit-design-system/issues/DS-2126) ([4b829ff](https://github.com/alma-oss/spirit-design-system/commit/4b829ff))

### Chores

- **repo:** Disable usage of ESLint config flat style by packages ([0ab8596](https://github.com/alma-oss/spirit-design-system/commit/0ab8596))
- **web-react:** Add ESLint rules to sort imports and add type, auto-fix all files ([76c0222](https://github.com/alma-oss/spirit-design-system/commit/76c0222))

### Dependencies

- Update all non-major dependencies ([5b7a7d9](https://github.com/alma-oss/spirit-design-system/commit/5b7a7d9))

### Documentation

- **web-react:** Demo with feature flag to suppress margin-collapsing when using Container [#DS-1905](https://github.com/alma-oss/spirit-design-system/issues/DS-1905) ([b4194e0](https://github.com/alma-oss/spirit-design-system/commit/b4194e0))

### Features

- **web-react:** Update UNSTABLE_Truncate component to support multiple truncation modes [#DS-1761](https://github.com/alma-oss/spirit-design-system/issues/DS-1761) ([6eaf018](https://github.com/alma-oss/spirit-design-system/commit/6eaf018))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.20.0"></a>

# [3.20.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.19.0...@lmc-eu/spirit-web-react@3.20.0) (2025-09-25)

### Bug Fixes

- **web-react:** Export `Timeline` component ([7a43504](https://github.com/alma-oss/spirit-design-system/commit/7a43504))

### Features

- **web-react:** Introduce theme prop [#DS-2013](https://github.com/alma-oss/spirit-design-system/issues/DS-2013) ([e2dc897](https://github.com/alma-oss/spirit-design-system/commit/e2dc897))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.19.0"></a>

# [3.19.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.18.0...@lmc-eu/spirit-web-react@3.19.0) (2025-09-24)

### Bug Fixes

- **web-react:** Add fallback handling for missing token keys [#DS-2167](https://github.com/alma-oss/spirit-design-system/issues/DS-2167) ([164973f](https://github.com/alma-oss/spirit-design-system/commit/164973f))

### Documentation

- **web-react:** Update Responsive types in API tables for components ([fc66252](https://github.com/alma-oss/spirit-design-system/commit/fc66252)), closes [#DS-1819](https://github.com/alma-oss/spirit-design-system/issues/DS-1819)

### Features

- **web-react:** Introduce Responsive type [#DS-1819](https://github.com/alma-oss/spirit-design-system/issues/DS-1819) ([f45211a](https://github.com/alma-oss/spirit-design-system/commit/f45211a))
- **web-react:** Introduce SkipLink component [#DS-1863](https://github.com/alma-oss/spirit-design-system/issues/DS-1863) ([29724a7](https://github.com/alma-oss/spirit-design-system/commit/29724a7))
- **web-react:** Introduce Timeline [#DS-2020](https://github.com/alma-oss/spirit-design-system/issues/DS-2020) ([f3e62a3](https://github.com/alma-oss/spirit-design-system/commit/f3e62a3))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.18.0"></a>

# [3.18.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.17.0...@lmc-eu/spirit-web-react@3.18.0) (2025-09-17)

### Bug Fixes

- **web,web-react:** Close HTML dialog after all Modal or Drawer transitions are done [#DS-2050](https://github.com/alma-oss/spirit-design-system/issues/DS-2050) ([0d4d339](https://github.com/alma-oss/spirit-design-system/commit/0d4d339))

### Documentation

- **web-react:** Adjust icon sizes in button component [#DS-1876](https://github.com/alma-oss/spirit-design-system/issues/DS-1876) ([21ba823](https://github.com/alma-oss/spirit-design-system/commit/21ba823))

### Features

- **web-react:** Generate types and constants directly from tokens [#DS-1650](https://github.com/alma-oss/spirit-design-system/issues/DS-1650) ([8b42ecc](https://github.com/alma-oss/spirit-design-system/commit/8b42ecc))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.17.0"></a>

# [3.17.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.16.1...@lmc-eu/spirit-web-react@3.17.0) (2025-09-08)

### Bug Fixes

- **web-react:** Fixed type in PaginationLink component ([e5bbfbb](https://github.com/alma-oss/spirit-design-system/commit/e5bbfbb))

### Code Refactoring

- **web-react:** Replace `UNSAFE_className` with `hideOn` and `hideFrom` props in demos [#DS-1957](https://github.com/alma-oss/spirit-design-system/issues/DS-1957) ([5b69d52](https://github.com/alma-oss/spirit-design-system/commit/5b69d52))

### Features

- **web-react:** Introduce `hideOn` and `hideFrom` props to hide components on breakpoints [#DS-1957](https://github.com/alma-oss/spirit-design-system/issues/DS-1957) ([202d151](https://github.com/alma-oss/spirit-design-system/commit/202d151))
- **web-react:** Introduce text wrapping a word breaking for Heading and Text component [#DS-1979](https://github.com/alma-oss/spirit-design-system/issues/DS-1979) ([d8fcde0](https://github.com/alma-oss/spirit-design-system/commit/d8fcde0))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.16.1"></a>

## [3.16.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.16.0...@lmc-eu/spirit-web-react@3.16.1) (2025-08-27)

### Bug Fixes

- **web-react:** Fix TextAlignment type [#DS-2096](https://github.com/alma-oss/spirit-design-system/issues/DS-2096) ([81ed7d5](https://github.com/alma-oss/spirit-design-system/commit/81ed7d5))

### Documentation

- **web-react:** Add more detailed docs for Section component's sizes [#DS-2102](https://github.com/alma-oss/spirit-design-system/issues/DS-2102) ([63d759f](https://github.com/alma-oss/spirit-design-system/commit/63d759f))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.16.0"></a>

# [3.16.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.15.1...@lmc-eu/spirit-web-react@3.16.0) (2025-08-15)

### Bug Fixes

- **web-react:** Set default height of opened Collapse to undefined [#DS-2048](https://github.com/alma-oss/spirit-design-system/issues/DS-2048) ([3ff5d9e](https://github.com/alma-oss/spirit-design-system/commit/3ff5d9e))

### Documentation

- **web-react:** IconBox does not support dualtone icons ([48bf6b4](https://github.com/alma-oss/spirit-design-system/commit/48bf6b4)), closes [#DS-2104](https://github.com/alma-oss/spirit-design-system/issues/DS-2104)

### Features

- **web-react:** Introduce color prop to Icon component [#DS-2010](https://github.com/alma-oss/spirit-design-system/issues/DS-2010) ([9d469cf](https://github.com/alma-oss/spirit-design-system/commit/9d469cf))
- **web-react:** Introduce IconBox component [#DS-1945](https://github.com/alma-oss/spirit-design-system/issues/DS-1945) ([57acb96](https://github.com/alma-oss/spirit-design-system/commit/57acb96))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.15.1"></a>

## [3.15.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.15.0...@lmc-eu/spirit-web-react@3.15.1) (2025-07-25)

### Code Refactoring

- **web:** Remove a recent "fix" of `Matrix` rendering in Safari [#DS-2051](https://github.com/alma-oss/spirit-design-system/issues/DS-2051) ([070252c](https://github.com/alma-oss/spirit-design-system/commit/070252c))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.15.0"></a>

# [3.15.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.14.0...@lmc-eu/spirit-web-react@3.15.0) (2025-07-24)

### Features

- **web-react,web:** Extend PricingPlan demo about showcase with Modal inside Matrix [#DS-2051](https://github.com/alma-oss/spirit-design-system/issues/DS-2051) ([9818b35](https://github.com/alma-oss/spirit-design-system/commit/9818b35))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.14.0"></a>

# [3.14.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.13.0...@lmc-eu/spirit-web-react@3.14.0) (2025-07-23)

### Bug Fixes

- **web-react:** Fix tooltip ID generation in PricingPlanFeatureTitle [#DS-2040](https://github.com/alma-oss/spirit-design-system/issues/DS-2040) ([7474f8f](https://github.com/alma-oss/spirit-design-system/commit/7474f8f))
- **web-react:** PricingPlanBody dl, dt refactor [#DS-2022](https://github.com/alma-oss/spirit-design-system/issues/DS-2022) ([d365ffa](https://github.com/alma-oss/spirit-design-system/commit/d365ffa))

### Chores

- **eslint-config:** Upgrade `eslint-config-prettier` to 9.1.2 ([6c3242e](https://github.com/alma-oss/spirit-design-system/commit/6c3242e))

### Features

- **web,web-react:** Introduce Modal additional info to PricingPlan Features [#DS-2050](https://github.com/alma-oss/spirit-design-system/issues/DS-2050) ([1653928](https://github.com/alma-oss/spirit-design-system/commit/1653928))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.13.0"></a>

# [3.13.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.12.0...@lmc-eu/spirit-web-react@3.13.0) (2025-07-11)

### Bug Fixes

- **web-react:** Fix undefined `window` reference in server-side call [#DS-2029](https://github.com/alma-oss/spirit-design-system/issues/DS-2029) ([450afd4](https://github.com/alma-oss/spirit-design-system/commit/450afd4))

### Features

- **web-react:** Add ReactNode type to PricingPlanFeature description ([d1e142b](https://github.com/alma-oss/spirit-design-system/commit/d1e142b))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.12.0"></a>

# [3.12.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.11.0...@lmc-eu/spirit-web-react@3.12.0) (2025-07-02)

### Features

- **web-react:** Export accidentally omitted utils ([a81c790](https://github.com/alma-oss/spirit-design-system/commit/a81c790))
- **web-react:** Export types for PricingPlan ([30f5c55](https://github.com/alma-oss/spirit-design-system/commit/30f5c55))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.11.0"></a>

# [3.11.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.10.0...@lmc-eu/spirit-web-react@3.11.0) (2025-06-30)

### Bug Fixes

- **web-react:** Handle selecting inside and releasing click outside the reference ([41e5e6f](https://github.com/alma-oss/spirit-design-system/commit/41e5e6f)), closes [#2086](https://github.com/alma-oss/spirit-design-system/issues/2086)

### Code Refactoring

- **web-react:** Update demo emotion, accent colors in `Heading` [#DS-1774](https://github.com/alma-oss/spirit-design-system/issues/DS-1774) ([1278432](https://github.com/alma-oss/spirit-design-system/commit/1278432))

### Dependencies

- Update dependency jest to v30 ([b4d753c](https://github.com/alma-oss/spirit-design-system/commit/b4d753c))
- **web-react:** Revert update of `html-dom-parser` and `html-react-parser` ([0a9e9ab](https://github.com/alma-oss/spirit-design-system/commit/0a9e9ab)), closes [#DS-1980](https://github.com/alma-oss/spirit-design-system/issues/DS-1980)

### Documentation

- **web-react:** Added prop isMultiline to `docs-Box` [#DS-1952](https://github.com/alma-oss/spirit-design-system/issues/DS-1952) ([0a8610c](https://github.com/alma-oss/spirit-design-system/commit/0a8610c))

### Features

- **web-react:** Add elementType to Tooltip [#DS-1998](https://github.com/alma-oss/spirit-design-system/issues/DS-1998) ([1c90878](https://github.com/alma-oss/spirit-design-system/commit/1c90878))
- **web-react:** Add Tooltip to PricingPlan [#DS-1998](https://github.com/alma-oss/spirit-design-system/issues/DS-1998) ([2548a4b](https://github.com/alma-oss/spirit-design-system/commit/2548a4b))
- **web-react:** Introduce accent, emotions colors to `Text` [#DS-1774](https://github.com/alma-oss/spirit-design-system/issues/DS-1774) ([1f4ed18](https://github.com/alma-oss/spirit-design-system/commit/1f4ed18))
- **web-react:** Introduce Matrix component [#DS-1952](https://github.com/alma-oss/spirit-design-system/issues/DS-1952) ([9fa8cb3](https://github.com/alma-oss/spirit-design-system/commit/9fa8cb3))
- **web-react:** Introduce PricingPlan component [#DS-1953](https://github.com/alma-oss/spirit-design-system/issues/DS-1953) ([f5f7ee5](https://github.com/alma-oss/spirit-design-system/commit/f5f7ee5))
- **web-react:** Introduce sizes for `Select`, `TextArea`, and `TextField` [#DS-1903](https://github.com/alma-oss/spirit-design-system/issues/DS-1903) ([727e016](https://github.com/alma-oss/spirit-design-system/commit/727e016))

### Tests

- **web-react:** Added spacingPropsTest [#DS-1952](https://github.com/alma-oss/spirit-design-system/issues/DS-1952) ([ece7ab7](https://github.com/alma-oss/spirit-design-system/commit/ece7ab7))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.10.0"></a>

# [3.10.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.9.1...@lmc-eu/spirit-web-react@3.10.0) (2025-06-09)

### Code Refactoring

- **demo:** Do not use `isBlock`/`Button--block` anymore [#DS-944](https://github.com/alma-oss/spirit-design-system/issues/DS-944) ([75229f1](https://github.com/alma-oss/spirit-design-system/commit/75229f1))

### Dependencies

- Update all non-major dependencies ([e4ed61a](https://github.com/alma-oss/spirit-design-system/commit/e4ed61a))
- Update eslint plugins and configs non-major ([c8b42a4](https://github.com/alma-oss/spirit-design-system/commit/c8b42a4))

### Documentation

- **repo:** Fix migration files link casing ([ffa8d8f](https://github.com/alma-oss/spirit-design-system/commit/ffa8d8f))

### Features

- **web-react:** Add background gradient prop to Box component [#DS-1887](https://github.com/alma-oss/spirit-design-system/issues/DS-1887) ([2427bd5](https://github.com/alma-oss/spirit-design-system/commit/2427bd5))
- **web-react:** Enable set emotion or accent color to the Box [#DS-1782](https://github.com/alma-oss/spirit-design-system/issues/DS-1782) ([48c7a58](https://github.com/alma-oss/spirit-design-system/commit/48c7a58))
- **web-react:** Enable set emotion or accent colors in `Heading` [#DS-1781](https://github.com/alma-oss/spirit-design-system/issues/DS-1781) ([5bbb434](https://github.com/alma-oss/spirit-design-system/commit/5bbb434))
- **web-react:** Introduce `size` and `iconBoxSize` property on `DrawerCloseButton` [#DS-1870](https://github.com/alma-oss/spirit-design-system/issues/DS-1870) ([4140eff](https://github.com/alma-oss/spirit-design-system/commit/4140eff))
- **web-react:** Introduce new approaches how to achieve block Button and ButtonLink [#DS-944](https://github.com/alma-oss/spirit-design-system/issues/DS-944) ([1f8a2e1](https://github.com/alma-oss/spirit-design-system/commit/1f8a2e1))
- **web-react:** Introduce new property `hasBottomDivider` to `UNSTABLE_Header` [#DS-1839](https://github.com/alma-oss/spirit-design-system/issues/DS-1839) ([8b44f6a](https://github.com/alma-oss/spirit-design-system/commit/8b44f6a))
- **web-react:** Responsive `size` property for `PartnerLogo` [#DS-1919](https://github.com/alma-oss/spirit-design-system/issues/DS-1919) ([98513d5](https://github.com/alma-oss/spirit-design-system/commit/98513d5))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.9.1"></a>

## [3.9.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.9.0...@lmc-eu/spirit-web-react@3.9.1) (2025-05-13)

### Bug Fixes

- **web-react:** Export `SegmentedControl` from component's barrel file ([1582a29](https://github.com/alma-oss/spirit-design-system/commit/1582a29))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.9.0"></a>

# [3.9.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.8.0...@lmc-eu/spirit-web-react@3.9.0) (2025-05-12)

### Bug Fixes

- **web-react:** Use aria-label on buttons intead ariaLabel prop [#DS-1879](https://github.com/alma-oss/spirit-design-system/issues/DS-1879) ([3953993](https://github.com/alma-oss/spirit-design-system/commit/3953993))
- **web, web-react:** Make individual items in vertical `Flex` reflect `alignmentX` [#DS-1820](https://github.com/alma-oss/spirit-design-system/issues/DS-1820) ([9eae352](https://github.com/alma-oss/spirit-design-system/commit/9eae352))
- **web,web-react,web-twig:** Remove aria-selected and role from TabLink [#DS-1851](https://github.com/alma-oss/spirit-design-system/issues/DS-1851) ([eabfc6f](https://github.com/alma-oss/spirit-design-system/commit/eabfc6f))

### Chores

- **web,web-react:** Improve demos to be accessibility compatible [#DS-1851](https://github.com/alma-oss/spirit-design-system/issues/DS-1851) ([22190ea](https://github.com/alma-oss/spirit-design-system/commit/22190ea))

### Code Refactoring

- **web-react:** Refactor breakpoint types [#DS-1701](https://github.com/alma-oss/spirit-design-system/issues/DS-1701) ([09c1fe1](https://github.com/alma-oss/spirit-design-system/commit/09c1fe1))

### Dependencies

- Pin dependencies ([e6721dd](https://github.com/alma-oss/spirit-design-system/commit/e6721dd))

### Features

- **web-react,web-twig:** Remove aria-selected from Item [#DS-1851](https://github.com/alma-oss/spirit-design-system/issues/DS-1851) ([83b9bc8](https://github.com/alma-oss/spirit-design-system/commit/83b9bc8))
- **web-react:** Introduce SegmentedControl [#DS-1657](https://github.com/alma-oss/spirit-design-system/issues/DS-1657) ([e6f8fee](https://github.com/alma-oss/spirit-design-system/commit/e6f8fee))
- **web-react:** Remove aria-describedby from form elements if no helper or validation [#DS-1851](https://github.com/alma-oss/spirit-design-system/issues/DS-1851) ([0ff105e](https://github.com/alma-oss/spirit-design-system/commit/0ff105e))
- **web,web-react,web-twig:** Add tabindex to ScrollView [#DS-1851](https://github.com/alma-oss/spirit-design-system/issues/DS-1851) ([3452dcf](https://github.com/alma-oss/spirit-design-system/commit/3452dcf))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.8.0"></a>

# [3.8.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.7.0...@lmc-eu/spirit-web-react@3.8.0) (2025-04-11)

### Bug Fixes

- **web-react:** Default of isMultiple when maxUploadedFiles > 1 [#DS-1693](https://github.com/alma-oss/spirit-design-system/issues/DS-1693) ([3a78406](https://github.com/alma-oss/spirit-design-system/commit/3a78406))
- **web-react:** Fix Checkbox demo ([bd49895](https://github.com/alma-oss/spirit-design-system/commit/bd49895))
- **web-react:** Fix Radio demo ([3769416](https://github.com/alma-oss/spirit-design-system/commit/3769416))
- **web-react:** Fixed '\aria-labelledby' for Checkbox, Radio, and Toggle ([6e99531](https://github.com/alma-oss/spirit-design-system/commit/6e99531))

### Code Refactoring

- **web-react:** Remove label wrap from Checkbox, Radio, and Toggle ([7257d98](https://github.com/alma-oss/spirit-design-system/commit/7257d98)), closes [#DS-1703](https://github.com/alma-oss/spirit-design-system/issues/DS-1703)
- **web-react:** Use border-box as default in the resize hook [#DS-1794](https://github.com/alma-oss/spirit-design-system/issues/DS-1794) ([3f7610f](https://github.com/alma-oss/spirit-design-system/commit/3f7610f))
- **web, web-react:** Introduce Shape Variant dictionary and use it for `NavigationAction` ([20a21b5](https://github.com/alma-oss/spirit-design-system/commit/20a21b5))

### Features

- **web-react:** Add test for valid html attributes [#DS-1711](https://github.com/alma-oss/spirit-design-system/issues/DS-1711) ([5be09bd](https://github.com/alma-oss/spirit-design-system/commit/5be09bd))
- **web-react:** Add test to catch unexpected console errors [#DS-1711](https://github.com/alma-oss/spirit-design-system/issues/DS-1711) ([da579bf](https://github.com/alma-oss/spirit-design-system/commit/da579bf))
- **web-react:** Introduce isFluid prop for PartnerLogo [#DS-1767](https://github.com/alma-oss/spirit-design-system/issues/DS-1767) ([7614621](https://github.com/alma-oss/spirit-design-system/commit/7614621))
- **web-react:** Introduce responsive border radius for Box component [#DS-1798](https://github.com/alma-oss/spirit-design-system/issues/DS-1798) ([3bd74b9](https://github.com/alma-oss/spirit-design-system/commit/3bd74b9))
- **web, web-react:** Introduce Fill Variant dictionary [#DS-1606](https://github.com/alma-oss/spirit-design-system/issues/DS-1606) ([9f5e6b5](https://github.com/alma-oss/spirit-design-system/commit/9f5e6b5))

### Tests

- **web-react:** Add elementType provider test to all components with elementType prop ([ee5b6bd](https://github.com/alma-oss/spirit-design-system/commit/ee5b6bd))
- **web-react:** Introduce elementType provider test ([fbf4a59](https://github.com/alma-oss/spirit-design-system/commit/fbf4a59))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.7.0"></a>

# [3.7.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.6.0...@lmc-eu/spirit-web-react@3.7.0) (2025-03-26)

### Bug Fixes

- **web-react:** Allow run useResizeObserver on the Edge Runtime ([3e4f60c](https://github.com/alma-oss/spirit-design-system/commit/3e4f60c)), closes [#DS-1715](https://github.com/alma-oss/spirit-design-system/issues/DS-1715)
- **web-react:** Do not allow overriding of Icon name in the Spinner ([17c5e36](https://github.com/alma-oss/spirit-design-system/commit/17c5e36))
- **web-react:** Do not pass the `placement` prop to the DOM of the TooltipPopover [#DS-1790](https://github.com/alma-oss/spirit-design-system/issues/DS-1790) ([70e5a66](https://github.com/alma-oss/spirit-design-system/commit/70e5a66))
- **web-react:** Do not process style props with `null` or `undefined` values ([7d4d8de](https://github.com/alma-oss/spirit-design-system/commit/7d4d8de))
- **web-react:** Fix hasValidationIcon prop on DOM element ([75c7e59](https://github.com/alma-oss/spirit-design-system/commit/75c7e59))
- **web-react:** Pass href to Next.js Link in NavigationAction [#DS-1714](https://github.com/alma-oss/spirit-design-system/issues/DS-1714) ([d585ec7](https://github.com/alma-oss/spirit-design-system/commit/d585ec7))
- **web-react:** Remove forgotten elementType in useStyleProps hook ([48f5da0](https://github.com/alma-oss/spirit-design-system/commit/48f5da0))

### Chores

- **repo:** Add missing deps required by Jest ([953b70e](https://github.com/alma-oss/spirit-design-system/commit/953b70e))
- **web-react): Partial revert of `Chore(web-react:** Building with TypeScript v5` ([3d19a95](https://github.com/alma-oss/spirit-design-system/commit/3d19a95))
- **web-react:** Building with TypeScript v5 ([55ad54c](https://github.com/alma-oss/spirit-design-system/commit/55ad54c))

### Code Refactoring

- **web-react:** Adopt useResizeObserver form the usehooks-ts library ([dc97194](https://github.com/alma-oss/spirit-design-system/commit/dc97194)), closes [#DS-1715](https://github.com/alma-oss/spirit-design-system/issues/DS-1715)
- **web-react:** Better intelissense for style utilities hook ([dd05f24](https://github.com/alma-oss/spirit-design-system/commit/dd05f24))
- **web-react:** Better typing of ModalDialog root element ([237d102](https://github.com/alma-oss/spirit-design-system/commit/237d102))
- **web-react:** Define SpacingType for spacing prop ([e618c09](https://github.com/alma-oss/spirit-design-system/commit/e618c09))
- **web-react:** Do not import types from global React namespace ([fee3052](https://github.com/alma-oss/spirit-design-system/commit/fee3052))
- **web-react:** Extend Drawer style props hook type ([5c68847](https://github.com/alma-oss/spirit-design-system/commit/5c68847))
- **web-react:** Fix element typing of the Tag component ([24515e2](https://github.com/alma-oss/spirit-design-system/commit/24515e2))
- **web-react:** Import SVGAttributtes type directly from the React package ([e849011](https://github.com/alma-oss/spirit-design-system/commit/e849011))
- **web-react:** Introduce `isSSR` utility and use it in hooks ([56a89f4](https://github.com/alma-oss/spirit-design-system/commit/56a89f4))
- **web-react:** Pass generics to the Skeleton Shape style props ([72b69db](https://github.com/alma-oss/spirit-design-system/commit/72b69db))
- **web-react:** Remove JSXElementConstructor from elementType ([593600c](https://github.com/alma-oss/spirit-design-system/commit/593600c))
- **web-react:** Specify types of direction indexes for PaginationButtonLink ([38135e4](https://github.com/alma-oss/spirit-design-system/commit/38135e4))
- **web-react:** Switch from `prefferedHeightOnMobile` to `heigh` in Modals ([5a4d85b](https://github.com/alma-oss/spirit-design-system/commit/5a4d85b))
- **web-react:** Switch from polymorphic types to React ComponentPropWithRef ([e04e41c](https://github.com/alma-oss/spirit-design-system/commit/e04e41c))
- **web-react:** Type onClick event as ClickEvent on Buttons ([f842a4a](https://github.com/alma-oss/spirit-design-system/commit/f842a4a))
- **web-react:** Use correct types in CardLink component ([831c83b](https://github.com/alma-oss/spirit-design-system/commit/831c83b))
- **web, web-react:** Display multiple combinations for the Box component demo ([816ec48](https://github.com/alma-oss/spirit-design-system/commit/816ec48)), closes [#DS-1797](https://github.com/alma-oss/spirit-design-system/issues/DS-1797)

### Dependencies

- Pin dependencies ([76493df](https://github.com/alma-oss/spirit-design-system/commit/76493df))
- Update all non-major dependencies ([7f19a02](https://github.com/alma-oss/spirit-design-system/commit/7f19a02))
- Update compile tools non-major ([ae28b11](https://github.com/alma-oss/spirit-design-system/commit/ae28b11))
- Update dependency @types/react to v18.3.18 ([f9bbccc](https://github.com/alma-oss/spirit-design-system/commit/f9bbccc))
- Update lint tools non-major ([cebcd5b](https://github.com/alma-oss/spirit-design-system/commit/cebcd5b))
- Upgrade dependency @types/node to 20.17.24 ([ab95347](https://github.com/alma-oss/spirit-design-system/commit/ab95347))
- Upgrade dependency @types/react-dom to 18.3.5 ([968f720](https://github.com/alma-oss/spirit-design-system/commit/968f720))
- **web-react:** Upgrade dependency @types/react-transition-group to 4.4.12 ([2a39281](https://github.com/alma-oss/spirit-design-system/commit/2a39281))

### Documentation

- **web-react:** Unify Icons demo style ([63b35ef](https://github.com/alma-oss/spirit-design-system/commit/63b35ef))

### Features

- **web-react:** Add CSS variable prefix from tokens ([9779d2c](https://github.com/alma-oss/spirit-design-system/commit/9779d2c)), closes [#DS-1558](https://github.com/alma-oss/spirit-design-system/issues/DS-1558)
- **web-react:** Add currentId to `Tab` onSelectionChange callback ([d5c0f25](https://github.com/alma-oss/spirit-design-system/commit/d5c0f25)), closes [#DS-1785](https://github.com/alma-oss/spirit-design-system/issues/DS-1785)
- **web-react:** Allow color prop in DrawerCloseButton [#DS-1755](https://github.com/alma-oss/spirit-design-system/issues/DS-1755) ([3be0a2a](https://github.com/alma-oss/spirit-design-system/commit/3be0a2a))
- **web-react:** Box `borderRadius` can be used without `borderWidth` ([d6796f9](https://github.com/alma-oss/spirit-design-system/commit/d6796f9)), closes [#DS-1797](https://github.com/alma-oss/spirit-design-system/issues/DS-1797)
- **web-react:** HelperText and ValidationText use UNSAFE_className ([0348d94](https://github.com/alma-oss/spirit-design-system/commit/0348d94))
- **web-react:** Introduce Icon has Responsive Size [#DS-1634](https://github.com/alma-oss/spirit-design-system/issues/DS-1634) ([000f97c](https://github.com/alma-oss/spirit-design-system/commit/000f97c))
- **web-react:** Introduce StackItem component [#DS-1095](https://github.com/alma-oss/spirit-design-system/issues/DS-1095) ([28c0de9](https://github.com/alma-oss/spirit-design-system/commit/28c0de9))
- **web-react:** Introduce styling prop textAlignment [#DS-1691](https://github.com/alma-oss/spirit-design-system/issues/DS-1691) ([5cd1d32](https://github.com/alma-oss/spirit-design-system/commit/5cd1d32))
- **web-react:** Stabilization of Slider [#DS-1697](https://github.com/alma-oss/spirit-design-system/issues/DS-1697) ([638091b](https://github.com/alma-oss/spirit-design-system/commit/638091b))
- **web-react:** Stabilization of the EmptyState component [#DS-1694](https://github.com/alma-oss/spirit-design-system/issues/DS-1694) ([75077e3](https://github.com/alma-oss/spirit-design-system/commit/75077e3))
- **web-react:** Stabilization of Toggle [#DS-1696](https://github.com/alma-oss/spirit-design-system/issues/DS-1696) ([3e2fba4](https://github.com/alma-oss/spirit-design-system/commit/3e2fba4))

### Styles

- **web-react:** Fix import ordering according to the import groups ([3c4566d](https://github.com/alma-oss/spirit-design-system/commit/3c4566d))
- **web-react:** Revert back import/order rules ([bd8d881](https://github.com/alma-oss/spirit-design-system/commit/bd8d881))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.6.0"></a>

# [3.6.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.5.0...@lmc-eu/spirit-web-react@3.6.0) (2025-02-27)

### Bug Fixes

- **web-react:** Remove `focus` from available border colors ([10e9b26](https://github.com/alma-oss/spirit-design-system/commit/10e9b26))

### Features

- **web-react:** Add spiritComponent to all components ([bb25122](https://github.com/alma-oss/spirit-design-system/commit/bb25122)), closes [#DS-1678](https://github.com/alma-oss/spirit-design-system/issues/DS-1678)
- **web-react:** Introduce Container Sizes [#DS-1674](https://github.com/alma-oss/spirit-design-system/issues/DS-1674) ([442d08d](https://github.com/alma-oss/spirit-design-system/commit/442d08d))
- **web-react:** Introduce Section component and use it DocsSection [#DS-1641](https://github.com/alma-oss/spirit-design-system/issues/DS-1641) ([68db9b5](https://github.com/alma-oss/spirit-design-system/commit/68db9b5))
- **web-react:** Introduce SplitButton component [#DS-1656](https://github.com/alma-oss/spirit-design-system/issues/DS-1656) ([e25ea32](https://github.com/alma-oss/spirit-design-system/commit/e25ea32))
- **web-react:** Introduce textColor prop to Text & Heading [#DS-1690](https://github.com/alma-oss/spirit-design-system/issues/DS-1690) ([ad47f4a](https://github.com/alma-oss/spirit-design-system/commit/ad47f4a))
- **web-react:** Introduce UncontrolledSplitButton component ([23b4a4f](https://github.com/alma-oss/spirit-design-system/commit/23b4a4f)), closes [#DS-1671](https://github.com/alma-oss/spirit-design-system/issues/DS-1671)
- **web-react:** Introduce ValidationText has Icons [#DS-1676](https://github.com/alma-oss/spirit-design-system/issues/DS-1676) ([739778c](https://github.com/alma-oss/spirit-design-system/commit/739778c))
- **web-react:** Types generated from custom tokens [#DS-1557](https://github.com/alma-oss/spirit-design-system/issues/DS-1557) ([8304714](https://github.com/alma-oss/spirit-design-system/commit/8304714))
- **web:** Introduce Container Sizes [#DS-1674](https://github.com/alma-oss/spirit-design-system/issues/DS-1674) ([380294e](https://github.com/alma-oss/spirit-design-system/commit/380294e))

### Styles

- **web-react:** Use sharable ESlint config ([332f3ec](https://github.com/alma-oss/spirit-design-system/commit/332f3ec))

### Tests

- **web-react:** Refactor Spinner color test ([e1335ea](https://github.com/alma-oss/spirit-design-system/commit/e1335ea))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.5.0"></a>

# [3.5.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.4.0...@lmc-eu/spirit-web-react@3.5.0) (2025-02-21)

### Bug Fixes

- **web-react:** Rename `NavigationLink` component to `NavigationAction` ([732ca77](https://github.com/alma-oss/spirit-design-system/commit/732ca77))

### Code Refactoring

- **web-react:** Add NavigationAvatar to UNSTABLE_Header demo [#DS-1666](https://github.com/alma-oss/spirit-design-system/issues/DS-1666) ([b2fccc5](https://github.com/alma-oss/spirit-design-system/commit/b2fccc5))

### Documentation

- **web-react:** Showcase Header with Navigation and Dropdown [#DS-1411](https://github.com/alma-oss/spirit-design-system/issues/DS-1411) ([00c736c](https://github.com/alma-oss/spirit-design-system/commit/00c736c))

### Features

- **web-react:** Add Drawer with Navigation to Header demo [#DS-1627](https://github.com/alma-oss/spirit-design-system/issues/DS-1627) ([f047b94](https://github.com/alma-oss/spirit-design-system/commit/f047b94))
- **web-react:** Add Pill Navigation to UNSTABLE_Header demo [#DS-1672](https://github.com/alma-oss/spirit-design-system/issues/DS-1672) ([ee7a22e](https://github.com/alma-oss/spirit-design-system/commit/ee7a22e))
- **web-react:** Deprecate Header component [#DS-1598](https://github.com/alma-oss/spirit-design-system/issues/DS-1598) ([317a8b2](https://github.com/alma-oss/spirit-design-system/commit/317a8b2))
- **web-react:** Introduce `alignment` to `Dropdown` component [#DS-1411](https://github.com/alma-oss/spirit-design-system/issues/DS-1411) ([7f76761](https://github.com/alma-oss/spirit-design-system/commit/7f76761))
- **web-react:** Introduce `NavigationItem` subcomponent [#DS-1411](https://github.com/alma-oss/spirit-design-system/issues/DS-1411) ([e2fdb90](https://github.com/alma-oss/spirit-design-system/commit/e2fdb90))
- **web-react:** Introduce Drawer component [#DS-1580](https://github.com/alma-oss/spirit-design-system/issues/DS-1580) ([d7ffab3](https://github.com/alma-oss/spirit-design-system/commit/d7ffab3))
- **web-react:** Introduce Navigation [#DS-1524](https://github.com/alma-oss/spirit-design-system/issues/DS-1524) ([c42d1c7](https://github.com/alma-oss/spirit-design-system/commit/c42d1c7))
- **web-react:** Introduce NavigationAvatar subcomponent [#DS-1666](https://github.com/alma-oss/spirit-design-system/issues/DS-1666) ([9cbd710](https://github.com/alma-oss/spirit-design-system/commit/9cbd710))
- **web-react:** Introduce UNSTABLE_Header [#DS-1524](https://github.com/alma-oss/spirit-design-system/issues/DS-1524) ([effa1f5](https://github.com/alma-oss/spirit-design-system/commit/effa1f5))
- **web-react:** Introduce variants to NavigationAction [#DS-1672](https://github.com/alma-oss/spirit-design-system/issues/DS-1672) ([401a7c5](https://github.com/alma-oss/spirit-design-system/commit/401a7c5))
- **web-react:** Introduce Vertical Navigation [#DS-1627](https://github.com/alma-oss/spirit-design-system/issues/DS-1627) ([db240ab](https://github.com/alma-oss/spirit-design-system/commit/db240ab))
- **web-react:** Remove UNSTABLE_ActionLayout component [#DS-1562](https://github.com/alma-oss/spirit-design-system/issues/DS-1562) ([bb519ea](https://github.com/alma-oss/spirit-design-system/commit/bb519ea))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.4.0"></a>

# [3.4.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.3.0...@lmc-eu/spirit-web-react@3.4.0) (2025-02-12)

### Bug Fixes

- **demo:** Move Divider from `Experimental` to `Components` in Storybook ([e34601b](https://github.com/alma-oss/spirit-design-system/commit/e34601b))
- **web-react:** Remove `validationState` from passed props of the TextFieldBase style hook ([fd14e81](https://github.com/alma-oss/spirit-design-system/commit/fd14e81))
- **web-react:** Remove duplicated id on the DropdownTrigger component ([1dcbe31](https://github.com/alma-oss/spirit-design-system/commit/1dcbe31))

### Dependencies

- Update build tools non-major ([cc520b6](https://github.com/alma-oss/spirit-design-system/commit/cc520b6))
- Update compile tools non-major ([06516c5](https://github.com/alma-oss/spirit-design-system/commit/06516c5))
- Update dependency eslint-plugin-react-refresh to v0.4.19 ([2c715b1](https://github.com/alma-oss/spirit-design-system/commit/2c715b1))
- Update dependency rollup to v4.34.6 ([01bc1d4](https://github.com/alma-oss/spirit-design-system/commit/01bc1d4))
- Update dependency typescript to v5.7.3 ([31fa021](https://github.com/alma-oss/spirit-design-system/commit/31fa021))

### Documentation

- **web-react:** Update TextArea documentation ([f11e769](https://github.com/alma-oss/spirit-design-system/commit/f11e769))

### Features

- **web-react:** `UNSAFE_classname` in `elementTypes` components ([f418ef6](https://github.com/alma-oss/spirit-design-system/commit/f418ef6))
- **web-react:** Add Label component to form components ([dd9c119](https://github.com/alma-oss/spirit-design-system/commit/dd9c119)), closes [#DS-1566](https://github.com/alma-oss/spirit-design-system/issues/DS-1566)
- **web-react:** Introduce Label component [#DS-1566](https://github.com/alma-oss/spirit-design-system/issues/DS-1566) ([0ab9f2b](https://github.com/alma-oss/spirit-design-system/commit/0ab9f2b))
- **web-react:** Introduce Skeleton component [#DS-1625](https://github.com/alma-oss/spirit-design-system/issues/DS-1625) ([5a56ec5](https://github.com/alma-oss/spirit-design-system/commit/5a56ec5))
- **web-react:** Stabilization of Avatar [#DS-1677](https://github.com/alma-oss/spirit-design-system/issues/DS-1677) ([8e8a1da](https://github.com/alma-oss/spirit-design-system/commit/8e8a1da))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.3.0"></a>

# [3.3.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.2.0...@lmc-eu/spirit-web-react@3.3.0) (2025-01-30)

### Bug Fixes

- **web-react:** ActionGroup and Box exports ([fd67e2a](https://github.com/alma-oss/spirit-design-system/commit/fd67e2a))
- **web-react:** Remove duplicated `id` on the `DropdownTrigger` component ([de515f4](https://github.com/alma-oss/spirit-design-system/commit/de515f4)), closes [#1892](https://github.com/alma-oss/spirit-design-system/issues/1892)

### Code Refactoring

- **web-react:** Card use DirectionExtended Dictionary ([068cb65](https://github.com/alma-oss/spirit-design-system/commit/068cb65)), closes [#DS-1649](https://github.com/alma-oss/spirit-design-system/issues/DS-1649)

### Dependencies

- Update all non-major dependencies ([a6df4f7](https://github.com/alma-oss/spirit-design-system/commit/a6df4f7))
- Update compile tools non-major ([c28c207](https://github.com/alma-oss/spirit-design-system/commit/c28c207))
- Update dependency eslint-plugin-prettier to v5.2.3 ([81732f2](https://github.com/alma-oss/spirit-design-system/commit/81732f2))

### Features

- **web, web-twig, web-react:** Deprecate UNSTABLE_ActionLayout ([eb4d82d](https://github.com/alma-oss/spirit-design-system/commit/eb4d82d))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.2.0"></a>

# [3.2.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.1.0...@lmc-eu/spirit-web-react@3.2.0) (2025-01-27)

### Bug Fixes

- **web-react:** Add missing presentation role to TabItem [#DS-1653](https://github.com/alma-oss/spirit-design-system/issues/DS-1653) ([66a901b](https://github.com/alma-oss/spirit-design-system/commit/66a901b))
- **web-react:** Add SVG Avatar to CardFooter demo ([2a06cfb](https://github.com/alma-oss/spirit-design-system/commit/2a06cfb))
- **web-react:** Fix inverted colors in Spinner demo [#DS-1545](https://github.com/alma-oss/spirit-design-system/issues/DS-1545) ([253eb03](https://github.com/alma-oss/spirit-design-system/commit/253eb03))
- **web-react:** Radio button with multiple line label [#DS-1664](https://github.com/alma-oss/spirit-design-system/issues/DS-1664) ([6d074dc](https://github.com/alma-oss/spirit-design-system/commit/6d074dc))
- **web, web-react, e2e:** Flex reverse dictionary changes ([fd239fd](https://github.com/alma-oss/spirit-design-system/commit/fd239fd))

### Chores

- **web-react:** Icon and web package are optional peer dependencies ([557f3e5](https://github.com/alma-oss/spirit-design-system/commit/557f3e5))
- **web-react:** Introduce `@local/tests` path alias for tests ([4ccc57c](https://github.com/alma-oss/spirit-design-system/commit/4ccc57c)), closes [#DS-1612](https://github.com/alma-oss/spirit-design-system/issues/DS-1612)

### Code Refactoring

- **repo:** Use sharable typescript-config-spirit in tsconfig files ([b53a603](https://github.com/alma-oss/spirit-design-system/commit/b53a603))
- **web-react:** Clean up color dictionary [#DS-545](https://github.com/alma-oss/spirit-design-system/issues/DS-545) ([f3062d3](https://github.com/alma-oss/spirit-design-system/commit/f3062d3))
- **web-react:** Use `@local/tests` path alias in tests ([0dd74e1](https://github.com/alma-oss/spirit-design-system/commit/0dd74e1)), closes [#DS-1612](https://github.com/alma-oss/spirit-design-system/issues/DS-1612)
- **web-react:** Use `@local/tests` path alias in tests ([3a80fe1](https://github.com/alma-oss/spirit-design-system/commit/3a80fe1)), closes [#DS-1612](https://github.com/alma-oss/spirit-design-system/issues/DS-1612)
- **web, web-react, web-twig:** `UNSTABLE_EmptyState` use `ActionGroup` component ([e25b290](https://github.com/alma-oss/spirit-design-system/commit/e25b290))

### Dependencies

- Pin dependency eslint-import-resolver-typescript to 3.7.0 ([9f6e5f1](https://github.com/alma-oss/spirit-design-system/commit/9f6e5f1))
- Update all non-major dependencies ([7a024bf](https://github.com/alma-oss/spirit-design-system/commit/7a024bf))
- Update all non-major dependencies ([b59c923](https://github.com/alma-oss/spirit-design-system/commit/b59c923))
- Update eslint plugins and configs non-major ([44be370](https://github.com/alma-oss/spirit-design-system/commit/44be370))

### Documentation

- **web-react:** Add Info about file size calculation in FileUploader [#DS-993](https://github.com/alma-oss/spirit-design-system/issues/DS-993) ([9e5fd5d](https://github.com/alma-oss/spirit-design-system/commit/9e5fd5d))
- **web-react:** Add more info about GridItem attributes [#DS-1032](https://github.com/alma-oss/spirit-design-system/issues/DS-1032) ([b1e6a5e](https://github.com/alma-oss/spirit-design-system/commit/b1e6a5e))

### Features

- **web-react:** Add prefixed utility class [#DS-1618](https://github.com/alma-oss/spirit-design-system/issues/DS-1618) ([d4ded97](https://github.com/alma-oss/spirit-design-system/commit/d4ded97))
- **web-react:** Additional parameter for styleProps and Box refactor ([8fafcb0](https://github.com/alma-oss/spirit-design-system/commit/8fafcb0))
- **web-react:** Extend Flex direction by reverse value ([1645a6b](https://github.com/alma-oss/spirit-design-system/commit/1645a6b))
- **web-react:** Introduce `ActionGroup` component [#DS-1621](https://github.com/alma-oss/spirit-design-system/issues/DS-1621) ([88284f1](https://github.com/alma-oss/spirit-design-system/commit/88284f1))
- **web-react:** Introduce Box component [#DS-1595](https://github.com/alma-oss/spirit-design-system/issues/DS-1595) ([f8fcd01](https://github.com/alma-oss/spirit-design-system/commit/f8fcd01))
- **web-react:** ReactNode type for labels [#DS-1632](https://github.com/alma-oss/spirit-design-system/issues/DS-1632) ([ce0a9dc](https://github.com/alma-oss/spirit-design-system/commit/ce0a9dc))
- **web-react:** Refactor Footer to set padding via style props [#DS-1580](https://github.com/alma-oss/spirit-design-system/issues/DS-1580) ([eaa561a](https://github.com/alma-oss/spirit-design-system/commit/eaa561a))

### Styles

- **repo:** Get rid of all heading capitalization ignore comments in docs ([e2c358b](https://github.com/alma-oss/spirit-design-system/commit/e2c358b))
- **repo:** Set up markdown linting base on new version and apply it ([e4e4c4b](https://github.com/alma-oss/spirit-design-system/commit/e4e4c4b)), closes [#1828](https://github.com/alma-oss/spirit-design-system/issues/1828)
- **web-react:** Fix documentation links for Card and Footer ([8bdcfe9](https://github.com/alma-oss/spirit-design-system/commit/8bdcfe9))

### Tests

- **web-react:** Fix typo in `data-testid` attribute ([464a902](https://github.com/alma-oss/spirit-design-system/commit/464a902))
- **web-react:** Fix typo in data-testid attribute ([d47dfea](https://github.com/alma-oss/spirit-design-system/commit/d47dfea))
- **web-react:** Introduce barell files for tests and test providers ([2ef6eb9](https://github.com/alma-oss/spirit-design-system/commit/2ef6eb9)), closes [#DS-1611](https://github.com/alma-oss/spirit-design-system/issues/DS-1611)
- **web-react:** Use Jest's automock functionality to share useIcon mock between tests ([d806ea0](https://github.com/alma-oss/spirit-design-system/commit/d806ea0))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.1.0"></a>

# [3.1.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.0.0...@lmc-eu/spirit-web-react@3.1.0) (2024-12-16)

### Bug Fixes

- **web-react:** Add missing exports to components index ([039cee7](https://github.com/alma-oss/spirit-design-system/commit/039cee7))
- **web-react:** Pass aria props rel and target based on element type to the dom element ([3d55489](https://github.com/alma-oss/spirit-design-system/commit/3d55489)), closes [#DS-1575](https://github.com/alma-oss/spirit-design-system/issues/DS-1575)

### Code Refactoring

- **web-react:** Collapse API prop changed ([9935692](https://github.com/alma-oss/spirit-design-system/commit/9935692))

### Documentation

- Add missing migration links to packages ([9a96b53](https://github.com/alma-oss/spirit-design-system/commit/9a96b53))
- **DICTIONARIES:** Add background color dictionary ([b12e17e](https://github.com/alma-oss/spirit-design-system/commit/b12e17e))
- **web-react:** Add IconsProvider documentation [#DS-815](https://github.com/alma-oss/spirit-design-system/issues/DS-815) ([7deebaa](https://github.com/alma-oss/spirit-design-system/commit/7deebaa))
- **web-react:** Add link to list with all deprecations ([0065e51](https://github.com/alma-oss/spirit-design-system/commit/0065e51)), closes [#DS-1215](https://github.com/alma-oss/spirit-design-system/issues/DS-1215)
- **web-react:** Move Container into DocsSection using `container` enum prop ([bddb842](https://github.com/alma-oss/spirit-design-system/commit/bddb842))
- **web:** Add link to list with all deprecations ([f3934c6](https://github.com/alma-oss/spirit-design-system/commit/f3934c6)), closes [#DS-1215](https://github.com/alma-oss/spirit-design-system/issues/DS-1215)

### Features

- **web-react:** Add minimalistic footer demo [#DS-1574](https://github.com/alma-oss/spirit-design-system/issues/DS-1574) ([b58db79](https://github.com/alma-oss/spirit-design-system/commit/b58db79))
- **web-react:** Introduce Card component [#1535](https://github.com/alma-oss/spirit-design-system/issues/1535) ([8aa4144](https://github.com/alma-oss/spirit-design-system/commit/8aa4144))
- **web-react:** Introduce isFluid prop to Container ([153db29](https://github.com/alma-oss/spirit-design-system/commit/153db29))
- **web-react:** Introduce responsive layouts of Card [#DS-1559](https://github.com/alma-oss/spirit-design-system/issues/DS-1559) ([25cd11b](https://github.com/alma-oss/spirit-design-system/commit/25cd11b))
- **web-react:** Update Card images [#1535](https://github.com/alma-oss/spirit-design-system/issues/1535) ([701e358](https://github.com/alma-oss/spirit-design-system/commit/701e358))

### Styles

- **web-react:** Fix docs using makrdown linter ([c8da7c7](https://github.com/alma-oss/spirit-design-system/commit/c8da7c7)), closes [#DS-1100](https://github.com/alma-oss/spirit-design-system/issues/DS-1100)

### Tests

- **web-react:** Fix typo in `data-testid` causing an unsupported attribute on DOM ([5ebbb60](https://github.com/alma-oss/spirit-design-system/commit/5ebbb60))
- **web-react:** Mock usage of the `useIcon` hook ([ae79e54](https://github.com/alma-oss/spirit-design-system/commit/ae79e54))
- **web-react:** Refactor ButtonLink test using screen and roles ([0b690ae](https://github.com/alma-oss/spirit-design-system/commit/0b690ae))
- **web-react:** Set Jest to automatically clear all mocks ([9f99b21](https://github.com/alma-oss/spirit-design-system/commit/9f99b21))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.0.0"></a>

# [3.0.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.0.0-alpha.5...@lmc-eu/spirit-web-react@3.0.0) (2024-11-25)

Miscellaneous changes

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.0.0-alpha.5"></a>

# [3.0.0-alpha.5](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.0.0-alpha.4...@lmc-eu/spirit-web-react@3.0.0-alpha.5) (2024-11-25)

### Code Refactoring

- **web-react:** Wrap ValidationText list in div and dynamical role ([51ecc21](https://github.com/alma-oss/spirit-design-system/commit/51ecc21))

### Features

- **web-react:** Introduce Plain Button [#DS-1454](https://github.com/alma-oss/spirit-design-system/issues/DS-1454) ([3ea4030](https://github.com/alma-oss/spirit-design-system/commit/3ea4030))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

# [3.0.0-alpha.4](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.0.0-alpha.3...@lmc-eu/spirit-web-react@3.0.0-alpha.4) (2024-11-13)

### Dependencies

- Update all non-major dependencies

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.0.0-alpha.3"></a>

# [3.0.0-alpha.3](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.0.0-alpha.2...@lmc-eu/spirit-web-react@3.0.0-alpha.3) (2024-11-13)

### BREAKING CHANGES

- **web:** Replace spacing with spacing-x and spacing-y property in Flex [#DS-1427](https://github.com/alma-oss/spirit-design-system/issues/DS-1427) ([824d76d](https://github.com/alma-oss/spirit-design-system/commit/824d76d))

### Bug Fixes

- **web-react:** Unsupported export in client boundary [#DS-1549](https://github.com/alma-oss/spirit-design-system/issues/DS-1549) ([c0e479a](https://github.com/alma-oss/spirit-design-system/commit/c0e479a))
- **web-react:** Unwanted Heading elementType prop on a DOM element [#DS-1553](https://github.com/alma-oss/spirit-design-system/issues/DS-1553) ([c52dc2e](https://github.com/alma-oss/spirit-design-system/commit/c52dc2e))
- **web-react:** Unwanted Link hasVisitedStyleAllowed prop on a DOM element [#DS-1553](https://github.com/alma-oss/spirit-design-system/issues/DS-1553) ([dee5aa4](https://github.com/alma-oss/spirit-design-system/commit/dee5aa4))

### Features

- **web-react:** Add spacingX and spacingY to Flex [#DS-1427](https://github.com/alma-oss/spirit-design-system/issues/DS-1427) ([580d805](https://github.com/alma-oss/spirit-design-system/commit/580d805))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.0.0-alpha.2"></a>

# [3.0.0-alpha.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.0.0-alpha.1...@lmc-eu/spirit-web-react@3.0.0-alpha.2) (2024-11-06)

### Dependencies

- Update all non-major dependencies

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.0.0-alpha.1"></a>

# [3.0.0-alpha.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@3.0.0-alpha.0...@lmc-eu/spirit-web-react@3.0.0-alpha.1) (2024-11-06)

### BREAKING CHANGES

- **web-react:** Add the option to allow visited state in Link [#DS-1501](https://github.com/alma-oss/spirit-design-system/issues/DS-1501) ([13b7485](https://github.com/alma-oss/spirit-design-system/commit/13b7485))

### Features

- **web-react:** Rename spaces token object ([15d514c](https://github.com/alma-oss/spirit-design-system/commit/15d514c))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="3.0.0-alpha.0"></a>

# [3.0.0-alpha.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@2.5.1...@lmc-eu/spirit-web-react@3.0.0-alpha.0) (2024-10-17)

### BREAKING CHANGES

- **web-react:** Button/ButtonLink have isSymmetrical prop instead of isSquare [#DS-1484](https://github.com/alma-oss/spirit-design-system/issues/DS-1484) ([a4e9ec5](https://github.com/alma-oss/spirit-design-system/commit/a4e9ec5))
- **web-react:** Remove action colors from Pill [#DS-1446](https://github.com/alma-oss/spirit-design-system/issues/DS-1446) ([2b41701](https://github.com/alma-oss/spirit-design-system/commit/2b41701))
- **web-react:** Remove default elementType value for Heading component ([10fcaaa](https://github.com/alma-oss/spirit-design-system/commit/10fcaaa))
- **web-react:** Remove inverted variant from Button and ButtonLink [#DS-1445](https://github.com/alma-oss/spirit-design-system/issues/DS-1445) ([e7f2a94](https://github.com/alma-oss/spirit-design-system/commit/e7f2a94))
- **web-react:** Remove inverted variant of `ProductLogo` [#DS-1450](https://github.com/alma-oss/spirit-design-system/issues/DS-1450) ([4002ab2](https://github.com/alma-oss/spirit-design-system/commit/4002ab2))
- **web-react:** Remove isUnderlined prop from Link component ([e7d4ff5](https://github.com/alma-oss/spirit-design-system/commit/e7d4ff5)), closes [#DS-1509](https://github.com/alma-oss/spirit-design-system/issues/DS-1509)
- **web-react:** Rename `inverted` variant of `Toast` to `neutral` [#DS-1446](https://github.com/alma-oss/spirit-design-system/issues/DS-1446) ([a18768d](https://github.com/alma-oss/spirit-design-system/commit/a18768d))
- **web-react:** Switch `Header` component to v3 design tokens [#DS-1453](https://github.com/alma-oss/spirit-design-system/issues/DS-1453) ([af628ed](https://github.com/alma-oss/spirit-design-system/commit/af628ed))
- **web-react:** Switch Link, Heading and Text to v3 design tokens [#DS-1451](https://github.com/alma-oss/spirit-design-system/issues/DS-1451) ([d150851](https://github.com/alma-oss/spirit-design-system/commit/d150851))
- **web:** Switch Link and typography helpers to v3 design tokens [#DS-1451](https://github.com/alma-oss/spirit-design-system/issues/DS-1451) ([24c2a4b](https://github.com/alma-oss/spirit-design-system/commit/24c2a4b))

### Documentation

- **form-validations,web,web-react:** Redesign the demo app [#DS-1479](https://github.com/alma-oss/spirit-design-system/issues/DS-1479) ([2a2e309](https://github.com/alma-oss/spirit-design-system/commit/2a2e309))
- **web-react,web-twig:** Use new spacing tokens values in ScrollView [#DS-1451](https://github.com/alma-oss/spirit-design-system/issues/DS-1451) ([1aec1c9](https://github.com/alma-oss/spirit-design-system/commit/1aec1c9))
- **web-react,web-twig:** Use new spacing tokens values in Tooltip [#DS-1451](https://github.com/alma-oss/spirit-design-system/issues/DS-1451) ([5481a20](https://github.com/alma-oss/spirit-design-system/commit/5481a20))
- **web-react:** Add more disabled combinations to Toggle demo [#DS-1449](https://github.com/alma-oss/spirit-design-system/issues/DS-1449) ([395193c](https://github.com/alma-oss/spirit-design-system/commit/395193c))
- **web-react:** Switch Avatar demo spacings to v3 design token values [#DS-1450](https://github.com/alma-oss/spirit-design-system/issues/DS-1450) ([da898a7](https://github.com/alma-oss/spirit-design-system/commit/da898a7))
- **web-react:** Use correct typography helper and spacings in Flex [#DS-1444](https://github.com/alma-oss/spirit-design-system/issues/DS-1444) ([eafd4b6](https://github.com/alma-oss/spirit-design-system/commit/eafd4b6))
- **web,web-react,web-twig:** Switch Grid spacing tokens to v3 structure ([7cd1186](https://github.com/alma-oss/spirit-design-system/commit/7cd1186))
- **web,web-react,web-twig:** Switch to v3 spacings in Tabs [#DS-1444](https://github.com/alma-oss/spirit-design-system/issues/DS-1444) ([9c2603e](https://github.com/alma-oss/spirit-design-system/commit/9c2603e))

### Features

- **web-react:** Prop `hasSafeAreaDisabled` changed to `hasSafeArea` in `PartnerLogo` component ([0eb75fc](https://github.com/alma-oss/spirit-design-system/commit/0eb75fc)), closes [#DS-1373](https://github.com/alma-oss/spirit-design-system/issues/DS-1373)
- **web-react:** Stabilization of PartnerLogo component [#DS-1443](https://github.com/alma-oss/spirit-design-system/issues/DS-1443) ([f035513](https://github.com/alma-oss/spirit-design-system/commit/f035513))
- **web-react:** Stabilization of ProductLogo component [#DS-1374](https://github.com/alma-oss/spirit-design-system/issues/DS-1374) ([acc5469](https://github.com/alma-oss/spirit-design-system/commit/acc5469))
- **web-react:** Switch Footer component to v3 design tokens ([be55bd7](https://github.com/alma-oss/spirit-design-system/commit/be55bd7))

<a name="2.5.2"></a>

## [2.5.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@2.5.1...@lmc-eu/spirit-web-react@2.5.2) (2024-11-22)

### Bug Fixes

- **web-react:** Failing type in PaginationLink [#DS-1586](https://github.com/alma-oss/spirit-design-system/issues/DS-1586) ([bca92a5](https://github.com/alma-oss/spirit-design-system/commit/bca92a5))
- **web-react:** FileUploaderInput className [#DS-1508](https://github.com/alma-oss/spirit-design-system/issues/DS-1508) ([d6b6aa8](https://github.com/alma-oss/spirit-design-system/commit/d6b6aa8))
- **web-react:** Fix e2e test for FileUploader ([a127a3a](https://github.com/alma-oss/spirit-design-system/commit/a127a3a))

### Code Refactoring

- **web-react:** Remove forgotten deprecation message ([a0d5d5e](https://github.com/alma-oss/spirit-design-system/commit/a0d5d5e)), closes [#DS-1525](https://github.com/alma-oss/spirit-design-system/issues/DS-1525)

### Dependencies

- Update @babel/preset-env to 7.26.0 ([139292c](https://github.com/alma-oss/spirit-design-system/commit/139292c))
- Update @babel/preset-typescript to 7.26.0 ([dc96867](https://github.com/alma-oss/spirit-design-system/commit/dc96867))
- Update @testing-library/jest-dom to 6.6.3 ([e1900c6](https://github.com/alma-oss/spirit-design-system/commit/e1900c6))
- Update all non-major dependencies ([188c30d](https://github.com/alma-oss/spirit-design-system/commit/188c30d))
- Update all non-major dependencies ([da33775](https://github.com/alma-oss/spirit-design-system/commit/da33775))
- Update ESLint plugins ([19eeb11](https://github.com/alma-oss/spirit-design-system/commit/19eeb11))
- Update react types ([ea0725c](https://github.com/alma-oss/spirit-design-system/commit/ea0725c))
- **web, web-react, web-twig:** Implement sass-embedded library ([07df504](https://github.com/alma-oss/spirit-design-system/commit/07df504))

### Documentation

- **repo:** Fix typo in contribution guidelines ([efe71c9](https://github.com/alma-oss/spirit-design-system/commit/efe71c9))
- **web-react:** Fix typo in supported attributes in README.md ([5d02a33](https://github.com/alma-oss/spirit-design-system/commit/5d02a33))

### Tests

- **web-react:** Omit demo file from code coverage report ([655f8fc](https://github.com/alma-oss/spirit-design-system/commit/655f8fc))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="2.5.1"></a>

## [2.5.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@2.5.0...@lmc-eu/spirit-web-react@2.5.1) (2024-10-17)

### Code Refactoring

- **web-react:** No longer use default props in the rest of the components ([6eebe64](https://github.com/alma-oss/spirit-design-system/commit/6eebe64))

### Dependencies

- Update all non-major dependencies ([949b633](https://github.com/alma-oss/spirit-design-system/commit/949b633))
- Update dependency webpack-merge to v6 ([eb62a49](https://github.com/alma-oss/spirit-design-system/commit/eb62a49))
- **web, web-react:** Move `@rollup/plugin-replace` to workspaces ([9bafc0c](https://github.com/alma-oss/spirit-design-system/commit/9bafc0c))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="2.5.0"></a>

# [2.5.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@2.4.0...@lmc-eu/spirit-web-react@2.5.0) (2024-10-14)

### Bug Fixes

- **web-react:** Disable password toggle on TextField [#DS-1478](https://github.com/alma-oss/spirit-design-system/issues/DS-1478) ([a080d85](https://github.com/alma-oss/spirit-design-system/commit/a080d85))
- **web-react:** Export `Flex` component in components index file ([01aa3cf](https://github.com/alma-oss/spirit-design-system/commit/01aa3cf))
- **web-react:** FileUploader document object not found when ssr [#DS-1470](https://github.com/alma-oss/spirit-design-system/issues/DS-1470) ([5516d61](https://github.com/alma-oss/spirit-design-system/commit/5516d61))
- **web-react:** Fix `underlined` prop default value name in Link ([bbd6137](https://github.com/alma-oss/spirit-design-system/commit/bbd6137))
- **web-react:** Use `alt` and `<title>` in `UNSTABLE_PartnerLogo` and `UNSTABLE_ProductLogo` ([4ab9f62](https://github.com/alma-oss/spirit-design-system/commit/4ab9f62))
- **web-react:** Use Resize Observer hook with better handling of window object ([fb39034](https://github.com/alma-oss/spirit-design-system/commit/fb39034)), closes [#DS-1465](https://github.com/alma-oss/spirit-design-system/issues/DS-1465)

### Chores

- **web-react:** Remove already ignored resolution field ([7af090c](https://github.com/alma-oss/spirit-design-system/commit/7af090c))

### Dependencies

- Pin dependencies ([8570d79](https://github.com/alma-oss/spirit-design-system/commit/8570d79))
- **repo:** Add missing required dependencies by other packages ([2ae9e26](https://github.com/alma-oss/spirit-design-system/commit/2ae9e26))
- **repo:** Remove resolution for the React types and downgrade types for React and Node ([276c7b3](https://github.com/alma-oss/spirit-design-system/commit/276c7b3))
- **repo:** Switch from deprecated rollup-plugin-terser to @rollup/plugin-terser ([2050811](https://github.com/alma-oss/spirit-design-system/commit/2050811))
- Update all non-major dependencies ([529be6a](https://github.com/alma-oss/spirit-design-system/commit/529be6a))
- Update all non-major dependencies ([97f71bd](https://github.com/alma-oss/spirit-design-system/commit/97f71bd))

### Features

- **web-react:** Introduce Footer component [#DS-1368](https://github.com/alma-oss/spirit-design-system/issues/DS-1368) ([68b693f](https://github.com/alma-oss/spirit-design-system/commit/68b693f))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="2.4.0"></a>

# [2.4.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@2.3.0...@lmc-eu/spirit-web-react@2.4.0) (2024-09-09)

### Bug Fixes

- **web-react:** Filter out props falling into DOM in \*Logo components ([850da2d](https://github.com/alma-oss/spirit-design-system/commit/850da2d)), closes [#DS-1440](https://github.com/alma-oss/spirit-design-system/issues/DS-1440)

### Code Refactoring

- **web-react:** Grid useGridStylesProps use new hooks for generating classes ([8274478](https://github.com/alma-oss/spirit-design-system/commit/8274478))
- **web-react:** Use Spacing hook in Grid component [#DS-1425](https://github.com/alma-oss/spirit-design-system/issues/DS-1425) ([1ccc85f](https://github.com/alma-oss/spirit-design-system/commit/1ccc85f))

### Dependencies

- Update all non-major dependencies ([ec96d80](https://github.com/alma-oss/spirit-design-system/commit/ec96d80))
- Update all non-major dependencies ([bca6b32](https://github.com/alma-oss/spirit-design-system/commit/bca6b32))

### Documentation

- **web-react:** Add missing key prop to React Fragment in Tag demo ([660228e](https://github.com/alma-oss/spirit-design-system/commit/660228e))
- **web-react:** Remove `isOpen` prop from Buttons in Collapse demo ([96e18e8](https://github.com/alma-oss/spirit-design-system/commit/96e18e8))
- **web-react:** Set correct type of autoComplete prop in docs ([d65bcf9](https://github.com/alma-oss/spirit-design-system/commit/d65bcf9))

### Features

- **web-react:** Add `spacing` property to `Grid` [#DS-1388](https://github.com/alma-oss/spirit-design-system/issues/DS-1388) ([12d0aa4](https://github.com/alma-oss/spirit-design-system/commit/12d0aa4))
- **web-react:** Add alignmentX and alignmentY prop to Grid component [#DS-1414](https://github.com/alma-oss/spirit-design-system/issues/DS-1414) ([db53e7e](https://github.com/alma-oss/spirit-design-system/commit/db53e7e))
- **web-react:** Add spacing property to Tabs component [#DS-1315](https://github.com/alma-oss/spirit-design-system/issues/DS-1315) ([4f847db](https://github.com/alma-oss/spirit-design-system/commit/4f847db))
- **web-react:** Improve Docs components - add StyleProps, remove defaultProps and other minor fixes ([7b3ab46](https://github.com/alma-oss/spirit-design-system/commit/7b3ab46))
- **web-react:** Introduce Flex component ([de50d5a](https://github.com/alma-oss/spirit-design-system/commit/de50d5a))
- **web-react:** Introduce new underlined prop to the Link component ([f99bd23](https://github.com/alma-oss/spirit-design-system/commit/f99bd23)), closes [#DS-943](https://github.com/alma-oss/spirit-design-system/issues/DS-943)
- **web-react:** Mark all components as Client components ([bc55dd9](https://github.com/alma-oss/spirit-design-system/commit/bc55dd9)), closes [#DS-1392](https://github.com/alma-oss/spirit-design-system/issues/DS-1392)

### Styles

- **web-react:** Apply formatting rules after deps update ([b17afbd](https://github.com/alma-oss/spirit-design-system/commit/b17afbd))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="2.3.0"></a>

# [2.3.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@2.2.0...@lmc-eu/spirit-web-react@2.3.0) (2024-07-24)

### Bug Fixes

- **web-react:** Make Tooltip positionStrategy actually work ([615c6b4](https://github.com/alma-oss/spirit-design-system/commit/615c6b4))
- **web-react:** Tooltip - fix reported bugs ([f0d30cf](https://github.com/alma-oss/spirit-design-system/commit/f0d30cf))
- **web,web-react:** Ensure `Slider` renders correctly with non-zero `min` values ([ebd606c](https://github.com/alma-oss/spirit-design-system/commit/ebd606c))

### Code Refactoring

- **demo:** Switch from `docs-Section` to `UNSTABLE_Section` component ([44cfab9](https://github.com/alma-oss/spirit-design-system/commit/44cfab9))

### Dependencies

- Pin dependency eslint-plugin-react-refresh to 0.4.7 ([877d604](https://github.com/alma-oss/spirit-design-system/commit/877d604))

### Documentation

- **web-react:** Rename feature flag story from unsupported naming ([3d29fca](https://github.com/alma-oss/spirit-design-system/commit/3d29fca))

### Features

- **web-react:** Introduce `disabled` state to `Slider` [#DS-1325](https://github.com/alma-oss/spirit-design-system/issues/DS-1325) ([e163f3e](https://github.com/alma-oss/spirit-design-system/commit/e163f3e))
- **web-react:** Introduce `positionStrategy` prop for Tooltip CSS positions ([f9a6be5](https://github.com/alma-oss/spirit-design-system/commit/f9a6be5))
- **web-react:** Introduce Divider component [#DS-1391](https://github.com/alma-oss/spirit-design-system/issues/DS-1391) ([3de6e90](https://github.com/alma-oss/spirit-design-system/commit/3de6e90))
- **web-react:** Introduce UNSTABLE_PartnerLogo component [#DS-1356](https://github.com/alma-oss/spirit-design-system/issues/DS-1356) ([79f55b4](https://github.com/alma-oss/spirit-design-system/commit/79f55b4))
- **web-react:** Introduce UNSTABLE_ProductLogo component [#DS-1351](https://github.com/alma-oss/spirit-design-system/issues/DS-1351) ([f41689c](https://github.com/alma-oss/spirit-design-system/commit/f41689c))
- **web-react:** Introduce UNSTABLE_Toggle component [#DS-1346](https://github.com/alma-oss/spirit-design-system/issues/DS-1346) ([b20d633](https://github.com/alma-oss/spirit-design-system/commit/b20d633))
- **web-react:** Introduce UNSTABLE_Truncate component [#DS-1098](https://github.com/alma-oss/spirit-design-system/issues/DS-1098) ([10802b8](https://github.com/alma-oss/spirit-design-system/commit/10802b8))
- **web-react:** ModalHeader hide close button prop DS-1063 ([3c6394a](https://github.com/alma-oss/spirit-design-system/commit/3c6394a))

### Tests

- **e2e:** Create test for opened Modal components ([305b252](https://github.com/alma-oss/spirit-design-system/commit/305b252))
- **web-react:** Fix & Enable Tooltip visual tests ([26c38bd](https://github.com/alma-oss/spirit-design-system/commit/26c38bd))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="2.2.0"></a>

# [2.2.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@2.1.0...@lmc-eu/spirit-web-react@2.2.0) (2024-06-26)

### Bug Fixes

- **web-react:** Remove unsupported style props from modified props in style hook ([44385d1](https://github.com/alma-oss/spirit-design-system/commit/44385d1)), closes [#DS-1339](https://github.com/alma-oss/spirit-design-system/issues/DS-1339)

### Chores

- **web-react:** Safely remove now unused `@testing-library/react-hooks` ([a62afbd](https://github.com/alma-oss/spirit-design-system/commit/a62afbd))

### Code Refactoring

- **web-react:** Change ID naming to kebab-case ([5d601af](https://github.com/alma-oss/spirit-design-system/commit/5d601af))
- **web-react:** Remove unused type from Slider component ([4fd428a](https://github.com/alma-oss/spirit-design-system/commit/4fd428a))
- **web-react:** Switch from `@testing-library/react-hooks` ([cbc9a22](https://github.com/alma-oss/spirit-design-system/commit/cbc9a22)), closes [#a-note-about-react-18](https://github.com/alma-oss/spirit-design-system/issues/a-note-about-react-18), [#issuecomment-1097276573](https://github.com/alma-oss/spirit-design-system/issues/issuecomment-1097276573)
- **web-react:** Use correct values for Storybook controls based on type ([cbcf419](https://github.com/alma-oss/spirit-design-system/commit/cbcf419))

### Dependencies

- Update all non-major dependencies ([4986e82](https://github.com/alma-oss/spirit-design-system/commit/4986e82))
- Update all non-major dependencies ([7876fb8](https://github.com/alma-oss/spirit-design-system/commit/7876fb8))
- Update all non-major dependencies ([2ece372](https://github.com/alma-oss/spirit-design-system/commit/2ece372))
- Update dependency @react-hook/resize-observer to v2 ([7e5f4af](https://github.com/alma-oss/spirit-design-system/commit/7e5f4af))
- Update dependency @testing-library/dom to v10 ([e59d4e3](https://github.com/alma-oss/spirit-design-system/commit/e59d4e3))
- Update dependency @testing-library/react to v16 ([d17fe2f](https://github.com/alma-oss/spirit-design-system/commit/d17fe2f))
- Update dependency rollup to v4 ([c611d09](https://github.com/alma-oss/spirit-design-system/commit/c611d09))

### Documentation

- **web-react:** Add documentation and demo for ActionLayout component [#DS-1310](https://github.com/alma-oss/spirit-design-system/issues/DS-1310) ([542a98d](https://github.com/alma-oss/spirit-design-system/commit/542a98d))
- **web-react:** Add documentation and demo for EmptyState component [#DS-1310](https://github.com/alma-oss/spirit-design-system/issues/DS-1310) ([501833e](https://github.com/alma-oss/spirit-design-system/commit/501833e))
- **web-react:** List of the feature flags in the Storybook ([681d1e2](https://github.com/alma-oss/spirit-design-system/commit/681d1e2))
- **web, web-react:** Emphasize the UNSTABLE component warning ([3c0f2e1](https://github.com/alma-oss/spirit-design-system/commit/3c0f2e1))

### Features

- **web-react:** Introduce ActionLayout component [#DS-1309](https://github.com/alma-oss/spirit-design-system/issues/DS-1309) ([92eab1a](https://github.com/alma-oss/spirit-design-system/commit/92eab1a))
- **web-react:** Introduce EmptyState component [#DS-1309](https://github.com/alma-oss/spirit-design-system/issues/DS-1309) ([9d711dc](https://github.com/alma-oss/spirit-design-system/commit/9d711dc))
- **web-react:** Introduce UNSTABLE_Avatar component [#DS-1324](https://github.com/alma-oss/spirit-design-system/issues/DS-1324) ([d36d9fa](https://github.com/alma-oss/spirit-design-system/commit/d36d9fa))
- **web-react:** Introduce UNSTABLE_Slider component DS[#1322](https://github.com/alma-oss/spirit-design-system/issues/1322) ([2bc0793](https://github.com/alma-oss/spirit-design-system/commit/2bc0793))
- **web:** Adjust the `UNSTABLE_Slider` component according to the design [#DS-1330](https://github.com/alma-oss/spirit-design-system/issues/DS-1330) ([187e0e5](https://github.com/alma-oss/spirit-design-system/commit/187e0e5))

### Styles

- **web-react:** Remove unused interface in Tooltip ([d124b66](https://github.com/alma-oss/spirit-design-system/commit/d124b66))
- **web-react:** Use `@lmc-eu/eslint-config-typescript` to simplify the ESLint config file ([d8785ed](https://github.com/alma-oss/spirit-design-system/commit/d8785ed))
- **web-react:** Warn about fast refresh problems for Storybook speed up ([0926b92](https://github.com/alma-oss/spirit-design-system/commit/0926b92))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="2.1.0"></a>

# [2.1.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@2.0.0...@lmc-eu/spirit-web-react@2.1.0) (2024-06-12)

### Bug Fixes

- **web-react:** Import components from file intead of the index ([cee0301](https://github.com/alma-oss/spirit-design-system/commit/cee0301))

### Dependencies

- Update dependency eslint-plugin-prettier to v5 ([dfcdde7](https://github.com/alma-oss/spirit-design-system/commit/dfcdde7))

### Features

- **web-react:** Introduce UNSTABLE_Divider component [#DS-1303](https://github.com/alma-oss/spirit-design-system/issues/DS-1303) ([8a6c985](https://github.com/alma-oss/spirit-design-system/commit/8a6c985))

### Styles

- **repo:** Replace unicode "heavy check mark" with "check mark" ([32f2d76](https://github.com/alma-oss/spirit-design-system/commit/32f2d76))
- **web-react:** Allow UNSTABLE\_ prefix [#DS-1303](https://github.com/alma-oss/spirit-design-system/issues/DS-1303) ([6167e0d](https://github.com/alma-oss/spirit-design-system/commit/6167e0d))
- **web-react:** Apply import sorting ESLint rule [#DS-1101](https://github.com/alma-oss/spirit-design-system/issues/DS-1101) ([ec57b66](https://github.com/alma-oss/spirit-design-system/commit/ec57b66))
- **web-react:** Reformat codebase using Prettier v3 ([d48ff9f](https://github.com/alma-oss/spirit-design-system/commit/d48ff9f))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="2.0.0"></a>

# [2.0.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.18.0...@lmc-eu/spirit-web-react@2.0.0) (2024-06-10)

### BREAKING CHANGES

- **repo:** Drop support for Node.js v16 ([08788be](https://github.com/alma-oss/spirit-design-system/commit/08788be)), closes [#DS-466](https://github.com/alma-oss/spirit-design-system/issues/DS-466)
- **web-react:** Add mandatory id prop for Collapse component [#DS-1190](https://github.com/alma-oss/spirit-design-system/issues/DS-1190) ([e96e931](https://github.com/alma-oss/spirit-design-system/commit/e96e931))
- **web-react:** Drop `HeaderDesktopActions` `color` prop in favor of `isAtEnd` [#DS-1059](https://github.com/alma-oss/spirit-design-system/issues/DS-1059) ([23d7c27](https://github.com/alma-oss/spirit-design-system/commit/23d7c27))
- **web-react:** Id prop is required for all Form components [#DS-885](https://github.com/alma-oss/spirit-design-system/issues/DS-885) ([a259e39](https://github.com/alma-oss/spirit-design-system/commit/a259e39))
- **web-react:** Label props is required for TextField component ([add391b](https://github.com/alma-oss/spirit-design-system/commit/add391b)), closes [#DS-888](https://github.com/alma-oss/spirit-design-system/issues/DS-888)
- **web-react:** Refactor types in Tabs [#DS-935](https://github.com/alma-oss/spirit-design-system/issues/DS-935) ([863de18](https://github.com/alma-oss/spirit-design-system/commit/863de18))
- **web-react:** Remove alert danger icon deprecation ([d571a85](https://github.com/alma-oss/spirit-design-system/commit/d571a85)), closes [#DS-1194](https://github.com/alma-oss/spirit-design-system/issues/DS-1194)
- **web-react:** Remove deprecated props from FileUploaderAttachment [#DS-916](https://github.com/alma-oss/spirit-design-system/issues/DS-916) ([a499277](https://github.com/alma-oss/spirit-design-system/commit/a499277))
- **web-react:** Remove Dropdown and Tooltip non-flow-relative placements [#DS-1138](https://github.com/alma-oss/spirit-design-system/issues/DS-1138) ([c467181](https://github.com/alma-oss/spirit-design-system/commit/c467181))
- **web-react:** Remove feature flag for the uniform `Modal` variant [#DS-1181](https://github.com/alma-oss/spirit-design-system/issues/DS-1181) ([5389751](https://github.com/alma-oss/spirit-design-system/commit/5389751))
- **web-react:** Remove Grid `tablet` and `desktop` props [#DS-1068](https://github.com/alma-oss/spirit-design-system/issues/DS-1068) ([d82ede2](https://github.com/alma-oss/spirit-design-system/commit/d82ede2))
- **web-react:** Remove GridSpan component [#DS-1244](https://github.com/alma-oss/spirit-design-system/issues/DS-1244) ([b51e1a3](https://github.com/alma-oss/spirit-design-system/commit/b51e1a3))
- **web-react:** Remove Tooltip `off` placement ([143e21e](https://github.com/alma-oss/spirit-design-system/commit/143e21e))
- **web-react:** Rename DropdownModern to Dropdown ([17f4733](https://github.com/alma-oss/spirit-design-system/commit/17f4733)), closes [#DS-1192](https://github.com/alma-oss/spirit-design-system/issues/DS-1192)
- **web-react:** Rename height and maxHeight ModalDialog props and enhance them [#DS-1134](https://github.com/alma-oss/spirit-design-system/issues/DS-1134) ([35c7d69](https://github.com/alma-oss/spirit-design-system/commit/35c7d69))
- **web-react:** Rename Tabs props and clean up its types [#DS-1096](https://github.com/alma-oss/spirit-design-system/issues/DS-1096) ([61ecb10](https://github.com/alma-oss/spirit-design-system/commit/61ecb10))
- **web-react:** Rename TooltipModern to Tooltip ([84c41c2](https://github.com/alma-oss/spirit-design-system/commit/84c41c2))
- **web-react:** The alert role has been removed for Alert component [#DS-1175](https://github.com/alma-oss/spirit-design-system/issues/DS-1175) ([724c66a](https://github.com/alma-oss/spirit-design-system/commit/724c66a))
- **web-react:** Turn off scrolling inside ModalDialog by default [#DS-1184](https://github.com/alma-oss/spirit-design-system/issues/DS-1184) ([ddbd0d1](https://github.com/alma-oss/spirit-design-system/commit/ddbd0d1))

### Bug Fixes

- **web-react:** Fix types in Dropdown [#DS-1221](https://github.com/alma-oss/spirit-design-system/issues/DS-1221) ([23b6cf6](https://github.com/alma-oss/spirit-design-system/commit/23b6cf6))
- **web-react:** Remove unused `DropdownRenderProps` type ([73d0809](https://github.com/alma-oss/spirit-design-system/commit/73d0809))
- **web-react:** Tooltip closing by outside click when `isDismissible` prop set ([e8584f8](https://github.com/alma-oss/spirit-design-system/commit/e8584f8)), closes [#DS-1259](https://github.com/alma-oss/spirit-design-system/issues/DS-1259)

### Code Refactoring

- **web-react:** Modal with Dropdown composition use new Dropdown structure ([ca291d1](https://github.com/alma-oss/spirit-design-system/commit/ca291d1))
- **web-react:** Sort rest props in DropdownTrigger by importance ([f1151f2](https://github.com/alma-oss/spirit-design-system/commit/f1151f2))
- **web-react:** Tooltip className changes [#DS-1267](https://github.com/alma-oss/spirit-design-system/issues/DS-1267) ([7a2791f](https://github.com/alma-oss/spirit-design-system/commit/7a2791f))

### Documentation

- **repo:** Introduce new Migration Guide structure and prepare WIP guides for new versions [#DS-1218](https://github.com/alma-oss/spirit-design-system/issues/DS-1218) ([63ab3f1](https://github.com/alma-oss/spirit-design-system/commit/63ab3f1))
- **web-react:** Import `useState` hook from React instead of namespace in Dropdown ([ec6483a](https://github.com/alma-oss/spirit-design-system/commit/ec6483a))
- **web-react:** Improve Modal isExpandedOnMobile documentation and remove its deprecations [#DS-1201](https://github.com/alma-oss/spirit-design-system/issues/DS-1201) ([beb0852](https://github.com/alma-oss/spirit-design-system/commit/beb0852))
- **web-react:** Pass Button to Dropdown in Modal composition ([5f3bb10](https://github.com/alma-oss/spirit-design-system/commit/5f3bb10))
- **web-react:** Remove Dropdown Enhance shadow section [#DS-1067](https://github.com/alma-oss/spirit-design-system/issues/DS-1067) ([e787f12](https://github.com/alma-oss/spirit-design-system/commit/e787f12))
- **web-react:** Remove feature class for bordered Alert [#DS-1230](https://github.com/alma-oss/spirit-design-system/issues/DS-1230) ([b9202b1](https://github.com/alma-oss/spirit-design-system/commit/b9202b1))
- **web-react:** Remove feature flag for controlled placement of `Tooltip` [#DS-1182](https://github.com/alma-oss/spirit-design-system/issues/DS-1182) ([ca8c1a8](https://github.com/alma-oss/spirit-design-system/commit/ca8c1a8))
- **web-react:** Update React demo for Tooltip ([07713f3](https://github.com/alma-oss/spirit-design-system/commit/07713f3))

### Features

- **web-react:** Use renamed Dropdown classes [#DS-1248](https://github.com/alma-oss/spirit-design-system/issues/DS-1248) ([59d1c2f](https://github.com/alma-oss/spirit-design-system/commit/59d1c2f))

### Tests

- **web-react:** Update test for tooltip ([1ecf63e](https://github.com/alma-oss/spirit-design-system/commit/1ecf63e))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.18.0"></a>

# [1.18.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.17.0...@lmc-eu/spirit-web-react@1.18.0) (2024-06-03)

### Bug Fixes

- **web-react:** FileUploader `isRequired` prop only marks label ([24e3301](https://github.com/alma-oss/spirit-design-system/commit/24e3301))
- **web:** FileUploader `isRequired` prop only marks label ([76ccd52](https://github.com/alma-oss/spirit-design-system/commit/76ccd52))

### Dependencies

- Update all non-major dependencies ([d0625a8](https://github.com/alma-oss/spirit-design-system/commit/d0625a8))

### Features

- **web-react:** Add autoclose feature to Toast component ([ef7b36c](https://github.com/alma-oss/spirit-design-system/commit/ef7b36c))
- **web-react:** Add Message and Link for ToastBar [#DS-1213](https://github.com/alma-oss/spirit-design-system/issues/DS-1213) ([e60fabb](https://github.com/alma-oss/spirit-design-system/commit/e60fabb))
- **web:** Add Message and Link for ToastBar [#DS-1213](https://github.com/alma-oss/spirit-design-system/issues/DS-1213) ([0a497a6](https://github.com/alma-oss/spirit-design-system/commit/0a497a6))

### Tests

- **web-react:** Use jest-config-spirit common preset ([55bb122](https://github.com/alma-oss/spirit-design-system/commit/55bb122))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.17.0"></a>

# [1.17.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.16.1...@lmc-eu/spirit-web-react@1.17.0) (2024-05-20)

### Bug Fixes

- **web-react:** Warn when icon asset is missing from the map ([1f330f9](https://github.com/alma-oss/spirit-design-system/commit/1f330f9))

### Code Refactoring

- **web-react:** Use configurable base layout for demo ([2ce6e87](https://github.com/alma-oss/spirit-design-system/commit/2ce6e87))
- **web-react:** Use configurable header template for demo ([791a03a](https://github.com/alma-oss/spirit-design-system/commit/791a03a))
- **web-react:** Use configurable plain layout for demo ([b8bcf9d](https://github.com/alma-oss/spirit-design-system/commit/b8bcf9d))
- **web-react:** Use default layout of demo app ([31f0d28](https://github.com/alma-oss/spirit-design-system/commit/31f0d28))
- **web-react:** Use new partials structure for demo ([5c00c03](https://github.com/alma-oss/spirit-design-system/commit/5c00c03))
- **web-react:** Use tabs from layout partials ([bf5e683](https://github.com/alma-oss/spirit-design-system/commit/bf5e683))

### Dependencies

- Update all non-major dependencies ([7b34614](https://github.com/alma-oss/spirit-design-system/commit/7b34614))

### Features

- **web-react:** Introduce stacking of the `Toast` queue [#DS-1209](https://github.com/alma-oss/spirit-design-system/issues/DS-1209) ([f4f754e](https://github.com/alma-oss/spirit-design-system/commit/f4f754e))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.16.1"></a>

## [1.16.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.16.0...@lmc-eu/spirit-web-react@1.16.1) (2024-04-26)

### Chores

- **web-react:** Fix missing `.js` extensions in ESM distribution ([7f0265b](https://github.com/alma-oss/spirit-design-system/commit/7f0265b))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.16.0"></a>

# [1.16.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.15.0...@lmc-eu/spirit-web-react@1.16.0) (2024-04-24)

### Bug Fixes

- **web-react:** `Dropdown` can now be placed inside a non-scrollable `Modal` [#DS-939](https://github.com/alma-oss/spirit-design-system/issues/DS-939) ([a3cd5d0](https://github.com/alma-oss/spirit-design-system/commit/a3cd5d0))
- **web-react:** Add backward compatibility for CJS when building to it ([7a35154](https://github.com/alma-oss/spirit-design-system/commit/7a35154)), closes [#DS-1227](https://github.com/alma-oss/spirit-design-system/issues/DS-1227)

### Chores

- **repo:** Fix Nx settings by running `nx repair` ([4f0bc02](https://github.com/alma-oss/spirit-design-system/commit/4f0bc02))
- **repo:** Migrate to Yarn Modern ([0b982c3](https://github.com/alma-oss/spirit-design-system/commit/0b982c3)), closes [#264](https://github.com/alma-oss/spirit-design-system/issues/264)
- **web-react:** Fix non resolvable modules and types ([55aeee8](https://github.com/alma-oss/spirit-design-system/commit/55aeee8))
- **web-react:** Fix resolving parent id while building CJS bundle ([7df2d84](https://github.com/alma-oss/spirit-design-system/commit/7df2d84))
- **web-react:** Fix UMD build that integrates common package ([98e12c8](https://github.com/alma-oss/spirit-design-system/commit/98e12c8))
- **web-react:** Resolve paths to icons using alias ([05a97ca](https://github.com/alma-oss/spirit-design-system/commit/05a97ca))

### Code Refactoring

- **ci:** Yarn no longer supports `pre*` and `post*` scripts ([44b8f1c](https://github.com/alma-oss/spirit-design-system/commit/44b8f1c))
- **web-react:** Move away from the `defaultProps` ([d70e5ff](https://github.com/alma-oss/spirit-design-system/commit/d70e5ff))

### Dependencies

- Update all non-major dependencies ([1a4adb6](https://github.com/alma-oss/spirit-design-system/commit/1a4adb6))
- Update all non-major dependencies ([10774a2](https://github.com/alma-oss/spirit-design-system/commit/10774a2))

### Features

- **codemods:** Add codemod to remove breakpoint props from Grid [#DS-1068](https://github.com/alma-oss/spirit-design-system/issues/DS-1068) ([8469fc3](https://github.com/alma-oss/spirit-design-system/commit/8469fc3))
- **codemods:** Add codemod to update Tooltip and Dropdown non-flow placements [#DS-1138](https://github.com/alma-oss/spirit-design-system/issues/DS-1138) ([720b07e](https://github.com/alma-oss/spirit-design-system/commit/720b07e))
- **codemods:** Add codemods for Modal deprecations [#DS-1184](https://github.com/alma-oss/spirit-design-system/issues/DS-1184) [#DS-1201](https://github.com/alma-oss/spirit-design-system/issues/DS-1201) [#DS-1181](https://github.com/alma-oss/spirit-design-system/issues/DS-1181) ([fe61e86](https://github.com/alma-oss/spirit-design-system/commit/fe61e86))
- **web-react:** Introduce Uncontrollable Toast ([c318448](https://github.com/alma-oss/spirit-design-system/commit/c318448)), closes [#DS-1197](https://github.com/alma-oss/spirit-design-system/issues/DS-1197)
- **web-react:** TooltipModern tooltip hover ([a7cd369](https://github.com/alma-oss/spirit-design-system/commit/a7cd369)), closes [#DS-1219](https://github.com/alma-oss/spirit-design-system/issues/DS-1219)

### Styles

- **web-react:** Ignore unresolved file when icons are not built ([b45ef66](https://github.com/alma-oss/spirit-design-system/commit/b45ef66))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.15.0"></a>

# [1.15.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.14.0...@lmc-eu/spirit-web-react@1.15.0) (2024-04-11)

### Bug Fixes

- **web-react:** Set correct component in Dropdown deprecation message ([c63c128](https://github.com/alma-oss/spirit-design-system/commit/c63c128))

### Chores

- **repo:** Introduce simplified Demo app for web and web-react packages ([273564c](https://github.com/alma-oss/spirit-design-system/commit/273564c))
- **web-react:** Customize demos for Docs app ([87e12aa](https://github.com/alma-oss/spirit-design-system/commit/87e12aa))
- **web-react:** Remove configuration for the demo app ([2880c7d](https://github.com/alma-oss/spirit-design-system/commit/2880c7d))

### Dependencies

- Update all non-major dependencies ([b971d44](https://github.com/alma-oss/spirit-design-system/commit/b971d44))

### Documentation

- **repo:** Rebrand to Alma Career ([4a9a28b](https://github.com/alma-oss/spirit-design-system/commit/4a9a28b))
- **web-react:** Fix Dropdown deprecation README links ([5817321](https://github.com/alma-oss/spirit-design-system/commit/5817321))
- **web-react:** List Deprecations in the web react package [#DS-1147](https://github.com/alma-oss/spirit-design-system/issues/DS-1147) ([421f2eb](https://github.com/alma-oss/spirit-design-system/commit/421f2eb))
- **web-react:** Remove unused stories ([b36ed74](https://github.com/alma-oss/spirit-design-system/commit/b36ed74))
- **web-react:** Rename standalone Storybook MDX files ([4f74626](https://github.com/alma-oss/spirit-design-system/commit/4f74626))

### Features

- **web-react:** Deprecate `off` placement in Tooltip [#DS-1078](https://github.com/alma-oss/spirit-design-system/issues/DS-1078) ([0943d15](https://github.com/alma-oss/spirit-design-system/commit/0943d15))
- **web-react:** Deprecate default value of isExpandedOnMobile prop of ModalDialog [#DS-1146](https://github.com/alma-oss/spirit-design-system/issues/DS-1146) ([3d8173d](https://github.com/alma-oss/spirit-design-system/commit/3d8173d))
- **web-react:** Deprecate Grid Span in favor of Grid Item [#DS-1041](https://github.com/alma-oss/spirit-design-system/issues/DS-1041) ([6d63742](https://github.com/alma-oss/spirit-design-system/commit/6d63742))
- **web-react:** Deprecate optional id prop in Collapse component [#DS-1170](https://github.com/alma-oss/spirit-design-system/issues/DS-1170) ([796b843](https://github.com/alma-oss/spirit-design-system/commit/796b843))
- **web-react:** Introduce Toast component ([94fa553](https://github.com/alma-oss/spirit-design-system/commit/94fa553)), closes [#DS-1113](https://github.com/alma-oss/spirit-design-system/issues/DS-1113)

### Styles

- **web-react:** Switch off extraneous deps lint for stories directory ([54acdc3](https://github.com/alma-oss/spirit-design-system/commit/54acdc3))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.14.0"></a>

# [1.14.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.13.1...@lmc-eu/spirit-web-react@1.14.0) (2024-03-11)

### Bug Fixes

- **web-react:** TextArea should autoresize when mounted ([20059b0](https://github.com/alma-oss/spirit-design-system/commit/20059b0)), closes [#DS-1158](https://github.com/alma-oss/spirit-design-system/issues/DS-1158)

### Chores

- **web-react:** Remove post process script ([9a51d3e](https://github.com/alma-oss/spirit-design-system/commit/9a51d3e))

### Code Refactoring

- **web-react:** Introduce `htmlReactParser` for rendering SVG icons ([63a4a7e](https://github.com/alma-oss/spirit-design-system/commit/63a4a7e))

### Documentation

- **web-react:** Do not list components that don't have index.html on Demo homepage [#DS-1185](https://github.com/alma-oss/spirit-design-system/issues/DS-1185) ([6eedb11](https://github.com/alma-oss/spirit-design-system/commit/6eedb11))
- **web-react:** Introducing deprecations list ([2f48e67](https://github.com/alma-oss/spirit-design-system/commit/2f48e67)), closes [#DS-1147](https://github.com/alma-oss/spirit-design-system/issues/DS-1147)
- **web-react:** Show Bordered Alert Feature Flag in Demo [#DS-1156](https://github.com/alma-oss/spirit-design-system/issues/DS-1156) ([5b448eb](https://github.com/alma-oss/spirit-design-system/commit/5b448eb))

### Features

- **web-react:** `Stack` no longer requires the `hasSpacing` prop to apply custom `spacing` [#DS-1133](https://github.com/alma-oss/spirit-design-system/issues/DS-1133) ([9920fbf](https://github.com/alma-oss/spirit-design-system/commit/9920fbf))
- **web-react:** Deprecate icon for `danger` color in Alert component ([2d17821](https://github.com/alma-oss/spirit-design-system/commit/2d17821)), closes [#DS-1156](https://github.com/alma-oss/spirit-design-system/issues/DS-1156)

### Styles

- **web-react:** Sort imports in TextArea component test ([4a00ca5](https://github.com/alma-oss/spirit-design-system/commit/4a00ca5))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.13.1"></a>

## [1.13.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.13.0...@lmc-eu/spirit-web-react@1.13.1) (2024-02-23)

### Bug Fixes

- **web-react:** Replace usage of `html-react-parser` in CommonJS files ([705ef1d](https://github.com/alma-oss/spirit-design-system/commit/705ef1d))
- **web-react:** TooltipModern default sizing ([4dce6ab](https://github.com/alma-oss/spirit-design-system/commit/4dce6ab))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.13.0"></a>

# [1.13.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.12.0...@lmc-eu/spirit-web-react@1.13.0) (2024-02-20)

### Bug Fixes

- **web-react:** Add forwardRef to Icon components ([f5cec52](https://github.com/alma-oss/spirit-design-system/commit/f5cec52))
- **web-react:** Remove unnecessary rest props on Tooltip Trigger [#DS-1150](https://github.com/alma-oss/spirit-design-system/issues/DS-1150) ([b7c145f](https://github.com/alma-oss/spirit-design-system/commit/b7c145f))
- **web-react:** Require `html-react-parser` as dependency ([84ef862](https://github.com/alma-oss/spirit-design-system/commit/84ef862))
- **web-react:** TooltipTrigger props update ([40b3ffd](https://github.com/alma-oss/spirit-design-system/commit/40b3ffd))

### Documentation

- **web-react, web-twig:** Add `isFluid` to the API documentations of `FieldGroup` ([7e69912](https://github.com/alma-oss/spirit-design-system/commit/7e69912))
- **web-react:** Add demo with Tooltip on Icon cmp ([a768a78](https://github.com/alma-oss/spirit-design-system/commit/a768a78))
- **web, web-react, web-twig:** Fix the `aria-controls` ID references in examples ([2a7c1aa](https://github.com/alma-oss/spirit-design-system/commit/2a7c1aa))
- **web:** Fix Sass implementation notes ([24054e1](https://github.com/alma-oss/spirit-design-system/commit/24054e1))

### Features

- **web-react:** Deprecate non-flow-relative placements in `Dropdown` [#DS-1132](https://github.com/alma-oss/spirit-design-system/issues/DS-1132) ([51da754](https://github.com/alma-oss/spirit-design-system/commit/51da754))
- **web-react:** Tooltip can be opened by hover ([caac686](https://github.com/alma-oss/spirit-design-system/commit/caac686)), closes [#DS-1140](https://github.com/alma-oss/spirit-design-system/issues/DS-1140)

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.12.0"></a>

# [1.12.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.11.0...@lmc-eu/spirit-web-react@1.12.0) (2024-02-07)

### Bug Fixes

- **web-react:** Remove useless condition use of HTML parser ([ad74e08](https://github.com/alma-oss/spirit-design-system/commit/ad74e08)), closes [#DS-1145](https://github.com/alma-oss/spirit-design-system/issues/DS-1145)

### Chores

- **web-react:** Fix typo in demo app configuration ([3f0b66e](https://github.com/alma-oss/spirit-design-system/commit/3f0b66e))
- **web-react:** Remove @floating-ui/react from devDependencies ([9623b9e](https://github.com/alma-oss/spirit-design-system/commit/9623b9e))

### Code Refactoring

- **web-react:** Use `warning` utility instead of console.warn ([b293d3c](https://github.com/alma-oss/spirit-design-system/commit/b293d3c))

### Documentation

- **web-react:** Improve additional API options info [#DS-1099](https://github.com/alma-oss/spirit-design-system/issues/DS-1099) ([417f89a](https://github.com/alma-oss/spirit-design-system/commit/417f89a))
- **web-react:** Usage of warnings in deprecations ([f18cdc8](https://github.com/alma-oss/spirit-design-system/commit/f18cdc8)), closes [#DS-1145](https://github.com/alma-oss/spirit-design-system/issues/DS-1145)

### Features

- **web-react:** Introduce option to disable scrolling inside Modal [#DS-732](https://github.com/alma-oss/spirit-design-system/issues/DS-732) ([3e52d60](https://github.com/alma-oss/spirit-design-system/commit/3e52d60))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.11.0"></a>

# [1.11.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.10.0...@lmc-eu/spirit-web-react@1.11.0) (2024-01-30)

### Bug Fixes

- **web-react:** Cleanup scrolling when Modal is unmounted ([654a147](https://github.com/alma-oss/spirit-design-system/commit/654a147)), closes [#DS-1126](https://github.com/alma-oss/spirit-design-system/issues/DS-1126)

### Chores

- **web,web-react:** Hide Vite HMR overlay ([66bb64a](https://github.com/alma-oss/spirit-design-system/commit/66bb64a))
- **web,web-twig,web-react:** Unify demo differences in components [#DS-660](https://github.com/alma-oss/spirit-design-system/issues/DS-660) ([db7426e](https://github.com/alma-oss/spirit-design-system/commit/db7426e))

### Code Refactoring

- **web-react:** Clean up shared non-dictionary types and constants ([e7b9317](https://github.com/alma-oss/spirit-design-system/commit/e7b9317))

### Dependencies

- **web-react:** Adding peer FloatingUI dependency to package.json ([33df3ee](https://github.com/alma-oss/spirit-design-system/commit/33df3ee))

### Documentation

- **web-react:** Use spacing style props in all components [#DS-475](https://github.com/alma-oss/spirit-design-system/issues/DS-475) ([b6b8721](https://github.com/alma-oss/spirit-design-system/commit/b6b8721))
- **web, web-twig, web-react:** Clarify that `Modal` can be stacked, but not nested in the DOM ([16f3b70](https://github.com/alma-oss/spirit-design-system/commit/16f3b70))

### Features

- **demo,web,web-react,form-validations:** Set font-display to block in google fonts load ([258d9e9](https://github.com/alma-oss/spirit-design-system/commit/258d9e9))
- **web-react:** Introduce new TooltipModern component with FloatingUI ([14cbadc](https://github.com/alma-oss/spirit-design-system/commit/14cbadc))
- **web-react:** Introduce spacing style props to all components [#DS-475](https://github.com/alma-oss/spirit-design-system/issues/DS-475) ([867ba37](https://github.com/alma-oss/spirit-design-system/commit/867ba37))
- **web-react:** Introduce vertical alignment options for `Modal` [#DS-940](https://github.com/alma-oss/spirit-design-system/issues/DS-940) ([67e2594](https://github.com/alma-oss/spirit-design-system/commit/67e2594))

### Tests

- **web-react:** Add test for hook useFloatingUI ([cce1551](https://github.com/alma-oss/spirit-design-system/commit/cce1551))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.10.0"></a>

# [1.10.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.9.0...@lmc-eu/spirit-web-react@1.10.0) (2024-01-17)

### Documentation

- **web-react:** Make example `Modal` actions work ([b1d558b](https://github.com/alma-oss/spirit-design-system/commit/b1d558b))

### Features

- **web-react:** Introduce optional uniform appearance of `Modal` [#DS-1091](https://github.com/alma-oss/spirit-design-system/issues/DS-1091) ([531a9d9](https://github.com/alma-oss/spirit-design-system/commit/531a9d9))

### Reverts

- **web-react:** Move `common` dependency back to package ([10af61a](https://github.com/alma-oss/spirit-design-system/commit/10af61a))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.9.0"></a>

# [1.9.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.8.0...@lmc-eu/spirit-web-react@1.9.0) (2024-01-12)

### Bug Fixes

- **web-react:** Do not check `window` object on server ([409343f](https://github.com/alma-oss/spirit-design-system/commit/409343f)), closes [#DS-1110](https://github.com/alma-oss/spirit-design-system/issues/DS-1110)
- **web-react:** Do not render empty `style` prop ([5bd5dfa](https://github.com/alma-oss/spirit-design-system/commit/5bd5dfa))
- **web-react:** Mock window.scrollTo in test of useScrollControl hook ([343ab51](https://github.com/alma-oss/spirit-design-system/commit/343ab51))
- **web-react:** Simplify useScrollControl to not scroll or set top offset [#DS-1124](https://github.com/alma-oss/spirit-design-system/issues/DS-1124) ([0df3c47](https://github.com/alma-oss/spirit-design-system/commit/0df3c47))

### Chores

- **web-react:** Add `design-tokens` as peer dependency ([15ee46d](https://github.com/alma-oss/spirit-design-system/commit/15ee46d))
- **web-react:** Use common local server configuration ([dac87dd](https://github.com/alma-oss/spirit-design-system/commit/dac87dd)), closes [#DS-1093](https://github.com/alma-oss/spirit-design-system/issues/DS-1093)

### Code Refactoring

- **web-react:** Check for loaded html parser otherwise use NoSsr ([d4fc36e](https://github.com/alma-oss/spirit-design-system/commit/d4fc36e))
- **web-react:** Dynamically check for html parser loading ([fd456b4](https://github.com/alma-oss/spirit-design-system/commit/fd456b4))
- **web-react:** Use `warning` utility instead of console.warn ([631c00e](https://github.com/alma-oss/spirit-design-system/commit/631c00e))

### Dependencies

- Update all non-major dependencies ([67f8357](https://github.com/alma-oss/spirit-design-system/commit/67f8357))
- Update all non-major dependencies ([8acf2e7](https://github.com/alma-oss/spirit-design-system/commit/8acf2e7))
- Update dependency typescript to v5 ([0d99d02](https://github.com/alma-oss/spirit-design-system/commit/0d99d02))

### Documentation

- **web-react:** Fixed links in Button and ButtonLink markdown ([63c4679](https://github.com/alma-oss/spirit-design-system/commit/63c4679))
- **web-react:** Update Dropdown demo with Item usage [#DS-956](https://github.com/alma-oss/spirit-design-system/issues/DS-956) ([1bde4ec](https://github.com/alma-oss/spirit-design-system/commit/1bde4ec))

### Features

- **web-react:** Deprecate non-flow-relative Tooltip placements [#DS-1085](https://github.com/alma-oss/spirit-design-system/issues/DS-1085) ([c1577bf](https://github.com/alma-oss/spirit-design-system/commit/c1577bf))
- **web-react:** Introduce custom Stack spacing [#DS-1079](https://github.com/alma-oss/spirit-design-system/issues/DS-1079) ([c0a678a](https://github.com/alma-oss/spirit-design-system/commit/c0a678a))
- **web-react:** Introduce NoSsr component ([17c6b2c](https://github.com/alma-oss/spirit-design-system/commit/17c6b2c)), closes [#DS-1110](https://github.com/alma-oss/spirit-design-system/issues/DS-1110)

### Styles

- **web-react:** Fix lint errors and warnings ([a4bc522](https://github.com/alma-oss/spirit-design-system/commit/a4bc522))

### Tests

- **web-react:** Add missing `Warning:` prefix to expected messages ([afb2bfc](https://github.com/alma-oss/spirit-design-system/commit/afb2bfc))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.8.0"></a>

# [1.8.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.7.1...@lmc-eu/spirit-web-react@1.8.0) (2023-12-05)

### Bug Fixes

- **web-react:** Accordion DOM errors [#DS-948](https://github.com/alma-oss/spirit-design-system/issues/DS-948) ([3f87401](https://github.com/alma-oss/spirit-design-system/commit/3f87401))
- **web-react:** Add useScrollControl hook and block scrolling when Dialog open [#DS-1052](https://github.com/alma-oss/spirit-design-system/issues/DS-1052) ([37cae9e](https://github.com/alma-oss/spirit-design-system/commit/37cae9e))
- **web-react:** FileUploader error message changed to be same across all ([d617bc0](https://github.com/alma-oss/spirit-design-system/commit/d617bc0))
- **web-react:** HeaderDialog is now closable on backdrop click ([6cd4c84](https://github.com/alma-oss/spirit-design-system/commit/6cd4c84)), closes [#DS-1075](https://github.com/alma-oss/spirit-design-system/issues/DS-1075)
- **web-react:** HeaderDialogLink now accept a NextLink [#DS-1003](https://github.com/alma-oss/spirit-design-system/issues/DS-1003) ([5bf52c1](https://github.com/alma-oss/spirit-design-system/commit/5bf52c1))
- **web-react:** Tablink and HeaderLink now accept a NextLink [#DS-1018](https://github.com/alma-oss/spirit-design-system/issues/DS-1018) ([48bb80b](https://github.com/alma-oss/spirit-design-system/commit/48bb80b))
- **web-react:** Tabs now have styleProps [#DS-977](https://github.com/alma-oss/spirit-design-system/issues/DS-977) ([1ce3110](https://github.com/alma-oss/spirit-design-system/commit/1ce3110))

### Documentation

- **web-react, web-twig:** Switch responsive Grid props to the cols object ([18f3df9](https://github.com/alma-oss/spirit-design-system/commit/18f3df9))
- **web-react:** Added styleProps in the Tabs README API Tables [#DS-977](https://github.com/alma-oss/spirit-design-system/issues/DS-977) ([adff622](https://github.com/alma-oss/spirit-design-system/commit/adff622))
- **web-react:** Fix typo in README.md of Icon component ([f700adf](https://github.com/alma-oss/spirit-design-system/commit/f700adf))

### Features

- **web-react:** Allow object in Grid prop cols, deprecate desktop and tablet [#DS-995](https://github.com/alma-oss/spirit-design-system/issues/DS-995) ([85abe02](https://github.com/alma-oss/spirit-design-system/commit/85abe02))
- **web-react:** Introduce Item component [#DS-1049](https://github.com/alma-oss/spirit-design-system/issues/DS-1049) ([c3200a9](https://github.com/alma-oss/spirit-design-system/commit/c3200a9))

### Tests

- **web-react:** Tabs tests for styleProps [#DS-977](https://github.com/alma-oss/spirit-design-system/issues/DS-977) ([4ccaf16](https://github.com/alma-oss/spirit-design-system/commit/4ccaf16))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.7.1"></a>

## [1.7.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.7.0...@lmc-eu/spirit-web-react@1.7.1) (2023-11-18)

### Bug Fixes

- **web-react:** Check `htmlParser` for function type ([14b195e](https://github.com/alma-oss/spirit-design-system/commit/14b195e))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.7.0"></a>

# [1.7.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.6.0...@lmc-eu/spirit-web-react@1.7.0) (2023-11-15)

### Bug Fixes

- **web-react:** Add missing exports for Tooltip components ([eb16312](https://github.com/alma-oss/spirit-design-system/commit/eb16312))
- **web-react:** FileUploader hidden input were not added without meta ([4bb4b21](https://github.com/alma-oss/spirit-design-system/commit/4bb4b21))
- **web-react:** Icon component supports SSR ([79f9f6f](https://github.com/alma-oss/spirit-design-system/commit/79f9f6f))
- **web-react:** Polymorph Link component types [#DS-1060](https://github.com/alma-oss/spirit-design-system/issues/DS-1060) ([98864cf](https://github.com/alma-oss/spirit-design-system/commit/98864cf))
- **web-react:** Replace useLayoutEffect with useIsomorphicLayoutEffect ([ea9f333](https://github.com/alma-oss/spirit-design-system/commit/ea9f333))

### Code Refactoring

- **web-react:** Refactor Dropdown to controlled component [#DS-637](https://github.com/alma-oss/spirit-design-system/issues/DS-637) ([3c0f08b](https://github.com/alma-oss/spirit-design-system/commit/3c0f08b))

### Dependencies

- Pin dependencies ([84fe6f5](https://github.com/alma-oss/spirit-design-system/commit/84fe6f5))
- Update all non-major dependencies ([828bc68](https://github.com/alma-oss/spirit-design-system/commit/828bc68))

### Documentation

- **web-react:** Add the missing demo of `DropdownModern` with enhanced shadow ([4430fbb](https://github.com/alma-oss/spirit-design-system/commit/4430fbb))
- **web-react:** Adding elementType to api table and new poly. example ([e7d8cda](https://github.com/alma-oss/spirit-design-system/commit/e7d8cda))
- **web-react:** Corrected the example for Dropdown [#DS-601](https://github.com/alma-oss/spirit-design-system/issues/DS-601) ([ddd7e20](https://github.com/alma-oss/spirit-design-system/commit/ddd7e20))
- **web-react:** Extend `Header` README to be as detailed as in the Twig implementation ([5ba5ff1](https://github.com/alma-oss/spirit-design-system/commit/5ba5ff1))
- **web-react:** FileUploaderAttachment documentation FileUploaderAttachment ([dd56280](https://github.com/alma-oss/spirit-design-system/commit/dd56280))
- **web-react:** Put pure CSS examples of Tooltip in line so they are usable in more viewport sizes ([8ff9d3a](https://github.com/alma-oss/spirit-design-system/commit/8ff9d3a))
- **web-react:** Showcase Dropdown enhanced shadow Feature flag [#DS-963](https://github.com/alma-oss/spirit-design-system/issues/DS-963) ([8e8ea36](https://github.com/alma-oss/spirit-design-system/commit/8e8ea36))
- **web-react:** Showcase placement valuse on Tooltip demo ([ec9c97d](https://github.com/alma-oss/spirit-design-system/commit/ec9c97d)), closes [#DS-923](https://github.com/alma-oss/spirit-design-system/issues/DS-923)
- **web, web-twig, web-react:** Document ModalHeader and ModalFooter usage recommendations [#DS-1033](https://github.com/alma-oss/spirit-design-system/issues/DS-1033) ([403cc0b](https://github.com/alma-oss/spirit-design-system/commit/403cc0b))
- **web,web-twig,web-react:** Add interactive demo of `Dropdown` placements [#DS-1037](https://github.com/alma-oss/spirit-design-system/issues/DS-1037) ([deb054c](https://github.com/alma-oss/spirit-design-system/commit/deb054c))
- **web,web-twig,web-react:** Make use of new `GridItem` component in `Tooltip` placement examples ([81d9952](https://github.com/alma-oss/spirit-design-system/commit/81d9952))

### Features

- **web-react:** Allow combining links and buttons in `HeaderDesktopActions` ([1f5e4ae](https://github.com/alma-oss/spirit-design-system/commit/1f5e4ae))
- **web-react:** Introduce `useIsomorphicLayoutEffect` hook ([a7f3c1d](https://github.com/alma-oss/spirit-design-system/commit/a7f3c1d))

### Styles

- **web-react:** Introduce ESlint rule to avoid using useLayoutEffect ([563b7fb](https://github.com/alma-oss/spirit-design-system/commit/563b7fb)), closes [#DS-1004](https://github.com/alma-oss/spirit-design-system/issues/DS-1004)

### Tests

- **web-react:** Ignore demo files from code coverage reports ([7147a6d](https://github.com/alma-oss/spirit-design-system/commit/7147a6d))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.6.0"></a>

# [1.6.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.5.0...@lmc-eu/spirit-web-react@1.6.0) (2023-11-02)

### Bug Fixes

- **web-react:** Increase image quality of FileUploader image preview ([52b9538](https://github.com/alma-oss/spirit-design-system/commit/52b9538)), closes [#DS-1039](https://github.com/alma-oss/spirit-design-system/issues/DS-1039)
- **web-react:** Recalculate FileUploader image preview by crop values ([92ffd4b](https://github.com/alma-oss/spirit-design-system/commit/92ffd4b)), closes [#DS-1038](https://github.com/alma-oss/spirit-design-system/issues/DS-1038)

### Features

- **web-react:** Attachment image preview object fit [#DS-1005](https://github.com/alma-oss/spirit-design-system/issues/DS-1005) ([79aa88b](https://github.com/alma-oss/spirit-design-system/commit/79aa88b))
- **web-react:** Use the new Placement dictionary in `Dropdown` [#DS-923](https://github.com/alma-oss/spirit-design-system/issues/DS-923) ([e07eb5a](https://github.com/alma-oss/spirit-design-system/commit/e07eb5a))
- **web-react:** Use the new Placement dictionary in `Tooltip` [#DS-923](https://github.com/alma-oss/spirit-design-system/issues/DS-923) ([4ff2bda](https://github.com/alma-oss/spirit-design-system/commit/4ff2bda))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.5.0"></a>

# [1.5.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.4.0...@lmc-eu/spirit-web-react@1.5.0) (2023-10-25)

### Bug Fixes

- **web-react:** ClickOutside working with Dialog and Dropdown [#DS-945](https://github.com/alma-oss/spirit-design-system/issues/DS-945) ([ec1539c](https://github.com/alma-oss/spirit-design-system/commit/ec1539c))
- **web-react:** Remove unused `isDisabled` prop from FileUploader ([ab66984](https://github.com/alma-oss/spirit-design-system/commit/ab66984)), closes [#DS-933](https://github.com/alma-oss/spirit-design-system/issues/DS-933)

### Chores

- **ci:** Skip Nx cache on Netlify builds ([c99bdbe](https://github.com/alma-oss/spirit-design-system/commit/c99bdbe))
- **web-react:** Disable generating browser stats file ([e8f4c53](https://github.com/alma-oss/spirit-design-system/commit/e8f4c53))
- **web-react:** Get rid of WebpackAnalyzerPlugin ([0fe93c4](https://github.com/alma-oss/spirit-design-system/commit/0fe93c4))

### Code Refactoring

- **web-react:** Introduce `ModalCloseButton` component ([cdc8913](https://github.com/alma-oss/spirit-design-system/commit/cdc8913))

### Dependencies

- Update all non-major dependencies ([e7b6413](https://github.com/alma-oss/spirit-design-system/commit/e7b6413))
- Update all non-major dependencies ([f8e1a11](https://github.com/alma-oss/spirit-design-system/commit/f8e1a11))
- Update dependency @types/react to v18.2.26 ([2094a04](https://github.com/alma-oss/spirit-design-system/commit/2094a04))
- Update dependency @typescript-eslint/parser to v6 ([cfc6968](https://github.com/alma-oss/spirit-design-system/commit/cfc6968))
- Upgrade @lmc-eu/eslint-config-base in all eslint configs ([3d83860](https://github.com/alma-oss/spirit-design-system/commit/3d83860))

### Documentation

- **web-react:** FieldGroup demo separated to more files ([9de3cf4](https://github.com/alma-oss/spirit-design-system/commit/9de3cf4))
- **web-react:** FileUploader - Support for crop image [#DS-954](https://github.com/alma-oss/spirit-design-system/issues/DS-954) ([5ea21c8](https://github.com/alma-oss/spirit-design-system/commit/5ea21c8))
- **web-react:** Multiple demos tweak to mach other technologies [#DS-979](https://github.com/alma-oss/spirit-design-system/issues/DS-979) ([1ab7873](https://github.com/alma-oss/spirit-design-system/commit/1ab7873))
- **web-react:** Separate ButtonLink component [#DS-979](https://github.com/alma-oss/spirit-design-system/issues/DS-979) ([7a39ef6](https://github.com/alma-oss/spirit-design-system/commit/7a39ef6))
- **web-react:** Unify Alert demo cross packages [#DS-979](https://github.com/alma-oss/spirit-design-system/issues/DS-979) ([8f10eaf](https://github.com/alma-oss/spirit-design-system/commit/8f10eaf))
- **web, web-react, web-twig:** Dealing with text truncate in Breadcrumb ([d15fd1b](https://github.com/alma-oss/spirit-design-system/commit/d15fd1b)), closes [#DS-960](https://github.com/alma-oss/spirit-design-system/issues/DS-960)

### Features

- **web-react:** Add disabled backdrop click option to Modal component ([59de9ab](https://github.com/alma-oss/spirit-design-system/commit/59de9ab))
- **web-react:** FileUploader - Support for crop image [#DS-954](https://github.com/alma-oss/spirit-design-system/issues/DS-954) ([6180f36](https://github.com/alma-oss/spirit-design-system/commit/6180f36))
- **web-react:** Introduce BreadcrumbsItem component ([5927bed](https://github.com/alma-oss/spirit-design-system/commit/5927bed)), closes [#DS-835](https://github.com/alma-oss/spirit-design-system/issues/DS-835)
- **web-react:** Introduce Grid Item component [#DS-961](https://github.com/alma-oss/spirit-design-system/issues/DS-961) ([2cf07c9](https://github.com/alma-oss/spirit-design-system/commit/2cf07c9))
- **web-react:** Introduce UncontrolledPagination component ([d8368d1](https://github.com/alma-oss/spirit-design-system/commit/d8368d1))
- **web-react:** Make BreadcrumbsItem href optional [#DS-957](https://github.com/alma-oss/spirit-design-system/issues/DS-957) ([6cf75ad](https://github.com/alma-oss/spirit-design-system/commit/6cf75ad))
- **web-twig:** FileUploader - Support for crop image [#DS-954](https://github.com/alma-oss/spirit-design-system/issues/DS-954) ([96559cf](https://github.com/alma-oss/spirit-design-system/commit/96559cf))
- **web-twig:** Introduce BreadcrumbsItem component ([3c9cf8c](https://github.com/alma-oss/spirit-design-system/commit/3c9cf8c)), closes [#DS-835](https://github.com/alma-oss/spirit-design-system/issues/DS-835)

### Styles

- **ci:** Use multiline strings for Netlify config commands ([4768e24](https://github.com/alma-oss/spirit-design-system/commit/4768e24))
- **web-react:** Ignore `build` directory from linting ([d8f2d10](https://github.com/alma-oss/spirit-design-system/commit/d8f2d10))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.4.0"></a>

# [1.4.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.3.0...@lmc-eu/spirit-web-react@1.4.0) (2023-09-26)

### Bug Fixes

- **web-react:** Drag and drop on disabled input ([4f64672](https://github.com/alma-oss/spirit-design-system/commit/4f64672))

### Code Refactoring

- **web-react:** Remove useValidationText hook ([70e4cd4](https://github.com/alma-oss/spirit-design-system/commit/70e4cd4))
- **web-react:** Use `VisuallyHidden` component instead of className ([f795b81](https://github.com/alma-oss/spirit-design-system/commit/f795b81)), closes [#DS-926](https://github.com/alma-oss/spirit-design-system/issues/DS-926)
- **web-react:** Use class name prefix for utilities and helpers ([678bcb1](https://github.com/alma-oss/spirit-design-system/commit/678bcb1)), closes [#DS-926](https://github.com/alma-oss/spirit-design-system/issues/DS-926)
- **web-react:** Use demo package css instead of own ([5325ad4](https://github.com/alma-oss/spirit-design-system/commit/5325ad4))

### Documentation

- **web-react, web-twig:** Add DocsStack component ([a52215d](https://github.com/alma-oss/spirit-design-system/commit/a52215d))
- **web-react:** Add Collapse demo [#DS-893](https://github.com/alma-oss/spirit-design-system/issues/DS-893) ([d3cd38c](https://github.com/alma-oss/spirit-design-system/commit/d3cd38c))
- **web-react:** Add Dropdown demo [#DS-895](https://github.com/alma-oss/spirit-design-system/issues/DS-895) ([8d89302](https://github.com/alma-oss/spirit-design-system/commit/8d89302))
- **web-react:** Add FileUploader demo [#DS-896](https://github.com/alma-oss/spirit-design-system/issues/DS-896) ([29fd57a](https://github.com/alma-oss/spirit-design-system/commit/29fd57a))
- **web-react:** Add hasStack and stackAlignment to DocsSection comp ([340613d](https://github.com/alma-oss/spirit-design-system/commit/340613d))
- **web-react:** Add Header demo [#DS-898](https://github.com/alma-oss/spirit-design-system/issues/DS-898) ([7e99b36](https://github.com/alma-oss/spirit-design-system/commit/7e99b36))
- **web-react:** Add Heading demo [#DS-899](https://github.com/alma-oss/spirit-design-system/issues/DS-899) ([41dac12](https://github.com/alma-oss/spirit-design-system/commit/41dac12))
- **web-react:** Add Icons demo [#DS-900](https://github.com/alma-oss/spirit-design-system/issues/DS-900) ([2904d10](https://github.com/alma-oss/spirit-design-system/commit/2904d10))
- **web-react:** Add Link demo [#DS-901](https://github.com/alma-oss/spirit-design-system/issues/DS-901) ([d1c2ae6](https://github.com/alma-oss/spirit-design-system/commit/d1c2ae6))
- **web-react:** Add missing helperText to Checkbox README ([43e3160](https://github.com/alma-oss/spirit-design-system/commit/43e3160))
- **web-react:** Add missing info in READMEs ([68e1123](https://github.com/alma-oss/spirit-design-system/commit/68e1123))
- **web-react:** Add Modal demo [#DS-902](https://github.com/alma-oss/spirit-design-system/issues/DS-902) ([d8487d4](https://github.com/alma-oss/spirit-design-system/commit/d8487d4))
- **web-react:** Add Pagination demo DS-903 ([472097f](https://github.com/alma-oss/spirit-design-system/commit/472097f))
- **web-react:** Add Pill demo [#DS-904](https://github.com/alma-oss/spirit-design-system/issues/DS-904) ([f66fc35](https://github.com/alma-oss/spirit-design-system/commit/f66fc35))
- **web-react:** Add Radio demo [#DS-905](https://github.com/alma-oss/spirit-design-system/issues/DS-905) ([6675e31](https://github.com/alma-oss/spirit-design-system/commit/6675e31))
- **web-react:** Add ScrollView demo [#DS-906](https://github.com/alma-oss/spirit-design-system/issues/DS-906) ([cd08338](https://github.com/alma-oss/spirit-design-system/commit/cd08338))
- **web-react:** Add Spinner demo [#DS-907](https://github.com/alma-oss/spirit-design-system/issues/DS-907) ([54aef51](https://github.com/alma-oss/spirit-design-system/commit/54aef51))
- **web-react:** Add Stack demo [#DS-908](https://github.com/alma-oss/spirit-design-system/issues/DS-908) ([d61febc](https://github.com/alma-oss/spirit-design-system/commit/d61febc))
- **web-react:** Add Tabs demo [#DS-909](https://github.com/alma-oss/spirit-design-system/issues/DS-909) ([24b39c6](https://github.com/alma-oss/spirit-design-system/commit/24b39c6))
- **web-react:** Add Tag demo [#DS-911](https://github.com/alma-oss/spirit-design-system/issues/DS-911) ([37ddfbe](https://github.com/alma-oss/spirit-design-system/commit/37ddfbe))
- **web-react:** Add Text demo [#DS-911](https://github.com/alma-oss/spirit-design-system/issues/DS-911) ([160142d](https://github.com/alma-oss/spirit-design-system/commit/160142d))
- **web-react:** Add TextArea demo [#DS-912](https://github.com/alma-oss/spirit-design-system/issues/DS-912) ([08b5940](https://github.com/alma-oss/spirit-design-system/commit/08b5940))
- **web-react:** Add TextField demo [#DS-913](https://github.com/alma-oss/spirit-design-system/issues/DS-913) ([99f40f6](https://github.com/alma-oss/spirit-design-system/commit/99f40f6))
- **web-react:** Add Tooltip demo [#DS-914](https://github.com/alma-oss/spirit-design-system/issues/DS-914) ([fe96038](https://github.com/alma-oss/spirit-design-system/commit/fe96038))
- **web-react:** Change copies of Stacked Modal composition ([52da584](https://github.com/alma-oss/spirit-design-system/commit/52da584))
- **web-react:** Improve FileUploader API tables ([a69b414](https://github.com/alma-oss/spirit-design-system/commit/a69b414))
- **web-react:** Introduce Modal with Dropdown component composition ([1cc6753](https://github.com/alma-oss/spirit-design-system/commit/1cc6753))
- **web-react:** Introduce Modal with form components composition ([2a5a7ea](https://github.com/alma-oss/spirit-design-system/commit/2a5a7ea))
- **web-react:** Introduce new stories for form fields [#DS-476](https://github.com/alma-oss/spirit-design-system/issues/DS-476) ([5fdd555](https://github.com/alma-oss/spirit-design-system/commit/5fdd555))
- **web-react:** Introduce new stories in components [#DS-476](https://github.com/alma-oss/spirit-design-system/issues/DS-476) ([7f05e3e](https://github.com/alma-oss/spirit-design-system/commit/7f05e3e))
- **web-react:** Introduce stories to the rest of the components [#DS-476](https://github.com/alma-oss/spirit-design-system/issues/DS-476) ([8b0255f](https://github.com/alma-oss/spirit-design-system/commit/8b0255f))
- **web-react:** Move all stories to their folder ([74e7fa8](https://github.com/alma-oss/spirit-design-system/commit/74e7fa8))
- **web-react:** Move Modal compositions into `Modals` directory ([b487cf3](https://github.com/alma-oss/spirit-design-system/commit/b487cf3))
- **web-react:** Remove redundant button from Modal With Accordion ([509d15c](https://github.com/alma-oss/spirit-design-system/commit/509d15c))
- **web, web-react, web-twig:** Unify `Modal` READMEs ([f126dca](https://github.com/alma-oss/spirit-design-system/commit/f126dca))

### Features

- **web-react:** Allow extended Size dictionary in Tag ([3dc975c](https://github.com/alma-oss/spirit-design-system/commit/3dc975c))
- **web-react:** Implement new HelperText component [#DS-886](https://github.com/alma-oss/spirit-design-system/issues/DS-886) ([23def5c](https://github.com/alma-oss/spirit-design-system/commit/23def5c))
- **web-react:** Introduce HelperText component [#DS-886](https://github.com/alma-oss/spirit-design-system/issues/DS-886) ([b978ee4](https://github.com/alma-oss/spirit-design-system/commit/b978ee4))
- **web-react:** Shorten FieldGroup useValidationText path ([a21cce8](https://github.com/alma-oss/spirit-design-system/commit/a21cce8))

### Styles

- **web-react:** Alphabetical reordering in ButtonLink ([ea75846](https://github.com/alma-oss/spirit-design-system/commit/ea75846))
- **web-react:** Must use destructurring assignment ([761f782](https://github.com/alma-oss/spirit-design-system/commit/761f782))

### Tests

- **web-react:** Ignore module pattern for `dist` directory ([193eecf](https://github.com/alma-oss/spirit-design-system/commit/193eecf))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.3.0"></a>

# [1.3.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.2.0...@lmc-eu/spirit-web-react@1.3.0) (2023-09-06)

### Bug Fixes

- **web-react:** Debounce in ScrollView now trigger correctly during scrolling ([9affe52](https://github.com/alma-oss/spirit-design-system/commit/9affe52)), closes [#DS-826](https://github.com/alma-oss/spirit-design-system/issues/DS-826)
- **web-react:** Handle event capturing correctly in Dialog ([6ef0d0d](https://github.com/alma-oss/spirit-design-system/commit/6ef0d0d)), closes [#DS-937](https://github.com/alma-oss/spirit-design-system/issues/DS-937)
- **web-react:** Remove unused and already deprecated type ([a0fe11c](https://github.com/alma-oss/spirit-design-system/commit/a0fe11c))
- **web-react:** Required `goBackTitle` in Breadcrumbs refs [#DS-834](https://github.com/alma-oss/spirit-design-system/issues/DS-834) ([a31febc](https://github.com/alma-oss/spirit-design-system/commit/a31febc))
- **web-react:** The rest props were transfered twice on FieldGroup ([dfbaf56](https://github.com/alma-oss/spirit-design-system/commit/dfbaf56))

### Chores

- **web-react:** Use vite-raw-plugin to import markdown files in story ([e9dfab2](https://github.com/alma-oss/spirit-design-system/commit/e9dfab2))

### Dependencies

- Pin dependencies ([1636a94](https://github.com/alma-oss/spirit-design-system/commit/1636a94))
- Update all non-major dependencies ([2ed3156](https://github.com/alma-oss/spirit-design-system/commit/2ed3156))
- Update dependency @testing-library/react to v14 ([25128ce](https://github.com/alma-oss/spirit-design-system/commit/25128ce))
- Update dependency @typescript-eslint/eslint-plugin to v6 ([8a8b660](https://github.com/alma-oss/spirit-design-system/commit/8a8b660))
- Update dependency eslint-config-prettier to v9 ([d9248a5](https://github.com/alma-oss/spirit-design-system/commit/d9248a5))

### Documentation

- **web-react:** Add Accordion demo [#DS-890](https://github.com/alma-oss/spirit-design-system/issues/DS-890) ([da8efe0](https://github.com/alma-oss/spirit-design-system/commit/da8efe0))
- **web-react:** Add Breadcrumbs demo [#DS-981](https://github.com/alma-oss/spirit-design-system/issues/DS-981) ([1dfaa07](https://github.com/alma-oss/spirit-design-system/commit/1dfaa07))
- **web-react:** Add Button demo DS-892 ([51af5e3](https://github.com/alma-oss/spirit-design-system/commit/51af5e3))
- **web-react:** Add Checkbox demos [#DS-889](https://github.com/alma-oss/spirit-design-system/issues/DS-889) ([439654f](https://github.com/alma-oss/spirit-design-system/commit/439654f))
- **web-react:** Add Container demo [#DS-894](https://github.com/alma-oss/spirit-design-system/issues/DS-894) ([2feb782](https://github.com/alma-oss/spirit-design-system/commit/2feb782))
- **web-react:** Add Grid demo [#DS-897](https://github.com/alma-oss/spirit-design-system/issues/DS-897) ([3692aa7](https://github.com/alma-oss/spirit-design-system/commit/3692aa7))
- **web-react:** Introduce DocsBox component ([ec381f7](https://github.com/alma-oss/spirit-design-system/commit/ec381f7))
- **web-react:** Introduce new Stories for Button, Modal and Pill ([86acc0b](https://github.com/alma-oss/spirit-design-system/commit/86acc0b))
- **web-react:** Separate stories and demos [#DS-873](https://github.com/alma-oss/spirit-design-system/issues/DS-873) ([e25fa16](https://github.com/alma-oss/spirit-design-system/commit/e25fa16))
- **web-twig, web-react:** Improve `Modal` documentation regarding `ScrollView` and optional title ([f4a54ca](https://github.com/alma-oss/spirit-design-system/commit/f4a54ca))

### Features

- **web-react:** Introduce GridSpan component [#DS-431](https://github.com/alma-oss/spirit-design-system/issues/DS-431) ([9d2ceaf](https://github.com/alma-oss/spirit-design-system/commit/9d2ceaf))
- **web-react:** Introduce VisuallyHidden component ([6a3fa18](https://github.com/alma-oss/spirit-design-system/commit/6a3fa18))

### Styles

- **web-react:** Declare missing `prettier` module for types ([0733ec0](https://github.com/alma-oss/spirit-design-system/commit/0733ec0))
- **web-react:** Strings must use singlequote quotes ([c6ae0f3](https://github.com/alma-oss/spirit-design-system/commit/c6ae0f3))

### Tests

- **web-react:** Find `goBackTitle` in Breadcrumbs refs [#DS-834](https://github.com/alma-oss/spirit-design-system/issues/DS-834) ([a6dc3af](https://github.com/alma-oss/spirit-design-system/commit/a6dc3af))
- **web-react:** Unnecessary use of `Date.now` refs [#DS-766](https://github.com/alma-oss/spirit-design-system/issues/DS-766) ([06a1fdf](https://github.com/alma-oss/spirit-design-system/commit/06a1fdf))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.2.0"></a>

# [1.2.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.1.0...@lmc-eu/spirit-web-react@1.2.0) (2023-08-23)

### Dependencies

- Update all non-major dependencies ([acba328](https://github.com/alma-oss/spirit-design-system/commit/acba328))
- Update dependency @testing-library/jest-dom to v6 ([d21b678](https://github.com/alma-oss/spirit-design-system/commit/d21b678))

### Documentation

- **form-validations, web-react, web-twig:** Sort props in tables ([4d8fb15](https://github.com/alma-oss/spirit-design-system/commit/4d8fb15))
- **form-validations, web, web-twig, web-react:** Unify unicode characters in API tables ([8c837eb](https://github.com/alma-oss/spirit-design-system/commit/8c837eb))
- **web-react, web-twig:** Unify the syntax of enums in API tables ([f83e9ac](https://github.com/alma-oss/spirit-design-system/commit/f83e9ac))
- **web-react:** Add missing columns to API tables ([50b8b57](https://github.com/alma-oss/spirit-design-system/commit/50b8b57))
- **web-react:** Add missing style props into components readmes ([e6f3533](https://github.com/alma-oss/spirit-design-system/commit/e6f3533))
- **web-react:** All Select demos are same [#DS-816](https://github.com/alma-oss/spirit-design-system/issues/DS-816) ([c8f137f](https://github.com/alma-oss/spirit-design-system/commit/c8f137f))
- **web-react:** Default `icon` according to `color` variant in the `Alert` ([17471cf](https://github.com/alma-oss/spirit-design-system/commit/17471cf))
- **web-react:** FileUploader Storybook demo ([4edef48](https://github.com/alma-oss/spirit-design-system/commit/4edef48))
- **web-react:** Remove HTML and Props stories from components and remove nanoid package [#DS-589](https://github.com/alma-oss/spirit-design-system/issues/DS-589) ([a7950e7](https://github.com/alma-oss/spirit-design-system/commit/a7950e7))
- **web-react:** Rename components in example compositions ([2528fad](https://github.com/alma-oss/spirit-design-system/commit/2528fad))
- **web-react:** Rename unsupported class property to UNSAFE_classname in Stack component ([b70a206](https://github.com/alma-oss/spirit-design-system/commit/b70a206))
- **web-react:** Sort props alphabetically ([470fefd](https://github.com/alma-oss/spirit-design-system/commit/470fefd))
- **web-react:** Standardize column heading of prop name ([757a8f4](https://github.com/alma-oss/spirit-design-system/commit/757a8f4))
- **web-react:** Standardize usage of symbols in `Required` column ([faa7b03](https://github.com/alma-oss/spirit-design-system/commit/faa7b03))
- **web-react:** Unify API of the `autoComplete` and `label` props ([f8aa168](https://github.com/alma-oss/spirit-design-system/commit/f8aa168))
- **web-react:** Unify API table captions ([7861c18](https://github.com/alma-oss/spirit-design-system/commit/7861c18))
- **web-twig:** Default `icon` according to `color` variant in the `Alert` ([4d51643](https://github.com/alma-oss/spirit-design-system/commit/4d51643))
- **web, web-react:** Unify the syntax of boolean and string props ([8449ae8](https://github.com/alma-oss/spirit-design-system/commit/8449ae8))

### Features

- **web-react:** Deprecate buttonLabel and editButtonLabel in ([985f2e0](https://github.com/alma-oss/spirit-design-system/commit/985f2e0)), closes [#DS-881](https://github.com/alma-oss/spirit-design-system/issues/DS-881)
- **web-react:** FileUploader Image attachment preview [#DS-852](https://github.com/alma-oss/spirit-design-system/issues/DS-852) ([fb126fa](https://github.com/alma-oss/spirit-design-system/commit/fb126fa))
- **web-react:** Introduce FieldGroup component ([33a6e90](https://github.com/alma-oss/spirit-design-system/commit/33a6e90))
- **web-react:** Transfer Icon props from Spinner to Icon component ([73d61f9](https://github.com/alma-oss/spirit-design-system/commit/73d61f9)), closes [#DS-759](https://github.com/alma-oss/spirit-design-system/issues/DS-759)

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.1.0"></a>

# [1.1.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@1.0.0...@lmc-eu/spirit-web-react@1.1.0) (2023-08-09)

### Bug Fixes

- **web-react:** Click outside hook prevents click on input label ([dcc9ff2](https://github.com/alma-oss/spirit-design-system/commit/dcc9ff2)), closes [#DS-879](https://github.com/alma-oss/spirit-design-system/issues/DS-879)

### Dependencies

- Update all non-major dependencies ([19335a3](https://github.com/alma-oss/spirit-design-system/commit/19335a3))

### Documentation

- **web-react:** Introduce Stacked Modals and Modal with Checkbox demo ([baf8392](https://github.com/alma-oss/spirit-design-system/commit/baf8392))
- **web, web-react, web-twig:** Minor typo fix ([be40478](https://github.com/alma-oss/spirit-design-system/commit/be40478))
- **web,web-twig:** Mark visual-only examples in `FileUploader` demo ([27b3533](https://github.com/alma-oss/spirit-design-system/commit/27b3533))

### Features

- **web:** Extend `FileUploaderAttachment` with preview and custom actions slot ([768906f](https://github.com/alma-oss/spirit-design-system/commit/768906f))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="1.0.0"></a>

# [1.0.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.48.3...@lmc-eu/spirit-web-react@1.0.0) (2023-07-21)

### BREAKING CHANGES

- **web-react:** Add `spirit` infix to data-placement in Tooltip [#DS-585](https://github.com/alma-oss/spirit-design-system/issues/DS-585) ([c1f83d0](https://github.com/alma-oss/spirit-design-system/commit/c1f83d0))
- **web-react:** Remove `error` Validation State in favor of `danger` [#DS-677](https://github.com/alma-oss/spirit-design-system/issues/DS-677) ([d07b23b](https://github.com/alma-oss/spirit-design-system/commit/d07b23b))
- **web-react:** Remove `isFullWidth` and `breakpoint` props from `Dropdown` [#DS-588](https://github.com/alma-oss/spirit-design-system/issues/DS-588) ([d84016c](https://github.com/alma-oss/spirit-design-system/commit/d84016c))
- **web-react:** Remove `size` prop from `Icon` in favor of `boxSize` [#DS-647](https://github.com/alma-oss/spirit-design-system/issues/DS-647) ([f19f8bb](https://github.com/alma-oss/spirit-design-system/commit/f19f8bb))
- **web-react:** Remove `theme` and `tag` props and `default` color from `Tag` [#DS-648](https://github.com/alma-oss/spirit-design-system/issues/DS-648) ([ab5606a](https://github.com/alma-oss/spirit-design-system/commit/ab5606a))
- **web-react:** Remove align prop in ModalFooter ([b5638ce](https://github.com/alma-oss/spirit-design-system/commit/b5638ce))
- **web-react:** Remove Header deprecations [#DS-651](https://github.com/alma-oss/spirit-design-system/issues/DS-651) ([2782212](https://github.com/alma-oss/spirit-design-system/commit/2782212))
- **web-react:** Remove old Modal and rename ModalComposed to Modal [#DS-617](https://github.com/alma-oss/spirit-design-system/issues/DS-617) ([f323e9b](https://github.com/alma-oss/spirit-design-system/commit/f323e9b))
- **web-react:** Rename `message` prop to `validationText` in Form Fields [#DS-676](https://github.com/alma-oss/spirit-design-system/issues/DS-676) ([b80d336](https://github.com/alma-oss/spirit-design-system/commit/b80d336))
- **web-react:** Rename CheckboxField component to `Checkbox` [#DS-522](https://github.com/alma-oss/spirit-design-system/issues/DS-522) ([e44f569](https://github.com/alma-oss/spirit-design-system/commit/e44f569))
- **web-react:** Rename RadioField component to Radio [#DS-521](https://github.com/alma-oss/spirit-design-system/issues/DS-521) ([d7f2d22](https://github.com/alma-oss/spirit-design-system/commit/d7f2d22))
- **web-react:** Rename ScrollView `indicators` prop to `overflowDecorators` [#DS-825](https://github.com/alma-oss/spirit-design-system/issues/DS-825) ([bdc9685](https://github.com/alma-oss/spirit-design-system/commit/bdc9685))
- **web-react:** Set `Stack` default spacing to zero [#DS-741](https://github.com/alma-oss/spirit-design-system/issues/DS-741) ([6cdd8af](https://github.com/alma-oss/spirit-design-system/commit/6cdd8af))

### Documentation

- **web-react:** Align Field components README examples with other ([40e789c](https://github.com/alma-oss/spirit-design-system/commit/40e789c))
- **web-react:** Introduce migration guide for v1 refs [#DS-800](https://github.com/alma-oss/spirit-design-system/issues/DS-800) ([c17f7d1](https://github.com/alma-oss/spirit-design-system/commit/c17f7d1))
- **web-react:** Sort Field components props aplhabetically in READMEs ([1f8afec](https://github.com/alma-oss/spirit-design-system/commit/1f8afec))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.48.3"></a>

## [0.48.3](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.48.2...@lmc-eu/spirit-web-react@0.48.3) (2023-07-21)

Miscellaneous changes

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.48.2"></a>

## [0.48.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.48.1...@lmc-eu/spirit-web-react@0.48.2) (2023-07-02)

Miscellaneous changes

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.48.1"></a>

## [0.48.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.48.0...@lmc-eu/spirit-web-react@0.48.1) (2023-06-29)

Miscellaneous changes

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.48.0"></a>

# [0.48.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.47.0...@lmc-eu/spirit-web-react@0.48.0) (2023-06-28)

### Bug Fixes

- **web-react:** Spinner reexport ([323be71](https://github.com/alma-oss/spirit-design-system/commit/323be71))
- **web-react:** Stacked Modal Composed closes both dialogs [#DS-740](https://github.com/alma-oss/spirit-design-system/issues/DS-740) ([c9bfe42](https://github.com/alma-oss/spirit-design-system/commit/c9bfe42))
- **web-react:** TextArea's maxLength prop is part of Detailed type ([ed0e897](https://github.com/alma-oss/spirit-design-system/commit/ed0e897))

### Chores

- **web-react:** Set correct path according to the base directory ([6ebd5a3](https://github.com/alma-oss/spirit-design-system/commit/6ebd5a3))

### Dependencies

- Pin dependencies ([f6bac6d](https://github.com/alma-oss/spirit-design-system/commit/f6bac6d))
- Update all non-major dependencies ([ba23f3d](https://github.com/alma-oss/spirit-design-system/commit/ba23f3d))
- Update all non-major dependencies ([c70b276](https://github.com/alma-oss/spirit-design-system/commit/c70b276))

### Documentation

- **web-react:** Add unit to the `maxFileSize` in the `FileUploaderInput` props ([743eedd](https://github.com/alma-oss/spirit-design-system/commit/743eedd))

### Features

- **web-react:** Introduce Pagination component [#DS-329](https://github.com/alma-oss/spirit-design-system/issues/DS-329) ([d719485](https://github.com/alma-oss/spirit-design-system/commit/d719485))
- **web-react:** Make the preferred height and max height of `ModalDialog` customizable [#DS-723](https://github.com/alma-oss/spirit-design-system/issues/DS-723) ([8666aef](https://github.com/alma-oss/spirit-design-system/commit/8666aef))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.47.0"></a>

# [0.47.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.46.0...@lmc-eu/spirit-web-react@0.47.0) (2023-06-11)

### Bug Fixes

- **web-react:** Set `hasSpacing` default value as false in the Stack component ([a0b5fe4](https://github.com/alma-oss/spirit-design-system/commit/a0b5fe4))
- **web-react:** Storybook argument for ScrollView edgeIndicators ([165357c](https://github.com/alma-oss/spirit-design-system/commit/165357c))
- **web-react:** Unexported `Tabs` components ([f9ee56c](https://github.com/alma-oss/spirit-design-system/commit/f9ee56c))

### Chores

- **web-react:** Add Vite React plugin to demo app configuration ([a89b1c3](https://github.com/alma-oss/spirit-design-system/commit/a89b1c3))
- **web-react:** Exlude demo indexes from build ([08425bd](https://github.com/alma-oss/spirit-design-system/commit/08425bd)), closes [#309](https://github.com/alma-oss/spirit-design-system/issues/309), [#DS-668](https://github.com/alma-oss/spirit-design-system/issues/DS-668)
- **web-react:** Setup deploy of demo stack to Netlify ([2214647](https://github.com/alma-oss/spirit-design-system/commit/2214647)), closes [#309](https://github.com/alma-oss/spirit-design-system/issues/309), [#DS-668](https://github.com/alma-oss/spirit-design-system/issues/DS-668)

### Documentation

- **web-react:** Demonstrate the composition of `ModalComposed` and `ScrollView` [#DS-808](https://github.com/alma-oss/spirit-design-system/issues/DS-808) ([106abc1](https://github.com/alma-oss/spirit-design-system/commit/106abc1))
- **web-react:** Introduce demo dev stack with Alert component ([669f303](https://github.com/alma-oss/spirit-design-system/commit/669f303)), closes [#309](https://github.com/alma-oss/spirit-design-system/issues/309), [#DS-668](https://github.com/alma-oss/spirit-design-system/issues/DS-668)
- **web,web-react,web-twig:** Improve Demo Header [#DS-821](https://github.com/alma-oss/spirit-design-system/issues/DS-821) ([c168eea](https://github.com/alma-oss/spirit-design-system/commit/c168eea))

### Features

- **web-react:** Add disabled state to the FileUploader [#DS-772](https://github.com/alma-oss/spirit-design-system/issues/DS-772) ([a5bd194](https://github.com/alma-oss/spirit-design-system/commit/a5bd194))
- **web-react:** Added isFluid option for FileUploader ([f2209ff](https://github.com/alma-oss/spirit-design-system/commit/f2209ff))
- **web-react:** CheckboxField and RadioField reference element feature ([cb404ee](https://github.com/alma-oss/spirit-design-system/commit/cb404ee))
- **web-react:** Introduce ScrollView component [#DS-464](https://github.com/alma-oss/spirit-design-system/issues/DS-464) ([3845697](https://github.com/alma-oss/spirit-design-system/commit/3845697))
- **web-react:** Introduce Select component [#DS-789](https://github.com/alma-oss/spirit-design-system/issues/DS-789) ([8cc74f9](https://github.com/alma-oss/spirit-design-system/commit/8cc74f9))
- **web-react:** Link and Tag reference polymorph element feature ([db25206](https://github.com/alma-oss/spirit-design-system/commit/db25206))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.46.0"></a>

# [0.46.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.45.0...@lmc-eu/spirit-web-react@0.46.0) (2023-05-29)

### Bug Fixes

- **web-react:** Fix missing property for hiding label on input ([e41abf6](https://github.com/alma-oss/spirit-design-system/commit/e41abf6))

### Code Refactoring

- **web-react:** Separate logic of hook and component ValidationText ([fd01166](https://github.com/alma-oss/spirit-design-system/commit/fd01166))

### Documentation

- **web-react:** Remove RadioField from ValidationText docs as there is no validationText prop ([829171b](https://github.com/alma-oss/spirit-design-system/commit/829171b))

### Features

- **web-react:** Introduce ValidationText component ([5515bff](https://github.com/alma-oss/spirit-design-system/commit/5515bff))
- **web-react:** TextArea with auto grow [#DS-761](https://github.com/alma-oss/spirit-design-system/issues/DS-761) ([64c2dd2](https://github.com/alma-oss/spirit-design-system/commit/64c2dd2))
- **web,web-react,web-twig:** Allow multiline message in CheckboxField [#DS-735](https://github.com/alma-oss/spirit-design-system/issues/DS-735) ([395af3d](https://github.com/alma-oss/spirit-design-system/commit/395af3d))
- **web,web-react,web-twig:** Allow multiline message in TextArea [#DS-738](https://github.com/alma-oss/spirit-design-system/issues/DS-738) ([9759666](https://github.com/alma-oss/spirit-design-system/commit/9759666))
- **web,web-react,web-twig:** Allow multiline message in TextField [#DS-734](https://github.com/alma-oss/spirit-design-system/issues/DS-734) ([81b0882](https://github.com/alma-oss/spirit-design-system/commit/81b0882))
- **web,web-react,web-twig:** Allow multiline validationText in FileUploaderInput [#DS-737](https://github.com/alma-oss/spirit-design-system/issues/DS-737) ([6724d7a](https://github.com/alma-oss/spirit-design-system/commit/6724d7a))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.45.0"></a>

# [0.45.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.44.0...@lmc-eu/spirit-web-react@0.45.0) (2023-05-18)

### Features

- **web-react:** Add iconName prop to FileUploader components [#DS-752](https://github.com/alma-oss/spirit-design-system/issues/DS-752) ([f6a177a](https://github.com/alma-oss/spirit-design-system/commit/f6a177a))
- **web-react:** Extend Stack component [#JALL-107](https://github.com/alma-oss/spirit-design-system/issues/JALL-107) ([ab0d73a](https://github.com/alma-oss/spirit-design-system/commit/ab0d73a))
- **web-react:** Hiding input when the queue is full [#DS-730](https://github.com/alma-oss/spirit-design-system/issues/DS-730) ([159152b](https://github.com/alma-oss/spirit-design-system/commit/159152b))
- **web-react:** Introduction of FileUploader component [#DS-683](https://github.com/alma-oss/spirit-design-system/issues/DS-683) ([494ab34](https://github.com/alma-oss/spirit-design-system/commit/494ab34))
- **web-twig:** Hiding input when the queue is full [#DS-730](https://github.com/alma-oss/spirit-design-system/issues/DS-730) ([2612484](https://github.com/alma-oss/spirit-design-system/commit/2612484))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.44.0"></a>

# [0.44.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.43.0...@lmc-eu/spirit-web-react@0.44.0) (2023-04-26)

### Features

- **web-twig:** Introduce styleProps, deprecate class in Alert [#DS-646](https://github.com/alma-oss/spirit-design-system/issues/DS-646) ([99a8cc2](https://github.com/alma-oss/spirit-design-system/commit/99a8cc2))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.43.0"></a>

# [0.43.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.42.0...@lmc-eu/spirit-web-react@0.43.0) (2023-04-17)

### Bug Fixes

- **web-react:** RadioField required props and Tag mixing size with color props ([027f1c0](https://github.com/alma-oss/spirit-design-system/commit/027f1c0))

### Code Refactoring

- **web-react:** Remove old deprecation hook and improve deprecation messages [#DS-662](https://github.com/alma-oss/spirit-design-system/issues/DS-662) ([e2f5b0a](https://github.com/alma-oss/spirit-design-system/commit/e2f5b0a))

### Features

- **web-react:** Controllable stories states and values ​​according to dictionaries [#DS-622](https://github.com/alma-oss/spirit-design-system/issues/DS-622) ([2ffa906](https://github.com/alma-oss/spirit-design-system/commit/2ffa906))
- **web-react:** Extension and modification of Button and ButtonLink [#DS-453](https://github.com/alma-oss/spirit-design-system/issues/DS-453) ([6eccf1e](https://github.com/alma-oss/spirit-design-system/commit/6eccf1e))
- **web-react:** Introduce loading state to Button and ButtonLink [#DS-640](https://github.com/alma-oss/spirit-design-system/issues/DS-640) ([9657c50](https://github.com/alma-oss/spirit-design-system/commit/9657c50))
- **web-react:** Introduce Spinner component [#DS-639](https://github.com/alma-oss/spirit-design-system/issues/DS-639) ([0fc7c35](https://github.com/alma-oss/spirit-design-system/commit/0fc7c35))
- **web-react:** Rename Text Color dictionary to Action Link, introduce correct Text Color [#DS-639](https://github.com/alma-oss/spirit-design-system/issues/DS-639) ([4d38c72](https://github.com/alma-oss/spirit-design-system/commit/4d38c72))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.42.0"></a>

# [0.42.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.41.0...@lmc-eu/spirit-web-react@0.42.0) (2023-03-21)

### Dependencies

- Pin dependency terser-webpack-plugin to v5.3.6 ([27d5338](https://github.com/alma-oss/spirit-design-system/commit/27d5338))

### Documentation

- **web-react:** Adding attributes to the component readme [#DS-604](https://github.com/alma-oss/spirit-design-system/issues/DS-604) ([94607f9](https://github.com/alma-oss/spirit-design-system/commit/94607f9))
- **web-react:** Collapse example hideOnClose for Storybook ([79f09f9](https://github.com/alma-oss/spirit-design-system/commit/79f09f9))
- **web-react:** Collapse example showMore for Storybook ([4b75f0c](https://github.com/alma-oss/spirit-design-system/commit/4b75f0c))
- **web-react:** Fix internal links to the components in the `web` package ([a636eee](https://github.com/alma-oss/spirit-design-system/commit/a636eee))
- **web-react:** Fix links to the versions compare in the `web-react` package ([781cd68](https://github.com/alma-oss/spirit-design-system/commit/781cd68))
- **web-react:** Remove `jsx static` example format from ModalComposed ([a9b484e](https://github.com/alma-oss/spirit-design-system/commit/a9b484e))
- **web-react:** Replacing button element with Button component [#DS-598](https://github.com/alma-oss/spirit-design-system/issues/DS-598) ([be96972](https://github.com/alma-oss/spirit-design-system/commit/be96972))
- **web-twig:** Paragraph indentation and typos ([f24dfc3](https://github.com/alma-oss/spirit-design-system/commit/f24dfc3))
- **web:** Paragraph indentation and typos ([e1c462f](https://github.com/alma-oss/spirit-design-system/commit/e1c462f))

### Features

- **web-react:** ForwardRef for Button and ButtonLink [#DS-445](https://github.com/alma-oss/spirit-design-system/issues/DS-445) ([3750292](https://github.com/alma-oss/spirit-design-system/commit/3750292))
- **web-react:** Introduction of Header and HeaderDialog [#DS-425](https://github.com/alma-oss/spirit-design-system/issues/DS-425) ([caab1d5](https://github.com/alma-oss/spirit-design-system/commit/caab1d5))
- **web-react:** TextField and TextArea props extend ([54f858c](https://github.com/alma-oss/spirit-design-system/commit/54f858c))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.41.0"></a>

# [0.41.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.40.0...@lmc-eu/spirit-web-react@0.41.0) (2023-03-08)

### Chores

- **web-react:** Remove license file from builded package ([312751f](https://github.com/alma-oss/spirit-design-system/commit/312751f))

### Documentation

- **web-react, web-twig:** Fix Size Extended dictionary type in API tables ([86d8baf](https://github.com/alma-oss/spirit-design-system/commit/86d8baf))
- **web-react:** Remove link to detailed information about Icons ([d443e3e](https://github.com/alma-oss/spirit-design-system/commit/d443e3e))

### Features

- **web-react:** Align dictionaries [#DS-628](https://github.com/alma-oss/spirit-design-system/issues/DS-628) ([f93525f](https://github.com/alma-oss/spirit-design-system/commit/f93525f))
- **web-react:** Dictionaries constants ([04f5e99](https://github.com/alma-oss/spirit-design-system/commit/04f5e99))
- **web-react:** Renaming dictionary types and keys ([62abba5](https://github.com/alma-oss/spirit-design-system/commit/62abba5))
- **web-react:** TextField and TextArea helper text [#DS-597](https://github.com/alma-oss/spirit-design-system/issues/DS-597) ([b0aa2de](https://github.com/alma-oss/spirit-design-system/commit/b0aa2de))
- **web-react:** Update Tag - dictionaries and deprecate theme, tag and `default` [#DS-442](https://github.com/alma-oss/spirit-design-system/issues/DS-442) [#DS-377](https://github.com/alma-oss/spirit-design-system/issues/DS-377) ([0d9e729](https://github.com/alma-oss/spirit-design-system/commit/0d9e729))
- **web-react:** Use Color and Size Dictionaries in Button and ButtonLink components [#DS-436](https://github.com/alma-oss/spirit-design-system/issues/DS-436) ([84daa36](https://github.com/alma-oss/spirit-design-system/commit/84daa36))
- **web-react:** Validation state dictionary [#DS-590](https://github.com/alma-oss/spirit-design-system/issues/DS-590) ([bb495da](https://github.com/alma-oss/spirit-design-system/commit/bb495da))
- **web-twig:** Align dictionaries [#DS-628](https://github.com/alma-oss/spirit-design-system/issues/DS-628) ([061275a](https://github.com/alma-oss/spirit-design-system/commit/061275a))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.40.0"></a>

# [0.40.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.39.1...@lmc-eu/spirit-web-react@0.40.0) (2023-02-17)

### Bug Fixes

- **web-react:** Add missing icon colors key-pairs for Alert component ([4d58d30](https://github.com/alma-oss/spirit-design-system/commit/4d58d30)), closes [#DS-619](https://github.com/alma-oss/spirit-design-system/issues/DS-619)
- **web-react:** Do not pass `iconName` prop to Alert html element ([0b6fef1](https://github.com/alma-oss/spirit-design-system/commit/0b6fef1)), closes [#DS-619](https://github.com/alma-oss/spirit-design-system/issues/DS-619)

### Code Refactoring

- **web-react:** Ensure that Dialog component have only one child ([26186ef](https://github.com/alma-oss/spirit-design-system/commit/26186ef)), closes [#DS-626](https://github.com/alma-oss/spirit-design-system/issues/DS-626)
- **web-react:** Introduce `SizeProps` type as generic for size prop ([46283f3](https://github.com/alma-oss/spirit-design-system/commit/46283f3))
- **web-react:** Remove ModalBackdrop component ([242907e](https://github.com/alma-oss/spirit-design-system/commit/242907e)), closes [#DS-626](https://github.com/alma-oss/spirit-design-system/issues/DS-626)

### Dependencies

- Update all non-major dependencies ([fa43a3a](https://github.com/alma-oss/spirit-design-system/commit/fa43a3a))

### Documentation

- **web-react:** Fix comment in ChildrenProps interface ([5701ddf](https://github.com/alma-oss/spirit-design-system/commit/5701ddf))

### Features

- **web-react:** Introduction ModalComposed component [#DS-506](https://github.com/alma-oss/spirit-design-system/issues/DS-506) ([b111e90](https://github.com/alma-oss/spirit-design-system/commit/b111e90))
- **web-react:** Use Action and Emotion Color Dictionaries in Pill component [#DS-574](https://github.com/alma-oss/spirit-design-system/issues/DS-574) ([ce3fc3a](https://github.com/alma-oss/spirit-design-system/commit/ce3fc3a))
- **web-react:** Use Text Color Dictionary in Link component [#DS-573](https://github.com/alma-oss/spirit-design-system/issues/DS-573) ([ec29a37](https://github.com/alma-oss/spirit-design-system/commit/ec29a37))

### Tests

- **web-react:** Add missing test for `useIconName` hook ([be46fc4](https://github.com/alma-oss/spirit-design-system/commit/be46fc4)), closes [#DS-619](https://github.com/alma-oss/spirit-design-system/issues/DS-619)

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.39.1"></a>

## [0.39.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.39.0...@lmc-eu/spirit-web-react@0.39.1) (2023-02-13)

### Bug Fixes

- **web-react:** Add missing id prop for TextFieldBase input element ([75fa537](https://github.com/alma-oss/spirit-design-system/commit/75fa537)), closes [#DS-599](https://github.com/alma-oss/spirit-design-system/issues/DS-599)
- **web-react:** Make `size` prop on Heading component optional ([a0b09ad](https://github.com/alma-oss/spirit-design-system/commit/a0b09ad))

### Dependencies

- Pin dependencies ([f695280](https://github.com/alma-oss/spirit-design-system/commit/f695280))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.39.0"></a>

# [0.39.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.38.0...@lmc-eu/spirit-web-react@0.39.0) (2023-02-09)

### Bug Fixes

- **web-react:** Display warning message only in development environment ([da946e0](https://github.com/alma-oss/spirit-design-system/commit/da946e0))
- **web-react:** Fix Heading README Dictionaries URL ([53071e2](https://github.com/alma-oss/spirit-design-system/commit/53071e2))
- **web-react:** Introduce SpiritButtonLinkProps for ButtonLink component ([85af50e](https://github.com/alma-oss/spirit-design-system/commit/85af50e))
- **web-react:** Tabs transfer properties [#DS-401](https://github.com/alma-oss/spirit-design-system/issues/DS-401) ([5be8b17](https://github.com/alma-oss/spirit-design-system/commit/5be8b17))

### Dependencies

- Update all non-major dependencies ([190529b](https://github.com/alma-oss/spirit-design-system/commit/190529b))

### Features

- **web-react:** Allow extension of `size` prop of the Text component ([79563ba](https://github.com/alma-oss/spirit-design-system/commit/79563ba))
- **web-react:** Define size dictionaries and use them in Text component [#DS-450](https://github.com/alma-oss/spirit-design-system/issues/DS-450) ([5e6af5e](https://github.com/alma-oss/spirit-design-system/commit/5e6af5e))
- **web-react:** Deprecate `size` prop in Icon component in favor of `boxSize` [#DS-452](https://github.com/alma-oss/spirit-design-system/issues/DS-452) ([48d00e7](https://github.com/alma-oss/spirit-design-system/commit/48d00e7))
- **web-react:** Dictionary SizeExtended extends Size dictionary ([68bfa35](https://github.com/alma-oss/spirit-design-system/commit/68bfa35))
- **web-react:** Introduction Tooltip component [#DS-565](https://github.com/alma-oss/spirit-design-system/issues/DS-565) ([d0ae08a](https://github.com/alma-oss/spirit-design-system/commit/d0ae08a))
- **web-react:** Use Emotion Color Dictionary in Alert component [#DS-555](https://github.com/alma-oss/spirit-design-system/issues/DS-555) ([df463c6](https://github.com/alma-oss/spirit-design-system/commit/df463c6))
- **web-react:** Use size dictionaries in Heading component [#DS-572](https://github.com/alma-oss/spirit-design-system/issues/DS-572) ([94260d3](https://github.com/alma-oss/spirit-design-system/commit/94260d3))

### Styles

- **web-react:** Reformatting code using upgraded Prettier ([394c30c](https://github.com/alma-oss/spirit-design-system/commit/394c30c))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.38.0"></a>

# [0.38.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.37.1...@lmc-eu/spirit-web-react@0.38.0) (2023-02-06)

### Chores

- **web-react:** Add missing package entry points for distribution ([30c3195](https://github.com/alma-oss/spirit-design-system/commit/30c3195))
- **web-react:** Do not generate browser distribution files for UMD ([c4e4b96](https://github.com/alma-oss/spirit-design-system/commit/c4e4b96))
- **web-react:** Do not generate type declarations for UMD format ([2c80743](https://github.com/alma-oss/spirit-design-system/commit/2c80743))
- **web-react:** Log deprecations only in development mode ([630daf4](https://github.com/alma-oss/spirit-design-system/commit/630daf4))
- **web-react:** Rename distribution directory with UMD to `bundles` ([2a817b7](https://github.com/alma-oss/spirit-design-system/commit/2a817b7)), closes [#DS-580](https://github.com/alma-oss/spirit-design-system/issues/DS-580)
- **web-react:** Rename main CommonJS entrypoint to index.cjs [#DS-580](https://github.com/alma-oss/spirit-design-system/issues/DS-580) ([5a4ca81](https://github.com/alma-oss/spirit-design-system/commit/5a4ca81))
- **web-react:** Run multiple scripts with `npm-run-all` ([9cd31d7](https://github.com/alma-oss/spirit-design-system/commit/9cd31d7))

### Features

- **web-react:** Depreacate `isFullWidth` prop in Dropdown component ([d317148](https://github.com/alma-oss/spirit-design-system/commit/d317148))
- **web-react:** Introduce `fullWidthMode` prop in Dropdown [#DS-493](https://github.com/alma-oss/spirit-design-system/issues/DS-493) ([3e09293](https://github.com/alma-oss/spirit-design-system/commit/3e09293))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.37.1"></a>

## [0.37.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.37.0...@lmc-eu/spirit-web-react@0.37.1) (2023-02-01)

### Documentation

- **web-react:** Fix renderToggle to renderTrigger ([1ad3d96](https://github.com/alma-oss/spirit-design-system/commit/1ad3d96))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.37.0"></a>

# [0.37.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.36.0...@lmc-eu/spirit-web-react@0.37.0) (2023-01-29)

### Code Refactoring

- **web-react:** Fix spelling `adorment` -> `adornment` ([dfb7191](https://github.com/alma-oss/spirit-design-system/commit/dfb7191))
- **web-react:** Use HOC to add Password Toggle to TextField ([61282e0](https://github.com/alma-oss/spirit-design-system/commit/61282e0)), closes [#DS-508](https://github.com/alma-oss/spirit-design-system/issues/DS-508)

### Documentation

- **web-react:** Introduce Bundlephobia badges about size and deps ([287ee39](https://github.com/alma-oss/spirit-design-system/commit/287ee39))
- **web, web-react:** Fix external links in README's ([6384a5d](https://github.com/alma-oss/spirit-design-system/commit/6384a5d))

### Features

- **web-react:** Add `hasPasswordToggle` feature to the TextField [#DS-508](https://github.com/alma-oss/spirit-design-system/issues/DS-508) ([8988667](https://github.com/alma-oss/spirit-design-system/commit/8988667))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.36.0"></a>

# [0.36.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.35.0...@lmc-eu/spirit-web-react@0.36.0) (2023-01-16)

### Bug Fixes

- **web-react:** Collapse content element props ([6440ef3](https://github.com/alma-oss/spirit-design-system/commit/6440ef3))
- **web-react:** Dynamically resize Modal base on its content ([931458e](https://github.com/alma-oss/spirit-design-system/commit/931458e)), closes [#DS-533](https://github.com/alma-oss/spirit-design-system/issues/DS-533)

### Chores

- **web-react:** Mark package as side-effect free ([71c5844](https://github.com/alma-oss/spirit-design-system/commit/71c5844))

### Features

- **web-react:** Export all types in main index too [#DS-532](https://github.com/alma-oss/spirit-design-system/issues/DS-532) ([8c79d97](https://github.com/alma-oss/spirit-design-system/commit/8c79d97))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.35.0"></a>

# [0.35.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.34.0...@lmc-eu/spirit-web-react@0.35.0) (2023-01-10)

### Bug Fixes

- **web-react:** Add missing component exports ([f2dae2b](https://github.com/alma-oss/spirit-design-system/commit/f2dae2b))
- **web-react:** Make CheckboxField implementation same as in other packages and update itemPropsTest ([b136c5f](https://github.com/alma-oss/spirit-design-system/commit/b136c5f))

### Chores

- **web-react:** Remove unused variables ([309216d](https://github.com/alma-oss/spirit-design-system/commit/309216d))
- **web-react:** Renaming index files to the ts extension [#DS-456](https://github.com/alma-oss/spirit-design-system/issues/DS-456) ([1f93f15](https://github.com/alma-oss/spirit-design-system/commit/1f93f15))

### Dependencies

- Pin dependency @testing-library/user-event to 14.4.3 ([f57bddf](https://github.com/alma-oss/spirit-design-system/commit/f57bddf))

### Documentation

- **web-react:** Fix Accordion and Modal code examples ([c308b1b](https://github.com/alma-oss/spirit-design-system/commit/c308b1b))

### Features

- **web-react:** Introduce the missing input types of `TextField`: `number`, `search`, `tel`, `url` ([73aa91b](https://github.com/alma-oss/spirit-design-system/commit/73aa91b))

### Styles

- **web-react:** Replacing backticks in storybook and tests [#DS-468](https://github.com/alma-oss/spirit-design-system/issues/DS-468) ([9053322](https://github.com/alma-oss/spirit-design-system/commit/9053322))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.34.0"></a>

# [0.34.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.33.0...@lmc-eu/spirit-web-react@0.34.0) (2022-12-26)

### Bug Fixes

- **web-react:** Fix export of the ButtonLink component [#DS-519](https://github.com/alma-oss/spirit-design-system/issues/DS-519) ([792ef83](https://github.com/alma-oss/spirit-design-system/commit/792ef83))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.33.0"></a>

# [0.33.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.32.0...@lmc-eu/spirit-web-react@0.33.0) (2022-12-16)

### BREAKING CHANGES

- **web-react:** Introduce uncontrolled Tabs component ([2b5b550](https://github.com/alma-oss/spirit-design-system/commit/2b5b550))

### Dependencies

- Pin dependency @types/react-transition-group to 4.4.5 ([327ee68](https://github.com/alma-oss/spirit-design-system/commit/327ee68))

### Documentation

- **contributing:** Addition to readme and contribution files ([692d7df](https://github.com/alma-oss/spirit-design-system/commit/692d7df))
- **contributing:** Updating readme and contribution files ([6f7dc73](https://github.com/alma-oss/spirit-design-system/commit/6f7dc73))
- **web-react:** Introducing the concept of controlled and uncontrolled ([a3599e1](https://github.com/alma-oss/spirit-design-system/commit/a3599e1))

### Features

- **web-react:** Add Item variant to RadioField and CheckboxField and improve its stories [#DS-364](https://github.com/alma-oss/spirit-design-system/issues/DS-364) ([4564bf2](https://github.com/alma-oss/spirit-design-system/commit/4564bf2))
- **web-react:** Allow `TabItem` and `TabPane` to use transfer props ([1cc8e95](https://github.com/alma-oss/spirit-design-system/commit/1cc8e95))
- **web-react:** Introduce Uncontrolled Accordion [#DS-459](https://github.com/alma-oss/spirit-design-system/issues/DS-459) ([4011425](https://github.com/alma-oss/spirit-design-system/commit/4011425))

### Tests

- **web-react:** Introduce UncontrolledTabs component test ([ad47ecf](https://github.com/alma-oss/spirit-design-system/commit/ad47ecf))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.32.0"></a>

# [0.32.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.31.0...@lmc-eu/spirit-web-react@0.32.0) (2022-12-12)

### Bug Fixes

- **web-react:** Module `Transition` was not found while using Collapse ([b50b2d1](https://github.com/alma-oss/spirit-design-system/commit/b50b2d1))

### Code Refactoring

- **web-react:** Do not call outside click handler on ever call ([1823714](https://github.com/alma-oss/spirit-design-system/commit/1823714))
- **web-react:** Remove IconsProvider while IconsDecorator is ([dcb0a56](https://github.com/alma-oss/spirit-design-system/commit/dcb0a56))

### Features

- **web-react:** Introduce Dialog component ([86ea63c](https://github.com/alma-oss/spirit-design-system/commit/86ea63c))
- **web-react:** Introduce Modal component ([bc8c969](https://github.com/alma-oss/spirit-design-system/commit/bc8c969))
- **web-react:** Introduce on auto close callback prop for Dropdown ([387f9db](https://github.com/alma-oss/spirit-design-system/commit/387f9db))
- **web-react:** Introduce React Accordion component [#DS-447](https://github.com/alma-oss/spirit-design-system/issues/DS-447) ([d8b5245](https://github.com/alma-oss/spirit-design-system/commit/d8b5245))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.31.0"></a>

# [0.31.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.30.0...@lmc-eu/spirit-web-react@0.31.0) (2022-12-08)

### BREAKING CHANGES

- **web-react:** Rename Collapse `isCollapsed` prop to `isOpen` ([30ee874](https://github.com/alma-oss/spirit-design-system/commit/30ee874)), closes [#DS-460](https://github.com/alma-oss/spirit-design-system/issues/DS-460)

### Bug Fixes

- **web-react:** Dropdown props are not required anymore ([052c72b](https://github.com/alma-oss/spirit-design-system/commit/052c72b))

### Features

- **web-react:** Introduce transitioning for Collapse component ([818ca30](https://github.com/alma-oss/spirit-design-system/commit/818ca30))
- **web-react:** Introduce UncontrolledCollapse component ([cee6e05](https://github.com/alma-oss/spirit-design-system/commit/cee6e05))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.30.0"></a>

# [0.30.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.29.0...@lmc-eu/spirit-web-react@0.30.0) (2022-11-30)

### BREAKING CHANGES

- **web-react:** Change autoclose prop in Dropdown ([cdd09fb](https://github.com/alma-oss/spirit-design-system/commit/cdd09fb))
- **web-react:** Rename TextField size attribute to inputWidth ([73df013](https://github.com/alma-oss/spirit-design-system/commit/73df013))

### Bug Fixes

- **web-react:** Add missing id attribute to text form components [#DS-319](https://github.com/alma-oss/spirit-design-system/issues/DS-319) ([7cf93e2](https://github.com/alma-oss/spirit-design-system/commit/7cf93e2))
- **web-react:** Add missing props and classes for Dropdown component ([b69f41a](https://github.com/alma-oss/spirit-design-system/commit/b69f41a))
- **web-react:** Do not render icon before the first breadcrumb item [#JALL-32](https://github.com/alma-oss/spirit-design-system/issues/JALL-32) ([f4c6901](https://github.com/alma-oss/spirit-design-system/commit/f4c6901))
- **web-react:** Fix HTML rendering of the Storybook components with compound name ([a3dcb40](https://github.com/alma-oss/spirit-design-system/commit/a3dcb40))

### Chores

- **web-react:** Bundle rollup config as CommonJS ([8942c3e](https://github.com/alma-oss/spirit-design-system/commit/8942c3e))

### Dependencies

- Update dependency @lmc-eu/eslint-config-jest to v2 ([c6d1b83](https://github.com/alma-oss/spirit-design-system/commit/c6d1b83))
- Update dependency @rollup/plugin-node-resolve to v15 ([5c8dc9b](https://github.com/alma-oss/spirit-design-system/commit/5c8dc9b))
- Update dependency jest to v29 ([d7e3dc9](https://github.com/alma-oss/spirit-design-system/commit/d7e3dc9))
- Update dependency jest-cli to v29 ([7e0cc75](https://github.com/alma-oss/spirit-design-system/commit/7e0cc75))
- Update dependency jest-environment-jsdom to v29 ([f7342b1](https://github.com/alma-oss/spirit-design-system/commit/f7342b1))
- Update dependency rollup to v3 ([5da2bd2](https://github.com/alma-oss/spirit-design-system/commit/5da2bd2))

### Documentation

- **web-react:** Add missing htmlFor attribute in the component documentation ([3d2fca5](https://github.com/alma-oss/spirit-design-system/commit/3d2fca5))
- **web-react:** Reorganize and amend TextField stories ([4b6859c](https://github.com/alma-oss/spirit-design-system/commit/4b6859c))

### Features

- **web-react:** Add missing `breakpoint` prop to Dropdown component ([d0e5ff6](https://github.com/alma-oss/spirit-design-system/commit/d0e5ff6))
- **web-react:** Clean and unify form components props ([8aa13d5](https://github.com/alma-oss/spirit-design-system/commit/8aa13d5))
- **web-react:** Introduce TextArea component [#DS-319](https://github.com/alma-oss/spirit-design-system/issues/DS-319) ([7e6e680](https://github.com/alma-oss/spirit-design-system/commit/7e6e680))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.29.0"></a>

# [0.29.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.28.0...@lmc-eu/spirit-web-react@0.29.0) (2022-11-07)

### Chores

- **web-react:** Removed `camelcase` rule from ESlint config ([1e9eb6e](https://github.com/alma-oss/spirit-design-system/commit/1e9eb6e))

### Dependencies

- Update all non-major dependencies ([48cac89](https://github.com/alma-oss/spirit-design-system/commit/48cac89))

### Features

- **web-react:** Introduction React Dropdown [#DS-394](https://github.com/alma-oss/spirit-design-system/issues/DS-394) ([6e4cc9a](https://github.com/alma-oss/spirit-design-system/commit/6e4cc9a))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.28.0"></a>

# [0.28.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.27.0...@lmc-eu/spirit-web-react@0.28.0) (2022-10-25)

### Code Refactoring

- **web-react:** Extended hooks [#DS-275](https://github.com/alma-oss/spirit-design-system/issues/DS-275) ([4181504](https://github.com/alma-oss/spirit-design-system/commit/4181504))

### Features

- **web-react:** Collapse react implementation [#DS-275](https://github.com/alma-oss/spirit-design-system/issues/DS-275) ([f450b93](https://github.com/alma-oss/spirit-design-system/commit/f450b93))
- **web-react:** Updated types and tests [#DS-275](https://github.com/alma-oss/spirit-design-system/issues/DS-275) ([d52ca1a](https://github.com/alma-oss/spirit-design-system/commit/d52ca1a))
- **web-react:** Updates by comments [#DS-275](https://github.com/alma-oss/spirit-design-system/issues/DS-275) ([c59eb64](https://github.com/alma-oss/spirit-design-system/commit/c59eb64))
- **web-react:** Updates by comments and tests [#DS-275](https://github.com/alma-oss/spirit-design-system/issues/DS-275) ([a9cf824](https://github.com/alma-oss/spirit-design-system/commit/a9cf824))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.27.0"></a>

# [0.27.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.26.0...@lmc-eu/spirit-web-react@0.27.0) (2022-10-13)

### BREAKING CHANGES

- **web-react:** Do not provide non-existing CSS class `Tabs-content` in `Tabs` hook ([eb0ad9a](https://github.com/alma-oss/spirit-design-system/commit/eb0ad9a))
- **web-react:** Set default fill to none in Icon [#DS-397](https://github.com/alma-oss/spirit-design-system/issues/DS-397) ([8708f4d](https://github.com/alma-oss/spirit-design-system/commit/8708f4d))
- **web-react:** Set Icon viewBox to fixed values to allow scaling ([c54b854](https://github.com/alma-oss/spirit-design-system/commit/c54b854))
- **web-react:** Update Pill variants - remove secondary and add emotion colors [#DS-408](https://github.com/alma-oss/spirit-design-system/issues/DS-408) ([850083c](https://github.com/alma-oss/spirit-design-system/commit/850083c))

### Styles

- **web:** Upgrade stylelint config and fix errors [#DS-322](https://github.com/alma-oss/spirit-design-system/issues/DS-322) ([4df87da](https://github.com/alma-oss/spirit-design-system/commit/4df87da))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.26.0"></a>

# [0.26.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.25.0...@lmc-eu/spirit-web-react@0.26.0) (2022-10-03)

### BREAKING CHANGES

- Remove `narrow` preset of `Grid` in favour of product-specific layouts ([64f5588](https://github.com/alma-oss/spirit-design-system/commit/64f5588))

### Features

- **web-react:** Add abstract component TextFieldBase [#DS-319](https://github.com/alma-oss/spirit-design-system/issues/DS-319) ([002a00f](https://github.com/alma-oss/spirit-design-system/commit/002a00f))
- **web-react:** Unify props of the form components ([169b84e](https://github.com/alma-oss/spirit-design-system/commit/169b84e))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.25.0"></a>

# [0.25.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.24.0...@lmc-eu/spirit-web-react@0.25.0) (2022-09-22)

### BREAKING CHANGES

- **web:** Button must have set a size variant [#DS-318](https://github.com/alma-oss/spirit-design-system/issues/DS-318) ([4ef5e85](https://github.com/alma-oss/spirit-design-system/commit/4ef5e85))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.24.0"></a>

# [0.24.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.23.0...@lmc-eu/spirit-web-react@0.24.0) (2022-09-15)

### Bug Fixes

- **web-react:** Added StyleProps to Tag component [#DS-325](https://github.com/alma-oss/spirit-design-system/issues/DS-325) ([54599b7](https://github.com/alma-oss/spirit-design-system/commit/54599b7))
- **web-react:** Create RestProps and added to all RC [#DS-332](https://github.com/alma-oss/spirit-design-system/issues/DS-332) ([cb4a1bd](https://github.com/alma-oss/spirit-design-system/commit/cb4a1bd))
- **web-react:** Remove unnecessary props from Storybook [#DS-325](https://github.com/alma-oss/spirit-design-system/issues/DS-325) ([c507819](https://github.com/alma-oss/spirit-design-system/commit/c507819))
- **web-react:** Update type property [#DS-332](https://github.com/alma-oss/spirit-design-system/issues/DS-332) ([716d0f7](https://github.com/alma-oss/spirit-design-system/commit/716d0f7))

### Dependencies

- Update all non-major dependencies ([264c250](https://github.com/alma-oss/spirit-design-system/commit/264c250))

### Features

- **web-react:** Add aria-hidden to Icon component ([e43a474](https://github.com/alma-oss/spirit-design-system/commit/e43a474))
- **web-react:** Add five columns option to Grid ([cafcc5b](https://github.com/alma-oss/spirit-design-system/commit/cafcc5b))
- **web-react:** Add property size to the Button [#DS-318](https://github.com/alma-oss/spirit-design-system/issues/DS-318) ([05a93a9](https://github.com/alma-oss/spirit-design-system/commit/05a93a9))
- **web-react:** Added missing props definition to Link and Input ([ebacb66](https://github.com/alma-oss/spirit-design-system/commit/ebacb66))
- **web-react:** Remove Icon class from the Icon component and remove storybook link to Icon styles ([489784a](https://github.com/alma-oss/spirit-design-system/commit/489784a))
- **web-react:** Set property color as optional to the Button [#DS-318](https://github.com/alma-oss/spirit-design-system/issues/DS-318) ([a79c477](https://github.com/alma-oss/spirit-design-system/commit/a79c477))
- **web-react:** Use Icon in Alert and add centered variant [#DS-304](https://github.com/alma-oss/spirit-design-system/issues/DS-304) ([09e263e](https://github.com/alma-oss/spirit-design-system/commit/09e263e))
- **web-react:** Use Icon in Breadcrumbs [#DS-305](https://github.com/alma-oss/spirit-design-system/issues/DS-305) ([1b57b76](https://github.com/alma-oss/spirit-design-system/commit/1b57b76))
- **web-react:** Use Icon in Button [#DS-305](https://github.com/alma-oss/spirit-design-system/issues/DS-305) ([45c2240](https://github.com/alma-oss/spirit-design-system/commit/45c2240))
- **web-react:** Use Icon in Header [#DS-305](https://github.com/alma-oss/spirit-design-system/issues/DS-305) ([612d5ba](https://github.com/alma-oss/spirit-design-system/commit/612d5ba))
- **web:** Update Breadcrumbs' last item's theme color (refs [#DS-313](https://github.com/alma-oss/spirit-design-system/issues/DS-313)) ([7f53b42](https://github.com/alma-oss/spirit-design-system/commit/7f53b42))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.23.0"></a>

# [0.23.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.22.0...@lmc-eu/spirit-web-react@0.23.0) (2022-08-31)

### Dependencies

- Update all non-major dependencies ([28d33a2](https://github.com/alma-oss/spirit-design-system/commit/28d33a2))

### Documentation

- **web:** Improve previews for both development and Supernova context ([653b618](https://github.com/alma-oss/spirit-design-system/commit/653b618))

### Features

- Add shx package to cross-platform commands ([9c358ef](https://github.com/alma-oss/spirit-design-system/commit/9c358ef))
- **web-react:** Introduce `Breadcrumbs` component (refs [#DS-302](https://github.com/alma-oss/spirit-design-system/issues/DS-302)) ([c6110bc](https://github.com/alma-oss/spirit-design-system/commit/c6110bc))
- **web-react:** Introduce Icon component [#DS-287](https://github.com/alma-oss/spirit-design-system/issues/DS-287) ([a710f52](https://github.com/alma-oss/spirit-design-system/commit/a710f52))
- **web-react:** Introduce RadioField component ([7007e3a](https://github.com/alma-oss/spirit-design-system/commit/7007e3a))

### Tests

- **web-react:** Allow prop tests to render async components ([b8ad8a3](https://github.com/alma-oss/spirit-design-system/commit/b8ad8a3))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.22.0"></a>

# [0.22.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.21.0...@lmc-eu/spirit-web-react@0.22.0) (2022-08-10)

### Dependencies

- Update all non-major dependencies to v7.18.10 ([b4306fb](https://github.com/alma-oss/spirit-design-system/commit/b4306fb))

### Features

- **web-react:** Introduce `informative` variant to `Alert` [#DS-274](https://github.com/alma-oss/spirit-design-system/issues/DS-274) ([221c542](https://github.com/alma-oss/spirit-design-system/commit/221c542))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.21.0"></a>

# [0.21.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.20.2...@lmc-eu/spirit-web-react@0.21.0) (2022-07-30)

### Dependencies

- Update all non-major dependencies ([8e53fff](https://github.com/alma-oss/spirit-design-system/commit/8e53fff))

### Documentation

- **web-react:** Introduce instructions for contributors ([bf460e9](https://github.com/alma-oss/spirit-design-system/commit/bf460e9))
- **web-react:** Typo in CheckboxField ([66f2c66](https://github.com/alma-oss/spirit-design-system/commit/66f2c66))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.20.2"></a>

## [0.20.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.20.1...@lmc-eu/spirit-web-react@0.20.2) (2022-07-19)

### Bug Fixes

- **web-react:** Add missing default exports of components ([a875fee](https://github.com/alma-oss/spirit-design-system/commit/a875fee))

### Dependencies

- Update all non-major dependencies ([2dd4292](https://github.com/alma-oss/spirit-design-system/commit/2dd4292))
- Update all non-major dependencies ([c3efcf9](https://github.com/alma-oss/spirit-design-system/commit/c3efcf9))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.20.1"></a>

## [0.20.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.20.0...@lmc-eu/spirit-web-react@0.20.1) (2022-07-11)

### Bug Fixes

- **web-react:** Pass rest props to main element of the component ([717c4a9](https://github.com/alma-oss/spirit-design-system/commit/717c4a9))
- **web-react:** Substract props in type removed by button style hook ([0417518](https://github.com/alma-oss/spirit-design-system/commit/0417518))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.20.0"></a>

# [0.20.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.19.0...@lmc-eu/spirit-web-react@0.20.0) (2022-07-07)

### Dependencies

- Pin dependencies ([8ba1b24](https://github.com/alma-oss/spirit-design-system/commit/8ba1b24))
- Update all non-major dependencies ([4429cf1](https://github.com/alma-oss/spirit-design-system/commit/4429cf1))
- Update all non-major dependencies ([8b2c9a9](https://github.com/alma-oss/spirit-design-system/commit/8b2c9a9))

### Features

- **web-react:** Introduce Tabs components (refs [#DS-232](https://github.com/alma-oss/spirit-design-system/issues/DS-232)) ([b88c91b](https://github.com/alma-oss/spirit-design-system/commit/b88c91b))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.19.0"></a>

# [0.19.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.18.0...@lmc-eu/spirit-web-react@0.19.0) (2022-06-23)

### Chores

- Move tsconfigs to package root ([ed4b357](https://github.com/alma-oss/spirit-design-system/commit/ed4b357))
- **repo:** Speed up monorepo scripts using Nx (refs [#265](https://github.com/alma-oss/spirit-design-system/issues/265)) ([6c9e828](https://github.com/alma-oss/spirit-design-system/commit/6c9e828))

### Dependencies

- Update all non-major dependencies ([493b4d7](https://github.com/alma-oss/spirit-design-system/commit/493b4d7))
- Update dependency @types/jest to v28 ([d98405d](https://github.com/alma-oss/spirit-design-system/commit/d98405d))
- Update dependency nanoid to v4 ([3446223](https://github.com/alma-oss/spirit-design-system/commit/3446223))
- **web-react:** Add React 18 into peer dependencies (refs [#333](https://github.com/alma-oss/spirit-design-system/issues/333)) ([9b52174](https://github.com/alma-oss/spirit-design-system/commit/9b52174))

### Features

- **web-react:** Support custom classes and styles via UNSAFE\_ props ([fff2c35](https://github.com/alma-oss/spirit-design-system/commit/fff2c35))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.18.0"></a>

# [0.18.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.17.0...@lmc-eu/spirit-web-react@0.18.0) (2022-06-06)

### Chores

- **ci:** Use @swc to speed up Jest tests ([93e1614](https://github.com/alma-oss/spirit-design-system/commit/93e1614))

### Dependencies

- Update all non-major dependencies ([a7990c7](https://github.com/alma-oss/spirit-design-system/commit/a7990c7))
- Update all non-major dependencies ([2de1f66](https://github.com/alma-oss/spirit-design-system/commit/2de1f66))

### Documentation

- **web-react:** Introduce Header component documentation (refs [#256](https://github.com/alma-oss/spirit-design-system/issues/256)) ([b4042e5](https://github.com/alma-oss/spirit-design-system/commit/b4042e5))

### Features

- **web-react:** Introduce Header component (refs [#DS-161](https://github.com/alma-oss/spirit-design-system/issues/DS-161)) ([a28383b](https://github.com/alma-oss/spirit-design-system/commit/a28383b))
- **web-react:** Introduce header's navigation bar components (refs [#DS-161](https://github.com/alma-oss/spirit-design-system/issues/DS-161)) ([50f6b51](https://github.com/alma-oss/spirit-design-system/commit/50f6b51))
- **web-react:** Introduce Pill component to React [#DS-243](https://github.com/alma-oss/spirit-design-system/issues/DS-243) ([f6fa674](https://github.com/alma-oss/spirit-design-system/commit/f6fa674))
- **web-react:** Introduce toggle functionality to Header (refs [#DS-161](https://github.com/alma-oss/spirit-design-system/issues/DS-161)) ([6486622](https://github.com/alma-oss/spirit-design-system/commit/6486622))
- **web-react:** Make Header components accessible from package ([#DS-161](https://github.com/alma-oss/spirit-design-system/issues/DS-161)) ([2dd005f](https://github.com/alma-oss/spirit-design-system/commit/2dd005f))

### Tests

- **web-react:** Introduce Header component tests (refs [#256](https://github.com/alma-oss/spirit-design-system/issues/256)) ([90056f3](https://github.com/alma-oss/spirit-design-system/commit/90056f3))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.17.0"></a>

# [0.17.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.16.0...@lmc-eu/spirit-web-react@0.17.0) (2022-05-19)

### BREAKING CHANGES

- **web-react:** Add Tag sizes to react package [#DS-245](https://github.com/alma-oss/spirit-design-system/issues/DS-245) ([2f826b8](https://github.com/alma-oss/spirit-design-system/commit/2f826b8))

### Dependencies

- Update all non-major dependencies ([02f8247](https://github.com/alma-oss/spirit-design-system/commit/02f8247))
- Update all non-major dependencies ([1cefb14](https://github.com/alma-oss/spirit-design-system/commit/1cefb14))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.16.0"></a>

# [0.16.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.15.0...@lmc-eu/spirit-web-react@0.16.0) (2022-05-02)

### Bug Fixes

- **web-react:** Add missing default prop size for Heading (refs [#277](https://github.com/alma-oss/spirit-design-system/issues/277)) ([c75d75c](https://github.com/alma-oss/spirit-design-system/commit/c75d75c))

### Dependencies

- Update all non-major dependencies ([d6efb47](https://github.com/alma-oss/spirit-design-system/commit/d6efb47))

### Documentation

- **web-react:** Refactor Button stories to be more maintainable ([14a38f4](https://github.com/alma-oss/spirit-design-system/commit/14a38f4))
- **web-react:** Showcase the HTML for the rendered component ([758dc0f](https://github.com/alma-oss/spirit-design-system/commit/758dc0f))

### Tests

- **web-react:** Refactor Heading component test to use test provider ([d910c2b](https://github.com/alma-oss/spirit-design-system/commit/d910c2b))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.15.0"></a>

# [0.15.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.14.0...@lmc-eu/spirit-web-react@0.15.0) (2022-04-28)

### Dependencies

- **repo:** Install `jest-environment-jsdom` which is required by jest@28 ([ebae8d1](https://github.com/alma-oss/spirit-design-system/commit/ebae8d1))
- Update all non-major dependencies ([c0817e6](https://github.com/alma-oss/spirit-design-system/commit/c0817e6))
- Update dependency babel-jest to v28 ([cd71a29](https://github.com/alma-oss/spirit-design-system/commit/cd71a29))
- Update dependency jest to v28 ([646396b](https://github.com/alma-oss/spirit-design-system/commit/646396b))
- Update dependency jest-cli to v28 ([15b87d0](https://github.com/alma-oss/spirit-design-system/commit/15b87d0))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.14.0"></a>

# [0.14.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.13.0...@lmc-eu/spirit-web-react@0.14.0) (2022-04-25)

### Bug Fixes

- CheckboxField label interaction [#DS-179](https://github.com/alma-oss/spirit-design-system/issues/DS-179) ([9240a52](https://github.com/alma-oss/spirit-design-system/commit/9240a52))

### Dependencies

- Resolve @types/react-dom to 18.0.0 and above (refs [#258](https://github.com/alma-oss/spirit-design-system/issues/258)) ([e7a5924](https://github.com/alma-oss/spirit-design-system/commit/e7a5924))
- Update all non-major dependencies ([db90539](https://github.com/alma-oss/spirit-design-system/commit/db90539))
- Update dependency @testing-library/react to v13 ([8b18e27](https://github.com/alma-oss/spirit-design-system/commit/8b18e27))
- Update dependency react to v18 (refs [#258](https://github.com/alma-oss/spirit-design-system/issues/258)) ([71c1aa9](https://github.com/alma-oss/spirit-design-system/commit/71c1aa9))
- Update dependency react-dom to v18 ([370b903](https://github.com/alma-oss/spirit-design-system/commit/370b903))

### Documentation

- **web:** Document prefixing of CSS class names [#DS-143](https://github.com/alma-oss/spirit-design-system/issues/DS-143) ([18d8be8](https://github.com/alma-oss/spirit-design-system/commit/18d8be8))

### Styles

- **web-react:** Setup jest env for ESlint ([5fe8cbb](https://github.com/alma-oss/spirit-design-system/commit/5fe8cbb))

### Tests

- **web-react:** Suppress annoying warning about new React render API ([7a71afb](https://github.com/alma-oss/spirit-design-system/commit/7a71afb)), closes [#258](https://github.com/alma-oss/spirit-design-system/issues/258)

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.13.0"></a>

# [0.13.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.12.0...@lmc-eu/spirit-web-react@0.13.0) (2022-04-13)

### Bug Fixes

- **web-react:** Export Link component from library ([5ee3322](https://github.com/alma-oss/spirit-design-system/commit/5ee3322))

### Dependencies

- **repo:** Add missing peer dependencies required by packages ([e9283c2](https://github.com/alma-oss/spirit-design-system/commit/e9283c2))
- Update all non-major dependencies ([9f7e5df](https://github.com/alma-oss/spirit-design-system/commit/9f7e5df))
- Update dependency @testing-library/react-hooks to v8 ([69bf7f8](https://github.com/alma-oss/spirit-design-system/commit/69bf7f8))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.12.0"></a>

# [0.12.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.11.0...@lmc-eu/spirit-web-react@0.12.0) (2022-04-08)

### BREAKING CHANGES

- Remove PasswordField in favor of TextField, add email type to TextField [#DS-182](https://github.com/alma-oss/spirit-design-system/issues/DS-182) ([4ff5966](https://github.com/alma-oss/spirit-design-system/commit/4ff5966))

### Dependencies

- Update all non-major dependencies ([127f300](https://github.com/alma-oss/spirit-design-system/commit/127f300))

### Features

- **web-react:** Add email type to TextField [#DS-182](https://github.com/alma-oss/spirit-design-system/issues/DS-182) ([f6b4623](https://github.com/alma-oss/spirit-design-system/commit/f6b4623))
- **web-react:** Introduce Heading component (refs [#DS-167](https://github.com/alma-oss/spirit-design-system/issues/DS-167)) ([fc3e770](https://github.com/alma-oss/spirit-design-system/commit/fc3e770))
- **web-react:** Introduce Link component (refs [#DS-167](https://github.com/alma-oss/spirit-design-system/issues/DS-167)) ([2e4ea94](https://github.com/alma-oss/spirit-design-system/commit/2e4ea94))
- **web-react:** Introduce Text component (refs [#DS-167](https://github.com/alma-oss/spirit-design-system/issues/DS-167)) ([c509571](https://github.com/alma-oss/spirit-design-system/commit/c509571))

### Tests

- **web-react:** Refactor prefix testing into more general provider test ([70720cb](https://github.com/alma-oss/spirit-design-system/commit/70720cb))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.11.0"></a>

# [0.11.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.10.0...@lmc-eu/spirit-web-react@0.11.0) (2022-03-31)

### BREAKING CHANGES

- **web-react:** Build library for ES6 ([9b03978](https://github.com/alma-oss/spirit-design-system/commit/9b03978))

### Dependencies

- Update all non-major dependencies ([211daef](https://github.com/alma-oss/spirit-design-system/commit/211daef))

### Documentation

- **web-react:** Add Introduction stories ([4f614d1](https://github.com/alma-oss/spirit-design-system/commit/4f614d1))
- **web-react:** Introduce Login Form example in storybook ([4c114ba](https://github.com/alma-oss/spirit-design-system/commit/4c114ba))
- **web-react:** Introduce more detailed Alert documentation ([02f961d](https://github.com/alma-oss/spirit-design-system/commit/02f961d))

### Features

- **web-react:** Introduce `isFluid` prop for TextField component ([cd2b922](https://github.com/alma-oss/spirit-design-system/commit/cd2b922))

### Styles

- **web-react:** Fix jsdoc typo ([9007ba7](https://github.com/alma-oss/spirit-design-system/commit/9007ba7))
- **web-react:** Introduce global declaration file for types ([bb0592d](https://github.com/alma-oss/spirit-design-system/commit/bb0592d))
- **web-react:** Remove unused prop ([53c1d9f](https://github.com/alma-oss/spirit-design-system/commit/53c1d9f))
- **web-react:** Remove useless index and declare better global Window ([c38dc76](https://github.com/alma-oss/spirit-design-system/commit/c38dc76))

### Tests

- **web-react:** Ignore data providers in test directory ([0f693af](https://github.com/alma-oss/spirit-design-system/commit/0f693af))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.10.0"></a>

# [0.10.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.9.0...@lmc-eu/spirit-web-react@0.10.0) (2022-03-28)

## BREAKING CHANGES

- **web-react:** Remove `className` from all components refs [#DS-158](https://github.com/alma-oss/spirit-design-system/issues/DS-158) ([788aaf5](https://github.com/alma-oss/spirit-design-system/commit/788aaf5))
  - we want to be more defensive in styling the components
  - please use existing classes or see the docs for web package
  - @see: https://github.com/alma-oss/spirit-design-system/tree/main/packages/web#rebranding
- **web-react:** Filter out unwanted props on components (refs [#DS-160](https://github.com/alma-oss/spirit-design-system/issues/DS-160)) ([09ef597](https://github.com/alma-oss/spirit-design-system/commit/09ef597))
  - we want to be more defensive in styling the components
  - please use existing classes or see the docs for web package
  - @see: https://github.com/alma-oss/spirit-design-system/tree/main/packages/web#rebranding
- **web-react:** Use `is` prefix for boolean props (refs [#DS-160](https://github.com/alma-oss/spirit-design-system/issues/DS-160)) ([849a88a](https://github.com/alma-oss/spirit-design-system/commit/849a88a))
  - we want to use `is` and `has` prefix for boolean props to improve readibility
  - also most of the components are not just HTML tag wrappers so it is
    needed to distinguish components API from HTML attributes

### Features

- **web-react:** Introduce Alert component (refs [#DS-164](https://github.com/alma-oss/spirit-design-system/issues/DS-164)) ([6681999](https://github.com/alma-oss/spirit-design-system/commit/6681999))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.9.0"></a>

# [0.9.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.8.0...@lmc-eu/spirit-web-react@0.9.0) (2022-03-22)

### Dependencies

- Update all non-major dependencies ([3fd178b](https://github.com/alma-oss/spirit-design-system/commit/3fd178b))
- Update all non-major dependencies ([f464e89](https://github.com/alma-oss/spirit-design-system/commit/f464e89))

### Documentation

- **web-react:** Fix typo in TextField doc ([eb328a3](https://github.com/alma-oss/spirit-design-system/commit/eb328a3))
- **web-react:** Introduce missing button variants in storybook ([d4ba453](https://github.com/alma-oss/spirit-design-system/commit/d4ba453))

### Features

- **web-react:** Introduce CheckboxField component (refs [#DS-136](https://github.com/alma-oss/spirit-design-system/issues/DS-136)) ([89514c8](https://github.com/alma-oss/spirit-design-system/commit/89514c8))
- **web-react:** Introduce isSquare prop on Button component ([f0ead80](https://github.com/alma-oss/spirit-design-system/commit/f0ead80))
- **web-react:** Introduce PasswordField component (refs [#DS-149](https://github.com/alma-oss/spirit-design-system/issues/DS-149)) ([5f7a31e](https://github.com/alma-oss/spirit-design-system/commit/5f7a31e))

### Styles

- **ci:** Introduce ES Lint ruleset for Jest tests ([63e462d](https://github.com/alma-oss/spirit-design-system/commit/63e462d))
- **web-react:** Reformat codebase using new eslint rules ([c2e3f5d](https://github.com/alma-oss/spirit-design-system/commit/c2e3f5d))
- **web-react:** Use of @lmc-eu/eslint-config-react ([683e13f](https://github.com/alma-oss/spirit-design-system/commit/683e13f))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.8.0"></a>

# [0.8.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.7.0...@lmc-eu/spirit-web-react@0.8.0) (2022-03-11)

### Bug Fixes

- **web-react:** Fix ButtonLink props ([24adcfc](https://github.com/alma-oss/spirit-design-system/commit/24adcfc))

### Dependencies

- Update all non-major dependencies ([2e73df7](https://github.com/alma-oss/spirit-design-system/commit/2e73df7))
- Update all non-major dependencies ([1e0fa1e](https://github.com/alma-oss/spirit-design-system/commit/1e0fa1e))

### Documentation

- **web-react:** Refactor Grid component story using class name ([2a430fa](https://github.com/alma-oss/spirit-design-system/commit/2a430fa))

### Features

- Update Button variant colors and add new inverted variant [#DS-148](https://github.com/alma-oss/spirit-design-system/issues/DS-148) ([d66afb0](https://github.com/alma-oss/spirit-design-system/commit/d66afb0))
- **web-react:** Introduce Stack component (refs [#DS-165](https://github.com/alma-oss/spirit-design-system/issues/DS-165)) ([79e717b](https://github.com/alma-oss/spirit-design-system/commit/79e717b))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.7.0"></a>

# [0.7.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.6.1...@lmc-eu/spirit-web-react@0.7.0) (2022-02-26)

### Code Refactoring

- **web-react:** Hook `useClassNamePrefix` now accept argument className ([30a80af](https://github.com/alma-oss/spirit-design-system/commit/30a80af))
- **web-react:** Move Grid class building logic to react hook ([8cdcf81](https://github.com/alma-oss/spirit-design-system/commit/8cdcf81))

### Dependencies

- Update all non-major dependencies ([cd7de25](https://github.com/alma-oss/spirit-design-system/commit/cd7de25))
- Update dependency eslint-config-airbnb to v19 ([50846c9](https://github.com/alma-oss/spirit-design-system/commit/50846c9))
- Update dependency eslint-plugin-promise to v6 ([360a014](https://github.com/alma-oss/spirit-design-system/commit/360a014))
- Update dependency jest-junit to v13 ([64e6207](https://github.com/alma-oss/spirit-design-system/commit/64e6207))

### Documentation

- **web-react:** Add missing jsdoc blocks in build scripts ([e6623cc](https://github.com/alma-oss/spirit-design-system/commit/e6623cc))

### Features

- **web-react:** Introduce Container component ([7dd9fe0](https://github.com/alma-oss/spirit-design-system/commit/7dd9fe0))
- **web-react:** Introduce Grid component ([35396f7](https://github.com/alma-oss/spirit-design-system/commit/35396f7))
- **web-react:** Introduce TextField component (refs [#DS-120](https://github.com/alma-oss/spirit-design-system/issues/DS-120)) ([8dc3c3d](https://github.com/alma-oss/spirit-design-system/commit/8dc3c3d))

### Tests

- **web-react:** Collect coverage from all files for report ([d0ca12e](https://github.com/alma-oss/spirit-design-system/commit/d0ca12e))
- **web-react:** Set absolute path for lcov reporter ([8c84ea7](https://github.com/alma-oss/spirit-design-system/commit/8c84ea7))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.6.1"></a>

## [0.6.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.6.0...@lmc-eu/spirit-web-react@0.6.1) (2022-02-20)

### Bug Fixes

- **web-react:** Add missing children prop in buttons ([375506d](https://github.com/alma-oss/spirit-design-system/commit/375506d))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.6.0"></a>

# [0.6.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.5.0...@lmc-eu/spirit-web-react@0.6.0) (2022-02-18)

### Chores

- **web-react:** Fill new entrypoints for package build ([f3dd04f](https://github.com/alma-oss/spirit-design-system/commit/f3dd04f))

### Code Refactoring

- Define component class name on one place only ([38bb7ee](https://github.com/alma-oss/spirit-design-system/commit/38bb7ee))
- **web-react:** Generate class names using utility functions [#DS-104](https://github.com/alma-oss/spirit-design-system/issues/DS-104) ([936add3](https://github.com/alma-oss/spirit-design-system/commit/936add3))
- **web-react:** Use hooks to setup button and button link [#DS-132](https://github.com/alma-oss/spirit-design-system/issues/DS-132) ([b3c06b7](https://github.com/alma-oss/spirit-design-system/commit/b3c06b7))
- **web-react:** Use tag for element definition and constant for component class (refs [#DS-104](https://github.com/alma-oss/spirit-design-system/issues/DS-104)) ([6d2c03b](https://github.com/alma-oss/spirit-design-system/commit/6d2c03b))

### Dependencies

- Pin dependencies ([1b35871](https://github.com/alma-oss/spirit-design-system/commit/1b35871))
- Pin dependencies ([dc33b40](https://github.com/alma-oss/spirit-design-system/commit/dc33b40))
- Update all non-major dependencies ([a48da0b](https://github.com/alma-oss/spirit-design-system/commit/a48da0b))
- Update all non-major dependencies ([7203ccb](https://github.com/alma-oss/spirit-design-system/commit/7203ccb))
- Update all non-major dependencies ([a2289eb](https://github.com/alma-oss/spirit-design-system/commit/a2289eb))

### Documentation

- **web-react:** How to provide prefix to classes using context (refs [#DS-104](https://github.com/alma-oss/spirit-design-system/issues/DS-104)) ([7c4d0b5](https://github.com/alma-oss/spirit-design-system/commit/7c4d0b5))

### Features

- **web-react:** DS-132 Add React implementation ButtonLink component ([81ec22e](https://github.com/alma-oss/spirit-design-system/commit/81ec22e))
- **web-react:** Introduce context and hook for setting classname prefix ([9aab6ff](https://github.com/alma-oss/spirit-design-system/commit/9aab6ff))
- **web-react:** Pass down an access to button dom via ref prop ([9e41fa1](https://github.com/alma-oss/spirit-design-system/commit/9e41fa1))

### Styles

- Reformat changelogs using Prettier ([2491f02](https://github.com/alma-oss/spirit-design-system/commit/2491f02))

### Tests

- **web-react:** Introduce component testing with testing library [#DS-104](https://github.com/alma-oss/spirit-design-system/issues/DS-104) ([61de0c2](https://github.com/alma-oss/spirit-design-system/commit/61de0c2))
- **web-react:** Introduce test setup for react components [#DS-104](https://github.com/alma-oss/spirit-design-system/issues/DS-104) ([2fc017f](https://github.com/alma-oss/spirit-design-system/commit/2fc017f))

**Note:** Version bump only for package @lmc-eu/spirit-web-react

<a name="0.5.0"></a>

## [0.5.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.4.0...@lmc-eu/spirit-web-react@0.5.0) (2022-01-12)

### Bug Fixes

- **web-react:** Rename main types to be exported during build ([0893fcb](https://github.com/alma-oss/spirit-design-system/commit/0893fcb))

### Chores

- Introduce global ESLint config ([17bda77](https://github.com/alma-oss/spirit-design-system/commit/17bda77))

### Documentation

- **license:** Include license file ([8f0af0a](https://github.com/alma-oss/spirit-design-system/commit/8f0af0a))
- **web-react:** Include changelog ([2742756](https://github.com/alma-oss/spirit-design-system/commit/2742756))

### Features

- **web-react:** Enable class name extension via className prop ([d30a53f](https://github.com/alma-oss/spirit-design-system/commit/d30a53f))

### Styles

- Reformat codebase using code formatter ([a2abf71](https://github.com/alma-oss/spirit-design-system/commit/a2abf71))

<a name="0.4.0"></a>

## [0.4.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.3.0...@lmc-eu/spirit-web-react@0.4.0) (2021-12-21)

### Bug Fixes

- Change for the default color property value in the implementation of the tag component ([90e569f](https://github.com/alma-oss/spirit-design-system/commit/90e569f))

### Chores

- **web-react:** Instroduce `test` script ([7fe668c](https://github.com/alma-oss/spirit-design-system/commit/7fe668c))
- Add eslint with its configuration to react package and add linters to GitHub workflow ([47b21c3](https://github.com/alma-oss/spirit-design-system/commit/47b21c3))

### Documentation

- Deploy examples instead of Storybook to GitHub Pages [#DS-76](https://github.com/alma-oss/spirit-design-system/issues/DS-76) ([7d9607a](https://github.com/alma-oss/spirit-design-system/commit/7d9607a))

### Features

- Update demo example ([6167786](https://github.com/alma-oss/spirit-design-system/commit/6167786))
- Update react implementation of Button ([e20ffcb](https://github.com/alma-oss/spirit-design-system/commit/e20ffcb))

### Styles

- **web-react:** Reformat codebase with ESLint ([6972c2c](https://github.com/alma-oss/spirit-design-system/commit/6972c2c))

<a name="0.3.0"></a>

## [0.3.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.2.7...@lmc-eu/spirit-web-react@0.3.0) (2021-12-03)

### BREAKING CHANGES

- Remove default prefix from CSS class names to make it opt-in ([d064f94](https://github.com/alma-oss/spirit-design-system/commit/d064f94))

<a name="0.2.7"></a>

## [0.2.7](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.2.6...@lmc-eu/spirit-web-react@0.2.7) (2021-12-02)

### Features

- Improve storybook and its stories. Update examples. Add shebang to husky commitlint ([f9885ef](https://github.com/alma-oss/spirit-design-system/commit/f9885ef))
- Update color palette according to Figma and use same naming ([87266da](https://github.com/alma-oss/spirit-design-system/commit/87266da))

<a name="0.2.6"></a>

## [0.2.6](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.2.5...@lmc-eu/spirit-web-react@0.2.6) (2021-11-26)

### Bug Fixes

- **web-react:** Export Tag from components ([3009321](https://github.com/alma-oss/spirit-design-system/commit/3009321))

### Chores

- **web-react:** Refactor bundling to make cleaner dist structure ([9f27d9e](https://github.com/alma-oss/spirit-design-system/commit/9f27d9e))

### Styles

- **web-react:** Reformat package codebase ([ea86d84](https://github.com/alma-oss/spirit-design-system/commit/ea86d84))

<a name="0.2.5"></a>

## [0.2.5](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.2.4...@lmc-eu/spirit-web-react@0.2.5) (2021-11-26)

### Features

- Add react implementation of component Tag ([9a23d17](https://github.com/alma-oss/spirit-design-system/commit/9a23d17))

<a name="0.2.4"></a>

## [0.2.4](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.2.3...@lmc-eu/spirit-web-react@0.2.4) (2021-11-13)

### Chores

- Declare path to repository in package.json ([d337221](https://github.com/alma-oss/spirit-design-system/commit/d337221))

<a name="0.2.3"></a>

## [0.2.3](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.2.2...@lmc-eu/spirit-web-react@0.2.3) (2021-10-20)

### BREAKING CHANGES

- Remove product specific design tokens and CSS from Spirit packages ([0767891](https://github.com/alma-oss/spirit-design-system/commit/0767891))
  - They will be managed by product teams.
  - Change Jobs demo to custom branding example with overridden design tokens and a Sass pipeline.

<a name="0.2.2"></a>

## [0.2.2](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.2.1...@lmc-eu/spirit-web-react@0.2.2) (2021-10-12)

### Code Refactoring

- **button:** Use ButtonProps type also in story ([91ad36b](https://github.com/alma-oss/spirit-design-system/commit/91ad36b))
- Use typescript also for stories ([645fd86](https://github.com/alma-oss/spirit-design-system/commit/645fd86))

<a name="0.2.1"></a>

## [0.2.1](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.2.0...@lmc-eu/spirit-web-react@0.2.1) (2021-10-07)

### Code Refactoring

- Configure storybook for react and sass support ([ed2e766](https://github.com/alma-oss/spirit-design-system/commit/ed2e766))
- Setup storybook to use stories from packages ([809d533](https://github.com/alma-oss/spirit-design-system/commit/809d533))

<a name="0.2.0"></a>

## [0.2.0](https://github.com/alma-oss/spirit-design-system/compare/@lmc-eu/spirit-web-react@0.1.0...@lmc-eu/spirit-web-react@0.2.0) (2021-10-07)

### Code Refactoring

- Deliver untranspiled source code via esnext property ([6b5d13e](https://github.com/alma-oss/spirit-design-system/commit/6b5d13e))
- Split webpack configuration into specific files ([cbf1ced](https://github.com/alma-oss/spirit-design-system/commit/cbf1ced))
- Set webpack as root dev dependency ([4f82440](https://github.com/alma-oss/spirit-design-system/commit/4f82440))
- Introduce Typescript support with build scripts ([c286c4c](https://github.com/alma-oss/spirit-design-system/commit/c286c4c))
- Migrate Button to Typescript ([6788a23](https://github.com/alma-oss/spirit-design-system/commit/6788a23))
- Keep source for publishing in `dist` directory in all packages ([31cc3af](https://github.com/alma-oss/spirit-design-system/commit/31cc3af))

### Chores

- Remove unused browserslist config for web-react package ([df8da7c](https://github.com/alma-oss/spirit-design-system/commit/df8da7c))
- Build package to dist directory ([3025806](https://github.com/alma-oss/spirit-design-system/commit/3025806))
- Build UMD bundle using Webpack ([c244eea](https://github.com/alma-oss/spirit-design-system/commit/c244eea))
- Cross-link monorepo packages with `*` and simplify cross-package paths in npm scripts ([35690d2](https://github.com/alma-oss/spirit-design-system/commit/35690d2))

### Documentation

- Update main `README` to be in sync with code ([489f241](https://github.com/alma-oss/spirit-design-system/commit/489f241))

### Features

- Introduce `spirit-web-react` package with `Button` component and add example usage ([12725cf](https://github.com/alma-oss/spirit-design-system/commit/12725cf))

<a name="0.1.0"></a>

## 0.1.0 (2021-09-20)

### Features

- Introduce `spirit-web-react` package with `Button` component and add example usage ([1bc3f09](https://github.com/alma-oss/spirit-design-system/commit/1bc3f09))
