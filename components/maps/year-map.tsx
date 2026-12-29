'use client';

import dayjs, { Dayjs } from 'dayjs';
import { CSSProperties, ReactElement } from 'react';
import MapFigure from '@/components/maps/map-figure';
import { ControlFlag, ControlSymbol } from '@/components/maps/symbols';
import { placeOnTrack, YEAR_TRACK } from '@/components/maps/tracks';
import { events } from '@/data/countdown_events';
import { useNow } from '@/lib/use-now';

// Events with the year 0000 repeat every year
const yearlyEvents = events.filter(({ date }) => date.startsWith('0000'));

/** Place of a date on the track, which begins and ends at New Year */
function getPosition(date: Dayjs): CSSProperties {
    const dayOfYear = date.diff(date.startOf('year'), 'day');
    return placeOnTrack(YEAR_TRACK, dayOfYear / 365);
}

/** Course whose lap is one year, with the yearly events and the current day */
export default function YearMap(): ReactElement {
    const now = useNow();

    return (
        <MapFigure caption="Eine Runde ist ein Jahr, der Punkt zeigt den heutigen Tag.">
            <path d={YEAR_TRACK} />
            {yearlyEvents.map(({ slug, date }) => (
                <g key={slug} style={getPosition(dayjs(date))}>
                    <ControlSymbol className="fill-card" />
                    <ControlFlag />
                </g>
            ))}
            {now !== null && (
                <circle
                    r={11}
                    style={getPosition(dayjs(now))}
                    className="fill-foreground stroke-card"
                />
            )}
        </MapFigure>
    );
}
