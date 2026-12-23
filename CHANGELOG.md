# История изменений

## [6.4.0](https://github.com/diplodoc-platform/components/compare/v6.3.0...v6.4.0) (2026-12-23)


### Features

* **search:** add a shared scope filter and result source labels ([8364041](https://github.com/diplodoc-platform/components/commit/83640414deb1a98e22383148b471d02187536a45))
* **search:** share themed result cards and tag filters with scoped search ([59cb27b](https://github.com/diplodoc-platform/components/commit/59cb27ba49ed750506a4c2db6d1be3764ba77769))


### Bug Fixes

* **search:** match the viewer’s flat project selector and result styles ([e9a6813](https://github.com/diplodoc-platform/components/commit/e9a6813e24a00e458d9b80d5a59a46c80bb349b2))
* **search:** refine project filters and keyboard navigation with browser coverage ([a4dd429](https://github.com/diplodoc-platform/components/commit/a4dd42921040010dfcfe2dfa7b66d600c46948a9))

## [6.3.0](https://github.com/diplodoc-platform/components/compare/v6.2.3...v6.3.0) (2026-12-23)


### Features

* **components:** expose a controlled documentation version selector ([0414cb8](https://github.com/diplodoc-platform/components/commit/0414cb81ff5e66dd805895851e19331a7645a8aa))


### Bug Fixes

* **components:** preserve search selection and keep mobile chat controls visible #DOCSTOOLS-7123 ([47261e7](https://github.com/diplodoc-platform/components/commit/47261e7d33591a2b42fe06d4bcad0d1ed89e3040))

## [6.2.3](https://github.com/diplodoc-platform/components/compare/v6.2.2...v6.2.3) (2026-12-21)


### Bug Fixes

* preserve link colors for inline code ([95637d9](https://github.com/diplodoc-platform/components/commit/95637d9eed5c48f2bc159105a64e79f886f86850))

## [6.2.2](https://github.com/diplodoc-platform/components/compare/v6.2.1...v6.2.2) (2026-12-16)


### Bug Fixes

* deduplicate concurrent script loads and allow retries ([899d3e0](https://github.com/diplodoc-platform/components/commit/899d3e0cbbcf02546ae720b2e91f858570710713))

## [6.2.1](https://github.com/diplodoc-platform/components/compare/v6.2.0...v6.2.1) (2026-12-15)


### Bug Fixes

* **controls:** keep document actions in one row beside the article ([e94f7f3](https://github.com/diplodoc-platform/components/commit/e94f7f3c04af5ad8a34871294e2bc1c0351accdc))
* **controls:** keep document actions within the viewport on narrow desktops ([58afbf5](https://github.com/diplodoc-platform/components/commit/58afbf5e785e851792ccc3ecd6dbf187285b6fab))
* **controls:** keep the Markdown copy menu open without scrolling ([195c94b](https://github.com/diplodoc-platform/components/commit/195c94bc8ba9decb6844c089dc36aeb67d85f343))
* **controls:** preserve RTL toolbar offsets in the published CSS ([09034c0](https://github.com/diplodoc-platform/components/commit/09034c04626f93ce55fc75d5057717022cae6574))

## [6.2.0](https://github.com/diplodoc-platform/components/compare/v6.1.0...v6.2.0) (2026-12-14)


### Features

* **components:** expose the existing gallery for article bundles ([bd56899](https://github.com/diplodoc-platform/components/commit/bd56899b820273a650b40049cabd7924527dbfbf))
* **gallery:** extract the shared media gallery package ([4130290](https://github.com/diplodoc-platform/components/commit/4130290bbc34fb29700e9bbee4f86fac62e8e607))


### Bug Fixes

* **components:** keep gallery exports compatible with React 18 hosts ([3e717e6](https://github.com/diplodoc-platform/components/commit/3e717e6cae80ffb5c32f5a3af493108ed51933f5))
* **components:** keep UIKit configuration stable when rendering translations ([38fd013](https://github.com/diplodoc-platform/components/commit/38fd0131ffacd2aff7f934b3ab4e9b483d7adad5))
* **gallery:** invoke TypeScript without relying on PATH ([cfeffcb](https://github.com/diplodoc-platform/components/commit/cfeffcb0524bf0716a7c18987376a6dc6b8aa726))
* **gallery:** make mapping and export assertions explicit ([1b1225b](https://github.com/diplodoc-platform/components/commit/1b1225ba998bdf38a4172d48ddb185e8c5a37920))
* **gallery:** open overlapping article media once ([965f4fd](https://github.com/diplodoc-platform/components/commit/965f4fda672230538cbec5a69c49338c8da24c1f))
* **gallery:** release the zoom cursor when its scope changes ([873c28f](https://github.com/diplodoc-platform/components/commit/873c28f6262850d8ae0fa28bd65db29e77de9e8d))


### Reverts

* **gallery:** keep the gallery in the components package ([ee7bc5f](https://github.com/diplodoc-platform/components/commit/ee7bc5f4f911948c6ffc2b6bdd5224d277f99149))

## [6.1.0](https://github.com/diplodoc-platform/components/compare/v6.0.0...v6.1.0) (2026-12-03)


### Features

* **DocPage:** allow independent Markdown control visibility ([cb7af6b](https://github.com/diplodoc-platform/components/commit/cb7af6b20331b4580398e1290ef5001b2d47b49c))


### Bug Fixes

* preserve the Moscow day for article dates DOCSTOOLS-7096 ([b6bfd3f](https://github.com/diplodoc-platform/components/commit/b6bfd3fcac458dae053d70cc62a88ca2c23f7a8f))

## [6.0.0](https://github.com/diplodoc-platform/components/compare/v5.24.7...v6.0.0) (2026-12-01)


### ⚠ BREAKING CHANGES

* **components:** require React 18 for Page Constructor 9
* **components:** Components require UIKit 8 and React 18 or 19.

### Features

* **components:** migrate to UIKit 8 and Page Constructor 9 ([23f1da5](https://github.com/diplodoc-platform/components/commit/23f1da52d9ef7c73c9e0003cde4b10e942cd4ac1))


### Bug Fixes

* **components:** require React 18 for Page Constructor 9 ([3116706](https://github.com/diplodoc-platform/components/commit/3116706aab9d044bbeb504c47b0901353ba10bae))
* **deps:** deduplicate Markdown-it 15 in Components ([dc8c012](https://github.com/diplodoc-platform/components/commit/dc8c0120cdddba6365e0411cdea43960df6a5791))
* preserve long version list behavior on UIKit 8 ([#831](https://github.com/diplodoc-platform/components/issues/831)) ([598b563](https://github.com/diplodoc-platform/components/commit/598b56327789bc496d87adfdc0e2ea25ca758712))
* **storybook:** load the published Transform 5 stylesheet ([289f425](https://github.com/diplodoc-platform/components/commit/289f425dc0a4a52c56c0c077d00a10e4033ffc77))

## [5.24.7](https://github.com/diplodoc-platform/components/compare/v5.24.6...v5.24.7) (2026-11-30)


### Bug Fixes

* summary redesign ([#823](https://github.com/diplodoc-platform/components/issues/823)) ([82e6cf3](https://github.com/diplodoc-platform/components/commit/82e6cf38bd0ad1fb39d8b0ce9b11f674b8968c9e))

## [5.24.6](https://github.com/diplodoc-platform/components/compare/v5.24.5...v5.24.6) (2026-11-27)


### Bug Fixes

* support opening an empty NeuroExpert chat #DOCSTOOLS-7123 ([a642c9b](https://github.com/diplodoc-platform/components/commit/a642c9ba8bf10109f62233aee3262fc0a6b3b1ca))

## [5.24.5](https://github.com/diplodoc-platform/components/compare/v5.24.4...v5.24.5) (2026-11-27)


### Bug Fixes

* **ci:** run Playwright visual tests on Ubuntu 24.04 ([1206569](https://github.com/diplodoc-platform/components/commit/12065693666653ccb95c8afb7d0d39f7ddaf098f))
* preserve Transform 5 table row colors in docs ([ecc3cb0](https://github.com/diplodoc-platform/components/commit/ecc3cb0e79bcccb4aa3118cff6fb1ca2e9f0e837))
* prevent hydration mismatch on 404 pages ([#827](https://github.com/diplodoc-platform/components/issues/827)) ([b645340](https://github.com/diplodoc-platform/components/commit/b645340681d1b6e906ac6681a0e484c1ca207a81))
* saved toc items expansion ([#825](https://github.com/diplodoc-platform/components/issues/825)) ([b066406](https://github.com/diplodoc-platform/components/commit/b0664062e4279c6639d02f07166581866f35199f))

## [5.24.4](https://github.com/diplodoc-platform/components/compare/v5.24.3...v5.24.4) (2026-11-11)


### Bug Fixes

* add clipboard write ([#814](https://github.com/diplodoc-platform/components/issues/814)) ([0c04107](https://github.com/diplodoc-platform/components/commit/0c041072559802937018330e327aa814a063b44c))

## [5.24.3](https://github.com/diplodoc-platform/components/compare/v5.24.2...v5.24.3) (2026-11-10)


### Bug Fixes

* **DocLayout:** align footer visibility with layout breakpoint ([38d21ab](https://github.com/diplodoc-platform/components/commit/38d21ab09d5cd38e532480cad0b83eea65320612))

## [5.24.2](https://github.com/diplodoc-platform/components/compare/v5.24.1...v5.24.2) (2026-10-28)


### Bug Fixes

* **deps:** Update dev:@diplodoc/transform@4.78.11 ([6e5cec7](https://github.com/diplodoc-platform/components/commit/6e5cec76585bf354b3b9a7d08061be5676e55714))
* keep published translation types compatible with i18next 24 ([223c091](https://github.com/diplodoc-platform/components/commit/223c091dba86926f422e8c97125047c6dec320ee))

## [5.24.1](https://github.com/diplodoc-platform/components/compare/v5.24.0...v5.24.1) (2026-10-09)


### Bug Fixes

* **mini-toc:** ignore stale intersection observations ([aa06fd1](https://github.com/diplodoc-platform/components/commit/aa06fd1fe9d67483835759f57a85f910126d4e19))

## [5.24.0](https://github.com/diplodoc-platform/components/compare/v5.23.2...v5.24.0) (2026-09-25)


### Features

* mark main HTML container ([56116ea](https://github.com/diplodoc-platform/components/commit/56116ea8f775809ae14b1dbecbb68c02ef015c9b))

## [5.23.2](https://github.com/diplodoc-platform/components/compare/v5.23.1...v5.23.2) (2026-09-22)


### Bug Fixes

* **i18n:** correct Russian spelling ([7b3dbc8](https://github.com/diplodoc-platform/components/commit/7b3dbc8de86b65efef376d55b267d629a09f1c0a))

## [5.23.1](https://github.com/diplodoc-platform/components/compare/v5.23.0...v5.23.1) (2026-09-22)


### Bug Fixes

* **controls:** clarify theme labels by viewport ([7bc2139](https://github.com/diplodoc-platform/components/commit/7bc21394b1eb3ebe725ff106d7562b0498067160))

## [5.23.0](https://github.com/diplodoc-platform/components/compare/v5.22.0...v5.23.0) (2026-09-17)


### Features

* configure Markdown companion actions ([e73bfd0](https://github.com/diplodoc-platform/components/commit/e73bfd073f456dd091f564b7f7fe149486584a68))


### Bug Fixes

* address Markdown actions review feedback ([4d6f821](https://github.com/diplodoc-platform/components/commit/4d6f8219e3f273fcc68bedd645d76f091264fe50))
* preserve relative Markdown action URLs ([fddee53](https://github.com/diplodoc-platform/components/commit/fddee5368e5f35ffa9d5a59e55240a68df741537))
* render Markdown actions as icon buttons ([32447a8](https://github.com/diplodoc-platform/components/commit/32447a8d25b35008bee21fca7b9eae6937756a9e))

## [5.22.0](https://github.com/diplodoc-platform/components/compare/v5.21.0...v5.22.0) (2026-09-15)


### Features

* added article summary ([#778](https://github.com/diplodoc-platform/components/issues/778)) ([baee86a](https://github.com/diplodoc-platform/components/commit/baee86acfdae75c6f03f92f4a91bebf7b5802006))

## [5.21.0](https://github.com/diplodoc-platform/components/compare/v5.20.4...v5.21.0) (2026-09-14)


### Features

* update @gravity-ui/page-constructor to 8.21.1 ([2f3c5e1](https://github.com/diplodoc-platform/components/commit/2f3c5e124b87ada6622035154829d24f3fd619f0))
* update screenshots ([894e74b](https://github.com/diplodoc-platform/components/commit/894e74bfd401af493e488b96cb83a225374b9486))

## [5.20.4](https://github.com/diplodoc-platform/components/compare/v5.20.3...v5.20.4) (2026-09-14)


### Bug Fixes

* back-to-top position ([#775](https://github.com/diplodoc-platform/components/issues/775)) ([25a4115](https://github.com/diplodoc-platform/components/commit/25a4115182149c64568c88b2783616971566559c))

## [5.20.3](https://github.com/diplodoc-platform/components/compare/v5.20.2...v5.20.3) (2026-09-12)


### Bug Fixes

* back to top position ([#773](https://github.com/diplodoc-platform/components/issues/773)) ([1e03d31](https://github.com/diplodoc-platform/components/commit/1e03d31a3e0f6955f0154fbbd58646da5ca82a64))

## [5.20.2](https://github.com/diplodoc-platform/components/compare/v5.20.1...v5.20.2) (2026-09-10)


### Bug Fixes

* improve search tag filters ([#771](https://github.com/diplodoc-platform/components/issues/771)) ([bed34ee](https://github.com/diplodoc-platform/components/commit/bed34ee17269bdd99db25f1141d9765bb777f92a))

## [5.20.1](https://github.com/diplodoc-platform/components/compare/v5.20.0...v5.20.1) (2026-09-07)


### Bug Fixes

* add wide format ([#766](https://github.com/diplodoc-platform/components/issues/766)) ([6052be4](https://github.com/diplodoc-platform/components/commit/6052be452de1346ba73d4542bb1aa596d7d97431))

## [5.20.0](https://github.com/diplodoc-platform/components/compare/v5.19.2...v5.20.0) (2026-09-07)


### Features

* add back to top button ([#764](https://github.com/diplodoc-platform/components/issues/764)) ([f47d1a6](https://github.com/diplodoc-platform/components/commit/f47d1a6e665cae8cfcf5b740c685b184e8d2ed38))

## [5.19.2](https://github.com/diplodoc-platform/components/compare/v5.19.1...v5.19.2) (2026-09-03)


### Bug Fixes

* copy the link when the Web Share API is unavailable ([#759](https://github.com/diplodoc-platform/components/issues/759)) ([c5d09f1](https://github.com/diplodoc-platform/components/commit/c5d09f1a39d93fbde45950906e10430f3dcc0570))

## [5.19.1](https://github.com/diplodoc-platform/components/compare/v5.19.0...v5.19.1) (2026-08-27)


### Bug Fixes

* **deps:** Update dev:@diplodoc/transform@4.77.15 ([ad9bab7](https://github.com/diplodoc-platform/components/commit/ad9bab78a8fd8ea4eae18691adf814e508737ddc))

## [5.19.0](https://github.com/diplodoc-platform/components/compare/v5.18.7...v5.19.0) (2026-08-17)


### Features

* добавить сворачиваемое оглавление ([#740](https://github.com/diplodoc-platform/components/issues/740)) ([ae49f14](https://github.com/diplodoc-platform/components/commit/ae49f14ff2f6235aebf1bfdf5a790593af0a7c34))

## [5.18.7](https://github.com/diplodoc-platform/components/compare/v5.18.6...v5.18.7) (2026-08-14)


### Bug Fixes

* add metrics to md menu items ([c4f4d94](https://github.com/diplodoc-platform/components/commit/c4f4d940def34b8d9fe69bcac5088f850d254e95))

## [5.18.6](https://github.com/diplodoc-platform/components/compare/v5.18.5...v5.18.6) (2026-08-14)


### Bug Fixes

* added tags title ([#751](https://github.com/diplodoc-platform/components/issues/751)) ([1779316](https://github.com/diplodoc-platform/components/commit/17793164e3dea73a1c9590c242695e3427ff90ba))

## [5.18.5](https://github.com/diplodoc-platform/components/compare/v5.18.4...v5.18.5) (2026-08-13)


### Bug Fixes

* add hasMarkdownCompanion check ([c157a77](https://github.com/diplodoc-platform/components/commit/c157a776aaeb3cad53434b988f14b5f954e942b5))
* add markdown buttons ([8025ce3](https://github.com/diplodoc-platform/components/commit/8025ce3afaf6c2eda43c7d5610473a1f8c04defa))

## [5.18.4](https://github.com/diplodoc-platform/components/compare/v5.18.3...v5.18.4) (2026-08-12)


### Bug Fixes

* change image size check to natural dimensions ([6310532](https://github.com/diplodoc-platform/components/commit/63105321436802b64009611fd8a7b2ea409e513b))

## [5.18.3](https://github.com/diplodoc-platform/components/compare/v5.18.2...v5.18.3) (2026-08-10)


### Bug Fixes

* add gallery-id attribute and tab logic ([1c87130](https://github.com/diplodoc-platform/components/commit/1c871306d2f9b20e0ef198a6342abd4089dfbb08))
* switch approach to make groups ([918beec](https://github.com/diplodoc-platform/components/commit/918beec7b1610031ab5e25454dd8674146bd4969))
* **toc:** the toc does not highlight the title page [#5510](https://github.com/diplodoc-platform/components/issues/5510) ([0865328](https://github.com/diplodoc-platform/components/commit/0865328337fefd8857a9f9d07a183128b5f031aa))
* **toc:** the toc does not highlight the title page [#5510](https://github.com/diplodoc-platform/components/issues/5510) ([b4678b8](https://github.com/diplodoc-platform/components/commit/b4678b84dc070b3c37eb86a92981196742482a0e))

## [5.18.2](https://github.com/diplodoc-platform/components/compare/v5.18.1...v5.18.2) (2026-08-07)


### Bug Fixes

* Upgrade typescript to 5.9.3 DOCSTOOLS-6357 ([5c40c09](https://github.com/diplodoc-platform/components/commit/5c40c09cd61d0db7e66d3b5512ed93c87257d37b))
* Upgrade typescript to 6.0.3 DOCSTOOLS-6359 ([d7db660](https://github.com/diplodoc-platform/components/commit/d7db6608ed0e26cd01f8d2fb9b2976bbcaaffef9))

## [5.18.1](https://github.com/diplodoc-platform/components/compare/v5.18.0...v5.18.1) (2026-08-06)


### Bug Fixes

* add pointover to gallery images ([5b4cbc5](https://github.com/diplodoc-platform/components/commit/5b4cbc58745a11d6b7552a5a176042ac8c765fbd))

## [5.18.0](https://github.com/diplodoc-platform/components/compare/v5.17.6...v5.18.0) (2026-08-06)


### Features

* added page tags ([#734](https://github.com/diplodoc-platform/components/issues/734)) ([f8ee4fe](https://github.com/diplodoc-platform/components/commit/f8ee4fe543767aaab9e62070e5191b69f94faeae))

## [5.17.6](https://github.com/diplodoc-platform/components/compare/v5.17.5...v5.17.6) (2026-08-05)


### Bug Fixes

* adapt gallery styles for mobile devices ([4bacac6](https://github.com/diplodoc-platform/components/commit/4bacac6cf3524665c147101433069da0c1327554))

## [5.17.5](https://github.com/diplodoc-platform/components/compare/v5.17.4...v5.17.5) (2026-08-04)


### Bug Fixes

* add class for gallery imgs to zoom ([eddc375](https://github.com/diplodoc-platform/components/commit/eddc37518437120fd7bcadd9b8f60f4bb96f3f26))
* add src path for gallery special attribute ([60bbc92](https://github.com/diplodoc-platform/components/commit/60bbc92c1bcd1ef6781d70dc75bb21c3987d141f))

## [5.17.4](https://github.com/diplodoc-platform/components/compare/v5.17.3...v5.17.4) (2026-07-31)


### Bug Fixes

* add gallery flag logic and tests ([792684e](https://github.com/diplodoc-platform/components/commit/792684eaa85950d61d97da6c75a1248fa87a73a8))

## [5.17.3](https://github.com/diplodoc-platform/components/compare/v5.17.2...v5.17.3) (2026-07-28)


### Bug Fixes

* missing JSX.Element in react-compat shim ([bc81ee2](https://github.com/diplodoc-platform/components/commit/bc81ee233911fb28ba055a889524103d1bc35ade))

## [5.17.2](https://github.com/diplodoc-platform/components/compare/v5.17.1...v5.17.2) (2026-07-26)


### Bug Fixes

* **lint:** resolve @diplodoc/components from src in demo eslint config ([8f260b2](https://github.com/diplodoc-platform/components/commit/8f260b2b50a84ba01b722ba316f09dc57a9b5369))

## [5.17.1](https://github.com/diplodoc-platform/components/compare/v5.17.0...v5.17.1) (2026-07-24)


### Bug Fixes

* **deps:** Update dev:@diplodoc/transform@4.77.5 ([72d18cb](https://github.com/diplodoc-platform/components/commit/72d18cb19887ed2b12450f0203db1fe2fc5f0d92))

## [5.17.0](https://github.com/diplodoc-platform/components/compare/v5.16.3...v5.17.0) (2026-07-24)


### Features

* remove unused react-popper from code ([2167988](https://github.com/diplodoc-platform/components/commit/2167988f154b6970549ca67cd37d2d5cf851eff1))
* update react to 19 ([e9638cc](https://github.com/diplodoc-platform/components/commit/e9638cccbdf557ac25caafc478a5c9e991c623f9))
* update storybook ([92700c2](https://github.com/diplodoc-platform/components/commit/92700c2e4524c265ead5d298bdbd3b7c1af7f414))

## [5.16.3](https://github.com/diplodoc-platform/components/compare/v5.16.2...v5.16.3) (2026-07-24)


### Bug Fixes

* add mermaid to gallery filter and change min content image size ([5523268](https://github.com/diplodoc-platform/components/commit/5523268bbe97b1ef5ff18bfb5e5c5ac5f77f3168))

## [5.16.2](https://github.com/diplodoc-platform/components/compare/v5.16.1...v5.16.2) (2026-07-23)


### Bug Fixes

* add svg images to gallery, cursor zoom-in, remove default alt ([112f099](https://github.com/diplodoc-platform/components/commit/112f0992759c1437af1b9d7a89d9ce26b25a86ca))

## [5.16.1](https://github.com/diplodoc-platform/components/compare/v5.16.0...v5.16.1) (2026-07-17)


### Bug Fixes

* **Sidebar:** added nodeRef prop on CSSTransition for react 19 support ([#695](https://github.com/diplodoc-platform/components/issues/695)) ([40e9da1](https://github.com/diplodoc-platform/components/commit/40e9da159823ef54b5d081e033e59464344717e1))

## [5.16.0](https://github.com/diplodoc-platform/components/compare/v5.15.0...v5.16.0) (2026-07-16)


### Features

* **MobileControls:** changed height and paddings of mobile controls in sidebar ([#692](https://github.com/diplodoc-platform/components/issues/692)) ([f00a44e](https://github.com/diplodoc-platform/components/commit/f00a44edc33507cc6e5d44d1da921cfecfa17a86))
* **SidebarNavigation:** changed toggle button size ([#691](https://github.com/diplodoc-platform/components/issues/691)) ([e34b6e1](https://github.com/diplodoc-platform/components/commit/e34b6e15fbdbb034912fc7938b47ccad85d8f9ef))


### Bug Fixes

* **Controls:** fixed empty ControlsList rendering ([#693](https://github.com/diplodoc-platform/components/issues/693)) ([faeb228](https://github.com/diplodoc-platform/components/commit/faeb228dc9ccf4cbb94ab0e3ea3452c94f19cda6))

## [5.15.0](https://github.com/diplodoc-platform/components/compare/v5.14.0...v5.15.0) (2026-07-14)


### Features

* added footer ([#688](https://github.com/diplodoc-platform/components/issues/688)) ([4f49170](https://github.com/diplodoc-platform/components/commit/4f491700a762a9e22756bc191a8e07c47e18b672))


### Bug Fixes

* add target ([#685](https://github.com/diplodoc-platform/components/issues/685)) ([30ec4c8](https://github.com/diplodoc-platform/components/commit/30ec4c86a0b69252a996a3a81fcdc7dff5f2c519))

## [5.14.0](https://github.com/diplodoc-platform/components/compare/v5.13.0...v5.14.0) (2026-07-09)


### Features

* add onclick hanlder to markdown btn ([8f55b01](https://github.com/diplodoc-platform/components/commit/8f55b01ef6d5ccef0cae7c0e85d2f7d3d0d424fe))

## [5.13.0](https://github.com/diplodoc-platform/components/compare/v5.12.3...v5.13.0) (2026-07-09)


### Features

* **feedback:** add standalone comment entry point ([#676](https://github.com/diplodoc-platform/components/issues/676)) ([c9b66cf](https://github.com/diplodoc-platform/components/commit/c9b66cf7a5d1c3ed65a035e38794590b5f1c4494))

## [5.12.3](https://github.com/diplodoc-platform/components/compare/v5.12.2...v5.12.3) (2026-07-08)


### Bug Fixes

* fixed neuroexpert modal overflow ([#681](https://github.com/diplodoc-platform/components/issues/681)) ([7f3e30b](https://github.com/diplodoc-platform/components/commit/7f3e30bcde8fa0a1b6087e54d6811bfde8c55e3a))

## [5.12.2](https://github.com/diplodoc-platform/components/compare/v5.12.1...v5.12.2) (2026-06-24)


### Bug Fixes

* add cursor pointer to gallery images ([63c17b0](https://github.com/diplodoc-platform/components/commit/63c17b0f1f91049ec98143c52ab02b9b3f53b512))

## [5.12.1](https://github.com/diplodoc-platform/components/compare/v5.12.0...v5.12.1) (2026-06-23)


### Bug Fixes

* add isStaff flag ([f5b8e8e](https://github.com/diplodoc-platform/components/commit/f5b8e8e84505abf7a30c776dda9aefbb5c9a127f))

## [5.12.0](https://github.com/diplodoc-platform/components/compare/v5.11.1...v5.12.0) (2026-06-23)


### Features

* Add MarkdownButton component ([#668](https://github.com/diplodoc-platform/components/issues/668)) ([7f97682](https://github.com/diplodoc-platform/components/commit/7f976820c659a84b4eba811f8790d7583f7dc219))

## [5.11.1](https://github.com/diplodoc-platform/components/compare/v5.11.0...v5.11.1) (2026-06-22)


### Bug Fixes

* add bg images to gallery filter ([5d852d3](https://github.com/diplodoc-platform/components/commit/5d852d3ef989dce43ffc69348941cb45be607574))

## [5.11.0](https://github.com/diplodoc-platform/components/compare/v5.10.3...v5.11.0) (2026-06-19)


### Features

* **subnavigation:** Sidebar custom menu icons, style improvements ([#661](https://github.com/diplodoc-platform/components/issues/661)) ([d3b0fd2](https://github.com/diplodoc-platform/components/commit/d3b0fd22b8310f0daaf660227346bacf54ba57a6))


### Bug Fixes

* remove Gallery import, test, screenshots ([b6e260d](https://github.com/diplodoc-platform/components/commit/b6e260d555ea29cbc2c44a6d1ad0868aa532dbf8))

## [5.10.3](https://github.com/diplodoc-platform/components/compare/v5.10.2...v5.10.3) (2026-06-18)


### Bug Fixes

* add Gallery from gravity-ui, custom hook useGalleryOpen ([4c14915](https://github.com/diplodoc-platform/components/commit/4c149152afc990b9d7f6758b3a28dadfe93396d6))

## [5.10.2](https://github.com/diplodoc-platform/components/compare/v5.10.1...v5.10.2) (2026-06-10)


### Bug Fixes

* don't override styles for pc blocks ([#650](https://github.com/diplodoc-platform/components/issues/650)) ([a537c92](https://github.com/diplodoc-platform/components/commit/a537c9275eca69b910435fa438173a3c85549508))

## [5.10.1](https://github.com/diplodoc-platform/components/compare/v5.10.0...v5.10.1) (2026-06-10)


### Bug Fixes

* dc-breadcrumbs__item:after content ([9438f90](https://github.com/diplodoc-platform/components/commit/9438f906dc6693121d43b9f9cd5acff996588a6a))

## [5.10.0](https://github.com/diplodoc-platform/components/compare/v5.9.5...v5.10.0) (2026-06-02)


### Features

* **Subscribe:** add optional consentContent checkbox prop ([#642](https://github.com/diplodoc-platform/components/issues/642)) ([286d212](https://github.com/diplodoc-platform/components/commit/286d21290f3780919cab03786dce5a4bce2cb263))

## [5.9.5](https://github.com/diplodoc-platform/components/compare/v5.9.4...v5.9.5) (2026-06-01)


### Bug Fixes

* add cursor pointer to NavigationDropdown ([2c8ff68](https://github.com/diplodoc-platform/components/commit/2c8ff686a3eddde044c61838109b5502af75ff47))

## [5.9.4](https://github.com/diplodoc-platform/components/compare/v5.9.3...v5.9.4) (2026-05-29)


### Bug Fixes

* fixed playwright ([#637](https://github.com/diplodoc-platform/components/issues/637)) ([b2e2365](https://github.com/diplodoc-platform/components/commit/b2e2365e7aa45bc45d76580946d5be7c737dd331))

## [5.9.3](https://github.com/diplodoc-platform/components/compare/v5.9.2...v5.9.3) (2026-05-28)


### Bug Fixes

* **deps:** updated node to 24 ([#634](https://github.com/diplodoc-platform/components/issues/634)) ([985f4c4](https://github.com/diplodoc-platform/components/commit/985f4c4a9e6b33c72a55c5e375492bc1cae3a309))

## [5.9.2](https://github.com/diplodoc-platform/components/compare/v5.9.1...v5.9.2) (2026-05-27)


### Bug Fixes

* fixed release ([#632](https://github.com/diplodoc-platform/components/issues/632)) ([4ad336f](https://github.com/diplodoc-platform/components/commit/4ad336f0d36f745016fe8c365c9687818b3de5eb))

## [5.9.1](https://github.com/diplodoc-platform/components/compare/v5.9.0...v5.9.1) (2026-05-25)


### Bug Fixes

* update ru translation for article updates (DOCSTOOLS-5924) ([27d7429](https://github.com/diplodoc-platform/components/commit/27d74290e783b7c36ff118c0e08f733893d7257d))

## [5.9.0](https://github.com/diplodoc-platform/components/compare/v5.8.0...v5.9.0) (2026-05-13)


### Features

* add support multi column dropdown menu ([#621](https://github.com/diplodoc-platform/components/issues/621)) ([1e154ec](https://github.com/diplodoc-platform/components/commit/1e154ec4e8d3caa745227d46b8346441be22299c))

## [5.8.0](https://github.com/diplodoc-platform/components/compare/v5.7.3...v5.8.0) (2026-05-05)


### Features

* add toc analytics, add condition analytics track ([#599](https://github.com/diplodoc-platform/components/issues/599)) ([09d0fa8](https://github.com/diplodoc-platform/components/commit/09d0fa8aa33306445a23a891f5995983a1cbf1c9))

## [5.7.3](https://github.com/diplodoc-platform/components/compare/v5.7.2...v5.7.3) (2026-04-30)


### Bug Fixes

* goals of the neuroexpert's actions in the metrics ([#618](https://github.com/diplodoc-platform/components/issues/618)) ([f17d973](https://github.com/diplodoc-platform/components/commit/f17d973a5a477ac3bcb6ec79de4e3cbdadf75118))

## [5.7.2](https://github.com/diplodoc-platform/components/compare/v5.7.1...v5.7.2) (2026-04-23)


### Bug Fixes

* drill pdf config props ([bc39e60](https://github.com/diplodoc-platform/components/commit/bc39e601a804e31c98bbc7c652bc76cae68cd97b))

## [5.7.1](https://github.com/diplodoc-platform/components/compare/v5.7.0...v5.7.1) (2026-04-21)


### Bug Fixes

* change text size on leading pages ([#613](https://github.com/diplodoc-platform/components/issues/613)) ([57e11de](https://github.com/diplodoc-platform/components/commit/57e11de9f5ddafc7852dfe2da48475e0add279aa))

## [5.7.0](https://github.com/diplodoc-platform/components/compare/v5.6.0...v5.7.0) (2026-04-17)


### Features

* added neuroExpert in search ([#611](https://github.com/diplodoc-platform/components/issues/611)) ([e32ae5c](https://github.com/diplodoc-platform/components/commit/e32ae5c403f949025931474f12676932aca3be25))

## [5.6.0](https://github.com/diplodoc-platform/components/compare/v5.5.0...v5.6.0) (2026-04-16)


### Features

* extend pdf icon settings ([49f697a](https://github.com/diplodoc-platform/components/commit/49f697a4b0a48178efd6d2884683233398c151b7))

## [5.5.0](https://github.com/diplodoc-platform/components/compare/v5.4.1...v5.5.0) (2026-04-15)


### Features

* add AI hint related props to searchsuggest ([#604](https://github.com/diplodoc-platform/components/issues/604)) ([1cd9134](https://github.com/diplodoc-platform/components/commit/1cd91345f431823ed4da8684be1bf7139c253d8d))
* add navigation label component ([#603](https://github.com/diplodoc-platform/components/issues/603)) ([0cad3b8](https://github.com/diplodoc-platform/components/commit/0cad3b803b498291a7b1d0733010f217cf09aaba))

## [5.4.1](https://github.com/diplodoc-platform/components/compare/v5.4.0...v5.4.1) (2026-04-15)


### Bug Fixes

* remove background color for image PC DOCSTOOLS-5675 ([58fad7e](https://github.com/diplodoc-platform/components/commit/58fad7e7f08979929b86c95ad305b8bf176fa545))

## [5.4.0](https://github.com/diplodoc-platform/components/compare/v5.3.2...v5.4.0) (2026-04-10)


### Features

* **analytics:** support metrika initialization on client side ([#598](https://github.com/diplodoc-platform/components/issues/598)) ([fda4f41](https://github.com/diplodoc-platform/components/commit/fda4f4146e4f0f89667efacc89b7030a9d0f65ee))


### Bug Fixes

* set correct text size for s and l text mode ([#600](https://github.com/diplodoc-platform/components/issues/600)) ([6cc7f42](https://github.com/diplodoc-platform/components/commit/6cc7f426d647cee6d64a1c7ff1b26c3cdcf52795))

## [5.3.2](https://github.com/diplodoc-platform/components/compare/v5.3.1...v5.3.2) (2026-04-02)


### Bug Fixes

* apply font-size changes to leading pages ([#586](https://github.com/diplodoc-platform/components/issues/586)) ([04cda6d](https://github.com/diplodoc-platform/components/commit/04cda6d293a57e8b01048925f07fd4a636086ca1))

## [5.3.1](https://github.com/diplodoc-platform/components/compare/v5.3.0...v5.3.1) (2026-04-01)


### Bug Fixes

* made the widget component into a portal ([#588](https://github.com/diplodoc-platform/components/issues/588)) ([8721079](https://github.com/diplodoc-platform/components/commit/8721079f3a4d2080aeb6712f3eafa7e70222cadb))

## [5.3.0](https://github.com/diplodoc-platform/components/compare/v5.2.7...v5.3.0) (2026-03-27)


### Features

* implement analytics lib ([e4227df](https://github.com/diplodoc-platform/components/commit/e4227df9e5cfb2e986fb575ae531e9c10a8a55ce))


### Bug Fixes

* hide search item on mobile screens in main menu ([#580](https://github.com/diplodoc-platform/components/issues/580)) ([46e07ce](https://github.com/diplodoc-platform/components/commit/46e07ce37dceef4508e1f46f0e0af92c62d75f11))
* track common analytics events ([7b5e85e](https://github.com/diplodoc-platform/components/commit/7b5e85e564c81eb9e33d3ab8f704276468478f6e))

## [5.2.7](https://github.com/diplodoc-platform/components/compare/v5.2.6...v5.2.7) (2026-03-19)


### Bug Fixes

* **DocLayout:** removed max-height for legacy toc in mobile and tablet views ([#572](https://github.com/diplodoc-platform/components/issues/572)) ([3bbce59](https://github.com/diplodoc-platform/components/commit/3bbce595e0b7a1023c8feacc8b3aba24c9d38693))

## [5.2.6](https://github.com/diplodoc-platform/components/compare/v5.2.5...v5.2.6) (2026-03-02)


### Bug Fixes

* updated toc link logic ([25f1fe0](https://github.com/diplodoc-platform/components/commit/25f1fe0502c5ab9e7eed70941403b71f79c160bf))

## [5.2.5](https://github.com/diplodoc-platform/components/compare/v5.2.4...v5.2.5) (2026-02-27)


### Bug Fixes

* fixed search bar ([b748634](https://github.com/diplodoc-platform/components/commit/b7486342a2d34963bd89ec53b3ba49cd03f9f2e6))

## [5.2.4](https://github.com/diplodoc-platform/components/compare/v5.2.3...v5.2.4) (2026-02-26)


### Bug Fixes

* fixed twitching search bar ([214c8a2](https://github.com/diplodoc-platform/components/commit/214c8a2d86fd830b1279ff9af571a23fedeb7024))

## [5.2.3](https://github.com/diplodoc-platform/components/compare/v5.2.2...v5.2.3) (2026-02-16)


### Bug Fixes

* Add toc item url with query support ([1b671b3](https://github.com/diplodoc-platform/components/commit/1b671b3b5dceee8763da00204c530c2ca6b3d980))
* Update infra to v1.13.2 ([5c0d550](https://github.com/diplodoc-platform/components/commit/5c0d550a838c678cc5562d3cc23c478b3f3f80dd))

## [5.2.2](https://github.com/diplodoc-platform/components/compare/v5.2.1...v5.2.2) (2026-02-02)


### Bug Fixes

* added translations of the langs for itself ([0ead395](https://github.com/diplodoc-platform/components/commit/0ead395257b576f6d966b1cee0882745ced67efb))
* exclude demo from typecheck and remove duplicate CI workflow ([e647fa4](https://github.com/diplodoc-platform/components/commit/e647fa4992e82798660664fbb66b34499a616a20))
* Fix package releases ([2c3f002](https://github.com/diplodoc-platform/components/commit/2c3f00249e32bb0187a47fe90c29247fc9eacbfd))
* fixed ErrorPage ([a57f092](https://github.com/diplodoc-platform/components/commit/a57f092cc6c061d734d0e575f187ea93d2d2c9bc))
* fixed ErrorPage ([2493471](https://github.com/diplodoc-platform/components/commit/2493471e80d9d4f4dc26c1ea3c6f20edbf83f34f))
* fixed order ([b410863](https://github.com/diplodoc-platform/components/commit/b4108634ea23a9de3adf8383f6a993838f0726fd))

## [5.2.1](https://github.com/diplodoc-platform/components/compare/v5.2.0...v5.2.1) (2026-01-27)


### Bug Fixes

* changed name for base color ([#521](https://github.com/diplodoc-platform/components/issues/521)) ([a565ee5](https://github.com/diplodoc-platform/components/commit/a565ee50a8d9d6396518a466c3565923368d78f3))

## [5.2.0](https://github.com/diplodoc-platform/components/compare/v5.1.0...v5.2.0) (2025-12-16)


### Features

* 403 page customization added ([#510](https://github.com/diplodoc-platform/components/issues/510)) ([5f8efd9](https://github.com/diplodoc-platform/components/commit/5f8efd9f584e7169462c5a99f2716ba1fdd170e9))


### Dependency update

* update esbuild 0.27.0 ([#516](https://github.com/diplodoc-platform/components/issues/516)) ([daeeb4d](https://github.com/diplodoc-platform/components/commit/daeeb4d6999bfb9adf8dca80526e441cd7dc5501))

## [5.1.0](https://github.com/diplodoc-platform/components/compare/v5.0.0...v5.1.0) (2025-12-04)


### Features

* install themes lib ([#511](https://github.com/diplodoc-platform/components/issues/511)) ([80b7881](https://github.com/diplodoc-platform/components/commit/80b78816907bc14af3766a0a6ceb9b7084f9e2b3))
* **playwright:** improved playwright stability, docker setup with Node 22 and podman support ([af19f4d](https://github.com/diplodoc-platform/components/commit/af19f4d7fef846cc87db8d52b7d1a8583509d4e2))

## [5.0.0](https://github.com/diplodoc-platform/components/compare/v4.39.2...v5.0.0) (2025-11-27)


### ⚠ BREAKING CHANGES

* updated to UIKit 7.26.0 ([#499](https://github.com/diplodoc-platform/components/issues/499))

### Features

* updated to UIKit 7.26.0 ([#499](https://github.com/diplodoc-platform/components/issues/499)) ([6d53f3e](https://github.com/diplodoc-platform/components/commit/6d53f3e344d6de1d36d8f7c66a9cfb42bb8573bf))

## [4.39.2](https://github.com/diplodoc-platform/components/compare/v4.39.1...v4.39.2) (2025-11-26)


### Bug Fixes

* add pdf link ([f1015a6](https://github.com/diplodoc-platform/components/commit/f1015a60e0af3773c909c7c96bd87192d0524db2))

## [4.39.1](https://github.com/diplodoc-platform/components/compare/v4.39.0...v4.39.1) (2025-11-25)


### Bug Fixes

* pdf link for leading page ([2af9365](https://github.com/diplodoc-platform/components/commit/2af936525c7676dfb09b24301dd9ab940583602a))

## [4.39.0](https://github.com/diplodoc-platform/components/compare/v4.38.7...v4.39.0) (2025-11-19)


### Features

* added options to change the language ([#484](https://github.com/diplodoc-platform/components/issues/484)) ([104e4a4](https://github.com/diplodoc-platform/components/commit/104e4a40b807e1e35e61e6ab268e6b78197a4d59))

## [4.38.7](https://github.com/diplodoc-platform/components/compare/v4.38.6...v4.38.7) (2025-11-19)


### Bug Fixes

* fixed release ([#492](https://github.com/diplodoc-platform/components/issues/492)) ([a463e1c](https://github.com/diplodoc-platform/components/commit/a463e1ccb79df81b10eecff157f1e0a70e0798c3))
* fixed tests and lint ([#491](https://github.com/diplodoc-platform/components/issues/491)) ([f81dbe3](https://github.com/diplodoc-platform/components/commit/f81dbe38dc97eb8946f22f68e237b03924a01652))

## [4.38.6](https://github.com/diplodoc-platform/components/compare/v4.38.5...v4.38.6) (2025-11-13)


### Bug Fixes

* fixed permanent type ([#485](https://github.com/diplodoc-platform/components/issues/485)) ([fd1220e](https://github.com/diplodoc-platform/components/commit/fd1220e979e86ea878778aab2e2b0d847d0d65cf))

## [4.38.5](https://github.com/diplodoc-platform/components/compare/v4.38.4...v4.38.5) (2025-11-12)


### Bug Fixes

* fixed button in notification ([#482](https://github.com/diplodoc-platform/components/issues/482)) ([661be11](https://github.com/diplodoc-platform/components/commit/661be1137fbf1aa630a8bf828be16d4735bd4ed9))

## [4.38.4](https://github.com/diplodoc-platform/components/compare/v4.38.3...v4.38.4) (2025-11-05)


### Bug Fixes

* fixed minitoc items height ([#480](https://github.com/diplodoc-platform/components/issues/480)) ([8f5c6f4](https://github.com/diplodoc-platform/components/commit/8f5c6f447057b578453ee29783bb7091998d9cb5))

## [4.38.3](https://github.com/diplodoc-platform/components/compare/v4.38.2...v4.38.3) (2025-10-28)


### Bug Fixes

* fixed Widgets ([#477](https://github.com/diplodoc-platform/components/issues/477)) ([af79722](https://github.com/diplodoc-platform/components/commit/af79722e1b8c4e593415742af119d8631990425d))

## [4.38.2](https://github.com/diplodoc-platform/components/compare/v4.38.1...v4.38.2) (2025-10-27)


### Bug Fixes

* fixed NeuroExpert logic ([#475](https://github.com/diplodoc-platform/components/issues/475)) ([7c962f3](https://github.com/diplodoc-platform/components/commit/7c962f389765533b1d0636b4f61daad43e989629))

## [4.38.1](https://github.com/diplodoc-platform/components/compare/v4.38.0...v4.38.1) (2025-10-24)


### Bug Fixes

* fixed search dropdown ([#457](https://github.com/diplodoc-platform/components/issues/457)) ([e1128b5](https://github.com/diplodoc-platform/components/commit/e1128b5f1a42c7875b25d010d2db7a9c53de8ba3))

## [4.38.0](https://github.com/diplodoc-platform/components/compare/v4.37.2...v4.38.0) (2025-10-22)


### Features

* added neuro-expert widget and types ([#471](https://github.com/diplodoc-platform/components/issues/471)) ([#472](https://github.com/diplodoc-platform/components/issues/472)) ([62e98dd](https://github.com/diplodoc-platform/components/commit/62e98ddaeff5daeb715f55dd3da0374021189c3a))

## [4.37.2](https://github.com/diplodoc-platform/components/compare/v4.37.1...v4.37.2) (2025-10-17)


### Bug Fixes

* fixed PC styles ([#469](https://github.com/diplodoc-platform/components/issues/469)) ([7923d7b](https://github.com/diplodoc-platform/components/commit/7923d7b82e2fc276f871b82b2e49701f51b1c647))

## [4.37.1](https://github.com/diplodoc-platform/components/compare/v4.37.0...v4.37.1) (2025-09-30)


### Bug Fixes

* fixed LangControl style ([#466](https://github.com/diplodoc-platform/components/issues/466)) ([af7bf9f](https://github.com/diplodoc-platform/components/commit/af7bf9fdebf9ff4bcc410297e3e8d2997758c83c))

## [4.37.0](https://github.com/diplodoc-platform/components/compare/v4.36.1...v4.37.0) (2025-09-26)


### Features

* **DocPage:** added new optional prop beforeSubNavigationContent ([#458](https://github.com/diplodoc-platform/components/issues/458)) ([148576a](https://github.com/diplodoc-platform/components/commit/148576a622fa97c6b85c05c9a909ce07b55a8a8f))


### Bug Fixes

* fixed links text ([#465](https://github.com/diplodoc-platform/components/issues/465)) ([b77508f](https://github.com/diplodoc-platform/components/commit/b77508f5a3bd5b90e26ac96565b9895ab749c8ce))

## [4.36.1](https://github.com/diplodoc-platform/components/compare/v4.36.0...v4.36.1) (2025-09-25)


### Bug Fixes

* fixed mobile language switching ([#462](https://github.com/diplodoc-platform/components/issues/462)) ([8b23c8b](https://github.com/diplodoc-platform/components/commit/8b23c8b307bd4a30fadd4b5d712a3b1fa8f94102))

## [4.36.0](https://github.com/diplodoc-platform/components/compare/v4.35.0...v4.36.0) (2025-09-22)


### Features

* added errorTitle to ErrorPage ([#460](https://github.com/diplodoc-platform/components/issues/460)) ([5aea0e6](https://github.com/diplodoc-platform/components/commit/5aea0e61cdd196d2e7448f648ec86b011bb1b129))

## [4.35.0](https://github.com/diplodoc-platform/components/compare/v4.34.2...v4.35.0) (2025-09-18)


### Features

* added availableLangs ([#454](https://github.com/diplodoc-platform/components/issues/454)) ([3f3dbb9](https://github.com/diplodoc-platform/components/commit/3f3dbb9929c68e76f3c47898a7399e263914c132))

## [4.34.2](https://github.com/diplodoc-platform/components/compare/v4.34.1...v4.34.2) (2025-09-04)


### Bug Fixes

* fixed setCurrentQuery ([#452](https://github.com/diplodoc-platform/components/issues/452)) ([a19abe8](https://github.com/diplodoc-platform/components/commit/a19abe810e34dfd021c3bc656ba3cb6b396ba151))

## [4.34.1](https://github.com/diplodoc-platform/components/compare/v4.34.0...v4.34.1) (2025-08-29)


### Bug Fixes

* fixed getLangPath ([#451](https://github.com/diplodoc-platform/components/issues/451)) ([77314ee](https://github.com/diplodoc-platform/components/commit/77314ee71dd29d36500ba864a62f31e3b055fd54))

## [4.34.0](https://github.com/diplodoc-platform/components/compare/v4.33.1...v4.34.0) (2025-08-14)


### Features

* add export hook useHeadingIntersectionObserver ([#447](https://github.com/diplodoc-platform/components/issues/447)) ([3a80d75](https://github.com/diplodoc-platform/components/commit/3a80d75830a9fb2e12120d917e6536efdf8d6314))


### Bug Fixes

* update version actions, node 22 ([50ebedc](https://github.com/diplodoc-platform/components/commit/50ebedcff1ada3ecdd4fc8ea45a7720904f24852))

## [4.33.1](https://github.com/diplodoc-platform/components/compare/v4.33.0...v4.33.1) (2025-08-05)


### Bug Fixes

* **Toc:** return href and data-router-shallow for link ([#443](https://github.com/diplodoc-platform/components/issues/443)) ([617d9bb](https://github.com/diplodoc-platform/components/commit/617d9bb6a3cf706e1e59c5f4fd556d1e5e49cabc))

## [4.33.0](https://github.com/diplodoc-platform/components/compare/v4.32.0...v4.33.0) (2025-08-04)


### Features

* added tests for feedback ([#439](https://github.com/diplodoc-platform/components/issues/439)) ([5636121](https://github.com/diplodoc-platform/components/commit/5636121fba2b5690052ea4940f1f8098f67a5d18))

## [4.32.0](https://github.com/diplodoc-platform/components/compare/v4.31.1...v4.32.0) (2025-08-04)


### Features

* **Toc:** improve Toc component with extraHeader support ([#438](https://github.com/diplodoc-platform/components/issues/438)) ([1bc0ebe](https://github.com/diplodoc-platform/components/commit/1bc0ebe32c9cc1a36cf40b61c8ac9c926fe79558))

## [4.31.1](https://github.com/diplodoc-platform/components/compare/v4.31.0...v4.31.1) (2025-07-17)


### Bug Fixes

* color in dark theme sticky-header table + inline code ([#434](https://github.com/diplodoc-platform/components/issues/434)) ([2c44b32](https://github.com/diplodoc-platform/components/commit/2c44b3215a52c33ee4c60270d59baf37d5c9bb2a))

## [4.31.0](https://github.com/diplodoc-platform/components/compare/v4.30.0...v4.31.0) (2025-07-16)


### Features

* added lang links in error page ([#432](https://github.com/diplodoc-platform/components/issues/432)) ([ad591b2](https://github.com/diplodoc-platform/components/commit/ad591b2f24f1988c0316a8371659945510645e38))

## [4.30.0](https://github.com/diplodoc-platform/components/compare/v4.29.0...v4.30.0) (2025-07-10)


### Features

* added the ability to remove the header in the TOC through inter… ([#431](https://github.com/diplodoc-platform/components/issues/431)) ([df700ef](https://github.com/diplodoc-platform/components/commit/df700ef61afcb897d445f829411ec401d672caf3))

## [4.29.0](https://github.com/diplodoc-platform/components/compare/v4.28.5...v4.29.0) (2025-06-25)


### Features

* **render:** Add hooks for body renderer ([#429](https://github.com/diplodoc-platform/components/issues/429)) ([27ab321](https://github.com/diplodoc-platform/components/commit/27ab321c7acd21a1d52e3084b5cdaf081b211114))

## [4.28.5](https://github.com/diplodoc-platform/components/compare/v4.28.4...v4.28.5) (2025-06-15)


### Bug Fixes

* ensure consistent URL matching by removing leading slashes ([#427](https://github.com/diplodoc-platform/components/issues/427)) ([a6e9b72](https://github.com/diplodoc-platform/components/commit/a6e9b721e63dc86c7ce7fd29db4381aa1d660264))

## [4.28.4](https://github.com/diplodoc-platform/components/compare/v4.28.3...v4.28.4) (2025-06-14)


### Bug Fixes

* extend search provider type ([#425](https://github.com/diplodoc-platform/components/issues/425)) ([1fc7971](https://github.com/diplodoc-platform/components/commit/1fc797119e9f2efc8b407522ae06a8c4d8ebe25c))

## [4.28.3](https://github.com/diplodoc-platform/components/compare/v4.28.2...v4.28.3) (2025-06-11)


### Bug Fixes

* provider link method context loss ([#423](https://github.com/diplodoc-platform/components/issues/423)) ([e988c7e](https://github.com/diplodoc-platform/components/commit/e988c7eb052b85584f4972ef14792ec518245e44))

## [4.28.2](https://github.com/diplodoc-platform/components/compare/v4.28.1...v4.28.2) (2025-05-26)


### Bug Fixes

* add useInterface export ([27910b0](https://github.com/diplodoc-platform/components/commit/27910b0e25fe1469b13eeb40b7903e7c39f4814d))

## [4.28.1](https://github.com/diplodoc-platform/components/compare/v4.28.0...v4.28.1) (2025-05-23)


### Bug Fixes

* add yfm interface props ([066ec9c](https://github.com/diplodoc-platform/components/commit/066ec9c170f54e159f0d84417af01f5d1faf278f))

## [4.28.0](https://github.com/diplodoc-platform/components/compare/v4.27.1...v4.28.0) (2025-05-15)


### Features

* add storybook implementaion for MiniToc component ([99e2b04](https://github.com/diplodoc-platform/components/commit/99e2b04fabae47b93a3a3ed22dce1177b7cd83b2))


### Bug Fixes

* toc playable in page ([#405](https://github.com/diplodoc-platform/components/issues/405)) ([e02dce0](https://github.com/diplodoc-platform/components/commit/e02dce07978661d4d7f0358f9ea8a2f1db59fc95))

## [4.27.1](https://github.com/diplodoc-platform/components/compare/v4.27.0...v4.27.1) (2025-05-07)


### Bug Fixes

* Fix TocData type ([6ed9552](https://github.com/diplodoc-platform/components/commit/6ed95529cbdbe7459536716220d34ccd4e51cda5))

## [4.27.0](https://github.com/diplodoc-platform/components/compare/v4.26.2...v4.27.0) (2025-05-07)


### Features

* add workflow for github pages ([#403](https://github.com/diplodoc-platform/components/issues/403)) ([b8769d9](https://github.com/diplodoc-platform/components/commit/b8769d9bb13533984ebee24dc1e9b32d54194231))
* update package.json ([1741ee1](https://github.com/diplodoc-platform/components/commit/1741ee1e69f521b16685cf15d8739c57262e93c7))
* update package.json ([1b1ac58](https://github.com/diplodoc-platform/components/commit/1b1ac58129d29bc9d58d1655faab5bf128e4e4d6))
* update update-screenshots.yml ([d62e1af](https://github.com/diplodoc-platform/components/commit/d62e1af30b36284cc4e90fff08a09effcf527aef))


### Bug Fixes

* remove required permissions from update screenshots command ([#406](https://github.com/diplodoc-platform/components/issues/406)) ([9a78076](https://github.com/diplodoc-platform/components/commit/9a7807639b8a5aa6be872813ac798644e4bbf777))
* source to . in docker ([#407](https://github.com/diplodoc-platform/components/issues/407)) ([80af9ca](https://github.com/diplodoc-platform/components/commit/80af9ca39aaf13e00182c4b2dec4ede5f6f4e157))
* Update PageData type ([4bbc1a0](https://github.com/diplodoc-platform/components/commit/4bbc1a072a66f6afeb8386b3a48c7f4a14a2c06a))

## [4.26.2](https://github.com/diplodoc-platform/components/compare/v4.26.1...v4.26.2) (2025-04-21)


### Bug Fixes

* use `getElementById` instead of `querySelector` ([1f07bc9](https://github.com/diplodoc-platform/components/commit/1f07bc90b1b37c1f10bb33aa95f1e23953d43df8))

## [4.26.1](https://github.com/diplodoc-platform/components/compare/v4.26.0...v4.26.1) (2025-04-21)


### Bug Fixes

* extract id selector properly ([7f4c56f](https://github.com/diplodoc-platform/components/commit/7f4c56f450d2bd5808bc4f324ab9aecb35ff2592))

## [4.26.0](https://github.com/diplodoc-platform/components/compare/v4.25.0...v4.26.0) (2025-04-21)


### Features

* implement new MiniToc component ([9160d82](https://github.com/diplodoc-platform/components/commit/9160d828b9159d7fb0986445a0e25d70a4a0ab99))

## [4.25.0](https://github.com/diplodoc-platform/components/compare/v4.24.0...v4.25.0) (2025-04-11)


### Features

* re-export _namedContext ([#393](https://github.com/diplodoc-platform/components/issues/393)) ([519344b](https://github.com/diplodoc-platform/components/commit/519344b741dd30f0873ece7c1cedb5e8fa8611ef))


### Bug Fixes

* command for updating screenshots ([#392](https://github.com/diplodoc-platform/components/issues/392)) ([67120b7](https://github.com/diplodoc-platform/components/commit/67120b7eef90d0f593ca978a07ff3f9d896b0608))
* share button and sticky mini-toc ([#387](https://github.com/diplodoc-platform/components/issues/387)) DOCSTOOLS-4045 ([7e6a23a](https://github.com/diplodoc-platform/components/commit/7e6a23ac07aa384c339fa68ff89cf551e8c4ecd0))
* sticky toc on desktop and share button styles DOCSTOOLS-4045 ([#390](https://github.com/diplodoc-platform/components/issues/390)) ([78b0792](https://github.com/diplodoc-platform/components/commit/78b07920a314c3a2cd43b97e433cc384103a59e2))

## [4.24.0](https://github.com/diplodoc-platform/components/compare/v4.23.2...v4.24.0) (2025-03-06)


### Features

* add VersionsSelect component ([#383](https://github.com/diplodoc-platform/components/issues/383)) ([a4f3c7a](https://github.com/diplodoc-platform/components/commit/a4f3c7a3a0ecca4d8ecbd326fc53404d64bb6698))


### Bug Fixes

* navigation button invisible when logo large ([#381](https://github.com/diplodoc-platform/components/issues/381)) ([5b48075](https://github.com/diplodoc-platform/components/commit/5b480752d72272fbb91873235b36b0e86b6a43c6))
* pass fullscreen for every layout ([#386](https://github.com/diplodoc-platform/components/issues/386)) ([829dbb2](https://github.com/diplodoc-platform/components/commit/829dbb2ee4efb18af5e7fc755f7494e309cab60d))
* sharebutton visible on desktop ([#377](https://github.com/diplodoc-platform/components/issues/377)) ([d93594a](https://github.com/diplodoc-platform/components/commit/d93594a7d862e4351007ed3d5873189916081b85))
* subnav and share button visible, restyle subnav title ([#385](https://github.com/diplodoc-platform/components/issues/385)) ([babc6d4](https://github.com/diplodoc-platform/components/commit/babc6d4eb301929b1070c23ac690a76005612085))

## [4.23.2](https://github.com/diplodoc-platform/components/compare/v4.23.1...v4.23.2) (2025-02-25)


### Bug Fixes

* static lang selector ([#378](https://github.com/diplodoc-platform/components/issues/378)) ([58908f3](https://github.com/diplodoc-platform/components/commit/58908f355e166e935e3d92c747659e2ab63f3332))

## [4.23.1](https://github.com/diplodoc-platform/components/compare/v4.23.0...v4.23.1) (2025-02-12)


### Dependency update

* Update react-like deps ([65cd948](https://github.com/diplodoc-platform/components/commit/65cd9486db93ebc1067f56b0a3bccc11e12ee128))

## [4.23.0](https://github.com/diplodoc-platform/components/compare/v4.22.0...v4.23.0) (2025-02-10)


### Features

* Add Meta component ([#365](https://github.com/diplodoc-platform/components/issues/365)) ([4e91ec1](https://github.com/diplodoc-platform/components/commit/4e91ec1760837e34f50c6193c3884e2ad396ce31))
* add onClick in TocNavPanel component ([bc6c5db](https://github.com/diplodoc-platform/components/commit/bc6c5db9db4b00ca1b0aa24d53bceef476452b41))
* add SocialSharingMeta component ([#363](https://github.com/diplodoc-platform/components/issues/363)) ([6fca7bd](https://github.com/diplodoc-platform/components/commit/6fca7bd2e69b9918da77c32fc35eda246029f0fc))


### Bug Fixes

* change bg-image for accordion in dark theme ([322bc75](https://github.com/diplodoc-platform/components/commit/322bc750339b86cd5ffdbc86ec143584f0dfc125))

## [4.22.0](https://github.com/diplodoc-platform/components/compare/v4.21.1...v4.22.0) (2025-01-21)


### Features

* Add DocMeta component ([#361](https://github.com/diplodoc-platform/components/issues/361)) ([fc99858](https://github.com/diplodoc-platform/components/commit/fc998581f5c26381cb972e0b80974386d8fcf95d))

## [4.21.1](https://github.com/diplodoc-platform/components/compare/v4.21.0...v4.21.1) (2025-01-17)


### Bug Fixes

* style mobile control for single element ([020b219](https://github.com/diplodoc-platform/components/commit/020b219709930c0b6b5458797889dbe26200c672))

## [4.21.0](https://github.com/diplodoc-platform/components/compare/v4.20.0...v4.21.0) (2025-01-17)


### Features

* add scripts for testing in docker container ([#352](https://github.com/diplodoc-platform/components/issues/352)) ([1a0671f](https://github.com/diplodoc-platform/components/commit/1a0671f1627e125a20035cbbb9c6bb9dbd56946c))


### Bug Fixes

* change command for playwright testing ([#357](https://github.com/diplodoc-platform/components/issues/357)) ([a40abb0](https://github.com/diplodoc-platform/components/commit/a40abb092212f001dc92cb5a65673e442aa2e8d0))
* hide main menu and controls when empty ([#359](https://github.com/diplodoc-platform/components/issues/359)) ([ff1e302](https://github.com/diplodoc-platform/components/commit/ff1e302c54eb59ba3eda822a083a1ac92a42f756))
* langControl padding ([#353](https://github.com/diplodoc-platform/components/issues/353)) ([b36723e](https://github.com/diplodoc-platform/components/commit/b36723ea38e8d3897641309bc7ad2638d0460480))

## [4.20.0](https://github.com/diplodoc-platform/components/compare/v4.19.0...v4.20.0) (2024-12-20)


### Features

* add onEditClick in Controls ([d306c50](https://github.com/diplodoc-platform/components/commit/d306c501d9d62a3f6d7887d7501c79657f485d42))
* add storybook implementation for feedback component ([d5e3578](https://github.com/diplodoc-platform/components/commit/d5e3578378f860964d2958f9566908a3868c3895)), closes [#345](https://github.com/diplodoc-platform/components/issues/345)

## [4.19.0](https://github.com/diplodoc-platform/components/compare/v4.18.1...v4.19.0) (2024-11-21)


### Features

* add Playwright package for screenshot testing ([#327](https://github.com/diplodoc-platform/components/issues/327)) ([61d9b97](https://github.com/diplodoc-platform/components/commit/61d9b97ca4b7643fecea24fd2fa62a226ee3032b))
* export Notification component & support it in LeadingPage ([#335](https://github.com/diplodoc-platform/components/issues/335)) ([cfd7034](https://github.com/diplodoc-platform/components/commit/cfd70342062b86fb1163c7f88e575b253d0d337e))

## [4.18.1](https://github.com/diplodoc-platform/components/compare/v4.18.0...v4.18.1) (2024-11-20)


### Bug Fixes

* remove styles from TocItem ([0571a92](https://github.com/diplodoc-platform/components/commit/0571a92a701e952219726ed8ecd27db70d06f0b0))

## [4.18.0](https://github.com/diplodoc-platform/components/compare/v4.17.1...v4.18.0) (2024-11-19)


### Features

* add deprecated option in toc item ([#330](https://github.com/diplodoc-platform/components/issues/330)) ([fcfbf92](https://github.com/diplodoc-platform/components/commit/fcfbf929c0a35abecbacc62eb7a0f0d632489d02))

## [4.17.1](https://github.com/diplodoc-platform/components/compare/v4.17.0...v4.17.1) (2024-11-12)


### Bug Fixes

* Extend Lang type by string representation ([47d7002](https://github.com/diplodoc-platform/components/commit/47d7002a878046447c12aacb3f13a8472d1b9853))
* Fix sass deprecation warnings ([35ca677](https://github.com/diplodoc-platform/components/commit/35ca67774a577965cdba874fb2bfdba50d591b4c))
* Update sass ([47f2164](https://github.com/diplodoc-platform/components/commit/47f2164b56bbb47bb5838abb48050f416da48e01))

## [4.17.0](https://github.com/diplodoc-platform/components/compare/v4.16.0...v4.17.0) (2024-11-06)


### Features

* support legacyToc prop in DocPages ([7aa9ebb](https://github.com/diplodoc-platform/components/commit/7aa9ebb20ca224d0d0acb34e772cce4d6401b2be))

## [4.16.0](https://github.com/diplodoc-platform/components/compare/v4.15.5...v4.16.0) (2024-11-06)


### Features

* **BREAKING!** enable mobile toc through legacyToc prop ([f40425d](https://github.com/diplodoc-platform/components/commit/f40425dd1d6eeaad5573013a05cb774ce74be182))

## [4.15.5](https://github.com/diplodoc-platform/components/compare/v4.15.4...v4.15.5) (2024-10-31)


### Bug Fixes

* ref on tocitem to scroll into view ([e5774ec](https://github.com/diplodoc-platform/components/commit/e5774ecb3d36ae3334ed90e8567d59f329226e13))
* toc collapse when section has href ([d452cd8](https://github.com/diplodoc-platform/components/commit/d452cd8ac9a8ad35398e7fed7e8c2e5117ef5dea))

## [4.15.4](https://github.com/diplodoc-platform/components/compare/v4.15.3...v4.15.4) (2024-10-16)


### Bug Fixes

* **BREAKING!** Fix MobileDropdown props ([6adb369](https://github.com/diplodoc-platform/components/commit/6adb3693f5501669149ee295a31d5c3127c397c2))
* Add classname to SeachSuggest close ([93fa25b](https://github.com/diplodoc-platform/components/commit/93fa25b7d9197dee712471771ca96915b8bcb5dd))
* Add contrast to SearchSuggest ([2e44e11](https://github.com/diplodoc-platform/components/commit/2e44e11e726ad9195d730b8f33275f9ac617ec63))

## [4.15.3](https://github.com/diplodoc-platform/components/compare/v4.15.2...v4.15.3) (2024-10-09)


### Bug Fixes

* remove required titles prop in Scrollspy ([#315](https://github.com/diplodoc-platform/components/issues/315)) ([fb64395](https://github.com/diplodoc-platform/components/commit/fb6439548bbb41262c33161e271dff6fa3ef81a0))

## [4.15.2](https://github.com/diplodoc-platform/components/compare/v4.15.1...v4.15.2) (2024-10-08)


### Bug Fixes

* mini-toc active item ([#313](https://github.com/diplodoc-platform/components/issues/313)) ([a144445](https://github.com/diplodoc-platform/components/commit/a144445ed2bf2978411d9bf9639ddff75fdb52a1))

## [4.15.1](https://github.com/diplodoc-platform/components/compare/v4.15.0...v4.15.1) (2024-10-04)


### Bug Fixes

* do not add visible class when minitoc hidden ([#311](https://github.com/diplodoc-platform/components/issues/311)) ([8517bc6](https://github.com/diplodoc-platform/components/commit/8517bc6a2377687e670c92c46dc1ba1e0e765396))

## [4.15.0](https://github.com/diplodoc-platform/components/compare/v4.14.2...v4.15.0) (2024-10-03)


### Features

* Add SearchSuggest close behavior ([bbfffb0](https://github.com/diplodoc-platform/components/commit/bbfffb0270e465078220eb1d8529e008b631155e))


### Bug Fixes

* add gravity to peerDeps ([cd6b5b2](https://github.com/diplodoc-platform/components/commit/cd6b5b23233820bcda1011cd2fea56e3bf6b7b01))
* content margin when notification showed ([688ddbb](https://github.com/diplodoc-platform/components/commit/688ddbb32c65d33fefdeb754d989bf678c6c8baf))
* Disable Suggest input clear button ([275cf83](https://github.com/diplodoc-platform/components/commit/275cf83dca883633b26e67d2fb8ac197fcf04006))
* Fix linter on demo ([35b487a](https://github.com/diplodoc-platform/components/commit/35b487ac50d6e34693171560d3def41d3b7f2771))
* Fix SearchSuggest autoscaling ([ab51dc4](https://github.com/diplodoc-platform/components/commit/ab51dc4816049b0249fe2c818dc4da80ebc990ac))

## [4.14.2](https://github.com/diplodoc-platform/components/compare/v4.14.1...v4.14.2) (2024-10-01)


### Bug Fixes

* default size for feedback controls ([a2bcfac](https://github.com/diplodoc-platform/components/commit/a2bcfac5034479f6b6f6dfa853fce3211d8692cf))
* remove overflow: hidden for toc on desktop ([c8fd07c](https://github.com/diplodoc-platform/components/commit/c8fd07c188639b8cf0749bb63b55d962b6e713c4))

## [4.14.1](https://github.com/diplodoc-platform/components/compare/v4.14.0...v4.14.1) (2024-09-30)


### Bug Fixes

* hide scroll on body when toc opened only for mobile ([#305](https://github.com/diplodoc-platform/components/issues/305)) ([c3d12ae](https://github.com/diplodoc-platform/components/commit/c3d12ae5b12b51f845d10bb70fbe0e597c325a09))

## [4.14.0](https://github.com/diplodoc-platform/components/compare/v4.13.1...v4.14.0) (2024-09-25)


### Features

* add left padding to toc items ([#303](https://github.com/diplodoc-platform/components/issues/303)) ([b74c4f3](https://github.com/diplodoc-platform/components/commit/b74c4f34dc7f7d324679f3f76a3943f799d606e3))

## [4.13.1](https://github.com/diplodoc-platform/components/compare/v4.13.0...v4.13.1) (2024-09-24)


### Bug Fixes

* Add translation for 14 langs for new mobile ui ([#301](https://github.com/diplodoc-platform/components/issues/301)) ([abfd9ca](https://github.com/diplodoc-platform/components/commit/abfd9ca40dd882345f753a7aae1c9705dfefd999))

## [4.13.0](https://github.com/diplodoc-platform/components/compare/v4.12.5...v4.13.0) (2024-09-23)


### Features

* Change new navigation props for public client ([4230653](https://github.com/diplodoc-platform/components/commit/423065333a551b29e62d048189eb5bfb28811daf))


### Bug Fixes

* Fix corner case behaviour of MiniToc and Toc  ([#300](https://github.com/diplodoc-platform/components/issues/300)) ([765b38e](https://github.com/diplodoc-platform/components/commit/765b38e2b8fdf6a0e0977b63389bc8fcabd20013))
* Fix scss warnings ([b2f085d](https://github.com/diplodoc-platform/components/commit/b2f085de975ecfeda51d3e507e9d8a7908d3c9fa))
* Fix SearchSuggest for integration ([4a405b5](https://github.com/diplodoc-platform/components/commit/4a405b562799f64807d7745d4c1dbfefcf000772))
* overflowed-MiniToc height and OverflowScroller elements with open search ([#299](https://github.com/diplodoc-platform/components/issues/299)) ([2598974](https://github.com/diplodoc-platform/components/commit/2598974cb6f47b0c0dbc717a9826838b3ebf0696))

## [4.12.5](https://github.com/diplodoc-platform/components/compare/v4.12.4...v4.12.5) (2024-09-20)


### Bug Fixes

* bug with mobile mini-toc closing  ([#296](https://github.com/diplodoc-platform/components/issues/296)) ([f9e141c](https://github.com/diplodoc-platform/components/commit/f9e141c25bab698aa732995a04a99ef89aac4147))

## [4.12.4](https://github.com/diplodoc-platform/components/compare/v4.12.3...v4.12.4) (2024-09-20)


### Bug Fixes

* mobile dropdowns behaviour ([#293](https://github.com/diplodoc-platform/components/issues/293)) ([6e592c7](https://github.com/diplodoc-platform/components/commit/6e592c70c78edf00f86097a805fc6fa90c2e2806))

## [4.12.3](https://github.com/diplodoc-platform/components/compare/v4.12.2...v4.12.3) (2024-09-19)


### Bug Fixes

* url in shareButton for mobile ([#291](https://github.com/diplodoc-platform/components/issues/291)) ([f21647d](https://github.com/diplodoc-platform/components/commit/f21647d0d5ff7f286c548d4da34ffd09b3fc16c9))

## [4.12.2](https://github.com/diplodoc-platform/components/compare/v4.12.1...v4.12.2) (2024-09-19)


### Bug Fixes

* make mobileControlsData optional  ([#289](https://github.com/diplodoc-platform/components/issues/289)) ([b95d2ab](https://github.com/diplodoc-platform/components/commit/b95d2ab1fcf9f6768bf4a4f1bf1f5734fe33c856))

## [4.12.1](https://github.com/diplodoc-platform/components/compare/v4.12.0...v4.12.1) (2024-09-18)


### Bug Fixes

* subnavigation items position and mobile menu for rtl ([#287](https://github.com/diplodoc-platform/components/issues/287)) ([20e6535](https://github.com/diplodoc-platform/components/commit/20e65359b862d65ef9de01c556f038ff2db185f2))

## [4.12.0](https://github.com/diplodoc-platform/components/compare/v4.11.2...v4.12.0) (2024-09-17)


### Features

* update mobile-ui ([#282](https://github.com/diplodoc-platform/components/issues/282)) ([2e3f0d0](https://github.com/diplodoc-platform/components/commit/2e3f0d0a4982b5413c12e763ae8b012f00a6b81e))

## [4.11.2](https://github.com/diplodoc-platform/components/compare/v4.11.1...v4.11.2) (2024-08-30)


### Bug Fixes

* settings a11y - delete unnecessary aria-expanded ([#281](https://github.com/diplodoc-platform/components/issues/281)) ([d74fbd4](https://github.com/diplodoc-platform/components/commit/d74fbd4f899251afcae000b9fca31aec105a1470))

## [4.11.1](https://github.com/diplodoc-platform/components/compare/v4.11.0...v4.11.1) (2024-08-21)


### Bug Fixes

* toc links aria-expanded ([#280](https://github.com/diplodoc-platform/components/issues/280)) ([e1503d9](https://github.com/diplodoc-platform/components/commit/e1503d9a5e2604ad2af542d23ef182b84a34e1a9))
* wrap component in ContentWrapper to avoid double main tag & show mini toc description ([#278](https://github.com/diplodoc-platform/components/issues/278)) ([ba90684](https://github.com/diplodoc-platform/components/commit/ba906849732658920e4c63937eda0f204ea07992))

## [4.11.0](https://github.com/diplodoc-platform/components/compare/v4.10.0...v4.11.0) (2024-08-12)


### Features

* add aria-current for active link in TocItem ([#273](https://github.com/diplodoc-platform/components/issues/273)) ([b837c6a](https://github.com/diplodoc-platform/components/commit/b837c6aef3d916e7e8d5c1801a07d7b3cca3ad3d))
* add aria-expanded for controls in header ([#271](https://github.com/diplodoc-platform/components/issues/271)) ([4d9c8be](https://github.com/diplodoc-platform/components/commit/4d9c8be6c21551d4e72f5bea543a2d71b1dab4b2))
* add aria-label in TocItem ([#275](https://github.com/diplodoc-platform/components/issues/275)) ([249c70d](https://github.com/diplodoc-platform/components/commit/249c70d9f2de2b9a24dc3acaf666d7a340190cb3))
* Add suggest component ([452a8b9](https://github.com/diplodoc-platform/components/commit/452a8b99d08b2bf74a18d925328e318b9298955a))


### Bug Fixes

* Fix storybook lint ([3066eb9](https://github.com/diplodoc-platform/components/commit/3066eb956253cbe302c387014db5a96c47ca132f))

## [4.10.0](https://github.com/diplodoc-platform/components/compare/v4.9.3...v4.10.0) (2024-07-29)


### Features

* add consent popup notification type ([#258](https://github.com/diplodoc-platform/components/issues/258)) ([b538eaa](https://github.com/diplodoc-platform/components/commit/b538eaabf66082608cbc8f3bf8899f84b17ef65e))
* add nav for Toc component ([#269](https://github.com/diplodoc-platform/components/issues/269)) ([6f51f9c](https://github.com/diplodoc-platform/components/commit/6f51f9c612af74dc6168e07d1f35d5ebb80dd905))
* change MiniToc position in DOM & a11y improvements ([#248](https://github.com/diplodoc-platform/components/issues/248)) ([3580bcb](https://github.com/diplodoc-platform/components/commit/3580bcbd3a92a917c152892a3e3575b9fbb69c4e))

## [4.9.3](https://github.com/diplodoc-platform/components/compare/v4.9.2...v4.9.3) (2024-07-22)


### Bug Fixes

* trigger release ([947a8e9](https://github.com/diplodoc-platform/components/commit/947a8e91ba48bfd52edf6cc90b849047ad6a503b))

## [4.9.2](https://github.com/diplodoc-platform/components/compare/v4.9.1...v4.9.2) (2024-07-19)


### Bug Fixes

* window causes errors in SSR ([#256](https://github.com/diplodoc-platform/components/issues/256)) ([d8339cd](https://github.com/diplodoc-platform/components/commit/d8339cd5f8f4270aaea8ce340d175453ff320691))

## [4.9.1](https://github.com/diplodoc-platform/components/compare/v4.9.0...v4.9.1) (2024-07-19)


### Bug Fixes

* add SubNavigatino export in index.ts ([#254](https://github.com/diplodoc-platform/components/issues/254)) ([b526356](https://github.com/diplodoc-platform/components/commit/b526356b7f1f5cccaa12a233a9111bf80fac9f40))

## [4.9.0](https://github.com/diplodoc-platform/components/compare/v4.8.1...v4.9.0) (2024-07-19)


### Features

* add label ([68a0a16](https://github.com/diplodoc-platform/components/commit/68a0a164664dd46ecb86d81df091292c17b03023))


### Bug Fixes

* linter fix ([7707c0e](https://github.com/diplodoc-platform/components/commit/7707c0e8847d077f90f3774820cc07dedac40a6b))
* rename parametr ([4fc2e41](https://github.com/diplodoc-platform/components/commit/4fc2e4158104000a15aef23907a053112e42aaa7))

## [4.8.1](https://github.com/diplodoc-platform/components/compare/v4.8.0...v4.8.1) (2024-07-19)


### Bug Fixes

* rename subnavigation.scss to SubNavigation.scss ([#250](https://github.com/diplodoc-platform/components/issues/250)) ([e3732a6](https://github.com/diplodoc-platform/components/commit/e3732a6b88c1326ab7c5eb8136f6e71799c3cb64))
* replace trimEnd to trim ([#251](https://github.com/diplodoc-platform/components/issues/251)) ([b6ef27c](https://github.com/diplodoc-platform/components/commit/b6ef27c802e05d5e4ad6cd5cde6ad37076510402))

## [4.8.0](https://github.com/diplodoc-platform/components/compare/v4.7.0...v4.8.0) (2024-07-17)


### Features

* add aria attributes, nav & h2 tag for MiniToc ([#244](https://github.com/diplodoc-platform/components/issues/244)) ([16ce81c](https://github.com/diplodoc-platform/components/commit/16ce81cff492f9333057de2dd66bbe3005cdf503))
* new SubNavigation component and new MiniToc for mobile ([#249](https://github.com/diplodoc-platform/components/issues/249)) ([6a1e69d](https://github.com/diplodoc-platform/components/commit/6a1e69d0c4cb1ad6c56d31cf7bde724261a8551f))

## [4.7.0](https://github.com/diplodoc-platform/components/compare/v4.6.0...v4.7.0) (2024-06-25)


### Features

* add notification on DocPage ([#241](https://github.com/diplodoc-platform/components/issues/241)) ([be82cee](https://github.com/diplodoc-platform/components/commit/be82cee41735eec34b2c16156464e391647779cc))

## [4.6.0](https://github.com/diplodoc-platform/components/compare/v4.5.0...v4.6.0) (2024-06-13)


### Features

* add google tag manager component ([#238](https://github.com/diplodoc-platform/components/issues/238)) ([c3b68b7](https://github.com/diplodoc-platform/components/commit/c3b68b77fd6a49af286b41bf81e97b532a6e1d76))


### Bug Fixes

* correct style load for lang control at static mode ([#237](https://github.com/diplodoc-platform/components/issues/237)) ([158bc6b](https://github.com/diplodoc-platform/components/commit/158bc6bc60c0e0cb8925a95bb5171c74fa08d28f))

## [4.5.0](https://github.com/diplodoc-platform/components/compare/v4.4.0...v4.5.0) (2024-04-05)


### Features

* add tr-TR, kk-KZ, uz-UZ, bg-BG, zh-TW, zh-CN, pt-PT, et-EE, el-GR ([912f7ca](https://github.com/diplodoc-platform/components/commit/912f7ca312c14477c243ec686417cdbd1869305f))

## [4.4.0](https://github.com/diplodoc-platform/components/compare/v4.3.0...v4.4.0) (2024-04-03)


### Features

* add lang html extention ([27a3dd0](https://github.com/diplodoc-platform/components/commit/27a3dd05c072690ec21f947292cedfe2784dc0ea))


### Bug Fixes

* Fix toc navigation items sequence ([689111d](https://github.com/diplodoc-platform/components/commit/689111dfa52598a59e4c737ff6e057fec30cd6bc))

## [4.3.0](https://github.com/diplodoc-platform/components/compare/v4.2.0...v4.3.0) (2024-03-31)


### Features

* add getLangPath comment algorithm description ([84d68d4](https://github.com/diplodoc-platform/components/commit/84d68d4311bd0f57e2e303c193ec156d9e14c1b7))
* hide lang control if no langs ([#228](https://github.com/diplodoc-platform/components/issues/228)) ([43b0be5](https://github.com/diplodoc-platform/components/commit/43b0be5207f9936d55f5d2da35ca886e7f4dd056))
* use base uri path ([4c00bae](https://github.com/diplodoc-platform/components/commit/4c00baeac9d00ecf86502dba5974e99ee6f3143f))
* use base uri path ([0390e0a](https://github.com/diplodoc-platform/components/commit/0390e0a33399e1447f6940ad6e6cae7fc137bbd5))


### Bug Fixes

* **Toc:** align items ([#226](https://github.com/diplodoc-platform/components/issues/226)) ([f16bb2f](https://github.com/diplodoc-platform/components/commit/f16bb2fef2982a7dd64f41e15629e2a16a032e09))
* use blocks key to define page type ([#229](https://github.com/diplodoc-platform/components/issues/229)) ([fe016ef](https://github.com/diplodoc-platform/components/commit/fe016ef82f38ce445d9a7dc2854a69dabb90d57a))

## [4.2.0](https://github.com/diplodoc-platform/components/compare/v4.1.0...v4.2.0) (2024-03-25)


### Features

* add page-constructor page type ([#220](https://github.com/diplodoc-platform/components/issues/220)) ([cbf6b79](https://github.com/diplodoc-platform/components/commit/cbf6b79b52cd493dc8ecab06ef2b0ba081e8009f))
* **toc:** Add toc label ([60914c2](https://github.com/diplodoc-platform/components/commit/60914c25a750d8611c0077629d3e2f1aa199f607))


### Bug Fixes

* add offset for wrapper ([db017da](https://github.com/diplodoc-platform/components/commit/db017da2850d1855ebd1023bd137d6d518c6a14f))

## [4.1.0](https://github.com/diplodoc-platform/components/compare/v4.0.0...v4.1.0) (2024-03-18)


### Features

* stop using emoji icons for language ([#218](https://github.com/diplodoc-platform/components/issues/218)) ([85c53e9](https://github.com/diplodoc-platform/components/commit/85c53e93d0adf21f82badaa106553db6095b8dcb))

## [4.0.0](https://github.com/diplodoc-platform/components/compare/v3.9.1...v4.0.0) (2024-02-29)

### ⚠ BREAKING CHANGES

- uikit update ([#207](https://github.com/diplodoc-platform/components/issues/207)) ([347e933](https://github.com/diplodoc-platform/components/commit/347e933362c6553795b0fdea082e9aeb786b6a9c))
- **deps:** update gravity-ui v6 ([#205](https://github.com/diplodoc-platform/components/issues/205)) ([84a22c8](https://github.com/diplodoc-platform/components/commit/84a22c8812ec1b37615f2c19f5c2db2ef039b4d2))

[Full changelog](./versions/v4/CHANGELOG.md)

### Bug Fixes

- ar translation ([#208](https://github.com/diplodoc-platform/components/issues/208)) ([1368d36](https://github.com/diplodoc-platform/components/commit/1368d3632e8e83072d89b4a9163b4b10c7a39449))
- Fix loading state ([#209](https://github.com/diplodoc-platform/components/issues/209)) ([40ed545](https://github.com/diplodoc-platform/components/commit/40ed54528ca6fb42a39c6eea91804a6b8334995d))

## [3.9.1](https://github.com/diplodoc-platform/components/compare/v3.9.0...v3.9.1) (2024-02-15)

### Bug Fixes

- prevent fb popup alt axis overflow ([#203](https://github.com/diplodoc-platform/components/issues/203)) ([a6f4af2](https://github.com/diplodoc-platform/components/commit/a6f4af20e4a4102f7b20641ac86632775087e55d))

## [3.9.0](https://github.com/diplodoc-platform/components/compare/v3.8.0...v3.9.0) (2024-02-01)

### Features

- support he-IL, es-ES, fr-FR, cs-CZ, ar-SA langs ([#201](https://github.com/diplodoc-platform/components/issues/201)) ([1f8e259](https://github.com/diplodoc-platform/components/commit/1f8e25941711cbe1d5c2eef4da788f0b4b8c1ec4))

### Bug Fixes

- **rtl:** search & doc pages ([0416163](https://github.com/diplodoc-platform/components/commit/04161630840b0280b542f1fa70c9a4040d019090))
- **rtl:** toggle arrow & vertical controls ([3148685](https://github.com/diplodoc-platform/components/commit/314868508dd8f59a5afc11be8aadd7d2f5650d1f))

## [3.8.0](https://github.com/diplodoc-platform/components/compare/v3.7.0...v3.8.0) (2024-01-17)

### Features

- **DocPage:** Add updatedAt meta ([#198](https://github.com/diplodoc-platform/components/issues/198)) ([ee421ab](https://github.com/diplodoc-platform/components/commit/ee421abf8964498466913dd8f211c23fc071e500))

## [3.7.0](https://github.com/diplodoc-platform/components/compare/v3.6.0...v3.7.0) (2023-12-22)

### Features

- RTL support ([#195](https://github.com/diplodoc-platform/components/issues/195)) ([e5e81b7](https://github.com/diplodoc-platform/components/commit/e5e81b745b1afbeead127542b60460438c1fa37f))

## [3.6.0](https://github.com/diplodoc-platform/components/compare/v3.5.1...v3.6.0) (2023-12-20)

### Features

- **Settings:** Add settings mobile view ([739c30b](https://github.com/diplodoc-platform/components/commit/739c30b2398c71e8d4232926482d7dbbfbcddb11))

## [3.5.1](https://github.com/diplodoc-platform/components/compare/v3.5.0...v3.5.1) (2023-12-11)

### Bug Fixes

- Update uikit ([50d9ac9](https://github.com/diplodoc-platform/components/commit/50d9ac9f264a53fd376055ae5c89c9cffff9b7e0))

## [3.5.0](https://github.com/diplodoc-platform/components/compare/v3.4.0...v3.5.0) (2023-11-21)

### Features

- **Controls:** Add optional isWideView prop ([94c9198](https://github.com/diplodoc-platform/components/commit/94c91982292bf20b5ae4cdb2acf590a21320ac2b))

### Bug Fixes

- Fix build size ([4dcbdb3](https://github.com/diplodoc-platform/components/commit/4dcbdb39184ab72fb3d274b284b4574120f3bcc1))
- Remove YSText from font-family ([cd14b69](https://github.com/diplodoc-platform/components/commit/cd14b6984291da96eb23e593482d83ee094b8ef4))
- Small fixes for mobile view ([95498e7](https://github.com/diplodoc-platform/components/commit/95498e7a3f6de907cd83a19843224e0e00ee1bf8))

## [3.4.0](https://github.com/diplodoc-platform/components/compare/v3.3.1...v3.4.0) (2023-11-08)

### Features

- add labels for toc and mini toc ([#187](https://github.com/diplodoc-platform/components/issues/187)) ([70a30a2](https://github.com/diplodoc-platform/components/commit/70a30a2fa735a75b89d3b1331201829857a1c18c))

## [3.3.1](https://github.com/diplodoc-platform/components/compare/v3.3.0...v3.3.1) (2023-10-30)

### Bug Fixes

- **infra:** engines, overrides react/react-dom ([f2144e2](https://github.com/diplodoc-platform/components/commit/f2144e22a022efbbc6caa09b32be1892d664a068))
- **storybook/infra:** override react ([842a9f7](https://github.com/diplodoc-platform/components/commit/842a9f752b95bf89f31b6f78d1307b4de7b8f932))

## [3.3.0](https://github.com/diplodoc-platform/components/compare/v3.2.0...v3.3.0) (2023-10-27)

### Features

- adding id prop for HTML component ([#183](https://github.com/diplodoc-platform/components/issues/183)) ([d8770f7](https://github.com/diplodoc-platform/components/commit/d8770f7c9786c487066b26475194574d3fd01c5f))

## [3.2.0](https://github.com/diplodoc-platform/components/compare/v3.1.0...v3.2.0) (2023-10-13)

### Features

- allow scroll spy item href to start not with # ([b6ad6ff](https://github.com/diplodoc-platform/components/commit/b6ad6ff609305197a8579e8593c95e27249bd597))
- **DocPage:** added new prop for minitoc onclick handler ([ee0b1dc](https://github.com/diplodoc-platform/components/commit/ee0b1dcb611cea52753be8db35f616535717eede))

### Bug Fixes

- **TocItem:** Fix missing styles in TocItem ([9921c6d](https://github.com/diplodoc-platform/components/commit/9921c6d922180ac4c1225901f5b6451031637d3c))
- udpate link item border style ([b73688c](https://github.com/diplodoc-platform/components/commit/b73688cf85753f1bec7a11142f4854feeec4f571))

## [3.1.0](https://github.com/diplodoc-platform/components/compare/v3.0.5...v3.1.0) (2023-10-11)

### Features

- new focus type ([#172](https://github.com/diplodoc-platform/components/issues/172)) ([c99bc32](https://github.com/diplodoc-platform/components/commit/c99bc3246efbd197e9525555cccff1b648d6e709))

## [3.0.5](https://github.com/diplodoc-platform/components/compare/v3.0.4...v3.0.5) (2023-09-29)

### Bug Fixes

- add pointer style for toc item ([#164](https://github.com/diplodoc-platform/components/issues/164)) ([7158242](https://github.com/diplodoc-platform/components/commit/715824229b21c5e1699af2749ee65e5224b6d7ed))

## [3.0.4](https://github.com/diplodoc-platform/components/compare/v3.0.3...v3.0.4) (2023-09-29)

### Bug Fixes

- not render navigation with empty toc ([877bc7b](https://github.com/diplodoc-platform/components/commit/877bc7b679c8054bda29c9586085cbbf53fb7bc8))
- permissions ([74e243f](https://github.com/diplodoc-platform/components/commit/74e243f93cff11b67227810e7c215d6bc0768db6))

## [3.0.3](https://github.com/yandex-cloud/docs-components/compare/v3.0.2...v3.0.3) (2023-09-20)

### Bug Fixes

- Fix Toc layout width ([afffc45](https://github.com/yandex-cloud/docs-components/commit/afffc458eb2d5b7624424064c6e307bbdf984447))

## [3.0.2](https://github.com/yandex-cloud/docs-components/compare/v3.0.0...v3.0.2) (2023-09-20)

### Bug Fixes

- Fix styles for uikit@5 ([48984d9](https://github.com/yandex-cloud/docs-components/commit/48984d983181938fa42b6203da88871cc0323283))

## [3.0.0](https://github.com/yandex-cloud/docs-components/compare/v2.8.3...v3.0.0) (2023-09-19)

### ⚠ BREAKING CHANGES

- Rename Vcs enum
- Removed public assets export
- Big v3 changes
- Remove direct dependency on @doc-tools/transform
- Rebuild project with esbuild
- Replace icons with equal from uikit
- **deps:** Migrate to uikit@5
- Update react and uikit deps

[Full changelog](./versions/v3/CHANGELOG.md)

### Features

- Add `configure` util ([0f10de2](https://github.com/yandex-cloud/docs-components/commit/0f10de24d943c9f50695e499577a7baf8bfb9c40))
- Add common theme ([60c284b](https://github.com/yandex-cloud/docs-components/commit/60c284b9622e51c95d1e04f47ccbc09e55feebaa))
- add label and expanded state for control buttons ([a6d7670](https://github.com/yandex-cloud/docs-components/commit/a6d7670863b8edd34a9ec757f6bf214d4f055a85))
- added focus styles for avatars and mini-toc ([d152de0](https://github.com/yandex-cloud/docs-components/commit/d152de0c325ea0596859436df7f2376a686cadac))
- added focus styles for search item ([fd47821](https://github.com/yandex-cloud/docs-components/commit/fd478214bbe9fcb27ebdfec07ce07d2aa3a8af2a))
- added focus styles for toc ([62e1f3d](https://github.com/yandex-cloud/docs-components/commit/62e1f3d9a695b2ca61801870557a8b89285cda00))
- Big v3 changes ([195566b](https://github.com/yandex-cloud/docs-components/commit/195566bc07f8e8538e66584917173826ce6b4add))
- **deps:** Migrate to uikit@5 ([a74f713](https://github.com/yandex-cloud/docs-components/commit/a74f713ac56e18d01051ebc09a9073ce77ea1cf0))
- fix typings, add labels for paginator buttons ([cba0226](https://github.com/yandex-cloud/docs-components/commit/cba02265130d2817f261d47dbc40698d6662ad26))
- language control ([754e9d7](https://github.com/yandex-cloud/docs-components/commit/754e9d758226d0a46fada0c74f58e2b5055dd2fe))
- more focus styles for the links ([6486f9e](https://github.com/yandex-cloud/docs-components/commit/6486f9eb4f4e830c051847ef00f8476bd3e1bf71))
- prev next page links with focus styles ([c2fcb44](https://github.com/yandex-cloud/docs-components/commit/c2fcb44981b06e60057df1ea6ca6ab808710064b))
- Rebuild project with esbuild ([bb22364](https://github.com/yandex-cloud/docs-components/commit/bb223641068d2785b7a0deb975d7c1e90e946e6a))
- Remove direct dependency on @doc-tools/transform ([2bad237](https://github.com/yandex-cloud/docs-components/commit/2bad2379fa0031444b5c928ad3e36d9d5cd17d58))
- Removed public assets export ([478cfa9](https://github.com/yandex-cloud/docs-components/commit/478cfa901306071273abf1b3225c3dfe2bd8552f))
- Rename Vcs enum ([101dbc8](https://github.com/yandex-cloud/docs-components/commit/101dbc83e999008e5e0afb9496d18352bc9edc4d))
- Replace icons with equal from uikit ([eaeca8a](https://github.com/yandex-cloud/docs-components/commit/eaeca8a4252cfa462be3a17fa0a8851c62e41c12))
- scrollspy sets aria-current=location ([153774a](https://github.com/yandex-cloud/docs-components/commit/153774a3dea9165972834623edfb02a3c66d3b83))
- settings and language controls with focus trap ([900a8ba](https://github.com/yandex-cloud/docs-components/commit/900a8ba0da32d2cb982fa2c00845be8a78801822))
- settings with focus trap ([a29c906](https://github.com/yandex-cloud/docs-components/commit/a29c9064d2a36e068424355980851cd4fe8eb89e))
- Update @doc-tools/transform ([c30ad4f](https://github.com/yandex-cloud/docs-components/commit/c30ad4f0a22c60318434b55bead668587c5d4999))
- Update react and uikit deps ([e7753b0](https://github.com/yandex-cloud/docs-components/commit/e7753b0df89c15182115fee0aabbe99505c7a19b))
- use button as toc item ([7787104](https://github.com/yandex-cloud/docs-components/commit/7787104c3408fe16de3869ffe609e60670fc69ea))
- use button for hidden avatars ([cbcb321](https://github.com/yandex-cloud/docs-components/commit/cbcb321156e7b36f07f81083f75d90982cebbfed))

### Bug Fixes

- avatar styles ([c29c7ce](https://github.com/yandex-cloud/docs-components/commit/c29c7ced6a849775b9456d822cc0da21dcfd7df5))
- **Breadcrumbs:** Fix link styles ([d588cf7](https://github.com/yandex-cloud/docs-components/commit/d588cf770f45df5f97e39cab99ef94a7f4095bc7))
- correct import ([03c5fba](https://github.com/yandex-cloud/docs-components/commit/03c5fba8d12a9ca172ca5f5d8c35a99bb45133af))
- Fix contributors popup paddings ([005f08b](https://github.com/yandex-cloud/docs-components/commit/005f08b06221bf6fa19e4d020a6de8a45b2972b2))
- Fix i18n build for old webpack ([88a2660](https://github.com/yandex-cloud/docs-components/commit/88a2660a78bb791e0152a232d169cc0f96faac5a))
- Fix package json exports and scripts ([e00708a](https://github.com/yandex-cloud/docs-components/commit/e00708af1bc47960f1603dd4d42b030d538f62bc))
- Fix paginator icon ([fd6b3c0](https://github.com/yandex-cloud/docs-components/commit/fd6b3c06355dfa1f2733485e37d81d180b48f092))
- fixing bugs ([521d7fa](https://github.com/yandex-cloud/docs-components/commit/521d7fae087f0c7c2ed181314068dee1d47de28a))
- margin styles ([5b9e3a1](https://github.com/yandex-cloud/docs-components/commit/5b9e3a15bd9bfe0435dae911f41269822a3c1658))
- Replace link icon with equal from gravity-ui ([8ca725b](https://github.com/yandex-cloud/docs-components/commit/8ca725ba9e8cb923cc0675a8520139278e30f5a4))
- return eslint ([ec5fbb3](https://github.com/yandex-cloud/docs-components/commit/ec5fbb3ecb296a2a9ba687c08bdedefa41bc1d99))
- Small style changes ([9776c14](https://github.com/yandex-cloud/docs-components/commit/9776c142e526716a21428376d8126029ae0541a2))
- use correct aria-current fpr the paginator ([427305b](https://github.com/yandex-cloud/docs-components/commit/427305b47fced9675f36db4d48abbcfe73a6ea1a))
- use translation correctly in paginator ([10d08b5](https://github.com/yandex-cloud/docs-components/commit/10d08b590dcecc1f2aa1c174bbdf6a32748b095f))

## [2.8.3](https://github.com/yandex-cloud/docs-components/compare/v2.8.2...v2.8.3) (2023-07-06)

### Bug Fixes

- **ErrorPage:** Inconsistent back button translation ([b7f93e5](https://github.com/yandex-cloud/docs-components/commit/b7f93e5f3547a0b1903c3bd6dc2f6e29dc5a9a4b))

## [2.8.2](https://github.com/yandex-cloud/docs-components/compare/v2.8.1...v2.8.2) (2023-06-29)

### Bug Fixes

- Make types more flexible ([e82d360](https://github.com/yandex-cloud/docs-components/commit/e82d360e2218f4d81fbbacc67f7ac23388a9f6b2))
- Optimize build size ([90b6a91](https://github.com/yandex-cloud/docs-components/commit/90b6a9182ecca6d615b564fc1a128005e49def94))

## [2.8.1](https://github.com/yandex-cloud/docs-components/compare/v2.8.0...v2.8.1) (2023-05-31)

### Bug Fixes

- fit background image ([#141](https://github.com/yandex-cloud/docs-components/issues/141)) ([f49c5ff](https://github.com/yandex-cloud/docs-components/commit/f49c5ff4f77870fecf0c74acc8c51cac3d34458c))

## [2.8.0](https://github.com/yandex-cloud/docs-components/compare/v2.7.3...v2.8.0) (2023-05-11)

### Features

- error page support background-image ([#138](https://github.com/yandex-cloud/docs-components/issues/138)) ([7c67989](https://github.com/yandex-cloud/docs-components/commit/7c679890139b8458f471a38b55d393a7d7eff100))

## [2.7.3](https://github.com/yandex-cloud/docs-components/compare/v2.7.2...v2.7.3) (2023-04-26)

### Bug Fixes

- control gap ([#136](https://github.com/yandex-cloud/docs-components/issues/136)) ([42397a3](https://github.com/yandex-cloud/docs-components/commit/42397a3b1152a975c3aa75df32c02b9c8d5af1e0))

## [2.7.2](https://github.com/yandex-cloud/docs-components/compare/v2.7.1...v2.7.2) (2023-04-12)

### Bug Fixes

- add gap between feedback buttons ([#134](https://github.com/yandex-cloud/docs-components/issues/134)) ([0842e87](https://github.com/yandex-cloud/docs-components/commit/0842e871ee267aded804ace891dde99d7a0bb84e))

## [2.7.1](https://github.com/yandex-cloud/docs-components/compare/v2.7.0...v2.7.1) (2023-04-06)

### Bug Fixes

- Fix vertical Controls for mobile screen ([61e843c](https://github.com/yandex-cloud/docs-components/commit/61e843c042364f40066512a452d4a94349758bde))

## [2.7.0](https://github.com/yandex-cloud/docs-components/compare/v2.6.3...v2.7.0) (2023-03-20)

### Features

- **deps:** update uikit up to v4 ([7b81a9b](https://github.com/yandex-cloud/docs-components/commit/7b81a9b5663979c9198247a671a8a9f92cb498e7))
- **nvm:** add .nvmrc ([8122d3b](https://github.com/yandex-cloud/docs-components/commit/8122d3b90eb49e55dc5625072076a6cc65f0aeee))
- **README:** add installation info ([2e78bc5](https://github.com/yandex-cloud/docs-components/commit/2e78bc5e2701fe18f530c6c70e4f43ce2e9d8ca6))

## [2.6.3](https://github.com/yandex-cloud/docs-components/compare/v2.6.2...v2.6.3) (2023-03-14)

### Bug Fixes

- use hideMiniToc props for mini toc and content mini toc ([#126](https://github.com/yandex-cloud/docs-components/issues/126)) ([2d426cc](https://github.com/yandex-cloud/docs-components/commit/2d426ccb554901a8238d3d7bb8ff147f99581be0))

## [2.6.2](https://github.com/yandex-cloud/docs-components/compare/v2.6.1...v2.6.2) (2023-01-31)

### Bug Fixes

- **toc:** Fix missed registry in toc ([edfd3cb](https://github.com/yandex-cloud/docs-components/commit/edfd3cbdb1614425444bbf6169ae520fdb59bd16))

## [2.6.1](https://github.com/yandex-cloud/docs-components/compare/v2.6.0...v2.6.1) (2023-01-31)

### Bug Fixes

- **docs:** Fix docs for version bump ([eb071c2](https://github.com/yandex-cloud/docs-components/commit/eb071c2f249ff1053cdfecc3bb97adf25a7e14d6))

## [2.6.0](https://github.com/yandex-cloud/docs-components/compare/v2.5.1...v2.6.0) (2023-01-10)

### Features

- Text size in Settings Popup ([f060ff8](https://github.com/yandex-cloud/docs-components/commit/f060ff883a7e9ca9a40b20c818e9902dfc5d8dd0))

## [2.5.1](https://github.com/yandex-cloud/docs-components/compare/v2.5.0...v2.5.1) (2022-12-22)

### Bug Fixes

- **ErrorPage:** reload 500 err page on click ([2408f77](https://github.com/yandex-cloud/docs-components/commit/2408f777ffc6bdc1defdfb6974b2bb38575460ee))
- **SearchPage:** paginator border style ([46f47c4](https://github.com/yandex-cloud/docs-components/commit/46f47c4b63624332cc8acbe5d7606ccf48849541))

## [2.5.0](https://github.com/yandex-cloud/docs-components/compare/v2.4.0...v2.5.0) (2022-12-22)

### Features

- add SearchPage, SearchItem, Paginator components ([3c44903](https://github.com/yandex-cloud/docs-components/commit/3c44903cf8635ee4e47051a1b4e3fbd74a2a8893))
- error page & error boundary components ([3fbacca](https://github.com/yandex-cloud/docs-components/commit/3fbacca8c679c43b756f0f07c60524eeb1b02c88))
- refactor controls & add pdf control button ([39c76f9](https://github.com/yandex-cloud/docs-components/commit/39c76f938e4a0c1ac088dcad9942ad06fd66aa52))

## [2.4.0](https://github.com/yandex-cloud/docs-components/compare/v2.3.2...v2.4.0) (2022-11-07)

### Features

- @yandex-cloud/uikit -&gt; @gravity-ui/uikit ([9e0219e](https://github.com/yandex-cloud/docs-components/commit/9e0219ed446af0a9a8a7c839cd61e518948f3e12))

### Bug Fixes

- uikit text ([2669eda](https://github.com/yandex-cloud/docs-components/commit/2669eda431aaeb6967deab95c1535bbafa53fd77))

## [2.3.2](https://github.com/yandex-cloud/docs-components/compare/v2.3.1...v2.3.2) (2022-09-20)

### Bug Fixes

- uikit v2 styles ([#100](https://github.com/yandex-cloud/docs-components/issues/100)) ([ac36682](https://github.com/yandex-cloud/docs-components/commit/ac3668268fbc3f4952e779019dbec48524a981b7))

## [2.3.1](https://github.com/yandex-cloud/docs-components/compare/v2.3.0...v2.3.1) (2022-09-14)

### Bug Fixes

- move uikit & i18n devDep -> dep ([#97](https://github.com/yandex-cloud/docs-components/issues/97)) ([c05ed2d](https://github.com/yandex-cloud/docs-components/commit/c05ed2d81cc899aa965289f38fad3dd3d80469a7))

## [2.3.0](https://github.com/yandex-cloud/docs-components/compare/v2.2.0...v2.3.0) (2022-09-14)

### Features

- add styles for term syntax DOCSTOOLS-1268 ([#90](https://github.com/yandex-cloud/docs-components/issues/90)) ([e64ed8b](https://github.com/yandex-cloud/docs-components/commit/e64ed8bd024306ee627d64475c3c1247ec41d764))

## 2.0.0

- [yfm-transform](https://github.com/yandex-cloud/yfm-transform) updated to v2.5.7
