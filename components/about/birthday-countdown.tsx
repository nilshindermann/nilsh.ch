'use client';

import { ReactElement } from 'react';
import dayjs from 'dayjs';
import { getDayJsFromEvent } from '@/lib/events';
import { useNow } from '@/lib/use-now';
import { CountdownEvent } from '@/models/events';

const birthday: CountdownEvent = {
    slug: 'about',
    name: 'Geburtstag',
    date: '0000-07-14T00:00:00',
    duration: 'P1D',
};

const pad = (value: number): string => value.toString().padStart(2, '0');

export default function BirthdayCountdown(): ReactElement {
    const timestamp = useNow();

    const now = dayjs(timestamp ?? 0);
    const target = getDayJsFromEvent(birthday);
    const days = target.diff(now, 'day');
    const seconds = target.diff(now.add(days, 'day'), 'second');

    if (timestamp !== null && days === 0 && seconds === 0) {
        return (
            <p className="text-6xl font-bold tracking-tight sm:text-8xl">
                Heute!
            </p>
        );
    }

    const time = [
        { label: 'Std', value: Math.floor(seconds / 3600) },
        { label: 'Min', value: Math.floor(seconds / 60) % 60 },
        { label: 'Sek', value: seconds % 60 },
    ];

    return (
        <div
            role="timer"
            className="flex flex-wrap items-baseline gap-x-10 gap-y-6 tabular-nums"
        >
            <p className="flex flex-wrap items-baseline gap-x-3">
                <span className="text-primary text-8xl leading-none font-bold tracking-tighter sm:text-9xl">
                    {timestamp === null ? '–' : days}
                </span>
                <span className="text-2xl font-medium">
                    {days === 1 ? 'Tag' : 'Tage'}
                </span>
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
                {time.map(({ label, value }) => (
                    <p key={label} className="flex items-baseline gap-1.5">
                        <span className="text-4xl font-medium tracking-tight sm:text-5xl">
                            {timestamp === null ? '––' : pad(value)}
                        </span>
                        <span className="text-muted-foreground">{label}</span>
                    </p>
                ))}
            </div>
        </div>
    );
}
