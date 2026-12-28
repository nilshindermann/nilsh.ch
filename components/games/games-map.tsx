import Image from 'next/image';
import { ReactElement } from 'react';
import contours from '@/app/assets/contours.svg';
import ControlFlag from '@/components/control-flag';
import { games } from '@/data/games';
import { CONTROL_RADIUS } from '@/lib/course';

const TRACK =
    'M120 120C220 20 330 60 400 130S560 220 640 110S780 200 700 300S560 440 440 400S330 250 240 260S60 220 120 120Z';

/** Map with a player who eats the dots between the controls, one for every game */
export default function GamesMap(): ReactElement {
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
                        strokeDasharray="0 22"
                        strokeLinecap="round"
                        className="stroke-foreground stroke-6"
                    />
                    {games.map(({ slug }, index) => (
                        <g
                            key={slug}
                            style={{
                                offsetPath: `path('${TRACK}')`,
                                offsetDistance: `${((index + 0.5) / games.length) * 100}%`,
                                offsetRotate: '0deg',
                            }}
                        >
                            <circle r={CONTROL_RADIUS} className="fill-card" />
                            <ControlFlag x={0} y={0} />
                        </g>
                    ))}
                    <path
                        d="M0 0L14 -10A17 17 0 1 0 14 10Z"
                        style={{ offsetPath: `path('${TRACK}')` }}
                        className="fill-primary motion-safe:animate-wander stroke-none"
                    />
                </svg>
            </div>
            <figcaption className="text-muted-foreground mt-3">
                Jeder Posten steht für ein Spiel.
            </figcaption>
        </figure>
    );
}
