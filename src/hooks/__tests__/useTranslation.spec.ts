import type * as UIKit from '@gravity-ui/uikit';
import type * as Config from '../../config';
import type * as Translation from '../useTranslation';

import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {expect, test} from '@playwright/test';

function loadComponents() {
    // UIKit imports styles that Node cannot parse in this test runner.
    const css = require.extensions['.css'];
    require.extensions['.css'] = () => undefined;

    try {
        const {configure}: typeof Config = require('../../config');
        const {getConfig}: typeof UIKit = require('@gravity-ui/uikit');
        const {useTranslation}: typeof Translation = require('../useTranslation');

        return {configure, getConfig, useTranslation};
    } finally {
        if (css) {
            require.extensions['.css'] = css;
        } else {
            delete require.extensions['.css'];
        }
    }
}

test('rendering translations preserves the UIKit configuration snapshot', () => {
    const {configure, getConfig, useTranslation} = loadComponents();

    function SettingsLabel() {
        const {t} = useTranslation('controls');

        return createElement('span', null, t('settings-text'));
    }

    const initial = getConfig();

    expect(renderToStaticMarkup(createElement(SettingsLabel))).toBe('<span>Settings</span>');
    expect(getConfig()).toBe(initial);

    try {
        configure({lang: 'ru'});
        const russian = getConfig();

        expect(renderToStaticMarkup(createElement(SettingsLabel))).toBe('<span>Настройки</span>');
        expect(getConfig()).toBe(russian);
    } finally {
        configure({lang: initial.lang});
    }
});
