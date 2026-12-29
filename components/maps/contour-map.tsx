import { cn } from 'cn';
import Image from 'next/image';
import { ReactElement, ReactNode } from 'react';
import contours from '@/app/assets/contours.svg';
import { MAP_HEIGHT, MAP_WIDTH } from '@/lib/course';

interface Props {
    /** SVG elements that are drawn on the map */
    children: ReactNode;
    /** Classes for the drawing, which has green lines by default */
    className?: string;
    viewBox?: string;
    /** HTML elements on top of the map, for example links */
    overlay?: ReactNode;
}

/** Framed map with contour lines, the drawing on it is decorative */
export default function ContourMap({
    children,
    className,
    viewBox = `0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`,
    overlay,
}: Props): ReactElement {
    return (
        <div className="bg-card relative aspect-5/3 w-full overflow-hidden border">
            <Image src={contours} alt="" fill unoptimized loading="eager" />
            <svg
                viewBox={viewBox}
                className={cn(
                    'stroke-primary absolute inset-0 fill-none stroke-3',
                    className,
                )}
                aria-hidden
            >
                {children}
            </svg>
            {overlay}
        </div>
    );
}
