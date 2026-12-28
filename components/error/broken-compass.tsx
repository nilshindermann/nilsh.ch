import Image from 'next/image';
import { ReactElement } from 'react';
import contours from '@/app/assets/contours.svg';

const TICKS = Array.from({ length: 24 }, (_, index) => index * 15);

/** Compass on a map whose needle cannot find north */
export default function BrokenCompass(): ReactElement {
    return (
        <div
            aria-hidden
            className="bg-card relative aspect-5/3 w-full overflow-hidden border"
        >
            <Image src={contours} alt="" fill unoptimized loading="eager" />
            <svg
                viewBox="-400 -240 800 480"
                className="stroke-primary absolute inset-0 fill-none stroke-3"
            >
                <circle r={190} className="fill-card" />
                {TICKS.map((angle) => (
                    <path
                        key={angle}
                        d={angle % 90 === 0 ? 'M0 -190V-166' : 'M0 -190V-178'}
                        transform={`rotate(${angle})`}
                    />
                ))}
                <text
                    y={-128}
                    textAnchor="middle"
                    className="fill-foreground stroke-none text-4xl font-bold"
                >
                    N
                </text>
                <g className="motion-safe:animate-compass rotate-35 stroke-none">
                    <path d="M0 -118L20 0H-20Z" className="fill-destructive" />
                    <path d="M0 118L20 0H-20Z" className="fill-foreground" />
                </g>
                <circle r={7} className="fill-card stroke-none" />
            </svg>
        </div>
    );
}
