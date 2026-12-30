'use client';

import { ReactElement } from 'react';
import MapFigure from '@/components/maps/map-figure';
import { FinishSymbol, StartSymbol } from '@/components/maps/symbols';
import { COUNTDOWN_TRACK, placeOnTrack } from '@/components/maps/tracks';
import { getCountdown } from '@/lib/events';
import { useNow } from '@/lib/use-now';
import { CountdownEvent } from '@/models/events';

/** Course from the start to the finish that shows how much of the wait is over */
export default function ProgressMap({
    event,
}: {
    event: CountdownEvent;
}): ReactElement {
    const now = useNow();
    const progress = now === null ? 0 : getCountdown(event, now).progress;
    const percentage = now === null ? '–' : Math.floor(progress * 100);

    return (
        <MapFigure caption={`${percentage} % der Strecke geschafft.`}>
            <path
                d={COUNTDOWN_TRACK}
                strokeDasharray="2 10"
                strokeLinecap="round"
                className="stroke-foreground"
            />
            <path
                d={COUNTDOWN_TRACK}
                pathLength={1}
                strokeDasharray={`${progress} 1`}
                className="stroke-5"
            />
            {/* At both ends of the track, the start points along its first curve */}
            <StartSymbol
                x={90}
                y={190}
                towards={{ x: 150, y: 60 }}
                className="fill-card"
            />
            <FinishSymbol x={690} y={330} className="fill-card" />
            <circle
                r={11}
                style={placeOnTrack(COUNTDOWN_TRACK, progress)}
                className="fill-foreground stroke-card"
            />
        </MapFigure>
    );
}
