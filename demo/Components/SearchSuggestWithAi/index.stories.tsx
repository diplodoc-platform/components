import type {ISearchProvider, ISearchResultWithLink, SearchSuggestApi} from '@diplodoc/components';

import {useRef, useState} from 'react';
import block from 'bem-cn-lite';
import {ArrowUpRightFromSquare} from '@gravity-ui/icons';
import {Icon, Text} from '@gravity-ui/uikit';

import {AiIcon, SearchSuggest as Component} from '@diplodoc/components';

import {FakeHeader, filter, wait} from '../shared/search-suggest';
import data from '../SearchSuggestWithAi/page.json';
import '../SearchSuggestWithAi/index.scss';

const b = block('header');

const PageIcon = () => {
    return (
        <span>
            <Icon data={ArrowUpRightFromSquare} size={16} />
        </span>
    );
};

const SearchSuggestDemo = ({showControls}: {showControls?: boolean}) => {
    const api = useRef<SearchSuggestApi>(null);
    const ENTER_HINT = (
        <Text variant="body-short" color="secondary">
            ENTER
        </Text>
    );

    const provider: ISearchProvider = {
        init() {},

        async suggest(query: string) {
            await wait(3000);

            return filter(data as ISearchResultWithLink[], query)
                .slice(0, 10)
                .map((item) => ({
                    ...item,
                    icon: <PageIcon />,
                    hint: ENTER_HINT,
                }));
        },

        async search() {
            return [];
        },

        link(query: string) {
            return query;
        },
    };

    const [search, setSearch] = useState<boolean>(false);
    const className = [search && 'with-search'].filter(Boolean) as string[];

    return (
        <FakeHeader className={b(null, className)}>
            {showControls && (
                <>
                    <button type="button" onClick={() => api.current?.open()}>
                        Open suggestions
                    </button>
                    <button type="button" onClick={() => api.current?.close()}>
                        Close suggestions
                    </button>
                </>
            )}
            <Component
                ref={api}
                provider={provider}
                onFocus={() => {
                    setSearch(true);
                    // Simulates a host that echoes focus back into the API. SearchSuggest
                    // ignores open() during this notification, so it cannot undo Escape.
                    api.current?.open();
                }}
                onBlur={() => setSearch(false)}
                onAiAction={(query: string) => alert(`AI: ${query}`)}
                startContent={<AiIcon />}
                withAllResults={false}
                hasClear={true}
                withFocusOverlay={true}
                emptyState={
                    <Text variant="body-short" color="secondary">
                        Не нашли подходящих статей
                    </Text>
                }
                focusFirstSearchResult={true}
            />
        </FakeHeader>
    );
};

export default {
    title: 'Pages/SearchSuggestWithAi',
    component: SearchSuggestDemo,
};

export const SearchSuggestWithAi = {
    args: {showControls: false},
};
