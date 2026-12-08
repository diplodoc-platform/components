import type {VcsType} from '@diplodoc/components';

import {useState} from 'react';
import {Icon, configure as configureUikit} from '@gravity-ui/uikit';
import cn from 'bem-cn-lite';
import {SquareListUl} from '@gravity-ui/icons';

import {
    DocPage,
    Gallery,
    InterfaceProvider,
    configure as configureDocs,
} from '@diplodoc/components';

import {ServiceLink} from '../shared/service-link';
import {TocTitleIcon} from '../shared/toc-title-icon';
import {
    availableLangsArgType,
    beforeSubNavigationContent,
    commonArgTypes,
    commonArgs,
    extendedLangs,
    resolveAvailableLangs,
} from '../shared/story-config';
import {
    convertPathToOriginalArticle,
    createGeneratePathToVcs,
    renderLoader,
    usePageProps,
} from '../shared/use-page-props';

import {getContent} from './data';

const layoutBlock = cn('Layout');

configureUikit({lang: 'en'});
configureDocs({lang: 'en'});

const DocPageDemo = (
    args: Record<string, boolean> & {Pdf: string; Search: string; VCS: VcsType},
) => {
    const {lang, singlePage, base, overrides} = usePageProps(args, {
        langs: extendedLangs,
        withConsent: true,
    });

    const content = getContent(lang, singlePage);

    let tocTitleIcon = <TocTitleIcon />;
    if (content.toc.extraHeader) {
        content.toc.extraHeader = <ServiceLink />;
        tocTitleIcon = <Icon data={SquareListUl} size={16} />;
    }

    const props = {...content, ...base};
    Object.assign(props, ...overrides);

    return (
        <div className={layoutBlock('content')}>
            <DocPage
                {...props}
                tocTitleIcon={tocTitleIcon}
                convertPathToOriginalArticle={convertPathToOriginalArticle}
                generatePathToVcs={createGeneratePathToVcs(lang)}
                renderLoader={renderLoader}
                hideTocHeader={args['HideTocHeader']}
                hideFeedback={args['HideFeedback']}
                availableLangs={resolveAvailableLangs(args['AvailableLangs'])}
                beforeSubNavigationContent={beforeSubNavigationContent}
                // TODO: return highlight examples
                // onContentMutation={onContentMutation}
                // onContentLoaded={onContentLoaded}
            />
        </div>
    );
};

export default {
    title: 'Pages/DocPageGallery',
    component: DocPageDemo,
    argTypes: {
        ...commonArgTypes,
        HideTocHeader: {control: 'boolean'},
        HideFeedback: {control: 'boolean'},
        AvailableLangs: availableLangsArgType,
    },
};

export const DocPageGallery = {
    args: {
        ...commonArgs,
        HideTocHeader: false,
        HideFeedback: false,
    },
};

function GalleryCursorDemo() {
    const [enabled, setEnabled] = useState(true);
    const [selector, setSelector] = useState('.article');
    const [secondGallery, setSecondGallery] = useState(false);

    return (
        <div>
            <button type="button" onClick={() => setEnabled(!enabled)}>
                Toggle gallery
            </button>
            <button type="button" onClick={() => setSelector('.other')}>
                Change selector
            </button>
            <button type="button" onClick={() => setSecondGallery(!secondGallery)}>
                Toggle second gallery
            </button>
            <InterfaceProvider interface={{gallery: enabled}}>
                <Gallery contentSelector={selector} />
            </InterfaceProvider>
            {secondGallery && <Gallery contentSelector=".overlap" />}
            <div className="article overlap">
                <svg
                    aria-label="Article image"
                    role="img"
                    width="180"
                    height="180"
                    data-gallery="true"
                >
                    <rect width="180" height="180" fill="blue" />
                </svg>
                <svg
                    aria-label="Decorated image"
                    role="img"
                    className="dc-gallery__item"
                    data-gallery="true"
                />
                <div className="overlap">
                    <svg
                        aria-label="Nested image"
                        role="img"
                        width="60"
                        height="60"
                        data-gallery="true"
                    >
                        <rect width="60" height="60" fill="green" />
                    </svg>
                </div>
            </div>
            <svg aria-label="Outside image" role="img" className="dc-gallery__item" />
        </div>
    );
}

export const CursorLifecycle = {tags: ['!autodocs', '!dev'], render: GalleryCursorDemo};
