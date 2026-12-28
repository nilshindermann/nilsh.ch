/** Keeps the screen on until the returned function is called */
export function keepScreenAwake(): () => void {
    let wakeLock: WakeLockSentinel | null = null;
    let isStopped = false;

    const request = async (): Promise<void> => {
        if (document.visibilityState !== 'visible') {
            return;
        }

        try {
            const newLock = await navigator.wakeLock.request('screen');

            if (isStopped) {
                await newLock.release();
            } else {
                wakeLock = newLock;
            }
        } catch {
            // Not supported or refused, for example to save battery
        }
    };

    // The browser releases the lock when the page is hidden
    const onVisibilityChange = (): void => void request();

    document.addEventListener('visibilitychange', onVisibilityChange);
    void request();

    return (): void => {
        isStopped = true;
        document.removeEventListener('visibilitychange', onVisibilityChange);
        void wakeLock?.release();
    };
}
