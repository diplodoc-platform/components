**english** | [русский](https://github.com/diplodoc-platform/components/blob/master/README.ru.md)

---

[![NPM version](https://img.shields.io/npm/v/@diplodoc/components.svg?style=flat)](https://www.npmjs.org/package/@diplodoc/components)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=diplodoc-platform_components&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=diplodoc-platform_components)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=diplodoc-platform_components&metric=coverage)](https://sonarcloud.io/summary/new_code?id=diplodoc-platform_components)
[![Maintainability Rating](https://sonarcloud.io/api/project_badges/measure?project=diplodoc-platform_components&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=diplodoc-platform_components)
[![Reliability Rating](https://sonarcloud.io/api/project_badges/measure?project=diplodoc-platform_components&metric=reliability_rating)](https://sonarcloud.io/summary/new_code?id=diplodoc-platform_components)
[![Security Rating](https://sonarcloud.io/api/project_badges/measure?project=diplodoc-platform_components&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=diplodoc-platform_components)
[![storybook](https://img.shields.io/badge/Storybook-deployed-ff4685?logo=storybook)](https://diplodoc-platform.github.io/components)

# YFM Docs Components

Компоненты для Yandex Flavored Markdown Documentation.

## Installation

`npm i @diplodoc/components`

Components uses Gravity UI UIKit 8. React 18 applications can use Page Constructor
9.1 or 10. React 19 applications need a Page Constructor release with a
React 19-compatible dependency tree. This has been tested with the 10.0.0 candidate. The development setup uses React 18.3.1.

## Usage

Append js

```js
// In most cases append transform runtime
import '@diplodoc/transform/dist/js/yfm.js';

import {createRoot} from 'react-dom/client';
import {Provider} from '@gravity-ui/uikit';

// configure components
import {configure as configureUikit} from '@gravity-ui/uikit';
import {configure as configureDocs} from '@diplodoc/components';

configureUikit({lang: 'ru'});

// can be reconfigured in any moment
configureDocs({
    lang: 'ru',
    // optionally configure allowed translations
    loc: {ru, en, tr, ...}
})

// Wrap your app in the UIKit Provider to apply the theme.
const root = createRoot(document.getElementById('root'));
root.render(
    <Provider theme="light">
        <App />
    </Provider>,
);
```

Append css

```css
/*project.css*/

/*Append components styles*/
@import '@diplodoc/components';

/*Append components theme*/
@import '@diplodoc/components/themes/common';

/*In most cases append transform styles*/
@import '@diplodoc/transform/dist/css/yfm.css';
```

### Document metadata

Wrap trees using `Meta` or `SocialSharingMeta` in `HelmetProvider` from
`@diplodoc/components`. Use `Helmet` from the same package for other document
head entries. For SSR, pass a fresh `context` to each provider and read
`context.helmet` after rendering. This replaces the global `Helmet.renderStatic()`
collector used by Components 6.

### Gallery

`@diplodoc/components/gallery` exposes the same `Gallery` as the root export. Use
this entry in a lazy article bundle to load gallery styles without importing the
other document components. It uses the surrounding `InterfaceProvider` and accepts
a `contentSelector` for the article body. In the host application, load
`@gravity-ui/uikit/styles/styles.css`, wrap the article in the UIKit `ThemeProvider`,
and configure the host language with `configure` as shown above.

Galleries from one loaded copy of the package share the cursor and click handling.
If article scopes overlap, the nearest matching container handles the click. For
the same container, the first active registration handles it. Use one copy and
module format for galleries on the same document. Separate ESM and CommonJS
copies have independent listeners and cursor state.

```tsx
import {Gallery} from '@diplodoc/components/gallery';

<Gallery contentSelector=".article-body" />;
```

### Markdown controls

`DocPage` supports independent visibility of the Markdown actions in its controls
and the Markdown link below the title through `viewerInterface` (or the surrounding
`InterfaceProvider`). For example, keep the link and hide the actions:

```tsx
<DocPage {...props} viewerInterface={{'markdown-actions': false}} />
```

Set `'markdown-button': false` to hide only the link below the title. The link still
requires `mdDocsUrl`. Both controls keep their existing defaults when these keys
are omitted. The existing `markdownActions` modes are unchanged: `'dropdown'` and
`'visible'` select the actions layout, while `'none'` hides both controls.

## Development

To build the project correctly you need to install `python@2`.
Visit [python.org/downloads](https://www.python.org/downloads/release/python-2718/) to get the latest version.

Install Dependencies

```shell
npm ci
```

To start the development server with storybook run the following:

```shell
npm run storybook:start
```

## Testing

We use [Playwright](https://playwright.dev/docs/intro) for testing.

Run the fast hook unit tests with `npm test`. These tests do not start Storybook
or require installed browsers, and run in the normal pre-commit hook and Quality
workflow. Keep observer selection regressions in
`src/components/SubNavigation/hooks/__tests__`: include repeated observations of
one target in a single delivery, as well as separate deliveries. The recorded
Windows Mini TOC navigation batch is covered there without retries.

Browser and screenshot tests remain available through `npm run playwright` and
the Docker commands below.

### Running tests in Docker

**Note:** Tests run in Docker container to ensure consistent screenshots across different operating systems (Mac, Linux, Windows).

All tests:

```bash
npm run playwright:docker
```

Single test:

```bash
./playwright/playwright-docker.sh 'npm run playwright -- src/components/YourComponent/__tests__/YourComponent.spec.ts'
```

Several sets of test files from different folders:

```bash
./playwright/playwright-docker.sh 'npm run playwright -- src/components/Component1/__tests__ src/components/Component2/__tests__'
```

Update snapshots:

```bash
npm run playwright:docker:update
```

Clear Docker cache (if you have issues with dependencies):

```bash
npm run playwright:docker:clear-cache
```

### Running tests on Windows

```bash
npm run playwright:docker:windows
```

These commands run storybook server before tests.

If storybook server is already running, playwright will use it for tests and won't run another server.

### Test reports

To see test reports run:

```bash
npx playwright show-report
```

### Writing and updating tests

All tests are in `./__tests__` folder.

`**.spec.ts` files contain test code.
To write or change tests use [Playwright documentation](https://playwright.dev/docs/intro).

For screenshot testing you need write page URL in your test file. You need page **without storybook panel**.

![Page with storybook panel](.github/assets/page-with-storybook-panel.png)
Open page without storybook panel in new tab by using 'Open canvas in new tab' button and **use that URL in tests.**

![Page without storybook panel](.github/assets/page-without-storybook-panel.png)

After running tests playwright will create folder for snapshots (if it didn't exist).

`**.__screenshots__` folders contain screenshots which are used for comparison with test screenshots.

If reference screenshot is incorrect you can update it:

```bash
npm run playwright:docker:update
```

## License

MIT
