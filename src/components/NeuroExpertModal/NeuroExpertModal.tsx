import type {FC} from 'react';

import {useCallback, useEffect, useRef, useState} from 'react';
import {Dialog, Loader, Text} from '@gravity-ui/uikit';
import {useTranslation} from 'react-i18next';
import block from 'bem-cn-lite';

import {CommonAnalyticsEvent, useAnalytics} from '../../shared/libs/analytics';
import {AiIcon} from '../SearchSuggest';

import {MOBILE_DIALOG, getDialogViewport, isUsableDialogHeight} from './utils/dialogViewport';
import './NeuroExpertModal.scss';

const b = block('dc-neuro-expert-modal');

const IFRAME_BASE_URL = 'https://expert.yandex.ru/expert/projects';
const IFRAME_ORIGIN = 'https://expert.yandex.ru';

const IFRAME_ACTION_MAP: Record<string, string> = {
    'message-sent': 'message',
};

export interface NeuroExpertModalProps {
    open: boolean;
    query: string;
    /** Create a chat on load so the input is available without an initial query. */
    createChatOnInit?: boolean;
    projectId: string;
    onClose: () => void;
}

const HeaderCaption = () => {
    const {t} = useTranslation('search-suggest');

    return (
        <div className={b('header-caption')}>
            <AiIcon />
            <Text variant="subheader-2">{t('search-suggest_ai-chat')}</Text>
        </div>
    );
};

type NeuroExpertDialogProps = Pick<NeuroExpertModalProps, 'open' | 'query' | 'onClose'> & {
    iframeSrc: string;
};

function watchViewport(overlay: HTMLElement, viewport: VisualViewport) {
    const frame = overlay.querySelector('iframe');
    let layout: ReturnType<typeof getDialogViewport> | undefined;
    let rendered: Pick<NonNullable<typeof layout>, 'height' | 'top'> | undefined;
    let layoutWidth = 0;

    function clear() {
        overlay.style.removeProperty('--dc-chat-viewport-top');
        overlay.style.removeProperty('--dc-chat-viewport-height');
        rendered = undefined;
    }

    function sync() {
        const editing = frame === overlay.ownerDocument.activeElement;
        const next = getDialogViewport(viewport, layoutWidth, layout, editing);
        layout = next;
        if (!isUsableDialogHeight(next)) {
            // Fall back to the CSS layout height rather than an empty dialog.
            clear();
            return;
        }
        if (next.height !== rendered?.height) {
            overlay.style.setProperty('--dc-chat-viewport-height', `${next.height}px`);
        }
        if (next.top !== rendered?.top) {
            overlay.style.setProperty('--dc-chat-viewport-top', `${next.top}px`);
        }
        rendered = {height: next.height, top: next.top};
    }

    function resize() {
        layoutWidth = overlay.ownerDocument.documentElement.clientWidth;
        sync();
    }

    resize();
    viewport.addEventListener('resize', resize);
    viewport.addEventListener('scroll', sync);
    return () => {
        viewport.removeEventListener('resize', resize);
        viewport.removeEventListener('scroll', sync);
        clear();
    };
}

function useDialogViewport(open: boolean) {
    const [container, setContainer] = useState<HTMLDivElement | null>(null);

    useEffect(() => {
        const view = container?.ownerDocument.defaultView;
        const viewport = view?.visualViewport;
        const overlay = container?.closest<HTMLElement>(`.${b('modal')}`);
        if (!open || !view || !viewport || !overlay) {
            return undefined;
        }

        const mobile = view.matchMedia(MOBILE_DIALOG);
        let stop: (() => void) | undefined;
        const update = () => {
            stop?.();
            stop = mobile.matches ? watchViewport(overlay, viewport) : undefined;
        };
        update();
        mobile.addEventListener('change', update);
        return () => {
            mobile.removeEventListener('change', update);
            stop?.();
        };
    }, [container, open]);

    return setContainer;
}

const NeuroExpertDialog: FC<NeuroExpertDialogProps> = ({open, query, onClose, iframeSrc}) => {
    const analytics = useAnalytics();
    const [loaded, setLoaded] = useState<boolean>(false);
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const viewportRef = useDialogViewport(open);

    const trackAction = useCallback(
        (action: string) => {
            analytics.track(CommonAnalyticsEvent.DOCS_NEUROEXPERT_ACTION, {
                action,
                initType: 'search',
            });
        },
        [analytics],
    );

    useEffect(() => {
        const handleMessage = (event: MessageEvent) => {
            if (event.source !== iframeRef.current?.contentWindow) {
                return;
            }

            const type = event.data?.type;

            if (type === 'chat-mounted' && !loaded) {
                setLoaded(true);
            }

            const mappedAction = IFRAME_ACTION_MAP[type];
            if (mappedAction) {
                trackAction(mappedAction);
            }
        };

        window.addEventListener('message', handleMessage);

        return () => window.removeEventListener('message', handleMessage);
    }, [loaded, trackAction]);

    useEffect(() => {
        if (open) {
            trackAction('open');
        }
    }, [open, trackAction]);

    useEffect(() => {
        if (!open || !loaded || !query) {
            return;
        }

        iframeRef.current?.contentWindow?.postMessage(
            {type: 'send-message', payload: {text: query}},
            IFRAME_ORIGIN,
        );
    }, [open, loaded, query]);

    return (
        <Dialog
            open={open}
            onOpenChange={(nextOpen) => {
                if (!nextOpen) {
                    onClose();
                }
            }}
            hasCloseButton
            keepMounted={loaded}
            className={b()}
            modalClassName={b('modal')}
            disableBodyScrollLock={!open}
        >
            <Dialog.Header className={b('header')} caption={<HeaderCaption />} />
            <Dialog.Body className={b('body')}>
                <div className={b('container')} ref={viewportRef}>
                    <iframe
                        ref={iframeRef}
                        src={iframeSrc}
                        allow="clipboard-write"
                        className={b('iframe')}
                    />
                </div>
                {!loaded && (
                    <div className={b('loader')}>
                        <Loader size="l" />
                    </div>
                )}
            </Dialog.Body>
        </Dialog>
    );
};

export const NeuroExpertModal: FC<NeuroExpertModalProps> = ({
    open,
    query,
    projectId,
    createChatOnInit = false,
    onClose,
}) => {
    const [request, setRequest] = useState({projectId, open, query, shouldSendQuery: true});
    const projectChanged = projectId !== request.projectId;
    const requestChanged = open !== request.open || query !== request.query;
    // A project switch alone must not replay the previous question.
    const shouldSendQuery = requestChanged || (!projectChanged && request.shouldSendQuery);
    if (projectChanged || requestChanged) {
        setRequest({projectId, open, query, shouldSendQuery});
    }

    const iframeSrc = `${IFRAME_BASE_URL}/${projectId}/iframe${createChatOnInit ? '?createChatOnInit=true' : ''}`;

    // Wait for chat-mounted again when the iframe loads a different chat.
    return (
        <NeuroExpertDialog
            key={iframeSrc}
            iframeSrc={iframeSrc}
            open={open}
            query={shouldSendQuery ? query : ''}
            onClose={onClose}
        />
    );
};
