import dayjs from 'dayjs';
import { Metadata } from 'next';
import { ReactElement } from 'react';
import GameSection from '@/components/games/game-section';
import { versions } from '@/data/applevsapples/versions';
import Link from '@/components/link';
import { formatDate } from '@/lib/events';

export const metadata: Metadata = {
    title: 'Archiv - Apple vs. Apples',
    description: `Apple vs. Apples ist ein Spiel, das ich in Java entwickelt habe.
    Die ersten Ansätze habe ich im Alter von 10 Jahren gemacht.
    Das Spiel wurde mehrmals von Grund auf neu entwickelt.
    Einige Versionen sind noch vorhanden.`,
};

export default function AppleVsApplesArchivePage(): ReactElement {
    return (
        <>
            <GameSection
                title="Archiv"
                text={
                    <>
                        <p>Willkommen im Archiv!</p>
                        <p>
                            Hier findest du alle Versionen des Spiels, die es
                            jemals gegeben hat!
                        </p>
                    </>
                }
            />
            <GameSection
                title="Vollversionen"
                text={<p>nichts vorhanden.</p>}
            />
            <GameSection title="Testversionen">
                <ul className="divide-y">
                    {versions.map(({ name, date, download }) => (
                        <li
                            key={name}
                            className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-5 text-lg first:pt-0 last:pb-0"
                        >
                            <Link
                                href={download}
                                className="decoration-primary hover:text-primary font-medium underline decoration-2 underline-offset-4 transition-colors"
                            >
                                {name}
                            </Link>
                            <span className="text-muted-foreground">
                                {formatDate(dayjs(date))}
                            </span>
                        </li>
                    ))}
                </ul>
            </GameSection>
        </>
    );
}
