import type {PointerEvent, SyntheticEvent} from 'react';

import {useCallback, useEffect, useMemo, useRef, useState} from 'react';

type Props = {
    onFocus?: (event: SyntheticEvent) => void;
    onBlur?: (event: SyntheticEvent) => void;
};

export function useFocus({onFocus, onBlur}: Props) {
    const [focused, setFocused] = useState(false);
    const selection = useRef<{controller: AbortController; blur?: () => void} | null>(null);
    const pendingFocus = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const notifyingFocus = useRef(false);
    const pendingBlur = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const isFocusPending = useCallback(() => pendingFocus.current !== undefined, []);
    const changeFocus = useCallback((value: boolean) => {
        clearTimeout(pendingFocus.current);
        pendingFocus.current = undefined;
        if (value) {
            // An explicit open wins over a blur caused by pressing the host control.
            clearTimeout(pendingBlur.current);
            pendingBlur.current = undefined;
            if (selection.current) {
                selection.current.blur = undefined;
            }
        }
        setFocused(value);
    }, []);

    useEffect(
        () => () => {
            clearTimeout(pendingFocus.current);
            clearTimeout(pendingBlur.current);
            selection.current?.controller.abort();
        },
        [],
    );

    const onItemPointerDown = useCallback((event: PointerEvent<Element>) => {
        if (!event.isPrimary || event.button !== 0) {
            return;
        }

        selection.current?.controller.abort();
        const controller = new AbortController();
        const {pointerId} = event;
        const press: NonNullable<typeof selection.current> = {controller};
        selection.current = press;
        const finish = (release: Event) => {
            if ('pointerId' in release && release.pointerId !== pointerId) {
                return;
            }
            controller.abort();
            selection.current = null;
            press.blur?.();
        };

        // Observe releases outside the popup too, including a cancelled touch gesture.
        const doc = event.currentTarget.ownerDocument;
        doc.addEventListener('pointerup', finish, {capture: true, signal: controller.signal});
        doc.addEventListener('pointercancel', finish, {capture: true, signal: controller.signal});
        doc.defaultView?.addEventListener('blur', finish, {signal: controller.signal});
    }, []);

    const _onFocus = useCallback(
        (event: SyntheticEvent) => {
            event.persist();
            clearTimeout(pendingBlur.current);
            if (selection.current) {
                selection.current.blur = undefined;
            }
            clearTimeout(pendingFocus.current);
            pendingFocus.current = setTimeout(() => {
                pendingFocus.current = undefined;
                setFocused(true);
                notifyingFocus.current = true;
                try {
                    onFocus?.(event);
                } finally {
                    notifyingFocus.current = false;
                }
            }, 100);
        },
        [onFocus, setFocused],
    );

    const _onBlur = useCallback(
        (event: SyntheticEvent) => {
            event.persist();
            clearTimeout(pendingFocus.current);
            pendingFocus.current = undefined;
            const blur = () => {
                pendingBlur.current = setTimeout(() => {
                    setFocused(false);
                    onBlur?.(event);
                }, 100);
            };
            // Losing input focus during a press must not remove its target before click.
            if (selection.current) {
                selection.current.blur = blur;
            } else {
                blur();
            }
        },
        [onBlur, setFocused],
    );

    const handlers = useMemo(() => ({onFocus: _onFocus, onBlur: _onBlur}), [_onFocus, _onBlur]);

    return {
        focused,
        setFocused: changeFocus,
        handlers,
        onItemPointerDown,
        isFocusPending,
        notifyingFocus,
    };
}
