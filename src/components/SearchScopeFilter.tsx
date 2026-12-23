import type {SelectRenderControl} from '@gravity-ui/uikit';
import type {Ref} from 'react';

import {useState} from 'react';
import {ArrowRotateLeft, Check} from '@gravity-ui/icons';
import {Button, Icon, Select} from '@gravity-ui/uikit';

import {useTranslation} from '../hooks';

import {getPublicTags} from './TagsFilter/utils';
import './SearchScopeFilter.scss';

export interface SearchScope {
    value: string;
    title: string;
    section?: string;
}

export interface SearchScopeFilterProps {
    groups: SearchScope[];
    value: string;
    onChange: (value: string) => void;
    label?: string;
}

type Option = {value: string; content: string};
type Section = {label: string; options: Option[]};

function optionsFor(groups: SearchScope[], all: string) {
    const options: (Option | Section)[] = [{value: '', content: all}];
    for (const {value, title, section} of groups) {
        const option = {value, content: title};
        const last = options[options.length - 1];
        if (!section) {
            options.push(option);
        } else if ('label' in last && last.label === section) {
            last.options.push(option);
        } else {
            options.push({label: section, options: [option]});
        }
    }

    return options;
}

function filterControl(caption: string, title: string): SelectRenderControl {
    return function FilterButton({ref, triggerProps}) {
        return (
            <Button
                {...triggerProps}
                ref={ref as Ref<HTMLButtonElement>}
                view="flat"
                size="m"
                title={title}
            >
                {caption}: <strong>{title}</strong>
            </Button>
        );
    };
}

function Reset({onClick}: {onClick: () => void}) {
    const {t} = useTranslation('search');
    return (
        <Button view="flat" size="m" aria-label={t('search_reset-filters')} onClick={onClick}>
            <Icon data={ArrowRotateLeft} size={16} />
        </Button>
    );
}

export function SearchScopeFilter({groups, value, onChange, label}: SearchScopeFilterProps) {
    const {t} = useTranslation('search');
    const all = t('search_scope-all');
    const caption = label || t('search_scope');
    const title = groups.find((group) => group.value === value)?.title || all;
    return (
        <div className="dc-search-scope">
            <Select
                disablePortal
                filterable
                selectionStyle="none"
                renderOption={(option) => (
                    <span className="dc-search-scope__option">
                        <span className="dc-search-scope__check">
                            {option.value === value && <Icon data={Check} size={16} />}
                        </span>
                        {option.content}
                    </span>
                )}
                value={[value]}
                options={optionsFor(groups, all)}
                aria-label={caption}
                renderControl={filterControl(caption, title)}
                onUpdate={([next]) => onChange(next || '')}
            />
            <Reset onClick={() => onChange('')} />
        </div>
    );
}

export function SearchTagsSelect({
    tags,
    selected,
    counts,
    onChange,
}: {
    tags: string[];
    selected: string[];
    counts?: Record<string, number>;
    onChange: (tags: string[]) => void;
}) {
    const {t} = useTranslation('search');
    const {t: tagLabel} = useTranslation('tags');
    const [open, setOpen] = useState(false);
    const [draft, setDraft] = useState(selected);
    const tagCounts = new Map(Object.entries(counts || {}));
    const summary =
        selected.slice(0, 2).join(', ') + (selected.length > 2 ? ' +' + (selected.length - 2) : '');
    return (
        <div className="dc-search-scope">
            <Select
                multiple
                open={open}
                onOpenChange={(next) => {
                    if (next) setDraft(selected);
                    setOpen(next);
                }}
                value={draft}
                onUpdate={setDraft}
                aria-label={tagLabel('title')}
                renderControl={filterControl(tagLabel('title'), summary || t('search_scope-all'))}
                options={getPublicTags([...tags, ...selected]).map((tag) => ({
                    value: tag,
                    content: tag,
                    disabled: Boolean(
                        counts &&
                        !tagCounts.get(tag) &&
                        !draft.includes(tag) &&
                        !selected.includes(tag),
                    ),
                }))}
                renderOption={(option) => (
                    <span>
                        {option.content}{' '}
                        <span className="dc-search-scope__count">
                            {counts && (tagCounts.get(option.value) ?? 0)}
                        </span>
                    </span>
                )}
                renderPopup={({renderList}) => (
                    <>
                        {renderList()}
                        <div className="dc-search-scope__actions">
                            <Button size="l" onClick={() => setOpen(false)}>
                                {t('search_cancel')}
                            </Button>
                            <Button
                                size="l"
                                view="action"
                                onClick={() => {
                                    setOpen(false);
                                    onChange(draft);
                                }}
                            >
                                {t('search_apply')}
                            </Button>
                        </div>
                    </>
                )}
            />
            <Reset onClick={() => onChange([])} />
        </div>
    );
}
