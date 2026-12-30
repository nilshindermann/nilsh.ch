import { ReactElement } from 'react';
import ContourMap from '@/components/maps/contour-map';
import { ControlSymbol, Leg, StartSymbol } from '@/components/maps/symbols';
import { followTrack, LOST_TRACK } from '@/components/maps/tracks';
import { Point } from '@/lib/course';

const start: Point = { x: 64, y: 246 };
const control: Point = { x: 190, y: 150 };
const missingControl: Point = { x: 652, y: 331 };

/** Map with a runner who circles around a control that does not exist */
export default function LostMap(): ReactElement {
    return (
        <ContourMap>
            <StartSymbol {...start} towards={control} />
            <Leg from={start} to={control} />
            <ControlSymbol {...control} />
            <Leg from={control} to={missingControl} />
            <circle
                cx={missingControl.x}
                cy={missingControl.y}
                r={24}
                strokeDasharray="8 7"
            />
            <text
                x={missingControl.x}
                y={missingControl.y + 11}
                textAnchor="middle"
                className="fill-primary stroke-none text-3xl font-bold"
            >
                ?
            </text>
            <path
                d={LOST_TRACK}
                strokeDasharray="2 10"
                strokeLinecap="round"
                className="stroke-foreground"
            />
            <circle
                r={9}
                style={followTrack(LOST_TRACK)}
                className="fill-foreground motion-safe:animate-wander stroke-none"
            />
        </ContourMap>
    );
}
