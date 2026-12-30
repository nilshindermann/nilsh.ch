import { ReactElement } from 'react';
import ContourMap from '@/components/maps/contour-map';
import { CompassNeedle } from '@/components/maps/symbols';

const RADIUS = 190;
const TICKS = Array.from({ length: 24 }, (_, index) => index * 15);

/** Compass on a map whose needle cannot find north */
export default function BrokenCompass(): ReactElement {
    return (
        // The center of the compass is at 0,0
        <ContourMap viewBox="-400 -240 800 480">
            <circle r={RADIUS} className="fill-card" />
            {TICKS.map((angle) => (
                <line
                    key={angle}
                    y1={-RADIUS}
                    y2={-RADIUS + (angle % 90 === 0 ? 24 : 12)}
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
                <CompassNeedle />
            </g>
            <circle r={7} className="fill-card stroke-none" />
        </ContourMap>
    );
}
