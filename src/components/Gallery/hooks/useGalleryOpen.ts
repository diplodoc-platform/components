import {useEffect} from 'react';
import {useGallery} from '@gravity-ui/components';

import {useStableCallback} from '../../../hooks/useStableCallback';
import {buildGalleryItem, getGalleryMedia, isMediaElement} from '../utils';

export interface UseGalleryOpenProps {
    contentSelector: string;
}

interface GalleryScope {
    selector: string;
    openGallery: ReturnType<typeof useGallery>['openGallery'];
}

export const galleryOverlayClass = 'dc-gallery__overlay';

const cursorClasses = ['dc-gallery__item', 'dc-gallery__item_active'];
const activeScopes = new Set<GalleryScope>();
let markedMedia: {element: Element; addedClasses: string[]} | null = null;

function clearCursor() {
    if (!markedMedia) return;

    markedMedia.element.classList.remove(...markedMedia.addedClasses);
    markedMedia = null;
}

function findOwner(media: Element) {
    let owner: {scope: GalleryScope; container: HTMLElement} | undefined;
    for (const scope of activeScopes) {
        const container = media.closest<HTMLElement>(scope.selector);
        // Keep the first registration for a shared container, and prefer a nested container.
        if (
            container &&
            (!owner || (container !== owner.container && owner.container.contains(container)))
        ) {
            owner = {scope, container};
        }
    }

    return owner;
}

function getSource(event: Event) {
    if (!(event.target instanceof Element) || event.target.closest(`.${galleryOverlayClass}`)) {
        return undefined;
    }

    const media = event.target.closest<HTMLElement>('img, svg');
    if (!media || media.closest('a')) return undefined;

    const owner = findOwner(media);
    return owner && isMediaElement(media) ? {media, ...owner} : undefined;
}

function handlePointerOver(event: PointerEvent) {
    const next = getSource(event)?.media ?? null;
    if (next === (markedMedia?.element ?? null)) return;

    clearCursor();
    if (next) {
        const addedClasses = cursorClasses.filter((name) => !next.classList.contains(name));
        next.classList.add(...addedClasses);
        markedMedia = {element: next, addedClasses};
    }
}

function handleClick(event: MouseEvent) {
    const source = getSource(event);
    if (!source) return;

    const {media, container, scope} = source;
    const allMedia = Array.from(
        container.querySelectorAll<HTMLElement>('img, svg, .embed-responsive'),
    ).filter(isMediaElement);
    const galleryMedia = getGalleryMedia(allMedia, media, container);
    const clickedIndex = galleryMedia.indexOf(media);
    if (clickedIndex === -1) return;

    const items = galleryMedia.map((media, index) => buildGalleryItem(media, index));
    scope.openGallery(items, clickedIndex);
}

export function useGalleryOpen({contentSelector}: UseGalleryOpenProps) {
    const {openGallery} = useGallery();
    const open = useStableCallback(openGallery);

    useEffect(() => {
        const scope = {selector: contentSelector, openGallery: open};
        activeScopes.add(scope);
        document.addEventListener('pointerover', handlePointerOver, true);
        document.addEventListener('click', handleClick, true);

        return () => {
            activeScopes.delete(scope);
            if (markedMedia && !findOwner(markedMedia.element)) clearCursor();

            if (!activeScopes.size) {
                document.removeEventListener('pointerover', handlePointerOver, true);
                document.removeEventListener('click', handleClick, true);
            }
        };
    }, [contentSelector, open]);
}
