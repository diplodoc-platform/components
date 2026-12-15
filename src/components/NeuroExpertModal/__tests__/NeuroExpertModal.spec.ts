import type {Page} from '@playwright/test';

import {expect, test} from '@playwright/test';

import {BASE_URL} from '../../constants';

const PROJECTS_URL = 'https://expert.yandex.ru/expert/projects';
const CHAT_URL = `${PROJECTS_URL}/example/iframe`;
const OTHER_CHAT_URL = `${PROJECTS_URL}/example-other/iframe`;

test.beforeEach(async ({page}) => {
    await page.route(`${PROJECTS_URL}/*/iframe**`, (route) =>
        route.fulfill({
            contentType: 'text/html',
            body: `<!doctype html><style>input {position: fixed; bottom: 4px}</style>
                <p>A sentence that wraps onto several lines makes changes to the width of the chat observable when zooming or panning.</p>
                <input aria-label="Chat input"><ul></ul>
                <script>
                    window.addEventListener('test-chat-ready', () => {
                        window.addEventListener('message', ({data}) => {
                            if (data.type === 'send-message') {
                                const message = document.createElement('li');
                                message.textContent = data.payload.text;
                                document.querySelector('ul').append(message);
                            }
                        });
                        parent.postMessage({type: 'chat-mounted'}, '*');
                    });
                </script>`,
        }),
    );
    await page.goto(
        `${BASE_URL}/iframe.html?id=components-neuroexpertmodal--neuro-expert-modal&viewMode=story`,
    );
});

function getChat(page: Page) {
    const iframe = page.locator('.dc-neuro-expert-modal iframe');
    const chat = iframe.contentFrame();
    const input = chat.getByRole('textbox', {name: 'Chat input'});
    const messages = chat.getByRole('listitem');
    const finishLoading = () =>
        input.evaluate((element) => {
            const frame = element.ownerDocument.defaultView;
            frame?.dispatchEvent(new Event('test-chat-ready'));
        });

    return {iframe, input, messages, finishLoading};
}

async function expectControlsInside(
    page: Page,
    x: number,
    y: number,
    width: number,
    height: number,
) {
    const {iframe, input} = getChat(page);
    const caption = page.locator('.dc-neuro-expert-modal__header-caption');
    const close = page.locator('.g-dialog-btn-close__btn');
    await expect
        .poll(async () => {
            const controls = await Promise.all([
                iframe.boundingBox(),
                input.boundingBox(),
                caption.boundingBox(),
                close.boundingBox(),
            ]);
            return controls.every(
                (box) =>
                    box &&
                    box.width > 0 &&
                    box.height > 0 &&
                    box.x >= x - 1 &&
                    box.y >= y - 1 &&
                    box.x + box.width <= x + width + 1 &&
                    box.y + box.height <= y + height + 1,
            );
        })
        .toBe(true);
}

async function setVisualViewport(
    page: Page,
    width: number,
    height: number,
    scale = 1,
    offsetLeft = 0,
    offsetTop = 0,
) {
    await page.evaluate(
        (geometry) => {
            const viewport = window.visualViewport;
            if (!viewport) {
                throw new Error('This test requires VisualViewport');
            }
            for (const [key, value] of Object.entries(geometry)) {
                Object.defineProperty(viewport, key, {configurable: true, value});
            }
            viewport.dispatchEvent(new Event('resize'));
            viewport.dispatchEvent(new Event('scroll'));
        },
        {width, height, scale, offsetLeft, offsetTop},
    );
}

async function chatLayout(page: Page) {
    const {iframe} = getChat(page);
    const frameBox = await iframe.boundingBox();
    const lines = await iframe
        .contentFrame()
        .locator('p')
        .evaluate((p) => {
            const range = p.ownerDocument.createRange();
            range.selectNodeContents(p);
            return Array.from(range.getClientRects(), ({x, y, width, height}) => ({
                x,
                y,
                width,
                height,
            }));
        });
    const row = await page
        .locator('.dc-neuro-expert-modal')
        .evaluate((el) => getComputedStyle(el).flexDirection);
    return {frameBox, lines, row};
}

