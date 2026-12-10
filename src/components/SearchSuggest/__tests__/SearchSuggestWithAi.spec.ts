import {expect, test} from '@playwright/test';

import {SEARCH_SUGGEST_WITH_AI_URL} from '../../constants';
import {loadDocumentPage} from '../../utils';

test.beforeEach(async ({page}) => {
    await loadDocumentPage(page, SEARCH_SUGGEST_WITH_AI_URL);
});

test('SearchSuggestWithAi test', async ({page}) => {
    const searchSuggest = page.locator('.dc-search-suggest__wrapper');
    const input = searchSuggest.locator('input.g-text-input__control_type_input');

    await expect(page).toHaveScreenshot('SearchSuggestWithAi-default.png', {
        maxDiffPixelRatio: 0.01,
    });

    await input.fill('test');

    await expect(page.getByText('Ask AI').first()).toBeVisible({timeout: 5000});

    await expect(page.getByText('Не нашли подходящих статей')).toBeVisible();

    await expect(page).toHaveScreenshot('SearchSuggestWithAi-search.png', {
        maxDiffPixelRatio: 0.01,
    });

    await page.locator('body').click();

    await expect(page).toHaveScreenshot('SearchSuggestWithAi-out.png', {
        maxDiffPixelRatio: 0.01,
    });
});

test('keeps the pressed AI action while the next query loads and the input loses focus', async ({
    page,
}) => {
    const input = page.getByRole('combobox');
    const action = page.getByRole('link', {name: /Ask AI/});
    const oldResult = page.getByText('Add a chart', {exact: true});
    const newResult = page.getByText('Example page 1', {exact: true});
    const messages: string[] = [];
    page.on('dialog', async (dialog) => {
        messages.push(dialog.message());
        await dialog.accept();
    });

    await input.fill('chart');
    await expect(oldResult).toBeVisible();
    await input.fill('Example');
    await expect(oldResult).toHaveCount(0);

    await action.hover();
    await page.mouse.down();
    await input.evaluate((element) => element.blur());
    await expect(page.locator('.dc-search-suggest__loader')).toBeVisible();
    await expect(action).toBeVisible();
    await expect(oldResult).toHaveCount(0);
    await expect(newResult).toBeVisible();
    expect(messages).toEqual([]);

    await page.mouse.up();
    await expect.poll(() => messages).toEqual(['AI: Example']);
    await expect(action).toBeHidden();
    await expect(input).toHaveValue('Example');
});

test('accepts Enter for the current AI query before search results arrive', async ({page}) => {
    const input = page.getByRole('combobox');
    const messages: string[] = [];
    page.on('dialog', async (dialog) => {
        messages.push(dialog.message());
        await dialog.accept();
    });

    await page.clock.install({time: new Date('2026-01-01T10:00:00')});
    await page.clock.pauseAt(new Date('2026-01-01T10:00:01'));
    await input.focus();
    await page.keyboard.type('early');
    await expect(page.getByRole('link', {name: /Ask AI/})).toHaveCount(0);
    await input.dispatchEvent('keydown', {key: 'Enter', isComposing: true});
    expect(messages).toEqual([]);
    await page.keyboard.press('Enter');
    await expect.poll(() => messages).toEqual(['AI: early']);
    // A delayed focus notification must not reopen the popup on top of the AI dialog.
    await page.clock.runFor(250);
    await expect(input).toHaveAttribute('aria-expanded', 'false');
    await expect(input).toHaveValue('early');
});

test('does not select AI when the pointer is released outside the list', async ({page}) => {
    const input = page.getByRole('combobox');
    const action = page.getByRole('link', {name: /Ask AI/});
    const messages: string[] = [];
    page.on('dialog', async (dialog) => {
        messages.push(dialog.message());
        await dialog.dismiss();
    });

    await input.fill('chart');
    await action.hover();
    await page.mouse.down();
    await input.evaluate((element) => element.blur());
    await page.mouse.move(2, 2);
    await page.mouse.up();
    expect(messages).toEqual([]);

    // A drag that ends outside is not a selection. Clicking outside dismisses the list.
    await page.mouse.click(2, 2);
    await expect(action).toBeHidden();
    expect(messages).toEqual([]);
});

test('opens the selected article when the user navigates past the AI action', async ({page}) => {
    const input = page.getByRole('combobox');
    const article = page.getByText('Add a chart', {exact: true});
    await input.fill('chart');
    await expect(article).toBeVisible();

    const path = '/en/data-visualization/step-by-step/charts/add-chart';
    await page.route('**' + path, (route) => route.fulfill({body: 'Opened article'}));
    await input.press('ArrowDown');
    await input.press('Enter');
    await expect(page).toHaveURL(new RegExp(path + '$'));
});
