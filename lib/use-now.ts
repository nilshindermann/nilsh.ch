import { useSyncExternalStore } from 'react';

function subscribe(onTick: () => void): () => void {
    const interval = setInterval(onTick, 1000);
    return (): void => clearInterval(interval);
}

const getCurrentSecond = (): number => Math.floor(Date.now() / 1000) * 1000;

/**
 * Current time in milliseconds, updated every second.
 * Returns null while prerendering, as the build time is not the current time.
 */
export function useNow(): number | null {
    return useSyncExternalStore(subscribe, getCurrentSecond, () => null);
}
