import { Metadata } from 'next';
import { ReactElement } from 'react';
import EventList from '@/components/countdown/event-list';
import YearMap from '@/components/countdown/year-map';

export const metadata: Metadata = {
    title: 'Countdown',
    description:
        'Wähle ein Ereignis aus und sieh, wie lange es noch dauert. Zum Beispiel bis Weihnachten oder Neujahr.',
};

export default function CountdownPage(): ReactElement {
    return (
        <>
            <header className="pb-14 lg:pb-20">
                <h1 className="text-[clamp(min(13vw,3.25rem),9vw,8.5rem)] leading-[0.92] font-bold tracking-tighter">
                    Countdown
                </h1>
                <div className="mt-8 grid items-start gap-8 lg:mt-12 lg:grid-cols-12">
                    <p className="max-w-md text-xl leading-snug text-pretty sm:text-2xl lg:col-span-4">
                        Willkommen auf der Countdown-Seite. Hier kannst du ein
                        Ereignis auswählen, für das du einen Countdown sehen
                        möchtest.
                    </p>
                    <div className="lg:col-span-8">
                        <YearMap />
                    </div>
                </div>
            </header>
            <section className="border-t py-14 lg:py-20">
                <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl lg:mb-12">
                    Ereignisse
                </h2>
                <EventList />
            </section>
        </>
    );
}
