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
