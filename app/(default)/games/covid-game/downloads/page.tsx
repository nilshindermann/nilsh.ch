import { Metadata } from 'next';
import { ReactElement } from 'react';
import GameSection from '@/components/games/game-section';

export const metadata: Metadata = {
    title: 'Downloads - Covid Game',
    description: `Covid Game ist ein Spiel, das ich während der Corona-Pandemie entwickelt habe.
    Damit habe ich einen Jurypreis beim Lehrlingswettbewerb Züri-Oberland 2021 gewonnen.`,
};

export default function CovidGameDownloadsPage(): ReactElement {
    return (
        <GameSection
            title="Downloads"
            text={
                <>
                    <p>Download noch nicht verfügbar.</p>
                </>
            }
        />
    );
}
