import { ReactElement } from 'react';
import { Point } from '@/lib/course';

/** Orange and white flag that marks a control in the forest, for use in an SVG */
export default function ControlFlag({ x, y }: Point): ReactElement {
    return (
        <g transform={`translate(${x - 8} ${y - 8})`} className="stroke-none">
            <path d="M0 0H16L0 16Z" className="fill-white" />
            <path d="M16 0V16H0Z" className="fill-orange-500" />
        </g>
    );
}
