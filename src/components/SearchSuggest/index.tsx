import type {KeyboardEvent, MouseEventHandler, SyntheticEvent} from 'react';
import type {ISearchProvider} from '../../models';
import type {SearchSuggestItem, SearchSuggestLinkableItem} from './types';
import type {List as LegacyList} from '@gravity-ui/uikit/legacy';

import React, {
    forwardRef,
    useCallback,
    useEffect,
    useImperativeHandle,
    useMemo,
    useRef,
    useState,
} from 'react';
import {Icon, Popup} from '@gravity-ui/uikit';
import {Xmark} from '@gravity-ui/icons';
import block from 'bem-cn-lite';
import uniqueId from 'lodash/uniqueId';

import {CommonAnalyticsEvent, useAnalytics} from '../../shared/libs/analytics';
import {useTranslation, useVirtualElementRef} from '../../hooks';

import {SuggestItemType} from './types';
import {useAiActionItem} from './useAiAction';
import {SearchInput} from './SearchInput';
import {Suggest} from './Suggest';
import {renderSuggestItem} from './SuggestItem';
import {useFocus} from './useFocus';
import './index.scss';

const b = block('dc-search-suggest');

export type {
    SearchSuggestActionItem,
    SearchSuggestItem,
    SearchSuggestLinkableItem,
    SearchSuggestPageItem,
} from './types';
export {SuggestItemType} from './types';
export {AiIcon} from './AiIcon';
export {useAiActionItem} from './useAiAction';

export interface SearchSuggestProps {
    provider: ISearchProvider;
    placeholder?: string;
    classNameContainer?: string;
    classNameClose?: string;
    className?: string;
    onFocus?: (event: SyntheticEvent) => void;
    onBlur?: (event: SyntheticEvent) => void;
    startContent?: React.ReactNode;
    endContent?: React.ReactNode;
    closeButton?: boolean;
    withAllResults?: boolean;
    allResultsTitle?: string;
    focusFirstSearchResult?: boolean;
    hasClear?: boolean;
    withFocusOverlay?: boolean;
    popupHeader?: React.ReactNode;
    emptyState?: React.ReactNode;
    onAiAction?: (query: string) => void;
}

export interface SearchSuggestApi {
    /**
     * Shows suggestions for the retained query, for example after Escape or AI selection.
     * Overrides a blur that is still pending, so a host button can reopen the list.
     * Calls made synchronously from the `onFocus` callback are ignored: the focus
     * notification is delayed and must not reopen a list the reader has dismissed.
     */
    open(): void;

    /**
     * Hides suggestions without clearing the query. If the field keeps focus,
     * typing or pressing Arrow Down shows them again.
     */
    close(): void;
}

function firstHeaderControl(header: HTMLElement | null) {
    const controls = header?.querySelectorAll<HTMLElement>(
        'button, input, select, textarea, a[href], [tabindex]',
    );

    return Array.from(controls ?? []).find((control) => {
        // Floating UI temporarily removes portal controls from the tab order
        // while focus is outside. It saves the original tab index here.
        const tabIndex = control.getAttribute('data-tabindex') ?? control.tabIndex;
        return (
            Number(tabIndex) >= 0 &&
            !control.matches(':disabled') &&
            !control.closest('[inert]') &&
            control.getClientRects().length > 0 &&
            getComputedStyle(control).visibility === 'visible'
        );
    });
}

function focusHeader(event: KeyboardEvent<HTMLElement>, header: HTMLElement | null) {
    if (event.key !== 'Tab' || event.shiftKey) {
        return false;
    }

    const control = firstHeaderControl(header);
    if (!control) {
        return false;
    }

    event.preventDefault();
    control.focus();
    return true;
}

const MIMIC_PC_CONTROL = 'pc-control pc-control_size_l pc-control_theme_primary';

function CloseButton({onClick, className}: {onClick: MouseEventHandler; className?: string}) {
    const {t} = useTranslation('search');

    return (
        <button
            type="button"
            aria-label={t('search_close')}
            className={b('close', [MIMIC_PC_CONTROL, className].join(' '))}
            onClick={onClick}
        >
            <Icon data={Xmark} size={24} />
        </button>
    );
}

