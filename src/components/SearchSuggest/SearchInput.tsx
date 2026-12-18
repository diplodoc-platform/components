import type {KeyboardEvent, SyntheticEvent} from 'react';
import type {TextInputSize} from '@gravity-ui/uikit';

import React, {forwardRef, memo} from 'react';
import {TextInput} from '@gravity-ui/uikit';
import block from 'bem-cn-lite';

type SuggestInputProps = {
    id: string;
    text: string;
    size?: TextInputSize;
    autoFocus?: boolean;
    placeholder?: string;
    startContent?: React.ReactNode;
    endContent?: React.ReactNode;
    onUpdate?: (item: string) => void;
    onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
    onFocus?: (event: SyntheticEvent) => void;
    onBlur?: (event: SyntheticEvent) => void;
    className?: string;
    controlProps?: React.InputHTMLAttributes<HTMLInputElement>;
    hasClear?: boolean;
};

const b = block('dc-search-input');

export const SearchInput = memo(
    forwardRef<HTMLElement, SuggestInputProps>((props, ref) => {
        const {
            id,
            text,
            size,
            autoFocus,
            placeholder,
            startContent,
            endContent,
            onBlur,
            onFocus,
            onUpdate,
            onKeyDown,
            className,
            controlProps,
            hasClear = false,
        } = props;

        return (
            <TextInput
                ref={ref}
                size={size}
                value={text}
                placeholder={placeholder}
                startContent={startContent}
                endContent={endContent}
                autoComplete={false}
                autoFocus={autoFocus}
                hasClear={hasClear}
                onBlur={onBlur}
                onUpdate={onUpdate}
                onFocus={onFocus}
                onKeyDown={onKeyDown}
                className={b('input', className)}
                id={id}
                controlProps={{
                    role: 'combobox',
                    'aria-label': placeholder,
                    'aria-autocomplete': 'list',
                    ...(controlProps || {}),
                }}
            />
        );
    }),
);

SearchInput.displayName = 'SuggestInput';
