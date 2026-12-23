import type {SelectRenderControl} from '@gravity-ui/uikit';
import type {Ref} from 'react';

import {useState} from 'react';
import {ArrowRotateLeft, Check} from '@gravity-ui/icons';
import {Button, Icon, Select} from '@gravity-ui/uikit';

import {useTranslation} from '../hooks';

import {getPublicTags} from './TagsFilter/utils';
import './SearchProjectFilter.scss';

export interface SearchProject {
    value: string;
    title: string;
}

export interface SearchProjectFilterProps {
    groups: SearchProject[];
    value: string;
    onChange: (value: string) => void;
    label?: string;
}

function filterControl(caption: string, title: string): SelectRenderControl {
    return function FilterButton({ref, triggerProps}) {
        return (
            <Button {...triggerProps} ref={ref as Ref<HTMLButtonElement>} view="flat" size="m">
                {caption}: <strong>{title}</strong>
            </Button>
        );
    };
}

function Reset({onClick, label}: {onClick: () => void; label: string}) {
    return (
        <Button view="flat" size="m" aria-label={label} onClick={onClick}>
            <Icon data={ArrowRotateLeft} size={16} />
        </Button>
    );
}

export function SearchProjectFilter({groups, value, onChange, label}: SearchProjectFilterProps) {
    const {t} = useTranslation('search');
    const all = t('search_scope-all');
    const caption = label || t('search_project');
    const title = groups.find((group) => group.value === value)?.title || all;
    return (
        <div className="dc-search-scope">
            <Select
                disablePortal
                popupClassName="dc-search-scope__menu"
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
                options={[
                    {value: '', content: all},
                    ...groups.map((group) => ({value: group.value, content: group.title})),
                ]}
                aria-label={caption}
                renderControl={filterControl(caption, title)}
                onUpdate={([next]) => onChange(next || '')}
            />
            <Reset label={t('search_reset-project')} onClick={() => onChange('')} />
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
    const visible = selected.slice(0, 2).join(', ');
    const summary = selected.length > 2 ? `${visible} +${selected.length - 2}` : visible;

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
            <Reset label={t('search_reset-tags')} onClick={() => onChange([])} />
        </div>
    );
}
