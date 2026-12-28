'use client';

import dayjs, { Dayjs } from 'dayjs';
import { ReactElement } from 'react';
import { getCountdown } from '@/lib/events';
import { useNow } from '@/lib/use-now';
import { CountdownEvent } from '@/models/events';

interface Unit {
    value: number;
    singular: string;
    plural: string;
}

const pad = (value: number): string => value.toString().padStart(2, '0');

/** Splits the time between two dates into calendar units and seconds */
function getRemaining(
    now: Dayjs,
    target: Dayjs,
): { units: Unit[]; seconds: number } {
    const years = target.diff(now, 'year');
    const afterYears = now.add(years, 'year');
    const months = target.diff(afterYears, 'month');
    const afterMonths = afterYears.add(months, 'month');
    const days = target.diff(afterMonths, 'day');

    return {
        units: [
            { value: years, singular: 'Jahr', plural: 'Jahre' },
            { value: months, singular: 'Monat', plural: 'Monate' },
            { value: days, singular: 'Tag', plural: 'Tage' },
        ],
        seconds: target.diff(afterMonths.add(days, 'day'), 'second'),
    };
}

export default function Countdown({
    event,
}: {
    event: CountdownEvent;
}): ReactElement {
    const timestamp = useNow();
    const now = dayjs(timestamp ?? 0);
    const { target, isActive } = getCountdown(event, +now);

    if (timestamp !== null && isActive) {
        return (
            <p className="text-primary text-6xl leading-none font-bold tracking-tighter sm:text-9xl">
                Jetzt!
            </p>
        );
    }

    const { units, seconds } = getRemaining(now, target);
    const time = [
        { label: 'Std', value: Math.floor(seconds / 3600) },
        { label: 'Min', value: Math.floor(seconds / 60) % 60 },
        { label: 'Sek', value: seconds % 60 },
    ];
    // The current time is not known until the page is hydrated
    const visibleUnits =
        timestamp === null
            ? units.slice(-1)
            : units.filter(({ value }) => value > 0);

    return (
        <div
            role="timer"
            className="flex flex-wrap items-baseline gap-x-10 gap-y-6 tabular-nums"
        >
            {visibleUnits.map(({ value, singular, plural }) => (
                <p key={plural} className="flex items-baseline gap-3">
                    <span className="text-primary text-7xl leading-none font-bold tracking-tighter sm:text-9xl">
                        {timestamp === null ? '–' : value}
                    </span>
                    <span className="text-2xl font-medium">
                        {value === 1 ? singular : plural}
                    </span>
                </p>
            ))}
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
