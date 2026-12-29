import { ReactElement } from 'react';
import MapFigure from '@/components/maps/map-figure';
import { seasons } from '@/data/orienteering_seasons';
import { ControlSymbol, Leg, StartSymbol } from '@/components/maps/symbols';
import { Point } from '@/lib/course';

const LABEL_DISTANCE = 36;

// The course winds through the map in three rows, the last one ends before the lake
const rows = [
    { y: 105, left: 140, right: 700 },
    { y: 245, left: 110, right: 720 },
    { y: 385, left: 240, right: 690 },
];
const controlsPerRow = Math.ceil(seasons.length / rows.length);

// Moves the controls out of line, so the course looks natural
const offsets = [-20, 25, -30, 15, -5, 30, -15];

const start: Point = { x: 50, y: 170 };

const controls = seasons.map(({ year }, index) => {
    const rowIndex = Math.floor(index / controlsPerRow);
    const column = index % controlsPerRow;
    const { y, left, right } = rows[rowIndex];
    const distance = (column / (controlsPerRow - 1)) * (right - left);
    const isFirstAfterTurn = rowIndex > 0 && column === 0;
    const isLastRow = rowIndex === rows.length - 1;

    return {
        year,
        x: Math.round(rowIndex % 2 === 0 ? left + distance : right - distance),
        y: y + offsets[index % offsets.length],
        // Labels are above, except where a leg or the row above is in the way
        labelOffset:
            isFirstAfterTurn || isLastRow ? LABEL_DISTANCE : -LABEL_DISTANCE,
    };
});

/** Orienteering course with one control for every season */
export default function SeasonsMap(): ReactElement {
    return (
        <MapFigure caption="Jeder Posten steht für eine Saison.">
            <StartSymbol {...start} towards={controls[0]} />
            {controls.map((control, index) => (
                <g key={control.year}>
                    <Leg
                        from={controls[index - 1] ?? start}
                        to={control}
                        isAnimated
                    />
                    <ControlSymbol x={control.x} y={control.y} />
                    <text
                        x={control.x}
                        y={control.y + control.labelOffset}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="fill-foreground stroke-card hidden text-lg font-semibold [paint-order:stroke] sm:block"
                    >
                        {control.year}
                    </text>
                </g>
            ))}
        </MapFigure>
    );
}
