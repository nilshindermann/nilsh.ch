import { cn } from 'cn';
import { ArrowUpRight } from 'lucide-react';
import { Metadata } from 'next';
import Image from 'next/image';
import { ReactElement } from 'react';
import FindsMap from '@/components/geocaching/finds-map';
import Link from '@/components/link';
import { buttonVariants } from '@/components/ui/button';
import { geocacheFinds } from '@/data/geocaching';

export const metadata: Metadata = {
    title: 'Geocaching',
    description: `Geocaching ist eines meiner Hobbys. Seit 2018 habe ich einen eigenen Account und habe über ${geocacheFinds} Funde.`,
};

const statisticsUrl = 'https://project-gc.com/ProfileStats/froggy1407';

export default function GeocachingPage(): ReactElement {
    return (
        <>
            <header className="pt-10 pb-14 lg:pt-14 lg:pb-20">
                <h1 className="text-[clamp(min(13vw,3.25rem),9vw,8.5rem)] leading-[0.92] font-bold tracking-tighter">
                    Geocaching
                </h1>
                <div className="mt-8 grid items-start gap-8 lg:mt-12 lg:grid-cols-12">
                    <div className="max-w-md lg:col-span-4">
                        <p className="text-xl leading-snug text-pretty sm:text-2xl">
                            Seit Mai 2018 bin ich begeisterter Geocacher. Ich
                            bin hauptsächlich in der Schweiz unterwegs und habe
                            bereits über {geocacheFinds} Funde.
                        </p>
                        <p className="text-muted-foreground mt-6 text-lg">
                            Mein Nickname ist{' '}
                            <strong className="text-foreground font-semibold">
                                froggy1407
                            </strong>
                            .
                        </p>
                    </div>
                    <div className="lg:col-span-8">
                        <FindsMap />
                    </div>
                </div>
            </header>

            <section className="grid gap-8 border-t py-14 lg:grid-cols-12 lg:py-20">
                <div className="self-start lg:sticky lg:top-8 lg:col-span-4">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        Meine Statistiken
                    </h2>
                    <p className="text-muted-foreground mt-4 max-w-md text-lg text-pretty">
                        Das ist nur ein Ausschnitt. Alle Zahlen, Karten und
                        Rekorde findest du auf Project-GC.
                    </p>
                    <Link
                        href={statisticsUrl}
                        className={cn(
                            buttonVariants(),
                            'mt-6 h-11 px-5 text-base',
                        )}
                    >
                        Alle Statistiken
                        <ArrowUpRight aria-hidden />
                    </Link>
                </div>
                {/* Shows the image without its tabs and the long tables below the charts */}
                <div className="aspect-750/945 w-full max-w-3xl overflow-hidden border lg:col-span-8">
                    <Image
                        src="https://cdn2.project-gc.com/ProfileStatsImage/froggy1407"
                        alt="Diagramme von Project-GC mit meinen Funden pro Monat und Jahr"
                        width={750}
                        height={11964}
                        className="-mt-[3.6%] h-auto w-full"
                        unoptimized
                    />
                </div>
            </section>
        </>
    );
}
