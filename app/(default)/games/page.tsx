import { Metadata } from 'next';
import { ReactElement } from 'react';
import GamesMap from '@/components/games/games-map';
import LinkList from '@/components/link-list';
import { games } from '@/data/games';

export const metadata: Metadata = {
    title: 'Games',
    description:
        'Einige Spiele, die ich entwickelt habe. Unter anderem das Covid Game und Drag Droppy.',
};

export default function GamesPage(): ReactElement {
    return (
        <>
            <header className="pb-14 lg:pb-20">
                <h1 className="text-[clamp(min(13vw,3.25rem),9vw,8.5rem)] leading-[0.92] font-bold tracking-tighter">
                    Games
                </h1>
                <div className="mt-8 grid items-start gap-8 lg:mt-12 lg:grid-cols-12">
                    <p className="max-w-md text-xl leading-snug text-pretty sm:text-2xl lg:col-span-4">
                        Hier findest du einige Spiele, die ich entwickelt habe.
                        Unter anderem das Covid Game und Drag Droppy.
                    </p>
                    <div className="lg:col-span-8">
                        <GamesMap />
                    </div>
                </div>
            </header>
            <section className="border-t py-14 lg:py-20">
                <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl lg:mb-12">
                    Alle Spiele
                </h2>
                <LinkList
                    items={games.map(({ slug, name, year, description }) => ({
                        href: `/games/${slug}`,
                        name,
                        description,
                        marker: (
                            <span className="text-sm font-semibold tabular-nums sm:text-xl">
                                {year}
                            </span>
                        ),
                    }))}
                />
            </section>
        </>
    );
}
