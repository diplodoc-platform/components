import assert from 'node:assert/strict';
import {access, readFile, stat} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {before, test} from 'node:test';
import {compileFunction} from 'node:vm';
import esbuild from '@diplodoc/infra/esbuild';
import {createElement} from 'react';
import {renderToString} from 'react-dom/server';

const require = createRequire(import.meta.url);
const components = '@diplodoc/components';

before(async () => {
    try {
        await access(new URL('../../build/', import.meta.url));
    } catch (error) {
        throw new Error('Run npm run build before npm run test:package.', {cause: error});
    }
});

test('the gallery fallback points to the built ESM entry', async () => {
    const entry = require('../../package.json').exports['./gallery'];

    assert.deepEqual(entry.default, entry.import);
    await access(new URL(`../../${entry.default.default}`, import.meta.url));
});

test('the public type exports point to the built declarations', async () => {
    const manifest = require('../../package.json');
    for (const entry of ['.', './gallery']) {
        for (const target of Object.values(manifest.exports[entry])) {
            const declaration = await stat(new URL(`../../${target.types}`, import.meta.url));
            assert.ok(declaration.isFile(), `Expected ${target.types} to be a declaration file.`);
        }
    }
});

test('the existing root Gallery and the focused entry share a React implementation', async () => {
    const {outputFiles} = await esbuild.build({
        stdin: {
            contents: `
                export {Gallery as rootGallery} from '${components}';
                export {Gallery as articleGallery} from '${components}/gallery';
            `,
            resolveDir: process.cwd(),
        },
        bundle: true,
        format: 'cjs',
        platform: 'node',
        loader: {'.css': 'empty', '.svg': 'dataurl'},
        external: ['react', 'react-dom', 'isomorphic-dompurify'],
        write: false,
    });

    const bundled = {exports: {}};
    const evaluate = compileFunction(outputFiles[0].text, ['module', 'exports', 'require']);
    evaluate(bundled, bundled.exports, require);

    const {articleGallery, rootGallery} = bundled.exports;
    assert.equal(typeof rootGallery, 'function');
    assert.equal(articleGallery, rootGallery);
    assert.equal(renderToString(createElement(articleGallery)), '');
});

test('a browser can bundle the article gallery and its styles without Page Constructor', async () => {
    const {metafile, outputFiles} = await esbuild.build({
        stdin: {
            contents: `export {Gallery} from '${components}/gallery'`,
            resolveDir: process.cwd(),
        },
        bundle: true,
        format: 'esm',
        loader: {'.svg': 'dataurl'},
        metafile: true,
        outdir: 'out',
        write: false,
    });

    const css = outputFiles.find(({path}) => path.endsWith('.css')).text;
    assert.match(css, /cursor:\s*zoom-in/);
    assert.match(css, /\.dc-gallery__iframe/);
    const includesPageConstructor = Object.keys(metafile.inputs).some((file) =>
        file.split(/[\\/]/).includes('page-constructor'),
    );
    assert.equal(includesPageConstructor, false);

    const fullStyles = await readFile(require.resolve(`${components}/styles`), 'utf8');
    assert.match(fullStyles, /\.dc-doc-page img\.dc-gallery__item/);
});
