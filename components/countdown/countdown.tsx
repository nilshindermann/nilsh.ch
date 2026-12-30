'use client';

import { cn } from 'cn';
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

interface Props {
    event: CountdownEvent;
    /** Centered and as large as the window allows */
    isFullscreen?: boolean;
}

export default function Countdown({
    event,
    isFullscreen = false,
}: Props): ReactElement {
    const timestamp = useNow();
    const now = dayjs(timestamp ?? 0);
    const { target, isActive } = getCountdown(event, +now);

    if (timestamp !== null && isActive) {
        return (
            <p
                className={cn(
                    'text-primary text-6xl leading-none font-bold tracking-tighter sm:text-9xl',
                    isFullscreen &&
                        'text-[min(24vw,40vh)] leading-none sm:text-[min(24vw,40vh)] sm:leading-none',
                )}
            >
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
            className={cn(
                'flex flex-wrap items-baseline gap-x-10 gap-y-6 tabular-nums',
                isFullscreen && 'justify-center gap-x-[9vw] gap-y-[5vh]',
            )}
        >
            {visibleUnits.map(({ value, singular, plural }) => (
                <p
                    key={plural}
                    className={cn(
                        'flex items-baseline gap-3',
                        isFullscreen && 'flex-col items-center gap-[1vh]',
                    )}
                >
                    <span
                        className={cn(
                            'text-primary text-7xl leading-none font-bold tracking-tighter sm:text-9xl',
                            isFullscreen &&
                                'text-[min(18vw,26vh)] leading-none sm:text-[min(18vw,26vh)] sm:leading-none',
                        )}
                    >
                        {timestamp === null ? '–' : value}
                    </span>
                    <span
                        className={cn(
                            'text-2xl font-medium',
                            isFullscreen && 'text-[max(1rem,min(3vw,4vh))]',
                        )}
                    >
                        {value === 1 ? singular : plural}
                    </span>
                </p>
            ))}
            <div
                className={cn(
                    'flex flex-wrap gap-x-6 gap-y-2',
                    isFullscreen && 'w-full justify-center gap-x-[4vw]',
                )}
            >
                {time.map(({ label, value }) => (
                    <p key={label} className="flex items-baseline gap-1.5">
                        <span
                            className={cn(
                                'text-4xl font-medium tracking-tight sm:text-5xl',
                                isFullscreen &&
                                    'text-[min(10vw,12vh)] leading-none sm:text-[min(10vw,12vh)] sm:leading-none',
                            )}
                        >
                            {timestamp === null ? '––' : pad(value)}
                        </span>
                        <span className="text-muted-foreground">{label}</span>
                    </p>
                ))}
            </div>
        </div>
    );
}
