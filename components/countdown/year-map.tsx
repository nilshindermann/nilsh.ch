'use client';

import dayjs, { Dayjs } from 'dayjs';
import Image from 'next/image';
import { CSSProperties, ReactElement } from 'react';
import contours from '@/app/assets/contours.svg';
import ControlFlag from '@/components/control-flag';
import { events } from '@/data/countdown_events';
import { CONTROL_RADIUS } from '@/lib/course';
import { useNow } from '@/lib/use-now';

const TRACK =
    'M400 45C560 30 740 50 745 170S620 250 600 330S720 440 560 440S330 440 330 360S240 300 190 250S50 230 60 130S240 60 400 45Z';

// Events with the year 0000 repeat every year
const yearlyEvents = events.filter(({ date }) => date.startsWith('0000'));

/** Place of a date on the track, which begins and ends at New Year */
function getPosition(date: Dayjs): CSSProperties {
    const dayOfYear = date.diff(date.startOf('year'), 'day');

    return {
        offsetPath: `path('${TRACK}')`,
        offsetDistance: `${((dayOfYear / 365) * 100).toFixed(2)}%`,
        offsetRotate: '0deg',
    };
}

/** Course whose lap is one year, with the yearly events and the current day */
export default function YearMap(): ReactElement {
    const now = useNow();

    return (
        <figure>
            <div
                aria-hidden
                className="bg-card relative aspect-5/3 w-full overflow-hidden border"
            >
                <Image src={contours} alt="" fill unoptimized loading="eager" />
                <svg
                    viewBox="0 0 800 480"
                    className="stroke-primary absolute inset-0 fill-none stroke-3"
                >
                    <path d={TRACK} />
                    {yearlyEvents.map(({ slug, date }) => (
                        <g key={slug} style={getPosition(dayjs(date))}>
                            <circle r={CONTROL_RADIUS} className="fill-card" />
                            <ControlFlag x={0} y={0} />
                        </g>
                    ))}
                    {now !== null && (
                        <circle
                            r={11}
                            style={getPosition(dayjs(now))}
                            className="fill-foreground stroke-card"
                        />
                    )}
                </svg>
            </div>
            <figcaption className="text-muted-foreground mt-3">
                Eine Runde ist ein Jahr, der Punkt zeigt den heutigen Tag.
            </figcaption>
        </figure>
    );
}
