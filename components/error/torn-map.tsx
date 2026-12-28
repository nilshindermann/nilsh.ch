import { ReactElement } from 'react';
import contours from '@/app/assets/contours.svg';

interface Piece {
    id: string;
    /** Outline of the piece, both pieces share the torn edge */
    outline: string;
    transform: string;
}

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
                            width={800}
                            height={480}
                            className="fill-card stroke-none"
                        />
                        <image href={contours.src} width={800} height={480} />
                        <path
                            d="M22 0L-11 19V-19Z"
                            transform="translate(90 90) rotate(35)"
                        />
                        <path d="M110 104L220 182" />
                        <circle cx={240} cy={196} r={20} />
                        <path d="M264 200L576 252" />
                        <circle cx={600} cy={256} r={20} />
                        <path d="M611 235L669 121" />
                        <circle cx={680} cy={100} r={20} />
                        <circle cx={680} cy={100} r={13} />
                    </g>
                    <polygon points={outline} className="stroke-border" />
                </g>
            ))}
        </svg>
    );
}
