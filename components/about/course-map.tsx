import Image from 'next/image';
import { ReactElement } from 'react';
import contours from '@/app/assets/contours.svg';
import Link from '@/components/link';

interface Point {
    x: number;
    y: number;
}

type LabelSide = 'left' | 'right' | 'top';

interface Control extends Point {
    href: string;
    label: string;
    labelSide: LabelSide;
}

// Same coordinate system as contours.svg
const WIDTH = 800;
const HEIGHT = 480;
const CONTROL_RADIUS = 20;

// The symbols shrink with the map, so labels move closer on small screens
const labelPositions: Record<LabelSide, string> = {
    left: 'top-1/2 right-[calc(50%+0.75rem)] -translate-y-1/2 sm:right-full',
    right: 'top-1/2 left-[calc(50%+0.75rem)] -translate-y-1/2 sm:left-full',
    top: 'bottom-[calc(50%+0.75rem)] left-1/2 -translate-x-1/2 sm:bottom-full',
};

const start: Point = { x: 64, y: 246 };

const controls: Control[] = [
    { x: 152, y: 128, href: '#hobbys', label: 'Hobbys', labelSide: 'top' },
    {
        x: 326,
        y: 300,
        href: '#werdegang',
        label: 'Werdegang',
        labelSide: 'left',
    },
    { x: 322, y: 100, href: '#skills', label: 'Skills', labelSide: 'top' },
    {
        x: 562,
        y: 118,
        href: '#projekte',
        label: 'Projekte',
        labelSide: 'right',
    },
    {
        x: 686,
        y: 318,
        href: '#geburtstag',
        label: 'Geburtstag',
        labelSide: 'left',
    },
    { x: 486, y: 428, href: '#kontakt', label: 'Kontakt', labelSide: 'left' },
];

const finish = controls[controls.length - 1];

/** Line between two points that stops at the edge of both symbols */
function getLeg(from: Point, to: Point): string {
    const length = Math.hypot(to.x - from.x, to.y - from.y);
    const offsetX = ((to.x - from.x) / length) * (CONTROL_RADIUS + 4);
    const offsetY = ((to.y - from.y) / length) * (CONTROL_RADIUS + 4);

    return `M${from.x + offsetX} ${from.y + offsetY}L${to.x - offsetX} ${to.y - offsetY}`;
}

function getAngle(from: Point, to: Point): number {
    return (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
}

/** Orienteering map whose controls link to the sections of the page */
export default function CourseMap(): ReactElement {
    const stops: Point[] = [start, ...controls];

    return (
        <nav
            aria-label="Auf dieser Seite"
            className="bg-card relative aspect-5/3 w-full overflow-hidden border"
        >
            <Image src={contours} alt="" fill unoptimized loading="eager" />
            <svg
                viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
                className="stroke-primary absolute inset-0 fill-none stroke-3"
                aria-hidden
            >
                <path
                    d="M22 0L-11 19V-19Z"
                    transform={`translate(${start.x} ${start.y}) rotate(${getAngle(start, controls[0])})`}
                />
                {controls.map((control, index) => (
                    <g key={control.href}>
                        <path
                            d={getLeg(stops[index], control)}
                            pathLength={1}
                            strokeDasharray={1}
                            className="motion-safe:animate-draw"
                        />
                        <circle
                            cx={control.x}
                            cy={control.y}
                            r={CONTROL_RADIUS}
                        />
                    </g>
                ))}
                <circle cx={finish.x} cy={finish.y} r={CONTROL_RADIUS - 7} />
            </svg>
            {controls.map(({ x, y, href, label, labelSide }) => (
                <Link
                    key={href}
                    href={href}
                    style={{
                        left: `${(x / WIDTH) * 100}%`,
                        top: `${(y / HEIGHT) * 100}%`,
                    }}
                    className="group absolute size-11 -translate-1/2 rounded-full outline-none"
                >
                    <span
                        className={`bg-card group-hover:bg-primary group-hover:text-primary-foreground group-focus-visible:bg-primary group-focus-visible:text-primary-foreground absolute px-1.5 py-0.5 text-sm font-semibold transition-colors sm:text-base ${labelPositions[labelSide]}`}
                    >
                        {label}
                    </span>
                </Link>
            ))}
        </nav>
    );
}
