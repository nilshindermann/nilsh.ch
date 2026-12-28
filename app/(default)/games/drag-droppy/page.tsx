import { Metadata } from 'next';
import { ReactElement } from 'react';
import GameSection from '@/components/games/game-section';
import Link from '@/components/link';

export const metadata: Metadata = {
    title: 'Drag Droppy',
    description:
        'Bei Drag Droppy geht es darum, ein Bild richtig zusammenzusetzen mittels Drag and Drop.',
};

export default function DragDroppyPage(): ReactElement {
    return (
        <>
            <GameSection
                title="Über das Spiel"
                text={
                    <>
                        <p>
                            Drag Droppy ist ein Browser-Spiel, das mit
                            JavaScript programmiert wurde. Die Idee kam Nils im
                            zweiten Lehrjahr, als er noch im Ausbildungszentrum
                            war.
                        </p>
                        <p>
                            Im Spiel geht es darum, ein zerstückeltes Bild
                            wieder zusammenzusetzen. Standardmässig wird es in
                            3x3 Stücke zerteilt, das kann aber bis zu 9x9
                            eingestellt werden. Mit &#34;Random Image&#34; wird
                            ein zufälliges vordefiniertes Bild ausgewählt, aber
                            mit &#34;Custom Image&#34; können eigene Bilder
                            zusammengesetzt werden, diese werden auch nicht auf
                            einem Server gespeichert.
                        </p>
                        <p>
                            Wenn du Drag Droppy spielen willst, besuche die
                            Seite{' '}
                            <Link href="https://dragdroppy.nilsh.ch/">
                                Drag Droppy
                            </Link>
                        </p>
                    </>
                }
            />
            <iframe
                title="Spiele Drag Droppy"
                src="https://dragdroppy.nilsh.ch"
                sandbox="allow-scripts allow-same-origin"
                loading="lazy"
                className="aspect-square w-full border lg:aspect-video"
            />
            <div className="pb-14 lg:pb-20" />
        </>
    );
}
