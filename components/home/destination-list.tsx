import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ReactElement } from 'react';
import Link from '@/components/link';
import { destinations } from '@/data/destinations';

/** Links to the pages, styled like the control descriptions of an orienteering course */
export default function DestinationList(): ReactElement {
    return (
        <ul className="divide-y border">
            {destinations.map(({ href, name, description, icon: Icon }) => {
                const Arrow = href.startsWith('/') ? ArrowRight : ArrowUpRight;

                return (
                    <li key={href}>
                        <Link
                            href={href}
                            className="group hover:bg-primary hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground grid grid-cols-[3rem_minmax(0,1fr)_auto] items-stretch transition-colors outline-none sm:grid-cols-[5.5rem_minmax(0,1fr)_auto]"
                        >
                            <span className="text-primary group-hover:text-primary-foreground group-focus-visible:text-primary-foreground flex items-center justify-center border-r transition-colors">
                                <Icon
                                    aria-hidden
                                    className="size-6 sm:size-7"
                                />
                            </span>
                            <span className="grid items-center gap-x-8 gap-y-1 px-4 py-5 sm:px-8 sm:py-6 lg:grid-cols-2">
                                <span className="text-2xl font-semibold tracking-tight hyphens-auto sm:text-3xl">
                                    {name}
                                </span>
                                <span className="text-muted-foreground group-hover:text-primary-foreground group-focus-visible:text-primary-foreground transition-colors sm:text-lg">
                                    {description}
                                </span>
                            </span>
                            <span className="flex items-center pr-4 max-[300px]:hidden sm:pr-8">
                                <Arrow
                                    aria-hidden
                                    className="size-6 transition-transform motion-safe:group-hover:translate-x-1"
                                />
                            </span>
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}
