import React, {useEffect} from 'react';
import {GalleryProvider} from '@gravity-ui/components';

import {useInterface} from '../../hooks/useInterface';

import {isMediaElement} from './utils';
import {useGalleryOpen} from './hooks/useGalleryOpen';
import './Gallery.scss';

export interface GalleryProps {
    contentSelector?: string;
}

const cursorClass = 'dc-gallery__item';
const activeScopes = new Set<{selector: string}>();
let markedMedia: Element | null = null;

function clearCursor() {
    markedMedia?.classList.remove(cursorClass);
    markedMedia = null;
}

function isInScope(media: Element) {
    return Array.from(activeScopes).some(({selector}) => media.closest(selector));
}

function handlePointerOver(event: PointerEvent) {
    const media =
        event.target instanceof Element ? event.target.closest<HTMLElement>('img, svg') : null;
    const zoomable = media && isInScope(media) && !media.closest('a') && isMediaElement(media);

    if (zoomable && media === markedMedia) {
        return;
    }

    clearCursor();

    if (zoomable && !media.classList.contains(cursorClass)) {
        media.classList.add(cursorClass);
        markedMedia = media;
    }
}

const GalleryCore: React.FC<{contentSelector: string}> = ({contentSelector}) => {
    useEffect(() => {
        // Instances may share a selector or cover the same image.
        const scope = {selector: contentSelector};
        activeScopes.add(scope);
        document.addEventListener('pointerover', handlePointerOver, true);

        return () => {
            activeScopes.delete(scope);

            if (markedMedia && !isInScope(markedMedia)) {
                clearCursor();
            }

            if (!activeScopes.size) {
                document.removeEventListener('pointerover', handlePointerOver, true);
            }
        };
    }, [contentSelector]);

    useGalleryOpen({contentSelector});
    return null;
};

export const Gallery: React.FC<GalleryProps> = ({contentSelector = '.dc-doc-page__main'}) => {
    const isGalleryHidden = useInterface('gallery');

    if (isGalleryHidden) return null;

    return (
        <GalleryProvider>
            <GalleryCore contentSelector={contentSelector} />
        </GalleryProvider>
    );
};
