import {readFileSync} from 'fs';
import {resolve} from 'path';
import {expect, test} from '@playwright/test';

import {
    MIN_DIALOG_HEIGHT,
    MOBILE_DIALOG,
    getDialogViewport,
    isUsableDialogHeight,
} from '../dialogViewport';

test('matches the mobile media query and sizes in the stylesheets', () => {
    const read = (path: string) => readFileSync(resolve(__dirname, path), 'utf8');
    const variables = read('../../../../styles/variables.scss');
    const modal = read('../../NeuroExpertModal.scss');
    const breakpoint = (name: string) =>
        variables.match(new RegExp(`'${name}':\\s*(\\d+px)`))?.[1] ?? `missing ${name}`;
    const scssQuery = (value: string) =>
        value.replace(/map\.get\(variables\.\$screenBreakpoints, '(\w+)'\)/g, (_, name) =>
            breakpoint(name),
        );

    const query = modal.match(/@media ([^{]*\(pointer: coarse\)[^{]*?)\s*\{/)?.[1] ?? '';
    expect(scssQuery(query).replace(/\s+/g, ' ')).toBe(MOBILE_DIALOG);
    expect(modal).toContain(`$close-button-size: ${MIN_DIALOG_HEIGHT}px;`);
});

test('keeps the layout still across rounded iPhone 17e Safari pinch samples', () => {
    const initial = getDialogViewport({width: 390, height: 699, scale: 1, offsetTop: 0}, 390);
    expect(initial).toEqual({layoutHeight: 699, height: 699, top: 0});

    // Safari 27.2 on the iPhone 17e simulator, then a pinch with a delayed scale update.
    for (const sample of [
        {width: 241, height: 432, scale: 1.5977962017059326, offsetTop: 115},
        {width: 200, height: 358, scale: 1.95, offsetTop: 163},
        {width: 194, height: 347, scale: 1.95, offsetTop: 169},
    ]) {
        expect(getDialogViewport(sample, 390, initial)).toEqual(initial);
    }
});

test('updates the offset for a keyboard resize at high zoom but leaves subsequent pans alone', () => {
    const keyboard = {width: 194, height: 181, scale: 1.95, offsetTop: 195};
    const layout = getDialogViewport(keyboard, 390, {layoutHeight: 699, height: 699, top: 0});
    expect(layout).toEqual({layoutHeight: 364, height: 364, top: 195});
    expect(getDialogViewport({...keyboard, offsetTop: 245}, 390, layout)).toEqual(layout);
    expect(getDialogViewport({...keyboard, height: 347, offsetTop: 0}, 390, layout)).toEqual({
        layoutHeight: 698,
        height: 698,
        top: 0,
    });
});

test('follows keyboard panning at native scale and clamps negative heights', () => {
    const viewport = {width: 844, height: 92, scale: 1, offsetTop: 148};
    const layout = getDialogViewport(viewport, 844, {layoutHeight: 92, height: 92, top: 0});
    expect(layout).toEqual({layoutHeight: 92, height: 92, top: 148});
    expect(getDialogViewport({...viewport, height: -8}, 844, layout).height).toBe(0);
});

test('treats areas shorter than the close button as unusable', () => {
    // Safari 27.2 on an iPhone 17e and 17 Pro Max in landscape with the keyboard open.
    for (const height of [-44, -8, 0, 6, MIN_DIALOG_HEIGHT - 1]) {
        expect(isUsableDialogHeight({height})).toBe(false);
    }
    // Enough for the compact row on an iPhone 17 Pro Max rotated before typing.
    expect(isUsableDialogHeight({height: 42})).toBe(true);
    expect(isUsableDialogHeight({height: MIN_DIALOG_HEIGHT})).toBe(true);
});

test('falls back to the reported scale when the visual width is unavailable', () => {
    expect(getDialogViewport({width: 0, height: 180, scale: 2, offsetTop: 20}, 390)).toEqual({
        layoutHeight: 360,
        height: 360,
        top: 20,
    });
});

test('fits a focused chat above the keyboard without chasing zoomed pans', () => {
    const initial = getDialogViewport({width: 390, height: 844, scale: 1, offsetTop: 0}, 390);
    const keyboard = {width: 312, height: 300, scale: 1.25, offsetTop: 140};
    const layout = getDialogViewport(keyboard, 390, initial, true);
    expect(layout).toEqual({layoutHeight: 375, height: 300, top: 140});
    expect(getDialogViewport({...keyboard, offsetTop: 210}, 390, layout, true)).toEqual(layout);
    const reset = {width: 390, height: 375, scale: 1, offsetTop: 0};
    expect(getDialogViewport(reset, 390, layout, true).height).toBe(375);
});
