import {expect, test} from '@playwright/test';

import {BASE_URL, ROOT_ELEMENT_SELECTOR} from '../../constants';
import {loadDocumentPage} from '../../utils';

const story = BASE_URL + '/iframe.html?viewMode=story&id=components-versionsselect--';

test('waits for the host to accept a version and keeps its hidden label', async ({page}) => {
    await loadDocumentPage(page, story + 'controlled');

    const select = page.getByLabel('Documentation version');
    await expect(select).toHaveText('current');
    await select.click();

    const preview = page.getByRole('option', {name: /preview/});
    await expect(preview).toContainText('Hidden');
    await preview.click();
    await expect(select).toHaveText('current');

    await page.getByRole('button', {name: 'Apply version'}).click();
    await expect(select).toContainText('preview');
    await expect(select).toContainText('Hidden');
});

test('the original VersionsSelect updates its own value', async ({page}) => {
    await loadDocumentPage(page, story + 'uncontrolled');

    const root = page.locator(ROOT_ELEMENT_SELECTOR);
    await root.getByText('current', {exact: true}).click();
    await page.getByRole('option', {name: 'preview'}).click();
    await expect(root.getByText('preview', {exact: true})).toBeVisible();
    await expect(root.getByText('current', {exact: true})).toHaveCount(0);
});
