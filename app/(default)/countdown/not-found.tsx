import { cn } from 'cn';
import { Metadata } from 'next';
import { ReactElement } from 'react';
import ErrorContent from '@/components/error/error-content';
import LostMap from '@/components/error/lost-map';
import Link from '@/components/link';
import { buttonVariants } from '@/components/ui/button';

import { events } from '@/data/countdown_events';

export const metadata: Metadata = {
    title: 'Ereignis nicht gefunden',
    description: 'Das gewünschte Ereignis konnte nicht gefunden werden.',
};

// The layout already shows the navbar, so this page has no own logo
export default function EventNotFoundPage(): ReactElement {
    return (
        <div className="pt-4 pb-14 lg:pb-20">
            <ErrorContent
                code="404"
                title="Ereignis nicht gefunden"
                description="Für dieses Ereignis läuft kein Countdown. Wähle stattdessen eines von diesen:"
                map={<LostMap />}
            >
                {events.map(({ slug, name }) => (
                    <Link
                        key={slug}
                        href={`/countdown/${slug}`}
                        rel="nofollow"
                        className={cn(
                            buttonVariants({ variant: 'outline' }),
                            'h-11 px-5 text-base',
                        )}
                    >
                        {name}
                    </Link>
                ))}
            </ErrorContent>
        </div>
    );
}
