import type {ISearchProvider, ISearchResult, TFunction} from '../../models';
import type {SearchGroup, SearchSuggestItem} from './types';

import {useEffect, useMemo, useRef, useState} from 'react';
import debounce from 'lodash/debounce';

import {useTranslation} from '../../hooks';

import {SuggestItemType} from './types';

type Link = (query: string) => string | null;
type Zalgo<T> = Promise<T> | T;
type Items = Zalgo<SearchSuggestItem[] | null>;
type UseProviderOptions = {
    withAllResults?: boolean;
    allResultsTitle?: string;
};

const caches = new WeakMap<ISearchProvider, Map<string, SearchSuggestItem[]>>();

function providerCache(provider: ISearchProvider) {
    let cache = caches.get(provider);
    if (!cache) {
        cache = new Map();
        caches.set(provider, cache);
    }
    return cache;
}

export function useProvider(
    provider: ISearchProvider,
    query: string,
    options: UseProviderOptions = {},
): Items {
    const {withAllResults = true, allResultsTitle} = options;
    const wait = useRef<Zalgo<SearchSuggestItem[] | null>>(null);
    const [result, setResult] = useState<{key: string; items: Items; provider: ISearchProvider}>();
    const cache = providerCache(provider);
    const cacheKey = JSON.stringify([withAllResults, allResultsTitle, query]);
    // Read the provider cache only when the key changes. Results fetched for the
    // current key arrive through `result`, so a later cache write needs no re-render.
    const cached = useMemo(() => cache.get(cacheKey), [cache, cacheKey]);
    const {t} = useTranslation('search-suggest');

    const suggest = useMemo(
        () =>
            debounce((query: string, key: string) => {
                const promise = (wait.current = (async () => {
                    try {
                        const data = await provider.suggest(query);
                        const items = format(
                            query,
                            data,
                            (args) => provider.link(args),
                            t,
                            withAllResults,
                            allResultsTitle,
                        );

                        cache.set(key, items);
                        setTimeout(() => cache.delete(key), 30000);

                        return items;
                    } catch {
                        return [
                            {
                                type: SuggestItemType.Text,
                                title: t('search-suggest_error-text'),
                                disabled: true,
                            },
                        ] as SearchSuggestItem[];
                    }
                })());

                setResult({key, provider, items: promise});

                promise.then((items) => {
                    if (wait.current === promise) {
                        setResult({key, provider, items});
                    }
                });
            }, 300),
        [cache, t, provider, withAllResults, allResultsTitle],
    );

    useEffect(() => {
        wait.current = null;

        if (query && !cached) {
            suggest(query, cacheKey);
        } else {
            setResult(undefined);
        }

        return suggest.cancel;
    }, [query, suggest, cacheKey, cached]);

    return (
        cached ?? (result?.provider === provider && result.key === cacheKey ? result.items : null)
    );
}

function format(
    query: string,
    items: ISearchResult[],
    link: Link,
    t: TFunction,
    withAllResults: boolean,
    allResultsTitle?: string,
) {
    const page = link(query);
    const preparedItems: SearchSuggestItem[] = [];
    const groupedItemsMap = {} as Record<string, SearchGroup>;

    items.forEach((item) => {
        if (item.type === SuggestItemType.Action) {
            preparedItems.push({
                type: SuggestItemType.Action,
                title: item.title,
                description: item.description || '',
                onClick: item.onClick,
                icon: item.icon,
                hint: item.hint,
            });
            return;
        }

        if (item.type === SuggestItemType.Page) {
            preparedItems.push({
                type: SuggestItemType.Page,
                title: item.title,
                link: item.link,
                description: item.description,
                source: item.source,
                breadcrumbs: item.breadcrumbs,
                icon: item.icon,
                hint: item.hint,
            });
            return;
        }

        if (item.type === SuggestItemType.Link) {
            preparedItems.push({
                type: SuggestItemType.Link,
                title: item.title,
                link: item.link,
                icon: item.icon,
                hint: item.hint,
            });
            return;
        }

        groupedItemsMap[item.type] = groupedItemsMap[item.type] || {type: item.type, items: []};
        groupedItemsMap[item.type].items.push({
            type: SuggestItemType.Page,
            title: item.title,
            link: item.link,
            description: item.description,
            breadcrumbs: item.breadcrumbs,
            icon: item.icon,
            hint: item.hint,
        });
    });

    const groups = Object.values(groupedItemsMap);

    const groupedItems =
        groups.length === 1
            ? groups[0].items
            : groups.reduce((result, group) => {
                  if (result.length) {
                      result.push({
                          type: SuggestItemType.Delimiter,
                          disabled: true,
                      });
                  }

                  result.push({
                      type: SuggestItemType.Group,
                      title: t(`search-item_type-${group.type}`, t('search-item_type-main')),
                      disabled: true,
                  });

                  return result.concat(group.items as SearchSuggestItem[]);
              }, [] as SearchSuggestItem[]);

    const result = preparedItems.concat(groupedItems);

    if (withAllResults && (result.length > 0 || allResultsTitle) && page) {
        result.push({
            type: SuggestItemType.Link,
            title: allResultsTitle || t('search-suggest_all-results'),
            link: page,
            allResults: true,
        });
    }

    return result;
}
