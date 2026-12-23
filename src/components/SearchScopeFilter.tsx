import type {SelectRenderControl} from '@gravity-ui/uikit';
import type {Ref} from 'react';

import {ArrowRotateLeft} from '@gravity-ui/icons';
import {Button, Icon, Select} from '@gravity-ui/uikit';

import {useTranslation} from '../hooks';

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

export function SearchScopeFilter({groups, value, onChange, label}: SearchScopeFilterProps) {
    const {t} = useTranslation('search');
    const all = t('search_scope-all');
    const caption = label || t('search_scope');
    const title = groups.find((group) => group.value === value)?.title || all;
    const renderControl: SelectRenderControl = ({ref, triggerProps}) => (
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

    return (
        <div className="dc-search-scope">
            <Select
                disablePortal
                filterable
                value={[value]}
                options={optionsFor(groups, all)}
                aria-label={caption}
                renderControl={renderControl}
                onUpdate={([next]) => onChange(next || '')}
            />
            <Button
                view="flat"
                size="m"
                aria-label={t('search_reset-filters')}
                onClick={() => onChange('')}
            >
                <Icon data={ArrowRotateLeft} size={16} />
            </Button>
        </div>
    );
}
