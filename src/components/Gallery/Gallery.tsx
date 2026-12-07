import React, {useEffect} from 'react';
import {GalleryProvider} from '@gravity-ui/components';

import {useInterface} from '../../hooks/useInterface';

import {isMediaElement} from './utils';
import {useGalleryOpen} from './hooks/useGalleryOpen';
import './Gallery.scss';

export interface GalleryProps {
    contentSelector?: string;
}

// Galleries from the same module share a single pointer listener and cursor marker.
const cursorClasses = ['dc-gallery__item', 'dc-gallery__item_active'];
const activeScopes = new Set<{selector: string}>();
let markedMedia: {element: Element; addedClasses: string[]} | null = null;

function clearCursor() {
    if (!markedMedia) return;

    markedMedia.element.classList.remove(...markedMedia.addedClasses);
    markedMedia = null;
}

function isInScope(media: Element) {
    return Array.from(activeScopes).some(({selector}) => media.closest(selector));
}

function handlePointerOver(event: PointerEvent) {
    const media =
        event.target instanceof Element ? event.target.closest<HTMLElement>('img, svg') : null;
    const zoomable = media && isInScope(media) && !media.closest('a') && isMediaElement(media);

    const next = zoomable ? media : null;

    if (next === (markedMedia?.element ?? null)) {
        return;
    }

    clearCursor();

    if (next) {
        const addedClasses = cursorClasses.filter((name) => !next.classList.contains(name));
        next.classList.add(...addedClasses);
        markedMedia = {element: next, addedClasses};
    }
}

const GalleryCore: React.FC<{contentSelector: string}> = ({contentSelector}) => {
    useEffect(() => {
        // An object gives each instance its own registration, even for identical selectors.
        const scope = {selector: contentSelector};
        activeScopes.add(scope);
        document.addEventListener('pointerover', handlePointerOver, true);

        return () => {
            activeScopes.delete(scope);

            if (markedMedia && !isInScope(markedMedia.element)) {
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
