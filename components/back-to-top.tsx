'use client';

import { cn } from 'cn';
import { ArrowUpIcon } from 'lucide-react';
import { ReactElement, useSyncExternalStore } from 'react';
import { Button } from '@/components/ui/button';

function subscribe(onChange: () => void): () => void {
    window.addEventListener('scroll', onChange, { passive: true });
    window.addEventListener('resize', onChange);

    return (): void => {
        window.removeEventListener('scroll', onChange);
        window.removeEventListener('resize', onChange);
    };
}

const isScrolledDown = (): boolean => window.scrollY > window.innerHeight;

function scrollToTop(): void {
    // Smooth unless the visitor prefers reduced motion, see globals.css
    window.scrollTo({ top: 0 });
    // The button disappears, so keyboard users continue at the top as well
    document
        .querySelector<HTMLElement>('header a')
        ?.focus({ preventScroll: true });
}

/** Button that appears after scrolling down by more than one screen */
export default function BackToTop(): ReactElement {
    const isVisible = useSyncExternalStore(
        subscribe,
        isScrolledDown,
        () => false,
    );

    return (
        // Sticky instead of fixed, so it stops above the footer. Has no height to not take up space.
        <div className="pointer-events-none sticky bottom-0 z-40 flex h-0 items-end justify-end px-4">
            <Button
                variant="secondary"
                aria-label="Nach oben"
                title="Nach oben"
                onClick={scrollToTop}
                className={cn(
                    'border-border mb-4 size-11',
                    isVisible ? 'pointer-events-auto' : 'invisible opacity-0',
                )}
            >
                <ArrowUpIcon aria-hidden className="size-5" />
            </Button>
        </div>
    );
}
