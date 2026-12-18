import type {Page} from '@playwright/test';

import {expect, test} from '@playwright/test';

import {SEARCH_SUGGEST_WITH_AI_URL} from '../../constants';
import {loadDocumentPage} from '../../utils';

function recordAiMessages(page: Page) {
    const messages: string[] = [];
    page.on('dialog', async (dialog) => {
        messages.push(dialog.message());
        await dialog.accept();
    });
    return messages;
}

test.beforeEach(async ({page}, testInfo) => {
    const args = testInfo.tags.includes('@controls') ? '&args=showControls:true' : '';
    await loadDocumentPage(page, SEARCH_SUGGEST_WITH_AI_URL + args);
});

test('SearchSuggestWithAi test', async ({page}) => {
    const searchSuggest = page.locator('.dc-search-suggest__wrapper');
    const input = searchSuggest.locator('input.g-text-input__control_type_input');

    await expect(page).toHaveScreenshot('SearchSuggestWithAi-default.png', {
        maxDiffPixelRatio: 0.01,
    });

    await input.fill('test');

    await expect(page.getByText('Ask AI').first()).toBeVisible({timeout: 5000});

    await expect(page.locator('.dc-search-suggest__list_empty')).toBeVisible();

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
    const messages = recordAiMessages(page);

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
    const messages = recordAiMessages(page);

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

test('a pending focus cannot undo Escape, but a new focus reopens suggestions', async ({page}) => {
    const input = page.getByRole('combobox');
    const overlay = page.locator('.dc-search-suggest__overlay');
    await page.clock.install({time: new Date('2026-01-01T10:00:00')});
    await page.clock.pauseAt(new Date('2026-01-01T10:00:01'));
    await input.fill('chart');
    await input.press('Escape');
    await page.clock.runFor(250);
    await expect(input).toBeFocused();
    await expect(overlay).toBeVisible();
    await expect(input).toHaveAttribute('aria-expanded', 'false');

    await input.blur();
    await page.clock.runFor(250);
    await expect(overlay).toBeHidden();
    await input.focus();
    await page.clock.runFor(250);
    await expect(input).toHaveAttribute('aria-expanded', 'true');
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

test('resets the selected article when Tab closes search and cached results expire', async ({
    page,
}) => {
    const input = page.getByRole('combobox');
    const messages = recordAiMessages(page);
    const errors: Error[] = [];
    page.on('pageerror', (error) => errors.push(error));

    // Give Tab a target even in browsers that skip buttons.
    await page.locator('.dc-search-suggest__wrapper').evaluate((wrapper) => {
        wrapper.after(document.createElement('input'));
    });
    await page.clock.install();
    await input.fill('chart');
    const article = page.getByRole('option').filter({hasText: 'Add a chart'});
    await expect(article).toBeVisible();
    await input.press('ArrowDown');
    await expect(article).toHaveClass(/g-list-legacy__item_active/);
    await input.press('Tab');
    await expect(page.getByRole('listbox')).toHaveCount(0);

    await page.clock.fastForward(31000);
    await input.focus();
    await expect(page.locator('.dc-search-suggest__loader')).toBeVisible();
    const action = page.getByRole('option', {name: /Ask AI/});
    await expect(input).toHaveAttribute(
        'aria-activedescendant',
        await action.evaluate((el) => el.id),
    );
    await input.press('Enter');
    await expect.poll(() => messages).toEqual(['AI: chart']);
    await expect(input).toHaveAttribute('aria-expanded', 'false');
    expect(errors).toEqual([]);
});

test('keeps the default AI action active after mouse leave and a new query', async ({page}) => {
    const input = page.getByRole('combobox');
    const messages = recordAiMessages(page);
    await input.fill('chart');
    await expect(page.getByText('Add a chart', {exact: true})).toBeVisible();
    await page.getByRole('link', {name: /Ask AI/}).hover();
    await page.mouse.move(2, 2);

    await input.fill('Example');
    await expect(page.getByText('Example page 1', {exact: true})).toBeVisible();
    await input.press('Enter');
    await expect.poll(() => messages).toEqual(['AI: Example']);
    await expect(input).toHaveAttribute('aria-expanded', 'false');
});

test('shows loading during the debounce while keeping the AI action available', async ({page}) => {
    const input = page.getByRole('combobox');
    const loader = page.locator('.dc-search-suggest__loader');
    await input.fill('chart');
    await expect(page.getByText('Add a chart', {exact: true})).toBeVisible();

    await page.clock.install({time: new Date('2026-01-01T10:00:00')});
    await page.clock.pauseAt(new Date('2026-01-01T10:00:01'));
    await input.fill('Example');
    await expect(loader).toBeVisible();
    await expect(page.getByRole('link', {name: /Ask AI/})).toBeVisible();
    await expect(page.getByText('Add a chart', {exact: true})).toHaveCount(0);
    await page.clock.runFor(350);
    await expect(loader).toBeVisible();
    await page.clock.runFor(3100);
    await expect(page.getByText('Example page 1', {exact: true})).toBeVisible();
    await expect(loader).toBeHidden();
});

test('Escape keeps focus in the field and Enter ignores a dismissed AI action', async ({page}) => {
    const input = page.getByRole('combobox');
    const action = page.getByRole('link', {name: /Ask AI/});
    const messages: string[] = [];
    page.on('dialog', async (dialog) => {
        messages.push(dialog.message());
        await dialog.dismiss();
    });

    await input.focus();
    await expect(input).toHaveAttribute('aria-expanded', 'false');
    await input.fill('chart');
    await expect(action).toBeVisible();
    const firstOption = page.getByRole('option').first();
    await expect(input).toHaveAttribute(
        'aria-activedescendant',
        await firstOption.evaluate((element) => element.id),
    );
    await input.press('Escape');
    await page.keyboard.press('Enter');
    await expect(action).toHaveCount(0);
    await expect(input).toBeFocused();
    await expect(page.locator('.dc-search-suggest__overlay')).toBeVisible();
    await expect(input).toHaveValue('chart');
    await expect(input).toHaveAttribute('aria-expanded', 'false');
    await expect(input).not.toHaveAttribute('aria-activedescendant');
    await page.keyboard.press('Enter');
    expect(messages).toEqual([]);

    await page.keyboard.press('ArrowDown');
    await expect(action).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(action).toHaveCount(0);
    await page.keyboard.press('s');
    await expect(action).toBeVisible();
    await page.keyboard.press('Enter');
    await expect.poll(() => messages).toEqual(['AI: charts']);
    await expect(action).toHaveCount(0);
    await expect(page.locator('.dc-search-suggest__overlay')).toBeVisible();
    await page.keyboard.press('Enter');
    expect(messages).toEqual(['AI: charts']);
});

test(
    'host open restores the query after Escape and AI selection',
    {tag: '@controls'},
    async ({page}) => {
        const input = page.getByRole('combobox');
        const action = page.getByRole('link', {name: /Ask AI/});
        const open = page.getByRole('button', {name: 'Open suggestions'});
        const messages = recordAiMessages(page);

        await input.fill('chart');
        await expect(action).toBeVisible();
        for (const key of ['Escape', 'Enter']) {
            await input.press(key);
            await expect(action).toHaveCount(0);
            // Invoke the host API without refocusing the input.
            await open.dispatchEvent('click');
            await expect(input).toHaveAttribute('aria-expanded', 'true');
            await expect(input).toHaveValue('chart');
            await expect(action).toBeVisible();
        }
        expect(messages).toEqual(['AI: chart']);
    },
);

test(
    'host open before the focus notification still takes effect',
    {tag: '@controls'},
    async ({page}) => {
        const input = page.getByRole('combobox');
        await page.clock.install({time: new Date('2026-01-01T10:00:00')});
        await page.clock.pauseAt(new Date('2026-01-01T10:00:01'));
        await input.fill('chart');
        await input.press('Escape');
        await page.getByRole('button', {name: 'Open suggestions'}).dispatchEvent('click');
        await page.clock.runFor(250);
        await expect(input).toHaveAttribute('aria-expanded', 'true');
        await expect(page.getByRole('link', {name: /Ask AI/})).toBeVisible();
    },
);

test(
    'host open from a focused control survives the blur of the field',
    {tag: '@controls'},
    async ({page}) => {
        const input = page.getByRole('combobox');
        const action = page.getByRole('link', {name: /Ask AI/});
        const open = page.getByRole('button', {name: 'Open suggestions'});
        await input.fill('chart');
        await expect(action).toBeVisible();
        await input.press('Escape');
        await expect(action).toHaveCount(0);

        await page.clock.install({time: new Date('2026-01-01T10:00:00')});
        await page.clock.pauseAt(new Date('2026-01-01T10:00:01'));
        // Move focus directly because WebKit can skip buttons during Tab navigation.
        await open.focus();
        await expect(open).toBeFocused();
        await page.keyboard.press('Enter');
        await page.clock.runFor(250);
        await expect(input).toHaveAttribute('aria-expanded', 'true');
        await expect(action).toBeVisible();
    },
);

for (const key of ['s', 'ArrowDown']) {
    test(`recovers on ${key} after a late host close`, {tag: '@controls'}, async ({page}) => {
        const input = page.getByRole('combobox');
        const action = page.getByRole('link', {name: /Ask AI/});
        await input.fill('chart');
        await expect(action).toBeVisible();
        await page.getByRole('button', {name: 'Close suggestions'}).dispatchEvent('click');
        await expect(action).toHaveCount(0);
        await expect(input).toBeFocused();
        await page.keyboard.press(key);
        await expect(input).toHaveAttribute('aria-expanded', 'true');
        await expect(action).toBeVisible();
        const query = key === 's' ? 'charts' : 'chart';
        await expect(input).toHaveValue(query);
        const messages = recordAiMessages(page);
        await page.keyboard.press('Enter');
        await expect.poll(() => messages).toEqual(['AI: ' + query]);
    });
}

test('closing suggestions leaves focus in the chat opened by the host', async ({page}) => {
    const input = page.getByRole('combobox');
    await page.evaluate(() => {
        const chat = document.createElement('textarea');
        chat.setAttribute('aria-label', 'Chat input');
        document.body.append(chat);
        window.alert = () => chat.focus();
    });
    await input.fill('chart');
    await expect(page.getByRole('option').first()).toBeVisible();
    await input.press('Enter');
    await expect(page.getByRole('listbox')).toHaveCount(0);
    await expect(page.getByRole('textbox', {name: 'Chat input'})).toBeFocused();
});
