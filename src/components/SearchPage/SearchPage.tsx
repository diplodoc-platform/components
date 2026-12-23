import type {PaginatorProps} from '../Paginator';
import type {ISearchItem, SearchOnClickProps} from '../SearchItem';

import React, {useEffect, useRef, useState} from 'react';
import {Button, Loader, TextInput} from '@gravity-ui/uikit';
import block from 'bem-cn-lite';

import {useTranslation} from '../../hooks';
import {Paginator} from '../Paginator';
import {SearchItem} from '../SearchItem';
import {getPublicTags} from '../TagsFilter/utils';

import './SearchPage.scss';

const b = block('dc-search-page');

interface Loading {
    loading?: boolean;
}

interface InputProps {
    query: string;
    onSubmit: (query: string) => void;
    filters?: React.ReactNode;
}

type RenderInput = {
    inputRef: React.MutableRefObject<null>;
    onQueryUpdate: (arg: string) => void;
} & InputProps;

interface RenderNoContent extends Loading {
    selectedTags?: string[];
    onResetFilters?: () => void;
}

interface SearchPageProps extends RenderNoContent {
    /**
     * Replaces SearchItem inside the page's result wrapper. The renderer owns
     * click tracking and feedback controls. The page does not call itemOnClick,
     * relevantOnClick or irrelevantOnClick for custom results.
     */
    renderItem?: (item: ISearchItem) => React.ReactNode;
    items: ISearchItem[];
    page: number;
    isMobile?: boolean;
    loading?: boolean;
    hasRequest?: boolean;
}

type RenderFoundProps = Pick<SearchPageProps, 'items' | 'renderItem'> &
    SearchOnClickProps &
    PaginatorProps;

type SearchPageInnerProps = SearchPageProps & SearchOnClickProps & InputProps & PaginatorProps;

const FoundBlock: React.FC<RenderFoundProps> = ({
    items,
    renderItem,
    itemOnClick,
    irrelevantOnClick,
    relevantOnClick,
    page,
    totalItems = 0,
    maxPages,
    onPageChange,
    itemsPerPage,
    isMobile,
}) => {
    const {t} = useTranslation('search');

    return (
        <div className={b('search-result')}>
            <h2 className={b('subtitle')}>{t('search_request-query')}</h2>
            <div className={b('search-list')}>
                {items.map((item) =>
                    renderItem ? (
                        <div key={item.url} className={b('search-item')}>
                            {renderItem(item)}
                        </div>
                    ) : (
                        <SearchItem
                            key={item.url}
                            item={item}
                            className={b('search-item')}
                            itemOnClick={itemOnClick}
                            irrelevantOnClick={irrelevantOnClick}
                            relevantOnClick={relevantOnClick}
                        />
                    ),
                )}
            </div>
            <div className={b('paginator')}>
                <Paginator
                    page={page}
                    totalItems={totalItems}
                    maxPages={maxPages}
                    onPageChange={onPageChange}
                    itemsPerPage={itemsPerPage}
                    isMobile={isMobile}
                />
            </div>
        </div>
    );
};

const WithoutContentBlock: React.FC<RenderNoContent> = ({
    loading,
    selectedTags = [],
    onResetFilters,
}) => {
    const {t} = useTranslation('search');

    const tags = getPublicTags(selectedTags);

    return loading ? (
        <Loader />
    ) : (
        <div className={b('search-empty')}>
            <h3 className={b('empty-subtitle')}>{t('search_not-found-title')}</h3>
            <div>
                {tags.length
                    ? t('search_not-found-filtered-text', {tags: tags.join(', ')})
                    : t('search_not-found-text')}
            </div>
            {tags.length > 0 && onResetFilters && (
                <Button className={b('reset-filters')} view="outlined" onClick={onResetFilters}>
                    {t('search_reset-filters')}
                </Button>
            )}
        </div>
    );
};

const InputBlock: React.FC<RenderInput> = ({query, onQueryUpdate, onSubmit, inputRef, filters}) => {
    const {t} = useTranslation('search');

    return (
        <div className={b('search-field')}>
            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    onSubmit(query);
                }}
            >
                <div className={b('search-field-wrapper')}>
                    <TextInput
                        controlRef={inputRef}
                        size="l"
                        value={query}
                        autoFocus={true}
                        placeholder={t('search_placeholder')}
                        onUpdate={onQueryUpdate}
                        hasClear={true}
                    />
                    <Button
                        className={b('search-button')}
                        view="action"
                        size="l"
                        onClick={(event) => {
                            event.preventDefault();
                            onSubmit(query);
                        }}
                    >
                        {t('search_action')}
                    </Button>
                </div>
            </form>
            {filters && <div className={b('filters')}>{filters}</div>}
        </div>
    );
};

const SearchPage = ({
    query = '',
    items = [],
    renderItem,
    page = 1,
    isMobile,
    totalItems,
    maxPages,
    itemsPerPage,
    onPageChange,
    onSubmit,
    itemOnClick,
    irrelevantOnClick,
    relevantOnClick,
    loading,
    hasRequest,
    filters,
    selectedTags,
    onResetFilters,
}: SearchPageInnerProps) => {
    const inputRef = useRef(null);
    const [currentQuery, setCurrentQuery] = useState(query);

    useEffect(() => {
        setCurrentQuery(query);
    }, [query]);

    return (
        <div className={b('layout')}>
            <div className={b('search-input')}>
                <InputBlock
                    {...{
                        query: currentQuery,
                        onQueryUpdate: setCurrentQuery,
                        onSubmit,
                        inputRef,
                        filters,
                    }}
                />
            </div>
            <div className={b('content')}>
                {items?.length && (hasRequest ?? Boolean(query)) ? (
                    <FoundBlock
                        {...{
                            items,
                            renderItem,
                            page,
                            isMobile,
                            totalItems,
                            maxPages,
                            itemsPerPage,
                            itemOnClick,
                            onPageChange,
                            irrelevantOnClick,
                            relevantOnClick,
                        }}
                    />
                ) : (
                    <WithoutContentBlock
                        loading={loading}
                        selectedTags={selectedTags}
                        onResetFilters={onResetFilters}
                    />
                )}
            </div>
        </div>
    );
};

export default SearchPage;
