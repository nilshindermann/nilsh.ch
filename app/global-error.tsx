'use client';

import './globals.css';

import { ReactElement } from 'react';
import BrokenCompass from '@/components/error/broken-compass';
import ErrorPage from '@/components/error/error-page';
import HomeLink from '@/components/error/home-link';
import { Button } from '@/components/ui/button';
import { archivo } from '@/lib/fonts';

interface Props {
    retry: () => void;
}

/** Shown when the root layout itself throws an error, which it replaces */
export default function GlobalErrorPage({ retry }: Props): ReactElement {
    return (
        <html lang="de-ch">
            <body className={archivo.className}>
                <title>Serverfehler - Nils Hindermann</title>
                <ErrorPage
                    code="500"
                    title="Der Kompass spinnt"
                    description="Die ganze Website hat gerade die Orientierung verloren. Versuch es nochmals oder schau später wieder vorbei."
                    map={<BrokenCompass />}
                >
                    <Button onClick={retry} className="h-11 px-5 text-base">
                        Nochmals versuchen
                    </Button>
                    <HomeLink variant="outline" />
                </ErrorPage>
            </body>
        </html>
    );
}
