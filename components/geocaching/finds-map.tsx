import Image from 'next/image';
import { ReactElement } from 'react';
import contours from '@/app/assets/contours.svg';
import { geocacheFinds } from '@/data/geocaching';
import { Point } from '@/lib/course';

const FINDS_PER_DOT = 50;
const AREA_RADIUS = 130;

// Centers of the areas with many finds, far enough from the lake and the edges
const areas: Point[] = [
    { x: 160, y: 140 },
    { x: 350, y: 270 },
    { x: 560, y: 140 },
    { x: 650, y: 340 },
];

/** Random number between 0 and 1 that is always the same for a seed */
function getRandom(seed: number): number {
    const value = Math.sin(seed * 12.9898) * 43758.5453;
    return value - Math.floor(value);
}

function getDot(index: number): Point {
    const area = areas[index % areas.length];
    const angle = getRandom(index + 1) * 2 * Math.PI;
    const distance = getRandom(index + 1001) * AREA_RADIUS;

    return {
        x: Math.round(area.x + Math.cos(angle) * distance),
        y: Math.round(area.y + Math.sin(angle) * distance),
    };
}

const dots = Array.from(
    { length: Math.round(geocacheFinds / FINDS_PER_DOT) },
    (_, index) => getDot(index),
);

/** Map with a dot for every 50 finds, the positions are made up */
export default function FindsMap(): ReactElement {
    return (
        <figure>
            <div
                aria-hidden
                className="bg-card relative aspect-5/3 w-full overflow-hidden border"
            >
                <Image src={contours} alt="" fill unoptimized loading="eager" />
                <svg
                    viewBox="0 0 800 480"
                    className="fill-primary stroke-card absolute inset-0 stroke-2"
                >
                    {dots.map(({ x, y }, index) => (
                        <circle key={index} cx={x} cy={y} r={6} />
                    ))}
                </svg>
            </div>
            <figcaption className="text-muted-foreground mt-3">
                Jeder Punkt steht für {FINDS_PER_DOT} Funde.
            </figcaption>
        </figure>
    );
}
