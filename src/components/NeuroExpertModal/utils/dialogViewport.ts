type Viewport = Pick<VisualViewport, 'width' | 'height' | 'scale' | 'offsetTop'>;
type DialogViewport = {layoutHeight: number; height: number; top: number};

/**
 * Mirrors the mobile media query in NeuroExpertModal.scss, built from the md (width)
 * and sm (height) entries of $screenBreakpoints in src/styles/variables.scss.
 * utils/__tests__/dialogViewport.spec.ts fails if they drift apart.
 */
export const MOBILE_DIALOG =
    '(max-width: 769px), (orientation: landscape) and (pointer: coarse) and (max-height: 577px)';

/**
 * Height of the close button in the compact row (see NeuroExpertModal.scss).
 * Below it, no control fits, and Safari can report zero or negative heights
 * while its controls cover the page.
 */
export const MIN_DIALOG_HEIGHT = 36;

/**
 * Whether the measured area can show the dialog controls. Otherwise the dialog
 * keeps the layout viewport height so the header and close button stay rendered
 * instead of collapsing to nothing.
 *
 * @param geometry Dialog geometry computed by getDialogViewport.
 * @returns True if the dialog can use the measured height.
 */
export function isUsableDialogHeight(geometry: Pick<DialogViewport, 'height'>): boolean {
    return geometry.height >= MIN_DIALOG_HEIGHT;
}

/**
 * Keep the layout stable during a pinch and re-anchor it on keyboard resize.
 *
 * @param viewport Current visible area in CSS pixels.
 * @param layoutWidth Width of the document before magnification.
 * @param previous Last committed geometry, if the dialog was already open.
 * @param editing Whether focus is inside the chat frame.
 * @returns The unzoomed height for detecting resizes and the dialog bounds to render.
 */
export function getDialogViewport(
    viewport: Viewport,
    layoutWidth: number,
    previous?: DialogViewport,
    editing = false,
): DialogViewport {
    const {width, height, scale, offsetTop} = viewport;
    // Safari can report new dimensions with the previous scale during a pinch.
    const zoom = width > 0 && layoutWidth > 0 ? layoutWidth / width : scale;
    const layoutHeight = Math.max(0, Math.round(height * zoom));
    const nativeScale = scale === 1 && Math.abs(width - layoutWidth) <= 1;

    if (!nativeScale && previous) {
        // For H = layoutWidth * height / width, a one-pixel change in height
        // changes H by zoom. A one-pixel change in width changes H by roughly
        // H / width = zoom * height / width. Add the absolute contributions
        // because the two dimensions can round in opposite directions.
        const tolerance = zoom * (1 + Math.max(0, height) / Math.max(1, width));
        if (Math.abs(layoutHeight - previous.layoutHeight) <= tolerance) {
            // Moving the origin on each pan would make the zoomed edges unreachable.
            return previous;
        }
    }

    // Follow keyboard-induced panning at 100%, and re-anchor even while zoomed
    // when the keyboard or a rotation actually changes the available height.
    // When the keyboard opens after a pinch, fit the focused input as well as
    // the header. Keep the unzoomed measurement separate for later pan events.
    const fitInput = editing && !nativeScale && previous && layoutHeight < previous.layoutHeight;
    return {
        layoutHeight,
        height: fitInput ? Math.max(0, height) : layoutHeight,
        top: offsetTop,
    };
}
