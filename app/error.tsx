'use client';

import { ReactElement } from 'react';
import ErrorPage from '@/components/error/error-page';
import HomeLink from '@/components/error/home-link';
import TornMap from '@/components/error/torn-map';
import { Button } from '@/components/ui/button';

interface Props {
    retry: () => void;
}

/** Shown when a page or a nested layout throws an error */
export default function ErrorBoundaryPage({ retry }: Props): ReactElement {
    return (
        <>
            <title>Fehler - Nils Hindermann</title>
            <ErrorPage
                code="Oje"
                title="Die Karte ist gerissen"
                description="Beim Anzeigen dieser Seite ist etwas schiefgelaufen. Das liegt nicht an dir. Versuch es nochmals oder geh zurück zum Start."
                map={<TornMap />}
            >
                <Button onClick={retry} className="h-11 px-5 text-base">
                    Nochmals versuchen
                </Button>
                <HomeLink variant="outline" />
            </ErrorPage>
        </>
    );
}
