import { Metadata } from 'next';
import { ReactElement } from 'react';
import ErrorPage from '@/components/error/error-page';
import HomeLink from '@/components/error/home-link';
import LostMap from '@/components/error/lost-map';

export const metadata: Metadata = {
    title: 'Seite nicht gefunden',
    description: 'Die gewünschte Seite konnte nicht gefunden werden.',
};

export default function NotFoundPage(): ReactElement {
    return (
        <ErrorPage
            code="404"
            title="Posten nicht gefunden"
            description="Diese Seite ist auf keiner Karte eingezeichnet. Bevor du weiter im Kreis läufst, geh lieber zurück zum Start."
            map={<LostMap />}
        >
            <HomeLink />
        </ErrorPage>
    );
}
