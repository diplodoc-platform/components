import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {test} from 'node:test';
import {compileFunction} from 'node:vm';
import esbuild from '@diplodoc/infra/esbuild';
import {createElement} from 'react';
import {renderToString} from 'react-dom/server';

const require = createRequire(import.meta.url);

test('exported Helmet provider isolates document metadata between requests', async () => {
    const {outputFiles} = await esbuild.build({
        stdin: {
            contents: `export {Helmet, HelmetProvider, SocialSharingMeta} from '@diplodoc/components';`,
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

    const {Helmet, HelmetProvider, SocialSharingMeta} = bundled.exports;
    function renderRequest(title) {
        const context = {};
        renderToString(
            createElement(
                HelmetProvider,
                {context},
                createElement(Helmet, {title}),
                createElement(SocialSharingMeta, {title}),
            ),
        );
        return context;
    }

    const first = renderRequest('First request');
    const second = renderRequest('Second request');

    for (const [context, title, other] of [
        [second, 'Second request', 'First request'],
        [first, 'First request', 'Second request'],
    ]) {
        assert.match(context.helmet.title.toString(), new RegExp(`>${title}</title>`));
        const tags = context.helmet.meta.toString();
        assert.match(tags, new RegExp(`property="og:title" content="${title}"`));
        assert.ok(!tags.includes(other));
    }
});
