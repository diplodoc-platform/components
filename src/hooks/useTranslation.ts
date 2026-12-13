import {useTranslation as useTranslationI18N} from 'react-i18next';

import {configureI18N} from '../config/i18n';

export function useTranslation(
    ...args: Parameters<typeof useTranslationI18N>
): ReturnType<typeof useTranslationI18N> {
    // Configure only translations here. Updating UIKit during render invalidates its subscribers.
    configureI18N({});
    return useTranslationI18N(...args);
}
