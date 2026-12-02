import {expect, test} from '@playwright/test';

import {formatArticleDate} from '../date';

let previousTimeZone: string | undefined;

test.beforeEach(() => {
    previousTimeZone = process.env.TZ;
});

test.afterEach(() => {
    if (previousTimeZone === undefined) {
        delete process.env.TZ;
    } else {
        process.env.TZ = previousTimeZone;
    }
});

// The timestamp formatter caches the time zone by locale. Each case needs its own locale.
for (const [timeZone, locale] of [
    ['Europe/Moscow', 'en-US-x-moscow'],
    ['UTC', 'en-US-x-utc'],
    ['America/Los_Angeles', 'en-US-x-la'],
]) {
    test(`keeps the authored day in ${timeZone}`, () => {
        process.env.TZ = timeZone;

        expect(formatArticleDate('2026-11-12', locale)).toBe('November 12, 2026');
        expect(formatArticleDate('2026-11-12T00:00:00Z', locale)).toBe(
            timeZone === 'America/Los_Angeles' ? 'November 11, 2026' : 'November 12, 2026',
        );
    });
}
