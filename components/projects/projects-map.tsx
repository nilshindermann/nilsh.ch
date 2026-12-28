import { cn } from 'cn';
import Image from 'next/image';
import { ReactElement } from 'react';
import contours from '@/app/assets/contours.svg';
import { projects } from '@/data/projects';
import { Point } from '@/lib/course';

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
// Turns the spiral so that no control is in the lake
const START_ANGLE = 5;

/** Point on a spiral around the center, which spreads any number of controls evenly */
function getPoint(index: number): Point {
    const angle = START_ANGLE + index * GOLDEN_ANGLE;
    const distance = Math.sqrt((index + 0.5) / projects.length);

    return {
        x: Math.round(400 + Math.cos(angle) * distance * 340),
        y: Math.round(240 + Math.sin(angle) * distance * 185),
    };
}

/** Score course without a fixed order, each control has the number of a project */
export default function ProjectsMap(): ReactElement {
    return (
        <figure>
            <div
                aria-hidden
                className="bg-card relative aspect-5/3 w-full overflow-hidden border"
            >
                <Image src={contours} alt="" fill unoptimized loading="eager" />
                <svg
                    viewBox="0 0 800 480"
                    className="absolute inset-0 stroke-3"
                >
                    {projects.map(({ name, isActive }, index) => {
                        const { x, y } = getPoint(index);

                        return (
                            <g key={name}>
                                <circle
                                    cx={x}
                                    cy={y}
                                    r={28}
                                    strokeDasharray={
                                        isActive ? undefined : '8 7'
                                    }
                                    className={cn(
                                        'fill-card',
                                        isActive
                                            ? 'stroke-primary'
                                            : 'stroke-muted-foreground',
                                    )}
                                />
                                <text
                                    x={x}
                                    y={y}
                                    textAnchor="middle"
                                    dominantBaseline="central"
                                    className={cn(
                                        'text-3xl font-bold',
                                        isActive
                                            ? 'fill-foreground'
                                            : 'fill-muted-foreground',
                                    )}
                                >
                                    {index + 1}
                                </text>
                            </g>
                        );
                    })}
                </svg>
            </div>
            <figcaption className="text-muted-foreground mt-3">
                Jeder Posten steht für ein Projekt, die gestrichelten sind
                vergangen.
            </figcaption>
        </figure>
    );
}
