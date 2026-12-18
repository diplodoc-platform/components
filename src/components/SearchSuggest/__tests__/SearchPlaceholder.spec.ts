import {expect, test} from '@playwright/test';

import {SEARCH_PAGE_URL, SEARCH_SUGGEST_URL} from '../../constants';
import {loadDocumentPage} from '../../utils';

for (const {component, url, role} of [
    {component: 'SearchSuggest', url: SEARCH_SUGGEST_URL, role: 'combobox'},
    {component: 'SearchPage', url: SEARCH_PAGE_URL, role: 'textbox'},
] as const) {
    for (const placeholder of [undefined, 'Find an answer']) {
        const label = placeholder ?? 'Search';
        test(`${component} uses "${label}" as the placeholder and accessible name`, async ({
            page,
        }) => {
            const args = placeholder ? '&args=placeholder:' + encodeURIComponent(placeholder) : '';
            await loadDocumentPage(page, url + args);
            const input = page.getByRole(role);
            await input.clear();
            await expect(input).toHaveAttribute('placeholder', label);
            await expect(input).toHaveAttribute('aria-label', label);
            await input.fill('chart');
            await expect(input).toHaveAccessibleName(label);
        });
    }
}
