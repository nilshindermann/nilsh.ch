import { ReactElement, ReactNode } from 'react';
import ContourMap from '@/components/maps/contour-map';

interface Props {
    /** SVG elements that are drawn on the map */
    children: ReactNode;
    caption: ReactNode;
    /** Classes for the drawing */
    className?: string;
}

/** Map with a caption that explains it */
export default function MapFigure({
    children,
    caption,
    className,
}: Props): ReactElement {
    return (
        <figure>
            <ContourMap className={className}>{children}</ContourMap>
            <figcaption className="text-muted-foreground mt-3 tabular-nums">
                {caption}
            </figcaption>
        </figure>
    );
}
