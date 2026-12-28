'use client';

import Image from 'next/image';
import { ReactElement } from 'react';
import contours from '@/app/assets/contours.svg';
import { CONTROL_RADIUS } from '@/lib/course';
import { getCountdown } from '@/lib/events';
import { useNow } from '@/lib/use-now';
import { CountdownEvent } from '@/models/events';

const TRACK =
    'M90 190C150 60 270 40 320 150S340 380 450 370S500 110 600 110S730 200 690 330';

/** Course from the start to the finish that shows how much of the wait is over */
export default function ProgressMap({
    event,
}: {
    event: CountdownEvent;
}): ReactElement {
    const now = useNow();
    const progress = now === null ? 0 : getCountdown(event, now).progress;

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
                    <path
                        d={TRACK}
                        strokeDasharray="2 10"
                        strokeLinecap="round"
                        className="stroke-foreground"
                    />
                    <path
                        d={TRACK}
                        pathLength={1}
                        strokeDasharray={`${progress} 1`}
                        className="stroke-5"
                    />
                    <path
                        d="M22 0L-11 19V-19Z"
                        transform="translate(90 190) rotate(-65)"
                        className="fill-card"
                    />
                    <g transform="translate(690 330)">
                        <circle r={CONTROL_RADIUS} className="fill-card" />
                        <circle r={CONTROL_RADIUS - 7} />
                    </g>
                    <circle
                        r={11}
                        style={{
                            offsetPath: `path('${TRACK}')`,
                            offsetDistance: `${progress * 100}%`,
                        }}
                        className="fill-foreground stroke-card"
                    />
                </svg>
            </div>
            <figcaption className="text-muted-foreground mt-3 tabular-nums">
                {now === null ? '–' : Math.floor(progress * 100)} % der Strecke
                geschafft.
            </figcaption>
        </figure>
    );
}
