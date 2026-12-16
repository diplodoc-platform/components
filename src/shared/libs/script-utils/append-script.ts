export interface AppendScriptOptions {
    url: string;
    element?: HTMLElement;
    defer?: boolean;
}

export async function appendScript(options: AppendScriptOptions) {
    const {url, defer = false, element = document.body} = options;

    return new Promise<Event>((resolve, reject) => {
        const script = document.createElement('script');

        script.type = 'text/javascript';
        script.src = url;
        script.async = !defer;
        script.defer = defer;

        script.onload = resolve;
        script.onerror = reject;

        element.appendChild(script);
    });
}

const scripts = new Map<string, Promise<Event>>();

export function appendScriptOnce(options: AppendScriptOptions) {
    const {url} = options;
    const existing = scripts.get(url);

    if (existing) {
        return existing;
    }

    // Concurrent adapters must share the load before the first script finishes.
    const pending = appendScript(options).catch((error: unknown) => {
        scripts.delete(url);
        throw error;
    });

    scripts.set(url, pending);

    return pending;
}
