import Image from 'next/image';
import { ReactElement } from 'react';
import contours from '@/app/assets/contours.svg';

// Closed loop, so the runner never arrives
const TRACK =
    'M190 150C240 50 370 50 400 140S310 260 390 300S560 250 520 160S620 40 710 130S650 230 580 240S560 430 420 410S230 400 260 300S150 230 190 150Z';

/** Map with a runner who circles around a control that does not exist */
export default function LostMap(): ReactElement {
    return (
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
                    d="M22 0L-11 19V-19Z"
                    transform="translate(64 246) rotate(-37)"
                />
                <path d="M83 231L171 165" />
                <circle cx={190} cy={150} r={20} />
                <path d="M213 159L627 321" />
                <circle cx={652} cy={331} r={24} strokeDasharray="8 7" />
                <text
                    x={652}
                    y={342}
                    textAnchor="middle"
                    className="fill-primary stroke-none text-3xl font-bold"
                >
                    ?
                </text>
                <path
                    d={TRACK}
                    strokeDasharray="2 10"
                    strokeLinecap="round"
                    className="stroke-foreground"
                />
                <circle
                    r={9}
                    style={{ offsetPath: `path('${TRACK}')` }}
                    className="fill-foreground motion-safe:animate-wander stroke-none"
                />
            </svg>
        </div>
    );
}
