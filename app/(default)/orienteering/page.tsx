import { Metadata } from 'next';
import { ReactElement } from 'react';
import Link from '@/components/link';
import SeasonsMap from '@/components/orienteering/seasons-map';
import { Badge } from '@/components/ui/badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { seasons } from '@/data/orienteering_seasons';

export const metadata: Metadata = {
    title: 'OL',
    description:
        'Orientierungslauf (OL) ist eines meiner Hobbys seit 2012 und ich bin in der OLG Stäfa tätig.',
};

function getRankingUrl(category: string, year: number): string {
    return `https://www.o-l.ch/cgi-bin/pliste?cat=${category}&result=list&year=${year}#:~:text=Nils%20Hindermann`;
}

export default function OrienteeringPage(): ReactElement {
    const currentYear = new Date().getFullYear();

    return (
        <>
            <header className="pt-10 pb-14 lg:pt-14 lg:pb-20">
                <h1 className="text-[clamp(1.25rem,9vw,8.5rem)] leading-[0.92] font-bold tracking-tighter">
                    Orientierungslauf
                </h1>
                <div className="mt-8 grid items-start gap-8 lg:mt-12 lg:grid-cols-12">
                    <p className="max-w-md text-xl leading-snug text-pretty sm:text-2xl lg:col-span-4">
                        OL ist eines meiner Hobbys. Seit {seasons[0].year} laufe
                        ich mit Karte und Kompass durch den Wald. Ich bin
                        Mitglied bei der OLG Stäfa.
                    </p>
                    <div className="lg:col-span-8">
                        <SeasonsMap />
                    </div>
                </div>
            </header>

            <section className="grid gap-8 border-t py-14 lg:grid-cols-12 lg:py-20">
                <div className="self-start lg:sticky lg:top-8 lg:col-span-4">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        Meine Saisons
                    </h2>
                    <p className="text-muted-foreground mt-4 max-w-md text-lg text-pretty">
                        Mein Ziel ist jedes Jahr ein gutes Resultat in der
                        Jahrespunkteliste.
                    </p>
                </div>
                <div className="min-w-0 lg:col-span-8">
                    <Table className="text-base sm:text-lg">
                        <TableHeader>
                            <TableRow className="text-base hover:bg-transparent">
                                <TableHead className="text-muted-foreground pl-0">
                                    Jahr
                                </TableHead>
                                <TableHead className="text-muted-foreground">
                                    Kategorie
                                </TableHead>
                                <TableHead className="text-muted-foreground pr-0 text-right">
                                    Rangliste
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {seasons.toReversed().map((season) => (
                                <TableRow
                                    key={season.year}
                                    className="hover:bg-transparent"
                                >
                                    <TableCell className="py-4 pl-0">
                                        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold tabular-nums">
                                            {season.year}
                                            {season.year === currentYear && (
                                                <Badge>Aktuell</Badge>
                                            )}
                                        </span>
                                    </TableCell>
                                    <TableCell className="py-4">
                                        {[
                                            season.category,
                                            ...(season.additionalCategories ??
                                                []),
                                        ].join(', ')}
                                    </TableCell>
                                    <TableCell className="py-4 pr-0 text-right">
                                        <Link
                                            href={getRankingUrl(
                                                season.category,
                                                season.year,
                                            )}
                                            aria-label={`Jahrespunkteliste ${season.year}`}
                                            className="decoration-primary hover:text-primary font-medium underline decoration-2 underline-offset-4 transition-colors"
                                        >
                                            Jahrespunkteliste
                                        </Link>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </section>
        </>
    );
}