export const SearchSuggest = forwardRef<SearchSuggestApi, SearchSuggestProps>((props, api) => {
    const {t} = useTranslation('search');

    const {
        provider,
        className,
        classNameContainer,
        classNameClose,
        placeholder = t('search_placeholder'),
        startContent,
        endContent,
        closeButton,
        onBlur,
        withAllResults = true,
        focusFirstSearchResult = false,
        hasClear = false,
        withFocusOverlay = false,
        popupHeader,
        emptyState,
        onAiAction,
    } = props;
    const analytics = useAnalytics();
    const href = useRef<HTMLAnchorElement>(null);
    const input = useRef<HTMLElement>(null);
    const [suggest, setSuggest] = useState<LegacyList<SearchSuggestItem> | null>(null);
    const id = useMemo(uniqueId, []);
    const header = useRef<HTMLDivElement>(null);
    const [query, setQuery] = useState('');
    const [active, setActive] = useState<undefined | number>(undefined);
    const {focused, setFocused, handlers, onItemPointerDown, isFocusPending, notifyingFocus} =
        useFocus(props);
    const [dismissed, setDismissed] = useState(false);
    const popupOpen = Boolean(query && focused && !dismissed);
    const activeIndex = active ?? (focusFirstSearchResult ? 0 : undefined);
    const [box, watch] = useVirtualElementRef(input.current);

    const setListRef = useCallback((list: LegacyList<SearchSuggestItem> | null) => {
        setSuggest(list);
        // After a blur the next list may contain only the AI action until results arrive.
        if (!list) {
            setActive(undefined);
        }
    }, []);

    const renderItem = useCallback(
        (item: SearchSuggestItem) => renderSuggestItem(item, onItemPointerDown),
        [onItemPointerDown],
    );

    const dismiss = useCallback(() => {
        setActive(undefined);
        setDismissed(true);
    }, []);

    const open = useCallback(() => {
        // A host can echo the delayed focus event after Escape or AI selection.
        if (notifyingFocus.current) {
            return;
        }
        setDismissed(false);
        if (!isFocusPending()) {
            setFocused(true);
        }
    }, [isFocusPending, notifyingFocus, setFocused]);

    const selectAi = useCallback(
        (value: string) => {
            dismiss();
            onAiAction?.(value);
        },
        [dismiss, onAiAction],
    );
    const aiActionItem = useAiActionItem({
        query,
        onAiAction: onAiAction && selectAi,
    });

    const submitItem = useCallback(
        (link: string) => {
            if (href.current) {
                href.current.href = link;
                href.current.click();
            }
        },
        [href],
    );

    const page = provider.link(query);
    const onKeyDown = useCallback(
        (event: KeyboardEvent<HTMLElement>) => {
            if (event.nativeEvent.isComposing || !query) {
                return;
            }
            if (popupOpen && focusHeader(event, header.current)) {
                return;
            }
            // Full search is independent of the suggestion list, including after Escape.
            if (
                event.key === 'Enter' &&
                withAllResults &&
                !focusFirstSearchResult &&
                active === undefined &&
                page
            ) {
                event.preventDefault();
                submitItem(page);
                return;
            }
            // A quick key press can precede the delayed focus notification.
            if (dismissed || (!focused && !isFocusPending())) {
                if (event.key === 'ArrowDown') {
                    event.preventDefault();
                    open();
                }
                return;
            }
            if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                dismiss();
                return;
            }
            // The list mounts only after the delayed focus opens the popup. Until then,
            // Enter selects the AI action that would be the default first row.
            const listMounted = suggest !== null;
            if (event.key === 'Enter' && focusFirstSearchResult && aiActionItem && !listMounted) {
                event.preventDefault();
                aiActionItem.onClick();
                return;
            }
            suggest?.onKeyDown(event);
        },
        [
            query,
            popupOpen,
            focused,
            isFocusPending,
            open,
            dismiss,
            dismissed,
            suggest,
            active,
            submitItem,
            page,
            withAllResults,
            focusFirstSearchResult,
            aiActionItem,
        ],
    );

    const onHeaderKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.defaultPrevented || event.nativeEvent.isComposing) {
            return;
        }

        if (event.key === 'Escape') {
            // Let an open nested select handle its own Escape first.
            if (event.currentTarget.querySelector('[aria-expanded="true"]')) {
                return;
            }
            event.preventDefault();
            event.stopPropagation();
            input.current?.querySelector('input')?.focus();
            dismiss();
        } else if (
            event.key === 'Tab' &&
            event.shiftKey &&
            event.target === firstHeaderControl(event.currentTarget)
        ) {
            event.preventDefault();
            input.current?.querySelector('input')?.focus();
        }
    };

    const close = useCallback(() => {
        setActive(undefined);
        setFocused(false);
        setDismissed(false);
    }, [setFocused]);

    const updateQuery = useCallback(
        (value: string) => {
            setQuery(value);
            setActive(undefined);
            // A delayed host close can leave the input focused with no suggestions.
            if (value && (!focused || dismissed)) {
                open();
            }
        },
        [dismissed, focused, open],
    );

    const clearQuery = useCallback(() => {
        setQuery('');
    }, [setQuery]);

    const onSubmit = useCallback(
        (item: SearchSuggestItem | undefined, _index?: number, fromKeyboard?: boolean) => {
            if (!fromKeyboard || !item || item.disabled) {
                return;
            }

            if (item.type === SuggestItemType.Action) {
                item.onClick();
                return;
            }

            submitItem((item as SearchSuggestLinkableItem).link);
        },
        [submitItem],
    );

    const onClose = useCallback(
        (event: SyntheticEvent) => {
            close();
            clearQuery();
            onBlur?.(event);
        },
        [close, clearQuery, onBlur],
    );

    const onOutsideClick = useCallback(() => {
        if (focused) {
            close();
        }
    }, [focused, close]);

    useEffect(() => provider.init(), [provider]);
    useEffect(() => {
        if (focused) {
            analytics.track(CommonAnalyticsEvent.DOCS_SEARCH_CLICK);

            return watch();
        }

        return () => {};
    }, [analytics, focused, watch]);

    useImperativeHandle(api, () => ({open, close}), [open, close]);

    const wrapperClassName = [b('wrapper', {focused}), classNameContainer]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={wrapperClassName}>
            {withFocusOverlay && focused && (
                <div className={b('overlay')} onClick={onOutsideClick} />
            )}
            <a ref={href} href="#" hidden aria-hidden />
            <SearchInput
                onFocus={(event) => {
                    if (header.current?.contains(event.relatedTarget)) {
                        return;
                    }
                    setDismissed(false);
                    handlers.onFocus(event);
                }}
                onBlur={(event) => {
                    if (!header.current?.contains(event.relatedTarget)) {
                        handlers.onBlur(event);
                    }
                }}
                ref={input}
                id={`dc-${id}-input`}
                size="l"
                className={b(null, className)}
                text={query}
                onUpdate={updateQuery}
                onKeyDown={onKeyDown}
                autoFocus={focused}
                placeholder={placeholder}
                startContent={startContent}
                endContent={!focused && endContent}
                controlProps={{
                    'aria-controls': popupOpen ? `dc-popup-${id}` : undefined,
                    'aria-expanded': popupOpen,
                    'aria-activedescendant':
                        !popupOpen || !suggest || activeIndex === undefined
                            ? undefined
                            : `dc-${id}-list-item-${activeIndex}`,
                }}
                hasClear={hasClear}
            />
            {closeButton && focused && <CloseButton onClick={onClose} className={classNameClose} />}
            {input.current && (
                <Popup
                    open={popupOpen}
                    // Arrow keys and Escape keep focus in the combobox. Restoring it on
                    // unmount would steal focus from the next Tab target or the chat.
                    returnFocus={false}
                    onOpenChange={(open, _event, reason) => {
                        if (!open && reason === 'outside-press') {
                            onOutsideClick();
                        }
                    }}
                    id={`dc-popup-${id}`}
                    className={b('popup', {scoped: Boolean(popupHeader)})}
                    style={{width: box.width}}
                    zIndex={1002}
                    anchorElement={input.current}
                    strategy="fixed"
                >
                    {popupHeader && (
                        <div
                            ref={header}
                            className={b('header')}
                            onKeyDown={onHeaderKeyDown}
                            onBlur={(event) => {
                                if (
                                    !event.currentTarget.contains(event.relatedTarget) &&
                                    !input.current?.contains(event.relatedTarget)
                                ) {
                                    handlers.onBlur(event);
                                }
                            }}
                        >
                            {popupHeader}
                        </div>
                    )}
                    <Suggest
                        ref={setListRef}
                        id={`dc-${id}-list`}
                        query={query}
                        provider={provider}
                        withAllResults={withAllResults}
                        allResultsTitle={props.allResultsTitle}
                        scoped={Boolean(popupHeader)}
                        activeItemIndex={activeIndex}
                        // Clearing the default row leaves it highlighted but unreachable by Enter.
                        deactivateOnLeave={!focusFirstSearchResult || activeIndex !== 0}
                        renderItem={renderItem}
                        onItemClick={onSubmit}
                        onChangeActive={setActive}
                        emptyState={emptyState}
                        prependItems={aiActionItem ? [aiActionItem] : undefined}
                    />
                </Popup>
            )}
        </div>
    );
});

SearchSuggest.displayName = 'SearchSuggest';
