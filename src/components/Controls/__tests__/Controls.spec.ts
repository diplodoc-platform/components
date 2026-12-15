import {expect, test} from '@playwright/test';

import {loadDocumentPage} from '../../utils';
import {DOC_PAGE_MARKDOWN_ACTIONS_HIDDEN_URL, DOC_PAGE_URL} from '../../constants';

test.beforeEach(async ({page}) => {
    await loadDocumentPage(page);
});

test.describe('Controls test', () => {
    test('keeps the document toolbar beside the article in one row', async ({page}) => {
        const toolbar = page.locator('.dc-doc-page__controls > .dc-controls');
        const article = page.locator('.dc-doc-page__content');

        for (const dir of ['ltr', 'rtl']) {
            await page.evaluate((direction) => {
                document.documentElement.dir = direction;
                window.scrollTo({top: 450, behavior: 'instant'});
            }, dir);

            for (const width of [1024, 1194, 1280]) {
                await page.setViewportSize({width, height: 834});
                await expect(toolbar).toBeInViewport({ratio: 1});

                const content = await article.evaluate((element) =>
                    element.getBoundingClientRect(),
                );
                const bar = await toolbar.evaluate((element) => element.getBoundingClientRect());

                expect(bar.height).toBeLessThanOrEqual(40);

                if (dir === 'rtl') {
                    expect(bar.right).toBeLessThanOrEqual(content.left);
                } else {
                    expect(bar.left).toBeGreaterThanOrEqual(content.right);
                }
            }
        }
    });

    test('Markdown actions are rendered in controls', async ({page}) => {
        const markdown = '# Markdown companion';
        const markdownUrl = '/docs/overview/index.md';

        await page.setViewportSize({width: 1194, height: 834});
        await page.route(
            (url) => url.pathname === markdownUrl,
            async (route) => {
                expect(route.request().headers().accept).toBe('text/markdown');
                expect(new URL(route.request().url()).searchParams.get('__mdAction')).toBe('copy');
                await route.fulfill({body: markdown, contentType: 'text/markdown'});
            },
        );
        await page.evaluate(() => {
            Object.defineProperty(navigator, 'clipboard', {
                configurable: true,
                value: {
                    writeText: (value: string) => {
                        (window as typeof window & {copiedMarkdown?: string}).copiedMarkdown =
                            value;
                        return Promise.resolve();
                    },
                },
            });
            Object.defineProperty(window, 'open', {
                configurable: true,
                value: (url: string) => {
                    (window as typeof window & {openedMarkdownUrl?: string}).openedMarkdownUrl =
                        url;
                    return null;
                },
            });
        });

        const controls = page.locator('.dc-controls');
        const markdownMenu = controls.getByRole('button', {name: 'Markdown actions'});

        await expect(markdownMenu).toBeInViewport({ratio: 1});
        await markdownMenu.click();

        const copyAction = page.getByRole('menuitem', {name: 'Copy as Markdown'});
        const viewAction = page.getByRole('menuitem', {name: 'View as Markdown'});

        await expect(copyAction).toBeVisible();
        await expect(viewAction).toBeVisible();

        await viewAction.click();
        await expect
            .poll(() =>
                page.evaluate(
                    () =>
                        (window as typeof window & {openedMarkdownUrl?: string}).openedMarkdownUrl,
                ),
            )
            .toBe(markdownUrl);

        await expect(copyAction).toBeHidden();
        await page.evaluate(() => window.scrollTo({top: 120, behavior: 'instant'}));
        const scroll = await page.evaluate(() => window.scrollY);
        expect(scroll).toBeGreaterThan(0);

        await markdownMenu.click();
        await expect(copyAction).toBeVisible();

        // Exercise the scroll that can occur when a click retries during popup animation.
        await copyAction.evaluate((item) =>
            item.scrollIntoView({block: 'start', behavior: 'instant'}),
        );
        expect(await page.evaluate(() => window.scrollY)).toBe(scroll);

        await page.clock.install();
        await copyAction.click();
        await expect
            .poll(() =>
                page.evaluate(
                    () => (window as typeof window & {copiedMarkdown?: string}).copiedMarkdown,
                ),
            )
            .toBe(markdown);

        await expect(copyAction).toHaveClass(/dc-markdown-control__copy_success/);
        await page.clock.fastForward(2000);
        await expect(copyAction).toHaveClass(/dc-markdown-control__copy_idle/);
        expect(await page.evaluate(() => window.scrollY)).toBe(scroll);

        await page.keyboard.press('Escape');
        await expect(copyAction).toBeHidden();
    });

    test('Markdown actions are hidden everywhere in none mode', async ({page}) => {
        await loadDocumentPage(page, DOC_PAGE_MARKDOWN_ACTIONS_HIDDEN_URL);

        await expect(page.getByRole('button', {name: 'Markdown actions'})).toHaveCount(0);
        await expect(page.getByRole('button', {name: 'Copy as Markdown'})).toHaveCount(0);
        await expect(page.getByRole('button', {name: 'View as Markdown'})).toHaveCount(0);
        await expect(page.getByRole('link', {name: 'View as Markdown'})).toHaveCount(0);
    });

    for (const {name, args, button, menu, copy} of [
        {name: 'default', args: '', button: true, menu: true, copy: false},
        {
            name: 'actions hidden',
            args: 'HideMarkdownActions:true',
            button: true,
            menu: false,
            copy: false,
        },
        {
            name: 'button hidden',
            args: 'HideMarkdownButton:true',
            button: false,
            menu: true,
            copy: false,
        },
        {
            name: 'both hidden',
            args: 'HideMarkdownActions:true;HideMarkdownButton:true',
            button: false,
            menu: false,
            copy: false,
        },
        {
            name: 'visible actions hidden',
            args: 'MarkdownActions:visible;HideMarkdownActions:true',
            button: true,
            menu: false,
            copy: false,
        },
        {
            name: 'visible actions with button hidden',
            args: 'MarkdownActions:visible;HideMarkdownButton:true',
            button: false,
            menu: false,
            copy: true,
        },
    ]) {
        test(`Markdown visibility: ${name}`, async ({page}) => {
            const url = new URL(DOC_PAGE_URL);
            url.searchParams.set('args', args);
            await loadDocumentPage(page, url.toString());

            const controls = page.locator('.dc-controls');
            const markdownButton = page.locator('.dc-doc-page__markdown-button a');
            const markdownMenu = controls.getByRole('button', {
                name: 'Markdown actions',
                exact: true,
            });

            await expect(markdownButton).toHaveCount(button ? 1 : 0);
            await expect(markdownMenu).toHaveCount(menu ? 1 : 0);
            await expect(controls.getByRole('button', {name: 'Copy as Markdown'})).toHaveCount(
                copy ? 1 : 0,
            );
            await expect(
                page.locator('.dc-controls > .dc-controls__divider:last-child'),
            ).toHaveCount(0);

            if (button) {
                await expect(markdownButton).toHaveAttribute('href', '/docs/overview/index.md');
                await page
                    .context()
                    .route('**/docs/overview/index.md', (route) =>
                        route.fulfill({body: '# Markdown companion', contentType: 'text/markdown'}),
                    );
                const popupPromise = page.waitForEvent('popup');
                await markdownButton.click();
                const popup = await popupPromise;
                await expect(popup.locator('body')).toContainText('# Markdown companion');
                await popup.close();
            }
        });
    }

    test('SettingsControl test', async ({page}) => {
        const controls = page.locator('.dc-doc-page__controls');
        const control = controls.locator('button').nth(1);

        await control.click();
        await page.hover('body');

        await expect(page).toHaveScreenshot('SettingsControl-default.png', {
            maxDiffPixelRatio: 0.01,
        });

        const label = page.locator('[title="Wide format"]');

        await label.click();

        await expect(page).toHaveScreenshot('SettingsControl-clicked.png', {
            maxDiffPixelRatio: 0.01,
        });
    });

    test('LangControl test', async ({page}) => {
        const controls = page.locator('.dc-doc-page__controls');
        const control = controls.locator('button').nth(2);

        await control.click();
        await page.hover('body');

        await expect(page).toHaveScreenshot('LangControl-default.png', {
            maxDiffPixelRatio: 0.01,
        });
    });
});
