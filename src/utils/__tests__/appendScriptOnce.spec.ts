import {expect, test} from '@playwright/test';

import {appendScriptOnce} from '../../shared/libs/script-utils';

test('concurrent callers share one script and can retry a failed load', async () => {
    const scripts: HTMLScriptElement[] = [];
    const previous = Object.getOwnPropertyDescriptor(globalThis, 'document');

    Object.defineProperty(globalThis, 'document', {
        configurable: true,
        value: {
            createElement: () => ({}),
            body: {appendChild: (script: HTMLScriptElement) => scripts.push(script)},
        },
    });

    try {
        const options = {url: 'https://example.test/analytics.js'};
        const first = appendScriptOnce(options);
        const second = appendScriptOnce(options);

        expect(scripts).toHaveLength(1);
        const failed = new Event('error');
        scripts[0].onerror?.(failed);
        await expect(first).rejects.toBe(failed);
        await expect(second).rejects.toBe(failed);

        const retry = appendScriptOnce(options);
        const other = appendScriptOnce({url: 'https://example.test/other.js'});

        expect(scripts).toHaveLength(3);
        const loaded = new Event('load');
        scripts[1].onload?.(loaded);
        scripts[2].onload?.(new Event('load'));

        expect(await retry).toBe(loaded);
        expect(await appendScriptOnce(options)).toBe(loaded);
        expect(await other).not.toBe(loaded);
        expect(scripts).toHaveLength(3);
    } finally {
        if (previous) {
            Object.defineProperty(globalThis, 'document', previous);
        } else {
            Reflect.deleteProperty(globalThis, 'document');
        }
    }
});
