'use client';

import { ReactNode } from 'react';
import { formatDate, getCountdown } from '@/lib/events';
import { useNow } from '@/lib/use-now';
import { CountdownEvent } from '@/models/events';

/** Sentence with the next date of the event, in the time zone of the visitor */
export default function EventDate({
    event,
}: {
    event: CountdownEvent;
}): ReactNode {
    const now = useNow();

    if (now === null) {
        return '…';
    }

    const { target, isActive } = getCountdown(event, now);

    return isActive
        ? 'Jetzt ist es so weit.'
        : `Am ${formatDate(target)} ist es so weit.`;
}
