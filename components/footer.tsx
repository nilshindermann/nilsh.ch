import { cn } from 'cn';
import { ReactElement } from 'react';
import Link from '@/components/link';
import SocialMediaLinks from '@/components/SocialMediaLinks';
import { archivo } from '@/lib/fonts';

const links: { href: string; displayName: string }[] = [
    {
        href: '/imprint',
        displayName: 'Impressum',
    },
    {
        href: '/privacy',
        displayName: 'Datenschutz',
    },
    {
        href: '/contact',
        displayName: 'Kontakt',
    },
];

export default function Footer(): ReactElement {
    const year = new Date().getFullYear();

    return (
        <footer
            data-ui="shadcn"
            className={cn(
                archivo.className,
                'bg-card text-foreground border-t',
            )}
        >
            <div className="mx-auto flex w-full flex-col gap-x-10 gap-y-6 px-6 py-10 md:flex-row md:items-center lg:container lg:px-8">
                <p className="text-muted-foreground order-last md:order-first md:mr-auto">
                    &copy; {year} Nils Hindermann
                </p>
                <nav aria-label="Rechtliches und Kontakt">
                    <ul className="flex flex-wrap gap-x-6 gap-y-2">
                        {links.map(({ href, displayName }) => (
                            <li key={href}>
                                <Link
                                    href={href}
                                    className="decoration-primary font-medium decoration-2 underline-offset-4 hover:underline"
                                >
                                    {displayName}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                <SocialMediaLinks />
            </div>
        </footer>
    );
}
