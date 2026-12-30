'use client';

import Image from 'next/image';
import { PointerEvent, ReactElement, ReactNode } from 'react';
import contours from '@/app/assets/contours.svg';
import { Course } from '@/components/maps/symbols';
import { MAP_HEIGHT, MAP_WIDTH, Point } from '@/lib/course';

interface Props {
    /** Content on top of the map */
    children: ReactNode;
}

const start: Point = { x: 350, y: 60 };

const controls: Point[] = [
    { x: 480, y: 155 },
    { x: 640, y: 95 },
    { x: 690, y: 300 },
    { x: 575, y: 385 },
];

function moveLamp(event: PointerEvent<HTMLDivElement>): void {
    const map = event.currentTarget;
    const { left, top, width, height } = map.getBoundingClientRect();

    map.dataset.tracking = 'true';
    map.style.setProperty(
        '--lamp-x',
        `${((event.clientX - left) / width) * 100}%`,
    );
    map.style.setProperty(
        '--lamp-y',
        `${((event.clientY - top) / height) * 100}%`,
    );
}

/** Orienteering map at night, a headlamp that follows the pointer reveals the course */
export default function HeadlampMap({ children }: Props): ReactElement {
    return (
        <div
            onPointerMove={moveLamp}
            className="motion-safe:animate-lamp relative isolate overflow-hidden data-tracking:animate-none motion-safe:transition-[--lamp-x,--lamp-y] motion-safe:duration-300 motion-safe:ease-out"
        >
            <div aria-hidden className="absolute inset-0 -z-10">
                <Image
                    src={contours}
                    alt=""
                    fill
                    unoptimized
                    loading="eager"
                    className="object-cover opacity-35"
                />
                <div className="bg-secondary absolute inset-0 mask-[radial-gradient(circle_clamp(12rem,26vw,26rem)_at_var(--lamp-x)_var(--lamp-y),black_15%,transparent)]">
                    <Image
                        src={contours}
                        alt=""
                        fill
                        unoptimized
                        loading="eager"
                        className="object-cover brightness-150"
                    />
                    <svg
                        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
                        preserveAspectRatio="xMidYMid slice"
                        className="stroke-primary absolute inset-0 size-full fill-none stroke-2"
                    >
                        <Course start={start} controls={controls} hasFlags />
                    </svg>
                </div>
            </div>
            {children}
        </div>
    );
}
