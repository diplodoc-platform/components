import {expect, test} from '@playwright/test';

import {BASE_URL} from '../../constants';

test('releases the zoom cursor when the last gallery stops handling the hovered image', async ({
    page,
}) => {
    await page.goto(BASE_URL + '/iframe.html?id=pages-docpagegallery--cursor-lifecycle');
    const image = page.getByRole('img', {name: 'Article image'});
    const decorated = page.getByRole('img', {name: 'Decorated image'});
    const outside = page.getByRole('img', {name: 'Outside image'});
    const marker = /\bdc-gallery__item\b/;

    // Change the React tree without moving the pointer off the image.
    const activate = (name: string) =>
        page.getByRole('button', {name, exact: true}).dispatchEvent('click');

    await outside.hover();
    await expect(outside).toHaveClass(marker);
    await expect(outside).not.toHaveCSS('cursor', 'zoom-in');

    await image.hover();
    await expect(image).toHaveCSS('cursor', 'zoom-in');
    await activate('Toggle gallery');
    await expect(image).not.toHaveClass(marker);
    await expect(image).not.toHaveCSS('cursor', 'zoom-in');

    await activate('Toggle gallery');
    await decorated.hover();
    await expect(decorated).toHaveCSS('cursor', 'zoom-in');
    await activate('Toggle gallery');
    await expect(decorated).toHaveClass(marker);
    await expect(decorated).not.toHaveCSS('cursor', 'zoom-in');

    await activate('Toggle gallery');
    await image.hover();
    await expect(image).toHaveClass(marker);
    await activate('Toggle second gallery');
    await activate('Change selector');
    await expect(image).toHaveClass(marker);

    await activate('Toggle second gallery');
    await expect(image).not.toHaveClass(marker);
    await expect(decorated).toHaveClass(marker);
});

test('opens one gallery for overlapping selectors and preserves keyboard and overlay clicks', async ({
    page,
}) => {
    await page.goto(BASE_URL + '/iframe.html?id=pages-docpagegallery--cursor-lifecycle');
    const article = page
        .locator('.article')
        .getByRole('img', {name: 'Article image', includeHidden: true});
    const dialogs = page.getByRole('dialog', {includeHidden: true});
    await page.getByRole('button', {name: 'Toggle second gallery'}).click();

    // A broad article selector can include the portal where the modal is mounted.
    await page.evaluate(() => document.body.classList.add('overlap'));
    await article.evaluate((element) => {
        element.parentElement?.addEventListener(
            'click',
            () => element.setAttribute('data-article-click', 'bubbled'),
            {once: true},
        );
    });

    await article.locator('rect').click();
    await expect(article).toHaveAttribute('data-article-click', 'bubbled');
    await expect(dialogs).toHaveCount(1);
    await expect(dialogs).toContainText('Article image');

    const enlarged = dialogs.locator('img').first();
    await expect(enlarged).toBeVisible();
    await enlarged.click();
    await expect(dialogs).toHaveCount(1);

    await page.keyboard.press('ArrowRight');
    await expect(dialogs).toContainText('Decorated image');
    await page.keyboard.press('Escape');
    await expect(dialogs).toHaveCount(0);

    // Keep the first InterfaceProvider disabled and use the other gallery on the same image.
    await page.getByRole('button', {name: 'Toggle gallery', exact: true}).click();
    await article.locator('rect').click();
    await expect(dialogs).toHaveCount(1);
    await page.keyboard.press('Escape');
    await expect(dialogs).toHaveCount(0);
});

test('picks the nearest matching article when gallery scopes are nested', async ({page}) => {
    await page.goto(BASE_URL + '/iframe.html?id=pages-docpagegallery--cursor-lifecycle');
    const nested = page.getByRole('img', {name: 'Nested image'}).locator('rect');
    const dialogs = page.getByRole('dialog', {includeHidden: true});
    await page.getByRole('button', {name: 'Toggle second gallery'}).click();
    await nested.click();
    await expect(dialogs).toHaveCount(1);
    await expect(dialogs).toContainText('Nested image');
    await page.keyboard.press('ArrowLeft');
    await expect(dialogs).toContainText('Nested image');
    await page.keyboard.press('Escape');
    await expect(dialogs).toHaveCount(0);

    await page.getByRole('button', {name: 'Toggle second gallery'}).click();
    await nested.click();
    await expect(dialogs).toHaveCount(1);
    await page.keyboard.press('ArrowLeft');
    await expect(dialogs).toContainText('Decorated image');
});
