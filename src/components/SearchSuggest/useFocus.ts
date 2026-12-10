import type {PointerEvent, SyntheticEvent} from 'react';

import {useCallback, useEffect, useMemo, useRef, useState} from 'react';

type Props = {
    onFocus?: (event: SyntheticEvent) => void;
    onBlur?: (event: SyntheticEvent) => void;
};

type Result = [
    boolean,
    (value: boolean) => void,
    {
        onFocus: (event: SyntheticEvent) => void;
        onBlur: (event: SyntheticEvent) => void;
    },
    (event: PointerEvent<Element>) => void,
];

export function useFocus({onFocus, onBlur}: Props): Result {
    const [focused, setFocused] = useState(false);
    const selection = useRef<{controller: AbortController; blur?: () => void} | null>(null);
    const pendingFocus = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const changeFocus = useCallback((value: boolean) => {
        clearTimeout(pendingFocus.current);
        setFocused(value);
    }, []);

    useEffect(
        () => () => {
            clearTimeout(pendingFocus.current);
            selection.current?.controller.abort();
        },
        [],
    );

    const onActionPointerDown = useCallback((event: PointerEvent<Element>) => {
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
            if (selection.current) {
                selection.current.blur = undefined;
            }
            clearTimeout(pendingFocus.current);
            pendingFocus.current = setTimeout(() => {
                setFocused(true);
                if (onFocus) {
                    onFocus(event);
                }
            }, 100);
        },
        [onFocus, setFocused],
    );

    const _onBlur = useCallback(
        (event: SyntheticEvent) => {
            event.persist();
            clearTimeout(pendingFocus.current);
            const blur = () => {
                setTimeout(() => {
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

    return [focused, changeFocus, handlers, onActionPointerDown];
}