test.describe('mobile chat layout', () => {
    const portrait = {width: 390, height: 844};
    test.use({hasTouch: true, viewport: portrait});

    async function openPortraitChat(page: Page) {
        const {iframe, finishLoading} = getChat(page);
        await page.getByRole('button', {name: 'Open empty chat'}).click();
        await finishLoading();
        await expectControlsInside(page, 0, 0, portrait.width, portrait.height);
        await expect.poll(async () => (await iframe.boundingBox())?.width).toBe(portrait.width);
        return chatLayout(page);
    }

    test('preserves line breaks while panning at high zoom', async ({page}) => {
        const initial = await openPortraitChat(page);
        expect(initial.lines.length).toBeGreaterThan(1);
        const zoom = 5;
        const topLeft = {x: 35, y: 40};
        const bottomRight = {x: 250, y: 600};
        for (const {x, y} of [topLeft, bottomRight]) {
            await setVisualViewport(
                page,
                portrait.width / zoom,
                portrait.height / zoom,
                zoom,
                x,
                y,
            );
            await expect.poll(() => chatLayout(page)).toEqual(initial);
        }
    });

    test('anchors the zoomed chat once when the keyboard opens', async ({page}) => {
        const initial = await openPortraitChat(page);
        const zoom = 5;
        const width = portrait.width / zoom;
        const heightAboveKeyboard = 425;
        const keyboardTopOffset = 200;
        const dialog = page.getByRole('dialog');
        await setVisualViewport(page, width, portrait.height / zoom, zoom);
        await setVisualViewport(
            page,
            width,
            heightAboveKeyboard / zoom,
            zoom,
            120,
            keyboardTopOffset,
        );
        await expect
            .poll(async () => (await dialog.boundingBox())?.height)
            .toBe(heightAboveKeyboard);
        await expect.poll(async () => (await dialog.boundingBox())?.y).toBe(keyboardTopOffset);

        // A subsequent pan moves the viewport without moving the dialog.
        await setVisualViewport(page, width, heightAboveKeyboard / zoom, zoom, 120, 310);
        await expect.poll(async () => (await dialog.boundingBox())?.y).toBe(keyboardTopOffset);
        expect((await chatLayout(page)).lines).toEqual(initial.lines);
        await setVisualViewport(page, portrait.width, heightAboveKeyboard, 1, 0, 25);
        await expectControlsInside(page, 0, 25, portrait.width, heightAboveKeyboard);
        await getChat(page).input.fill('Still editable');
        await setVisualViewport(page, portrait.width, portrait.height);
        await expect.poll(() => chatLayout(page)).toEqual(initial);
        await page.locator('.g-dialog-btn-close__btn').click();
        await expect(dialog).toBeHidden();
    });

    test('fits the header and focused chat input vertically when the keyboard opens after zoom', async ({
        page,
    }) => {
        const {input} = getChat(page);
        const initial = await openPortraitChat(page);
        const zoom = 1.25;
        const width = portrait.width / zoom;
        const heightAboveKeyboard = 300;
        await setVisualViewport(page, width, portrait.height / zoom, zoom, 66, 140);
        await input.focus();
        await setVisualViewport(page, width, heightAboveKeyboard, zoom, 66, 140);
        await expectControlsInside(page, 0, 140, portrait.width, heightAboveKeyboard);
        expect((await chatLayout(page)).lines).toEqual(initial.lines);
        await input.fill('Still editable');
        await setVisualViewport(page, portrait.width, portrait.height);
        await expect.poll(() => chatLayout(page)).toEqual(initial);
        await expect(input).toHaveValue('Still editable');
    });

    test('keeps the phrase still when Safari reports a stale scale during a pinch', async ({
        page,
    }) => {
        await page.getByRole('button', {name: 'Open empty chat'}).click();
        await getChat(page).finishLoading();
        await setVisualViewport(page, 390, 699);
        await expect.poll(async () => (await getChat(page).iframe.boundingBox())?.width).toBe(390);
        const layout = await chatLayout(page);
        // Consecutive samples from the same two-finger gesture on an iPhone 17e.
        await setVisualViewport(page, 200, 358, 1.95, 92, 163);
        await expect.poll(() => chatLayout(page)).toEqual(layout);
        await setVisualViewport(page, 194, 347, 1.95, 98, 169);
        await expect.poll(() => chatLayout(page)).toEqual(layout);
        await setVisualViewport(page, 194, 181, 1.95, 98, 195);
        await expect
            .poll(async () => (await page.getByRole('dialog').boundingBox())?.height)
            .toBe(364);
    });

    test('uses the compact row only for a short landscape layout with sufficient width', async ({
        page,
    }) => {
        const {iframe, input, finishLoading} = getChat(page);
        await page.getByRole('button', {name: 'Open empty chat'}).click();
        await finishLoading();
        await page.setViewportSize({width: 844, height: 390});
        await expect.poll(async () => (await iframe.boundingBox())?.width).toBe(844);
        const landscape = await chatLayout(page);
        expect(landscape.row).toBe('column');
        await setVisualViewport(page, 211, 97.5, 4, 110, 70);
        await expect.poll(() => chatLayout(page)).toEqual(landscape);

        // Keyboard first at native scale, then pinch with the keyboard still open.
        await setVisualViewport(page, 844, 92, 1, 0, 148);
        await expectControlsInside(page, 0, 148, 844, 92);
        const keyboard = await chatLayout(page);
        expect(keyboard.row).toBe('row');
        await setVisualViewport(page, 211, 23, 4, 80, 175);
        await expect.poll(async () => (await iframe.boundingBox())?.height).toBe(92);
        await expect.poll(() => chatLayout(page)).toEqual(keyboard);
        // Zoom rounding must not move the row across the 10rem threshold.
        await setVisualViewport(page, 844, 161);
        const nearThreshold = await chatLayout(page);
        expect(nearThreshold.row).toBe('column');
        await setVisualViewport(page, 169, 32, 5, 120, 85);
        await expect.poll(() => chatLayout(page)).toEqual(nearThreshold);
        await input.fill('Landscape question');
        // Safari can report a negative height. Keep the close button rendered
        // at the layout height instead of collapsing the dialog.
        const overlay = page.locator('.dc-neuro-expert-modal__modal');
        await setVisualViewport(page, 844, -8);
        await expect
            .poll(() =>
                overlay.evaluate((el: HTMLElement) =>
                    el.style.getPropertyValue('--dc-chat-viewport-height'),
                ),
            )
            .toBe('');
        await expect
            .poll(async () => (await page.getByRole('dialog').boundingBox())?.height)
            .toBe(390);
        await expect(page.locator('.g-dialog-btn-close__btn')).toBeInViewport();
        await setVisualViewport(page, 844, 390);
        await expect.poll(() => chatLayout(page)).toEqual(landscape);

        await page.setViewportSize({width: 360, height: 300});
        await setVisualViewport(page, 360, 140);
        await expect.poll(async () => (await chatLayout(page)).row).toBe('column');
        await expectControlsInside(page, 0, 0, 360, 140);
        await expect(input).toHaveValue('Landscape question');
    });
});

