import assert from 'node:assert/strict';
import {readFileSync, statSync} from 'node:fs';
import {createRequire} from 'node:module';
import {test} from 'node:test';

const require = createRequire(import.meta.url);

function readStyles(specifier) {
    return readFileSync(new URL(import.meta.resolve(specifier)), 'utf8');
}

test('Gallery exposes both entrypoints and keeps the cursor in public stylesheets', () => {
    assert.ok(statSync(new URL(import.meta.resolve('@diplodoc/gallery'))).isFile());
    assert.ok(statSync(require.resolve('@diplodoc/gallery')).isFile());

    const standaloneStyles = readStyles('@diplodoc/gallery/styles');
    assert.match(
        standaloneStyles,
        /img\.dc-gallery__item:not\(a \*\),\s*svg\.dc-gallery__item:not\(a \*\)\s*\{\s*cursor:\s*zoom-in;/,
    );

    const componentsStyles = readStyles('@diplodoc/components/styles');
    assert.match(
        componentsStyles,
        /\.dc-doc-page img\.dc-gallery__item:not\(a \*\),\s*\.dc-doc-page svg\.dc-gallery__item:not\(a \*\)\s*\{\s*cursor:\s*zoom-in;/,
    );
});
