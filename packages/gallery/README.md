# Diplodoc Gallery

Install `@diplodoc/gallery` alongside React (18 or 19) and Gravity UI UIKit 8.

```tsx
import {Gallery} from '@diplodoc/gallery';
import '@diplodoc/gallery/styles';

// Mount alongside the rendered documentation inside your UIKit theme provider.
<Gallery contentSelector=".article" />;
```

The default selector is `.dc-doc-page__main`. Load UIKit's base stylesheet once in the application.
The gallery observes clicks and pointer events on the selected content. It uses the same media
selection, grouping and actions as `Gallery` from `@diplodoc/components`.

To hide the standalone gallery, leave it unmounted. The `@diplodoc/components` export uses the
existing interface provider and respects its `gallery: false` setting.

## Maintainers

From the Components repository root, run `npm ci` and
`npm pack --workspace @diplodoc/gallery`. The workspace uses the repository lockfile. Bump the
workspace package version and update the lockfile with `npm install --package-lock-only` when
preparing a new release. From the tested Components commit, publish with
`npm publish --workspace @diplodoc/gallery --access public` before publishing a Components
release that requires it. Update the Components pin in the Diplodoc metapackage after that
release. For local work on both packages through the metapackage, include
`packages/components/packages/gallery` in the top-level npm workspace list to link Gallery from source.