test('keeps the wide desktop dialog centered at its usual size', async ({page}) => {
    await page.setViewportSize({width: 1440, height: 900});
    await page.getByRole('button', {name: 'Open empty chat'}).click();
    await getChat(page).finishLoading();
    const content = page.locator('.dc-neuro-expert-modal__modal .g-modal__content');
    await expect.poll(async () => (await content.boundingBox())?.width).toBe(720);
    const before = await content.boundingBox();
    expect(before?.height).toBe(630);
    expect(before?.x).toBeCloseTo(360, 0);
    const overlay = page.locator('.dc-neuro-expert-modal__modal');
    const inlineHeight = () =>
        overlay.evaluate((el: HTMLElement) =>
            el.style.getPropertyValue('--dc-chat-viewport-height'),
        );
    expect(await inlineHeight()).toBe('');
    await setVisualViewport(page, 720, 450, 2, 45, 50);
    await expect.poll(() => content.boundingBox()).toEqual(before);
    expect(await inlineHeight()).toBe('');

    await page.setViewportSize({width: 769, height: 900});
    await setVisualViewport(page, 769, 400, 1, 0, 130);
    await expect.poll(inlineHeight).toBe('400px');
    await expectControlsInside(page, 0, 130, 769, 400);
    await page.setViewportSize({width: 770, height: 900});
    await expect.poll(inlineHeight).toBe('');
    await setVisualViewport(page, 770, 360, 1, 0, 50);
    expect(await inlineHeight()).toBe('');
    expect(
        await overlay.evaluate((el: HTMLElement) =>
            el.style.getPropertyValue('--dc-chat-viewport-top'),
        ),
    ).toBe('');
});

test('waits for the new chat to mount before sending the first question', async ({page}) => {
    const {iframe, input, messages, finishLoading} = getChat(page);

    await page.getByRole('button', {name: 'Open empty chat'}).click();
    await expect(iframe).toHaveAttribute('src', `${CHAT_URL}?createChatOnInit=true`);
    await finishLoading();
    await expect(page.locator('.dc-neuro-expert-modal__loader')).toHaveCount(0);
    await input.fill('A question draft');
    await expect(messages).toHaveCount(0);
    await page.locator('.g-dialog-btn-close__btn').click();

    await page.getByRole('button', {name: 'Open with a question'}).click();
    await expect(iframe).toHaveAttribute('src', CHAT_URL);
    await expect(page.locator('.dc-neuro-expert-modal__loader')).toBeVisible();
    await finishLoading();
    await expect(messages).toHaveText('First question');
});

test('keeps a previous question out of a different project', async ({page}) => {
    const {iframe, input, messages, finishLoading} = getChat(page);
    const openChat = page.getByRole('button', {name: 'Open with a question'});
    const switchProject = page.getByRole('button', {name: 'Switch project', includeHidden: true});

    await openChat.click();
    await expect(iframe).toHaveAttribute('src', CHAT_URL);
    await finishLoading();
    await expect(messages).toHaveText('First question');

    for (const url of [OTHER_CHAT_URL, CHAT_URL]) {
        // Simulate the host application changing projects while its dialog is open.
        await switchProject.evaluate((button: HTMLButtonElement) => button.click());
        await expect(iframe).toHaveAttribute('src', url);
        await finishLoading();
        await expect(page.locator('.dc-neuro-expert-modal__loader')).toHaveCount(0);
        await input.fill('A question draft');
        await expect(messages).toHaveCount(0);
    }

    await page.locator('.g-dialog-btn-close__btn').click();
    await openChat.click();
    await expect(messages).toHaveText('First question');
});
