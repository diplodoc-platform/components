import type {MouseEventHandler} from 'react';
import type {ISearchItem} from './SearchItem';

import {useState} from 'react';
import {Popover} from '@gravity-ui/uikit';
import block from 'bem-cn-lite';

import {useTranslation} from '../../hooks';
import {HTML} from '../HTML';
import {getPublicTags} from '../TagsFilter/utils';

import './SearchResultCard.scss';

const b = block('dc-search-card');

interface CardProps {
    className?: string;
    item: ISearchItem;
    tagLink: (tag: string) => string | null;
    onTagClick?: MouseEventHandler<HTMLAnchorElement>;
    onOpen?: (item: ISearchItem) => void;
}

function ResultTag({
    tag,
    href,
    onClick,
}: {
    tag: string;
    href: string;
    onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
    const {t} = useTranslation('search');
    const [open, setOpen] = useState(false);

    return (
        <span
            className={b('tag')}
            onFocus={() => setOpen(true)}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
            }}
        >
            <Popover
                open={open}
                onOpenChange={setOpen}
                placement="bottom"
                enableSafePolygon
                disablePortal
                content={
                    <a className="dc-search-tag-action" href={href} onClick={onClick}>
                        {t('search_go-to-tag')}
                    </a>
                }
            >
                <a className="dc-search-tag" href={href} onClick={onClick}>
                    {tag}
                </a>
            </Popover>
        </span>
    );
}

export function SearchResultCard({item, tagLink, onOpen, onTagClick, className}: CardProps) {
    return (
        <div className={b(null, className)}>
            <div className={b('heading')}>
                <a className={b('title')} href={item.url} onClick={() => onOpen?.(item)}>
                    <HTML>{item.title}</HTML>
                </a>
                {getPublicTags(item.tags || []).map((tag) => {
                    const href = tagLink(tag);
                    return href ? (
                        <ResultTag key={tag} tag={tag} href={href} onClick={onTagClick} />
                    ) : null;
                })}
            </div>
            {item.source && <div className={b('source')}>{item.source}</div>}
            <HTML className={b('description')}>{item.description}</HTML>
        </div>
    );
}
