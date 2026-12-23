import type {ReactNode} from 'react';
import type {ISearchProvider} from '../../models';
import type {SearchSuggestActionItem, SearchSuggestItem} from './types';
import type {ListItemData} from '@gravity-ui/uikit/legacy';

import {forwardRef, memo} from 'react';
import {Loader} from '@gravity-ui/uikit';
import {List as LegacyList} from '@gravity-ui/uikit/legacy';
import block from 'bem-cn-lite';
import pick from 'lodash/pick';

import {useTranslation} from '../../hooks';

import {SuggestItemType} from './types';
import {useProvider} from './useProvider';
import './index.scss';

const b = block('dc-search-suggest');

const SuggestLoader = memo(() => {
    return (
        <div className={b('loader')}>
            <Loader />
        </div>
    );
});

SuggestLoader.displayName = 'SuggestLoader';

const SuggestEmpty = memo<{query: string; emptyState?: ReactNode}>(({query, emptyState}) => {
    const {t} = useTranslation('search-suggest');

    return (
        <div className={b('list', {empty: true})}>
            {emptyState === undefined ? t('search-suggest_not-found', {query}) : emptyState}
        </div>
    );
});

SuggestEmpty.displayName = 'SuggestEmpty';

type SuggestListProps = {
    id: string;
    items: SearchSuggestItem[];
    renderItem: (item: SearchSuggestItem) => ReactNode;
    onItemClick: (
        item: ListItemData<SearchSuggestItem>,
        index?: number,
        fromKeyboard?: boolean,
    ) => boolean | void;
    onChangeActive: (index?: number) => void;
    activeItemIndex?: number;
    deactivateOnLeave: boolean;
};

const SuggestList = memo(
    forwardRef<LegacyList<SearchSuggestItem>, SuggestListProps>((props, ref) => {
        const {id, items, renderItem, onItemClick, onChangeActive, activeItemIndex} = props;

        return (
            <LegacyList
                ref={ref}
                id={id}
                className={b('list')}
                role={'listbox'}
                filterable={false}
                virtualized={false}
                items={items}
                renderItem={renderItem}
                onItemClick={onItemClick}
                onChangeActive={onChangeActive}
                activeItemIndex={activeItemIndex}
                deactivateOnLeave={props.deactivateOnLeave}
            />
        );
    }),
);

SuggestList.displayName = 'SuggestList';

type SuggestProps = {
    id: string;
    query: string;
    provider: ISearchProvider;
    withAllResults?: boolean;
    allResultsTitle?: string;
    scoped?: boolean;
    emptyState?: ReactNode;
    prependItems?: SearchSuggestActionItem[];
} & Omit<SuggestListProps, 'items'>;

export const Suggest = memo(
    forwardRef<LegacyList<SearchSuggestItem>, SuggestProps>((props, ref) => {
        const {query, provider, withAllResults = true, emptyState, prependItems} = props;
        const {t} = useTranslation('search');
        const items = useProvider(provider, query, {
            withAllResults,
            allResultsTitle:
                props.allResultsTitle ?? (props.scoped ? t('search_advanced') : undefined),
        });
        const searchResults = Array.isArray(items) ? items : [];
        const onlyAllResults =
            searchResults[0]?.type === SuggestItemType.Link && searchResults[0].allResults;
        const results = prependItems ? [...prependItems, ...searchResults] : searchResults;

        const listProps = pick(props, [
            'id',
            'renderItem',
            'onItemClick',
            'onChangeActive',
            'activeItemIndex',
            'deactivateOnLeave',
        ]);

        // A pressed action must keep its DOM node while the provider refreshes the other rows.
        return (
            <>
                {onlyAllResults && <SuggestEmpty query={query} emptyState={emptyState} />}
                {results.length > 0 && <SuggestList ref={ref} items={results} {...listProps} />}
                {query && !Array.isArray(items) && <SuggestLoader />}
                {Array.isArray(items) && !items.length && (
                    <SuggestEmpty query={query} emptyState={emptyState} />
                )}
            </>
        );
    }),
);

Suggest.displayName = 'Suggest';
