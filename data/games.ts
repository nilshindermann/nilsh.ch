export interface Game {
    slug: string;
    name: string;
    year: number;
    description: string;
}

export const games: Array<Game> = [
    {
        slug: 'apple-vs-apples',
        name: 'Apple vs. Apples',
        year: 2014,
        description: 'Einzelspieler-Spiel, bei dem man gegen Äpfel kämpft',
    },
    {
        slug: 'catch-me-if-you-can',
        name: 'Catch Me If You Can',
        year: 2020,
        description: 'Beitrag zum Lehrlingswettbewerb Züri-Oberland',
    },
    {
        slug: 'covid-game',
        name: 'Covid Game',
        year: 2021,
        description: 'Jurypreis beim Lehrlingswettbewerb Züri-Oberland',
    },
    {
        slug: 'drag-droppy',
        name: 'Drag Droppy',
        year: 2021,
        description: 'Zerstückelte Bilder im Browser zusammensetzen',
    },
];
