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

Components 6 uses Gravity UI UIKit 8 and Page Constructor 9 and requires React 18. The development setup uses React 18.3.1.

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

### AI action in search suggestions

Pass `onAiAction` to `SearchSuggest` to let readers ask about their current query.
The action stays available while search results refresh. Selecting it calls
`onAiAction` once with the current query, even if results arrive during the click.
The suggestions close after selection. The query stays in the search field.
The host can move focus to its chat dialog in the action handler.

With `focusFirstSearchResult` enabled, Enter selects the first suggestion by
default. If you also pass `onAiAction`, this is the AI action. Moving the pointer
off the list, changing the query or returning to the field after the list closes
restores the default selection. Use the arrow keys to select an article.

Escape dismisses the suggestions and keeps focus in the field. Type or press
Arrow Down to reopen them. Enter cannot select a hidden suggestion or send a
dismissed question to AI. With the default search settings, Enter still opens
the full results page if the provider supplies a link for the query.

Call `open()` on the component ref to show suggestions for the retained query
after Escape or AI selection. `open()` is ignored when called synchronously
from the `onFocus` callback, so a host that echoes focus cannot undo Escape.
If the host calls `close()` while the field still has focus, typing or
pressing Arrow Down shows suggestions again.

### NeuroExpertModal on mobile

Leave browser zoom enabled. Pinch to magnify the chat and pan to reach its
edges. The dialog keeps its width so that text stays on the same lines.
When the on-screen keyboard opens, the dialog adjusts to the visible area.

If the visible area is shorter than the close button, the dialog keeps the
full layout height. In Safari on iOS, the keyboard may still cover the chat
controls in landscape. Dismiss the keyboard or rotate back to portrait to
reach them.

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

### Local search across projects

Use `SearchProjectFilter` in `SearchSuggest.popupHeader` and `SearchPage.filters`.
Pass the same project list and selected value to both controls. An empty value selects
all projects. Supply a new provider when the selection changes so suggestions for the
same query stay separate. Set `source` to the human-readable guide name on each result.
The filter is also exported as `SearchScopeFilter` for existing consumers.

`SearchPage.renderItem` replaces the default result, including click tracking and feedback
buttons. The page supplies the spacing. Use `SearchResultCard.onOpen` and `onTagClick` to
track custom results. Return `null` from `tagLink` to omit a tag. Tags keep their original
case. See [the project search stories](demo/Components/ProjectSearch/index.stories.tsx)
for a working example.

#### Search theme

Set these CSS properties on the theme root that contains both the results and the
suggestion popup portal (for example, on `body`). Gravity UI supplies the default colors
in light and dark themes. Project suggestions and cards use the same title styles.
The action in the tag popup also uses the title link color.

| Property                        | Default                          |
| ------------------------------- | -------------------------------- |
| `--dv-search-title-color`       | `var(--g-color-text-link)`       |
| `--dv-search-title-weight`      | `400`                            |
| `--dv-search-title-hover-color` | `var(--g-color-text-link-hover)` |
| `--dv-search-source-color`      | `var(--g-color-text-secondary)`  |
| `--dv-search-description-color` | `var(--g-color-text-primary)`    |
| `--dv-search-tag-background`    | `var(--g-color-base-misc-light)` |
| `--dv-search-tag-color`         | `var(--g-color-text-misc-heavy)` |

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
