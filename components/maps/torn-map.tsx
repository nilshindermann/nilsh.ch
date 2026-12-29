import { ReactElement } from 'react';
import contours from '@/app/assets/contours.svg';
import { Course } from '@/components/maps/symbols';
import { MAP_HEIGHT, MAP_WIDTH, Point } from '@/lib/course';

interface Piece {
    id: string;
    /** Outline of the piece, both pieces share the torn edge */
    outline: string;
    transform: string;
}

// Points from the top to the bottom of the map
const TORN_EDGE =
    '430,0 404,48 436,92 396,140 424,196 380,238 418,290 384,338 410,392 372,436 392,480';

const pieces: Piece[] = [
    {
        id: 'torn-map-left',
        outline: `0,0 ${TORN_EDGE} 0,480`,
        transform: 'translate(-14px, 10px) rotate(-4deg)',
    },
    {
        id: 'torn-map-right',
        outline: `800,0 ${TORN_EDGE} 800,480`,
        transform: 'translate(16px, 14px) rotate(5deg)',
    },
];

const start: Point = { x: 90, y: 90 };

const controls: Point[] = [
    { x: 240, y: 196 },
    { x: 600, y: 256 },
    { x: 680, y: 100 },
];

/** Map that tears apart in the middle of a leg */
export default function TornMap(): ReactElement {
    return (
        <svg
            viewBox="-40 -40 880 560"
            className="stroke-primary w-full overflow-visible fill-none stroke-3"
            aria-hidden
        >
            {pieces.map(({ id, outline, transform }) => (
                <g
                    key={id}
                    style={{ transform }}
                    className="motion-safe:animate-tear origin-center"
                >
                    <clipPath id={id}>
                        <polygon points={outline} />
                    </clipPath>
                    <g clipPath={`url(#${id})`}>
                        <rect
                            width={MAP_WIDTH}
                            height={MAP_HEIGHT}
                            className="fill-card stroke-none"
                        />
                        <image
                            href={contours.src}
                            width={MAP_WIDTH}
                            height={MAP_HEIGHT}
                        />
                        <Course start={start} controls={controls} />
                    </g>
                    <polygon points={outline} className="stroke-border" />
                </g>
            ))}
        </svg>
    );
}
