import { ReactElement } from 'react';
import MapFigure from '@/components/maps/map-figure';
import {
    ControlFlag,
    ControlSymbol,
    PlayerSymbol,
} from '@/components/maps/symbols';
import {
    followTrack,
    GAMES_TRACK,
    placeOnTrack,
} from '@/components/maps/tracks';
import { games } from '@/data/games';

/** Map with a player who eats the dots between the controls, one for every game */
export default function GamesMap(): ReactElement {
    return (
        <MapFigure caption="Jeder Posten steht für ein Spiel.">
            <path
                d={GAMES_TRACK}
                strokeDasharray="0 22"
                strokeLinecap="round"
                className="stroke-foreground stroke-6"
            />
            {games.map(({ slug }, index) => (
                <g
                    key={slug}
                    style={placeOnTrack(
                        GAMES_TRACK,
                        (index + 0.5) / games.length,
                    )}
                >
                    <ControlSymbol className="fill-card" />
                    <ControlFlag />
                </g>
            ))}
            <PlayerSymbol style={followTrack(GAMES_TRACK)} />
        </MapFigure>
    );
}
