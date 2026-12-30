import { cn } from 'cn';
import { ArrowRight } from 'lucide-react';
import { ReactElement } from 'react';
import DestinationList from '@/components/home/destination-list';
import HeadlampMap from '@/components/maps/headlamp-map';
import Link from '@/components/link';
import { buttonVariants } from '@/components/ui/button';

export default function HomePage(): ReactElement {
    return (
        <>
            {/* The map is as wide as the page, the text stays in the container */}
            <div className="mx-[calc(50%-50cqw)] border-b">
                <HeadlampMap>
                    <div className="mx-auto flex min-h-[calc(88svh-4rem)] w-full flex-col justify-end px-6 pt-24 pb-14 lg:container lg:px-8 lg:pb-20">
                        <h1 className="text-[clamp(min(13vw,3.25rem),9vw,8.5rem)] leading-[0.92] font-bold tracking-tighter">
                            Hi, ich bin
                            <br />
                            Nils Hindermann
                        </h1>
                        <p className="mt-8 max-w-xl text-xl leading-snug text-pretty sm:text-2xl">
                            Softwareentwickler aus Zürich. In meiner Freizeit
                            suche ich Posten im Wald, Geocaches und gute
                            Fotomotive.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                href="/about"
                                className={cn(
                                    buttonVariants(),
                                    'h-11 px-5 text-base',
                                )}
                            >
                                Mehr über mich
                                <ArrowRight aria-hidden />
                            </Link>
                            <Link
                                href="/contact"
                                className={cn(
                                    buttonVariants({ variant: 'outline' }),
                                    'dark:bg-background dark:hover:bg-muted h-11 px-5 text-base',
                                )}
                            >
                                Kontakt
                            </Link>
                        </div>
                    </div>
                </HeadlampMap>
            </div>

            <section className="py-16 lg:py-24">
                <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl lg:mb-12">
                    Wo willst du hin?
                </h2>
                <DestinationList />
            </section>
        </>
    );
}
