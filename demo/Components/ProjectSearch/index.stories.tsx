import type {ISearchProvider} from '@diplodoc/components';

import {useMemo, useState} from 'react';

import {
    SearchProjectFilter,
    SearchResultCard,
    SearchSuggest,
    SearchTagsSelect,
    SuggestItemType,
} from '@diplodoc/components';

const projects = [
    {value: 'editor', title: 'Editor guide'},
    {value: 'admin', title: 'Administrator guide'},
];
const tags = ['iOS', 'Android', 'Desktop'];

const articles = [
    {
        title: 'Share a document',
        url: '#share',
        project: 'editor',
        source: projects[0].title,
        description: 'Share a <em>document</em> with your team.',
        tags: ['iOS', 'Android', '_internal'],
    },
    {
        title: 'Manage document access',
        url: '#permissions',
        project: 'admin',
        source: projects[1].title,
        description: 'Set permissions for a <em>document</em>.',
        tags: ['Desktop'],
    },
];

export default {title: 'Components/ProjectSearch'};

export function Results() {
    const [project, setProject] = useState('');
    const [selected, setSelected] = useState<string[]>([]);

    return (
        <div style={{display: 'grid', gap: 20, width: 540}}>
            <div className="dc-search-scopes">
                <SearchProjectFilter groups={projects} value={project} onChange={setProject} />
                <SearchTagsSelect tags={tags} selected={selected} onChange={setSelected} />
            </div>
            {articles
                .filter((item) => !project || item.project === project)
                .filter(
                    (item) => !selected.length || selected.some((tag) => item.tags.includes(tag)),
                )
                .map((item) => (
                    <SearchResultCard
                        key={item.url}
                        item={item}
                        className="example-result"
                        tagLink={(tag) => `#tag-${tag}`}
                    />
                ))}
        </div>
    );
}

export const LightResults = {render: Results, globals: {theme: 'light'}};

function SuggestDemo({header}: {header: 'project' | 'input' | 'none'}) {
    const [project, setProject] = useState('');
    const [blurs, setBlurs] = useState(0);
    const provider = useMemo<ISearchProvider>(
        () => ({
            init() {},
            async search() {
                return [];
            },
            async suggest(query) {
                return articles
                    .filter((item) => !project || item.project === project)
                    .filter((item) => item.title.toLowerCase().includes(query.toLowerCase()))
                    .map((item) => ({...item, type: SuggestItemType.Page, link: item.url}));
            },
            link: (query) => `#results-${query}`,
        }),
        [project],
    );

    let popupHeader;
    if (header === 'project') {
        popupHeader = (
            <SearchProjectFilter groups={projects} value={project} onChange={setProject} />
        );
    } else if (header === 'input') {
        popupHeader = (
            <>
                <button disabled>Unavailable</button>
                <input aria-label="Filter projects" />
                <input aria-label="Filter tags" />
            </>
        );
    }

    return (
        <div style={{width: 540}}>
            <SearchSuggest
                provider={provider}
                onBlur={() => setBlurs((count) => count + 1)}
                emptyState="No matching articles"
                popupHeader={popupHeader}
            />
            <button type="button" style={{marginTop: 360}}>
                Outside
            </button>
            <output>Blur events: {blurs}</output>
        </div>
    );
}

export const Suggestions = {render: SuggestDemo, args: {header: 'project'}};
export const CustomHeader = {render: SuggestDemo, args: {header: 'input'}};
export const PlainSuggestions = {render: SuggestDemo, args: {header: 'none'}};
