import {expect, test} from '@playwright/test';

import {loadDocumentPage} from '../../utils';
import {DOC_PAGE_HIDDEN_URL} from '../../constants';

test.beforeEach(async ({page}) => {
    await loadDocumentPage(page);
});

test('Document page test', async ({page}) => {
    await expect(page).toHaveScreenshot('DocPage.png', {
        maxDiffPixelRatio: 0.01,
    });
});

test('marks the main HTML container', async ({page}) => {
    await expect(page.locator('[data-html-id="main"]')).toHaveCount(1);
});

test('inline code inherits the link color, including on hover', async ({page}) => {
    const body = page.locator('[data-html-id="main"]');
    await body.evaluate((element) => {
        element.insertAdjacentHTML(
            'afterbegin',
            '<p><code>plain</code> <a href="#example"><code>linked</code></a></p>',
        );
    });

    const link = body.getByRole('link', {name: 'linked', exact: true});
    const linkColor = () => link.evaluate((element) => getComputedStyle(element).color);
    const color = await linkColor();

    await expect(link.locator('code')).toHaveCSS('color', color);
    await expect(body.getByText('plain', {exact: true})).not.toHaveCSS('color', color);

    await link.hover();
    await expect(link).not.toHaveCSS('color', color);
    await expect(link.locator('code')).toHaveCSS('color', await linkColor());
});

test.skip('Document page with hidden toc, search, likes', async ({page}) => {
    await page.goto(DOC_PAGE_HIDDEN_URL);
    await expect(page).toHaveScreenshot('DocPageHidden.png');
});
