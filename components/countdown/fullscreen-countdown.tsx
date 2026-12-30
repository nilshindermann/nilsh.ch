'use client';

import { Dialog } from '@base-ui/react/dialog';
import { MaximizeIcon, MinimizeIcon } from 'lucide-react';
import { ReactElement, useEffect, useState } from 'react';
import Countdown from '@/components/countdown/countdown';
import { Button } from '@/components/ui/button';
import { keepScreenAwake } from '@/lib/wake-lock';
import { CountdownEvent } from '@/models/events';

async function enterFullscreen(): Promise<void> {
    try {
        await document.documentElement.requestFullscreen();
    } catch {
        // Not supported, for example on iPhones. The dialog fills the window anyway.
    }
}

function exitFullscreen(): void {
    if (document.fullscreenElement) {
        void document.exitFullscreen();
    }
}

/** Button that shows only the title and the countdown on the whole screen */
export default function FullscreenCountdown({
    event,
}: {
    event: CountdownEvent;
}): ReactElement {
    const [open, setOpen] = useState(false);

    const onOpenChange = (isOpen: boolean): void => {
        setOpen(isOpen);

        if (isOpen) {
            void enterFullscreen();
        } else {
            exitFullscreen();
        }
    };

    useEffect(() => {
        // The browser handles the Escape key itself while it is in fullscreen
        const onFullscreenChange = (): void => {
            if (!document.fullscreenElement) {
                setOpen(false);
            }
        };

        document.addEventListener('fullscreenchange', onFullscreenChange);
        return (): void => {
            document.removeEventListener(
                'fullscreenchange',
                onFullscreenChange,
            );
            exitFullscreen();
        };
    }, []);

    useEffect(() => (open ? keepScreenAwake() : undefined), [open]);

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Trigger
                render={
                    <Button
                        variant="outline"
                        className="h-11 gap-2 px-5 text-base"
                    />
                }
            >
                <MaximizeIcon aria-hidden />
                Vollbild
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Popup className="bg-background fixed inset-0 z-50 flex flex-col items-center justify-center gap-[5vh] overflow-y-auto p-6 text-center outline-none">
                    <Dialog.Title className="text-[min(8vw,9vh)] leading-none font-bold tracking-tighter text-balance">
                        {event.name}
                    </Dialog.Title>
                    <Countdown event={event} isFullscreen />
                    <Dialog.Close
                        render={
                            <Button
                                variant="ghost"
                                aria-label="Vollbild beenden"
                                className="absolute top-4 right-4 size-11 opacity-50 hover:opacity-100 focus-visible:opacity-100"
                            />
                        }
                    >
                        <MinimizeIcon aria-hidden className="size-5" />
                    </Dialog.Close>
                </Dialog.Popup>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
