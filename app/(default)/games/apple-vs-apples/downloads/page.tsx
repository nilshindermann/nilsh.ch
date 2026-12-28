import { Metadata } from 'next';
import { ReactElement } from 'react';
import GameSection from '@/components/games/game-section';
import Link from '@/components/link';
import { Version, versions } from '@/data/applevsapples/versions';

export const metadata: Metadata = {
    title: 'Downloads - Apple vs. Apples',
    description: `Apple vs. Apples ist ein Spiel, das ich in Java entwickelt habe.
    Die ersten Ansätze habe ich im Alter von 10 Jahren gemacht.
    Das Spiel wurde mehrmals von Grund auf neu entwickelt.
    Einige Versionen sind noch vorhanden.`,
};

export default function AppleVsApplesDownloadsPage(): ReactElement {
    const latestVersion: Version = versions
        .slice()
        .sort((a, b) => b.date.getTime() - a.date.getTime())[0];

    return (
        <GameSection
            title="Downloads"
            text={
                <>
                    <p>
                        Hier kannst du das Spiel herunterladen. Es ist für
                        Windows, Mac & Linux.
                        <br />
                        <i>Android, iOS, etc.</i> werden <b>nicht</b>{' '}
                        unterstützt!
                    </p>
                    <p>
                        Die neuste Version ist: <b>{latestVersion.name}</b>
                    </p>
                    <p>
                        Du kannst sie{' '}
                        <Link href={latestVersion.download}>hier</Link>{' '}
                        herunterladen.
                    </p>
                    <p>
                        Viel Spass! <i>Du kannst mir auch Feedback geben!</i>
                    </p>
                    <p>
                        Ältere Versionen findest du im{' '}
                        <Link href="/games/apple-vs-apples/archive">
                            Archiv
                        </Link>
                        .
                    </p>
                    <p>
                        Dieses Spiel wurde in Java programmiert.
                        <br />
                        Stelle sicher, dass <b>Java 8</b> installiert ist!{' '}
                        <Link href="https://www.java.com/de/download/">
                            Downloade hier
                        </Link>
                    </p>
                    <p>
                        Danke an <b>El. Sp.</b> & <b>Lo. Le.</b> für Ideen und
                        Unterstützung!
                    </p>
                </>
            }
        />
    );
}
