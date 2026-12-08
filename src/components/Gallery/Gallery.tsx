import React from 'react';
import {GalleryProvider} from '@gravity-ui/components';

import {useInterface} from '../../hooks/useInterface';

import {galleryOverlayClass, useGalleryOpen} from './hooks/useGalleryOpen';
import './Gallery.scss';

export interface GalleryProps {
    contentSelector?: string;
}

const GalleryCore: React.FC<{contentSelector: string}> = ({contentSelector}) => {
    useGalleryOpen({contentSelector});
    return null;
};

export const Gallery: React.FC<GalleryProps> = ({contentSelector = '.dc-doc-page__main'}) => {
    const isGalleryHidden = useInterface('gallery');

    if (isGalleryHidden) return null;

    return (
        <GalleryProvider className={galleryOverlayClass}>
            <GalleryCore contentSelector={contentSelector} />
        </GalleryProvider>
    );
};
