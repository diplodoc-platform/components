import React, {useState} from 'react';
import {Flex, Label, Select} from '@gravity-ui/uikit';
import {ListVirtualizer} from '@gravity-ui/uikit/virtualizer';

import {useTranslation} from '../../hooks';

export interface VersionsSelectProps {
    version: string;
    versions: string[];
    onChange: (version: string) => void;
    className?: string;
}

export interface VersionsSelectControlProps extends VersionsSelectProps {
    'aria-label'?: string;
    placeholder?: string;
    popupClassName?: string;
    hidden?: {versions: readonly string[]; label: string};
}

// The host owns the selected version, translations and navigation.
export const VersionsSelectControl: React.FC<VersionsSelectControlProps> = (props) => {
    const {version, versions, hidden, className, popupClassName, placeholder, onChange} = props;

    function renderVersion(value: string) {
        if (!hidden?.versions.includes(value)) {
            return value;
        }

        return (
            <Flex alignItems="center" gap="spacing-1">
                {value}
                <Label size="xs" theme="warning">
                    {hidden.label}
                </Label>
            </Flex>
        );
    }

    return (
        <ListVirtualizer minItemsCount={50}>
            <Select
                aria-label={props['aria-label']}
                placeholder={placeholder}
                value={[version]}
                options={versions.map((value) => ({value, content: renderVersion(value)}))}
                renderSelectedOptions={hidden ? ([option]) => option?.content : undefined}
                onUpdate={([value]) => {
                    if (value !== undefined) {
                        onChange(value);
                    }
                }}
                className={className}
                popupClassName={popupClassName}
            />
        </ListVirtualizer>
    );
};

export const VersionsSelect: React.FC<VersionsSelectProps> = (props) => {
    const [version, setVersion] = useState(props.version);
    const {t} = useTranslation('header');

    return (
        <VersionsSelectControl
            {...props}
            version={version}
            placeholder={t('versions-select-placeholder')}
            onChange={(value) => {
                props.onChange(value);
                setVersion(value);
            }}
        />
    );
};
