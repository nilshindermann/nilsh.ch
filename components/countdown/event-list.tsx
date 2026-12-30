'use client';

import { ReactElement } from 'react';
import LinkList from '@/components/link-list';
import { events } from '@/data/countdown_events';
import { formatDate, getCountdown } from '@/lib/events';
import { useNow } from '@/lib/use-now';
import { CountdownEvent } from '@/models/events';

interface Props {
    /** Slug of the event that is already shown on the page */
    currentSlug?: string;
}

function getRemainingDays(
    event: CountdownEvent,
    now: number,
): { days: number; description: string } {
    const { target, isActive } = getCountdown(event, now);
    const days = target.diff(now, 'day');

    if (isActive) {
        return { days, description: 'Jetzt ist es so weit' };
    }
    if (days === 0) {
        return { days, description: 'In weniger als einem Tag' };
    }
    return {
        days,
        description: `${days === 1 ? 'Tag' : 'Tage'} bis zum ${formatDate(target)}`,
    };
}

/** Links to the events with the days that are left */
export default function EventList({ currentSlug }: Props): ReactElement {
    const now = useNow();

    return (
        <LinkList
            items={events
                .filter(({ slug }) => slug !== currentSlug)
                .map((event) => {
                    const remaining =
                        now === null ? null : getRemainingDays(event, now);

                    return {
                        href: `/countdown/${event.slug}`,
                        name: event.name,
                        rel: 'nofollow',
                        description: remaining?.description ?? '…',
                        marker: (
                            <span className="text-sm font-semibold tabular-nums sm:text-xl">
                                {remaining?.days ?? '–'}
                            </span>
                        ),
                    };
                })}
        />
    );
}
