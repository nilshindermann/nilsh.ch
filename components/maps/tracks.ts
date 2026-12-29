import { CSSProperties } from 'react';

/*
  Curved tracks of the maps as SVG path data, in the coordinate system of
  contours.svg. Straight courses are calculated from their controls instead.
*/

/** From the start to the finish, for the progress of a countdown */
export const COUNTDOWN_TRACK =
    'M90 190C150 60 270 40 320 150S340 380 450 370S500 110 600 110S730 200 690 330';

/** Closed loop that begins and ends at New Year */
export const YEAR_TRACK =
    'M400 45C560 30 740 50 745 170S620 250 600 330S720 440 560 440S330 440 330 360S240 300 190 250S50 230 60 130S240 60 400 45Z';

/** Closed loop through all games */
export const GAMES_TRACK =
    'M120 120C220 20 330 60 400 130S560 220 640 110S780 200 700 300S560 440 440 400S330 250 240 260S60 220 120 120Z';

/** Closed loop, so the lost runner never arrives */
export const LOST_TRACK =
    'M190 150C240 50 370 50 400 140S310 260 390 300S560 250 520 160S620 40 710 130S650 230 580 240S560 430 420 410S230 400 260 300S150 230 190 150Z';

/** Lets an element follow the track with the `wander` animation */
export function followTrack(track: string): CSSProperties {
    return { offsetPath: `path('${track}')` };
}

/** Places an element on the track, from 0 at its start to 1 at its end */
export function placeOnTrack(track: string, position: number): CSSProperties {
    return {
        ...followTrack(track),
        offsetDistance: `${(position * 100).toFixed(2)}%`,
        offsetRotate: '0deg',
    };
}
