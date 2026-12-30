import { events } from '@/data/countdown_events';

export const mappings: { [key: string]: string } = {
    archive: 'Archiv',
    games: 'Games',
    'apple-vs-apples': 'Apple vs. Apples',
    'catch-me-if-you-can': 'Catch Me If You Can',
    'covid-game': 'Covid Game',
    'drag-droppy': 'Drag Droppy',
    ...Object.fromEntries(events.map(({ slug, name }) => [slug, name])),
};
