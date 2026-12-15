import {expect, test} from '@playwright/test';

import {SEARCH_SUGGEST_URL} from '../../constants';
import {loadDocumentPage} from '../../utils';

test('SearchSuggest test', async ({page}) => {
    await loadDocumentPage(page, SEARCH_SUGGEST_URL);
    const searchSuggest = page.locator('.dc-search-suggest__wrapper');
    const input = searchSuggest.locator('input.g-text-input__control_type_input');

    await expect(page).toHaveScreenshot('SearchSuggest-default.png', {
        maxDiffPixelRatio: 0.01,
    });

    await input.fill('test');

    await expect(page).toHaveScreenshot('SearchSuggest-search.png', {
        maxDiffPixelRatio: 0.01,
    });

    await page.locator('body').click();

    await expect(page).toHaveScreenshot('SearchSuggest-out.png', {
        maxDiffPixelRatio: 0.01,
    });
});

test('Enter opens full search after Escape dismisses suggestions', async ({page}) => {
    await loadDocumentPage(page, SEARCH_SUGGEST_URL);
    const input = page.getByRole('combobox');
    await input.fill('chart');
    await expect(page.getByRole('option').first()).toBeVisible();
    await input.press('ArrowDown');
    await input.press('Escape');
    await expect(input).toHaveAttribute('aria-expanded', 'false');
    await expect(input).toBeFocused();
    const results = new URL('chart', page.url()).href;
    await page.route(results, (route) => route.fulfill({body: 'Full search'}));
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(results);
});

test('announces the first search result only while it exists, even without AI', async ({page}) => {
    await loadDocumentPage(page, SEARCH_SUGGEST_URL + '&args=focusFirstSearchResult:true');
    const input = page.getByRole('combobox');
    await input.fill('chart');
    await expect(page.locator('.dc-search-suggest__loader')).toBeVisible();
    await expect(input).not.toHaveAttribute('aria-activedescendant');
    const first = page.getByRole('option').first();
    await expect(first).toHaveClass(/g-list-legacy__item_active/);
    await expect(input).toHaveAttribute(
        'aria-activedescendant',
        await first.evaluate((el) => el.id),
    );

    await input.fill('no matching article');
    await expect(page.locator('.dc-search-suggest__list_empty')).toBeVisible();
    await expect(input).not.toHaveAttribute('aria-activedescendant');
});

test('restores cached results without mounting a loader', async ({page}) => {
    await loadDocumentPage(page, SEARCH_SUGGEST_URL);
    const input = page.getByRole('combobox');
    const article = page.getByText('Add a chart', {exact: true});
    await input.fill('chart');
    await expect(article).toBeVisible();
    await input.fill('Example');
    await expect(page.getByText('Example page 1', {exact: true})).toBeVisible();

    // A visibility assertion alone misses a loader removed by the next effect.
    const popup = page.locator('.dc-search-suggest__popup');
    await popup.evaluate((element) => {
        new MutationObserver((records) => {
            for (const record of records) {
                for (const node of record.addedNodes) {
                    if (node instanceof Element && node.matches('.dc-search-suggest__loader')) {
                        element.setAttribute('data-loader-seen', 'true');
                    }
                }
            }
        }).observe(element, {childList: true, subtree: true});
    });
    await input.fill('chart');
    await expect(article).toBeVisible();
    await expect(popup).not.toHaveAttribute('data-loader-seen');
});

for (const type of ['page', 'link']) {
    test(`keeps a pressed ${type} available until a slow click completes`, async ({page}) => {
        await loadDocumentPage(page, SEARCH_SUGGEST_URL);
        const input = page.getByRole('combobox');
        await input.fill('chart');
        const link = page.locator(`a.dc-search-suggest__item_type_${type}`).first();
        await link.hover();
        const url = await link.evaluate((element: HTMLAnchorElement) => element.href);
        await page.route(url, (route) => route.fulfill({body: 'Opened result'}));

        await page.clock.install({time: new Date('2026-01-01T10:00:00')});
        await page.clock.pauseAt(new Date('2026-01-01T10:00:01'));
        await page.mouse.down();
        await input.evaluate((element) => element.blur());
        await page.clock.runFor(400);
        await expect(link).toBeVisible();
        await page.mouse.up();
        await expect(page).toHaveURL(url);
    });
}

test('Tab leaves the combobox without visiting options or restoring focus', async ({page}) => {
    await loadDocumentPage(page, SEARCH_SUGGEST_URL);
    const input = page.getByRole('combobox');
    await page.locator('.dc-search-suggest__wrapper').evaluate((wrapper) => {
        const next = document.createElement('button');
        next.textContent = 'Next control';
        wrapper.after(next);
    });
    await input.fill('chart');
    await expect(page.getByText('Add a chart', {exact: true})).toBeVisible();
    await input.press('ArrowDown');
    await expect(input).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('listbox')).toHaveCount(0);
    await expect(page.getByRole('button', {name: 'Next control'})).toBeFocused();
});
