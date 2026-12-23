import {expect, test} from '@playwright/test';

import {BASE_URL} from '../../constants';
import {loadDocumentPage} from '../../utils';

const story = (name: string) =>
    `${BASE_URL}/iframe.html?id=components-projectsearch--${name}&viewMode=story`;

for (const theme of ['light', 'dark']) {
    test(`project filters and result cards in ${theme} mode`, async ({page}) => {
        await loadDocumentPage(page, story(theme === 'light' ? 'light-results' : 'results'));
        const cards = page.locator('.example-result');
        await expect(cards).toHaveCount(2);
        await expect(cards.first()).not.toHaveClass(/dc-search-page__search-item/);
        await expect(page.getByText('_internal')).toHaveCount(0);
        await expect(page.getByText('iOS', {exact: true})).toHaveAttribute('href', '#tag-iOS');
        await expect(page.locator('.g-root').first()).toHaveClass(new RegExp(`theme_${theme}`));
        await expect(page.locator('#storybook-root > div').first()).toHaveScreenshot(
            `ProjectSearch-${theme}.png`,
            {maxDiffPixelRatio: 0.01},
        );
    });
}

test('project selection limits the cards and can be reset', async ({page}) => {
    await loadDocumentPage(page, story('results'));
    const project = page.locator('.dc-search-scope').first();
    await project.locator('button').first().click();
    await page.getByRole('option', {name: 'Administrator guide'}).click();
    await expect(page.locator('.example-result')).toHaveCount(1);
    await expect(page.locator('.example-result')).toContainText('Administrator guide');
    await project.locator('button').last().click();
    await expect(page.locator('.example-result')).toHaveCount(2);
});

test('Tab and Shift+Tab skip disabled controls, Escape returns focus and retains the query', async ({
    page,
}) => {
    await loadDocumentPage(page, story('custom-header'));
    const input = page.getByRole('combobox');
    const filter = page.getByRole('textbox', {name: 'Filter projects'});
    await input.fill('document');
    await expect(filter).toBeVisible();
    await input.press('Tab');
    await expect(filter).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('textbox', {name: 'Filter tags'})).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(filter).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(input).toBeFocused();
    await expect(filter).toBeVisible();

    await input.press('Tab');
    await page.keyboard.press('Escape');
    await expect(filter).toBeHidden();
    await expect(input).toBeFocused();
    await expect(input).toHaveValue('document');
    await expect(page.getByText('Blur events: 0')).toBeVisible();

    await input.press('ArrowDown');
    await expect(filter).toBeVisible();
    await input.press('Tab');
    await page.getByText('Outside').focus();
    await expect(filter).toBeHidden();
    await expect(page.getByText('Blur events: 1')).toBeVisible();
});

test('changing projects refreshes the same query and keeps advanced search available', async ({
    page,
}) => {
    await loadDocumentPage(page, story('suggestions'));
    const input = page.locator('.dc-search-suggest__wrapper input');
    await input.fill('share');
    await expect(page.getByText('Share a document', {exact: true})).toBeVisible();
    await input.press('Tab');
    const project = page.locator('.dc-search-scope button').first();
    await expect(project).toBeFocused();
    await page.keyboard.press('Enter');
    const admin = page.getByRole('option', {name: 'Administrator guide'});
    await expect(admin).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(admin).toBeHidden();
    await expect(project).toBeVisible();
    await project.click();
    await admin.click();

    await expect(page.getByText('No matching articles')).toBeVisible();
    await expect(page.getByText('Share a document', {exact: true})).toBeHidden();
    await expect(page.getByRole('option')).toHaveCount(1);
    await expect(page.locator('a[href="#results-share"]')).toBeVisible();
    await expect(page.getByText('Blur events: 0')).toBeVisible();
    await project.press('Shift+Tab');
    await expect(input).toBeFocused();
    await input.press('Enter');
    await expect(page).toHaveURL(/#results-share$/);
});

test('plain suggestions render the source on its own line', async ({page}) => {
    await loadDocumentPage(page, story('plain-suggestions'));
    await page.getByRole('combobox').fill('share');
    await expect(page.getByText('Editor guide')).toHaveCSS('display', 'block');
    await expect(page.locator('.dc-search-suggest__item-description')).toHaveCSS(
        'margin-top',
        '0px',
    );
});

test('card and suggestion titles use the same theme overrides', async ({page}) => {
    for (const name of ['results', 'suggestions']) {
        await loadDocumentPage(page, story(name));
        await page.addStyleTag({
            content:
                ':root { --dv-search-title-color: rgb(70, 140, 210); --dv-search-title-weight: 600; }',
        });
        if (name === 'suggestions') {
            await page.getByRole('combobox').fill('share');
        }
        const title = page.getByText('Share a document', {exact: true});
        await expect(title).toHaveCSS('color', 'rgb(70, 140, 210)');
        await expect(title).toHaveCSS('font-weight', '600');
    }
});
