import { ReactElement } from 'react';
import Link from '@/components/link';
import ContourMap from '@/components/maps/contour-map';
import { Course } from '@/components/maps/symbols';
import { MAP_HEIGHT, MAP_WIDTH, Point } from '@/lib/course';

type LabelSide = 'left' | 'right' | 'top';

interface Control extends Point {
    href: string;
    label: string;
    labelSide: LabelSide;
}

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

/** Orienteering map whose controls link to the sections of the page */
export default function CourseMap(): ReactElement {
    return (
        <nav aria-label="Auf dieser Seite">
            <ContourMap
                overlay={controls.map(({ x, y, href, label, labelSide }) => (
                    <Link
                        key={href}
                        href={href}
                        style={{
                            left: `${(x / MAP_WIDTH) * 100}%`,
                            top: `${(y / MAP_HEIGHT) * 100}%`,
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
            >
                <Course start={start} controls={controls} isAnimated />
            </ContourMap>
        </nav>
    );
}
