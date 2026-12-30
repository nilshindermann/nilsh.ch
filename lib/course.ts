export interface Point {
    x: number;
    y: number;
}

/** Size of contours.svg, all maps use its coordinate system */
export const MAP_WIDTH = 800;
export const MAP_HEIGHT = 480;

/** Radius of a control circle */
export const CONTROL_RADIUS = 20;

/** Line between two points that stops at the edge of both symbols */
export function getLeg(from: Point, to: Point): string {
    const length = Math.hypot(to.x - from.x, to.y - from.y);
    const offsetX = ((to.x - from.x) / length) * (CONTROL_RADIUS + 4);
    const offsetY = ((to.y - from.y) / length) * (CONTROL_RADIUS + 4);

    return `M${from.x + offsetX} ${from.y + offsetY}L${to.x - offsetX} ${to.y - offsetY}`;
}

/** Direction from one point to another in degrees */
export function getAngle(from: Point, to: Point): number {
    return (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
}
