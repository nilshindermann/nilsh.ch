import { CSSProperties, ReactElement } from 'react';
import { CONTROL_RADIUS, getAngle, getLeg, Point } from '@/lib/course';

/*
  Symbols of orienteering maps, for use inside the SVG of a map. They inherit
  the colors of the map. Symbols without a position are drawn at 0,0.
*/

interface SymbolProps extends Partial<Point> {
    className?: string;
}

interface StartProps extends Point {
    /** Point that the triangle points to, usually the first control */
    towards: Point;
    className?: string;
}

/** Triangle at the start of a course */
export function StartSymbol({
    x,
    y,
    towards,
    className,
}: StartProps): ReactElement {
    return (
        <path
            d="M22 0L-11 19V-19Z"
            transform={`translate(${x} ${y}) rotate(${getAngle({ x, y }, towards)})`}
            className={className}
        />
    );
}

/** Circle around a control */
export function ControlSymbol({
    x = 0,
    y = 0,
    className,
}: SymbolProps): ReactElement {
    return <circle cx={x} cy={y} r={CONTROL_RADIUS} className={className} />;
}

/** Double circle at the end of a course */
export function FinishSymbol({
    x = 0,
    y = 0,
    className,
}: SymbolProps): ReactElement {
    return (
        <>
            <ControlSymbol x={x} y={y} className={className} />
            <circle cx={x} cy={y} r={CONTROL_RADIUS - 7} />
        </>
    );
}

/** Orange and white flag that marks a control in the forest */
export function ControlFlag({ x = 0, y = 0 }: Partial<Point>): ReactElement {
    return (
        <g transform={`translate(${x - 8} ${y - 8})`} className="stroke-none">
            <path d="M0 0H16L0 16Z" className="fill-white" />
            <path d="M16 0V16H0Z" className="fill-orange-500" />
        </g>
    );
}

interface LegProps {
    from: Point;
    to: Point;
    /** Draws the line when the page opens */
    isAnimated?: boolean;
}

/** Line between two controls */
export function Leg({ from, to, isAnimated = false }: LegProps): ReactElement {
    return (
        <path
            d={getLeg(from, to)}
            {...(isAnimated && {
                pathLength: 1,
                strokeDasharray: 1,
                className: 'motion-safe:animate-draw',
            })}
        />
    );
}

interface CourseProps {
    start: Point;
    /** The last control is the finish */
    controls: Point[];
    /** Draws the lines when the page opens */
    isAnimated?: boolean;
    /** Shows the flags at the controls */
    hasFlags?: boolean;
}

/** Complete course from the start to the finish */
export function Course({
    start,
    controls,
    isAnimated,
    hasFlags = false,
}: CourseProps): ReactElement {
    return (
        <>
            <StartSymbol x={start.x} y={start.y} towards={controls[0]} />
            {controls.map((control, index) => {
                const { x, y } = control;
                const isFinish = index === controls.length - 1;

                return (
                    <g key={index}>
                        <Leg
                            from={controls[index - 1] ?? start}
                            to={control}
                            isAnimated={isAnimated}
                        />
                        {isFinish ? (
                            <FinishSymbol x={x} y={y} />
                        ) : (
                            <ControlSymbol x={x} y={y} />
                        )}
                        {hasFlags && !isFinish && <ControlFlag x={x} y={y} />}
                    </g>
                );
            })}
        </>
    );
}

/** Round player with an open mouth, which faces the direction of the track */
export function PlayerSymbol({
    style,
}: {
    style: CSSProperties;
}): ReactElement {
    return (
        <path
            d="M0 0L14 -10A17 17 0 1 0 14 10Z"
            style={style}
            className="fill-primary motion-safe:animate-wander stroke-none"
        />
    );
}

/** Needle of a compass, the red end points up */
export function CompassNeedle(): ReactElement {
    return (
        <>
            <path d="M0 -118L20 0H-20Z" className="fill-destructive" />
            <path d="M0 118L20 0H-20Z" className="fill-foreground" />
        </>
    );
}
