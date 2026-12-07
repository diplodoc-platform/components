import React from 'react';

import {type GalleryProps, Gallery as SharedGallery} from '@diplodoc/gallery';
import '@diplodoc/gallery/styles';

import {useInterface} from '../../hooks/useInterface';

export type {GalleryProps} from '@diplodoc/gallery';

export const Gallery: React.FC<GalleryProps> = (props) => {
    const isGalleryHidden = useInterface('gallery');

    return isGalleryHidden ? null : <SharedGallery {...props} />;
};
