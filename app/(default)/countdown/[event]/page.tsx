import Countdown from '@/components/countdown/countdown';
import EventDate from '@/components/countdown/event-date';
import FullscreenCountdown from '@/components/countdown/fullscreen-countdown';
import EventList from '@/components/countdown/event-list';
import ProgressMap from '@/components/countdown/progress-map';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ReactElement } from 'react';

import { events } from '@/data/countdown_events';
import { CountdownEvent } from '@/models/events';

interface Params {
    event: string;
}

interface Props {
    params: Promise<Params>;
}

function findEvent(slug: string): CountdownEvent | undefined {
    return events.find((e) => e.slug === slug);
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params: Params = await props.params;
    const event: CountdownEvent | undefined = findEvent(params.event);

    if (!event) {
        notFound();
    }

    return {
        title: `${event.name} - Countdown`,
        description: `${event.name}. Der Countdown läuft.`,
    };
}

export default async function CountdownPage(
    props: Props,
): Promise<ReactElement> {
    const params = await props.params;
    const event = findEvent(params.event);

    if (!event) {
        notFound();
    }

    return (
        <>
            <header className="pb-14 lg:pb-20">
                <h1 className="text-[clamp(min(13vw,3.25rem),9vw,8.5rem)] leading-[0.92] font-bold tracking-tighter text-balance hyphens-auto">
                    {event.name}
                </h1>
                <div className="mt-8 lg:mt-12">
                    <Countdown event={event} />
                </div>
                <div className="mt-8 grid items-start gap-8 lg:mt-12 lg:grid-cols-12">
                    <div className="max-w-md lg:col-span-4">
                        <p className="text-xl leading-snug text-pretty sm:text-2xl">
                            <EventDate event={event} />
                        </p>
                        <div className="mt-6">
                            <FullscreenCountdown event={event} />
                        </div>
                    </div>
                    <div className="lg:col-span-8">
                        <ProgressMap event={event} />
                    </div>
                </div>
            </header>
            <section className="border-t py-14 lg:py-20">
                <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl lg:mb-12">
                    Weitere Ereignisse
                </h2>
                <EventList currentSlug={event.slug} />
            </section>
        </>
    );
}
