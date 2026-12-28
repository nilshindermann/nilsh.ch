'use client';

import Image from 'next/image';
import { PointerEvent, ReactElement, ReactNode } from 'react';
import contours from '@/app/assets/contours.svg';
import { CONTROL_RADIUS, getAngle, getLeg, Point } from '@/lib/course';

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

const finish = controls[controls.length - 1];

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
                        viewBox="0 0 800 480"
                        preserveAspectRatio="xMidYMid slice"
                        className="stroke-primary absolute inset-0 size-full fill-none stroke-2"
                    >
                        <path
                            d="M22 0L-11 19V-19Z"
                            transform={`translate(${start.x} ${start.y}) rotate(${getAngle(start, controls[0])})`}
                        />
                        {controls.map((control, index) => (
                            <g key={index}>
                                <path
                                    d={getLeg(
                                        controls[index - 1] ?? start,
                                        control,
                                    )}
                                />
                                <circle
                                    cx={control.x}
                                    cy={control.y}
                                    r={CONTROL_RADIUS}
                                />
                                {control !== finish && (
                                    <ControlFlag {...control} />
                                )}
                            </g>
                        ))}
                        <circle
                            cx={finish.x}
                            cy={finish.y}
                            r={CONTROL_RADIUS - 6}
                        />
                    </svg>
                </div>
            </div>
            {children}
        </div>
    );
}

/** Orange and white flag that marks a control in the forest */
function ControlFlag({ x, y }: Point): ReactElement {
    return (
        <g transform={`translate(${x - 8} ${y - 8})`} className="stroke-none">
            <path d="M0 0H16L0 16Z" className="fill-white" />
            <path d="M16 0V16H0Z" className="fill-orange-500" />
        </g>
    );
}
