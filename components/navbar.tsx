'use client';

import { cn } from 'cn';
import { MenuIcon } from 'lucide-react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ReactElement, useState } from 'react';
import logo from '@/app/assets/nilshindermann_logo.svg';
import Link from '@/components/link';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { archivo } from '@/lib/fonts';

interface NavLink {
    href: string;
    displayName: string;
}

const links: NavLink[] = [
    {
        href: '/',
        displayName: 'Startseite',
    },
    {
        href: '/about',
        displayName: 'Über mich',
    },
    {
        href: '/orienteering',
        displayName: 'Orientierungslauf',
    },
    {
        href: '/geocaching',
        displayName: 'Geocaching',
    },
    {
        href: '/projects',
        displayName: 'Projekte',
    },
];

export default function Navbar(): ReactElement {
    const pathname = usePathname();

    return (
        <header
            data-ui="shadcn"
            className={cn(
                archivo.className,
                'bg-background text-foreground border-b',
            )}
        >
            <div className="mx-auto flex h-16 w-full items-center justify-between gap-6 px-6 lg:container lg:px-8">
                <Link
                    href="/"
                    className="focus-visible:ring-ring/50 outline-none focus-visible:ring-3"
                >
                    <Image
                        src={logo}
                        alt="Nils Hindermann, zur Startseite"
                        className="h-5 w-auto sm:h-6"
                        loading="eager"
                    />
                </Link>
                <nav
                    aria-label="Hauptnavigation"
                    className="hidden self-stretch lg:block"
                >
                    <ul className="flex h-full gap-8">
                        {links.map(({ href, displayName }) => (
                            <li key={href}>
                                <Link
                                    href={href}
                                    aria-current={
                                        pathname === href ? 'page' : undefined
                                    }
                                    className="text-muted-foreground hover:text-foreground focus-visible:text-foreground aria-[current=page]:border-primary aria-[current=page]:text-foreground focus-visible:border-ring -mb-px flex h-16 items-center border-b-2 border-transparent font-medium transition-colors outline-none"
                                >
                                    {displayName}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                {/* The key closes the menu when the route changes */}
                <MobileMenu key={pathname} pathname={pathname} />
            </div>
        </header>
    );
}

function MobileMenu({ pathname }: { pathname: string }): ReactElement {
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
                render={
                    <Button
                        variant="ghost"
                        aria-label="Menü öffnen"
                        className="-mr-2.5 size-11 lg:hidden"
                    />
                }
            >
                <MenuIcon className="size-6" />
            </SheetTrigger>
            <SheetContent>
                <SheetHeader className="h-16 justify-center border-b px-6">
                    <SheetTitle className="text-lg">Menü</SheetTitle>
                </SheetHeader>
                <nav aria-label="Hauptnavigation">
                    <ul>
                        {links.map(({ href, displayName }) => (
                            <li key={href}>
                                <Link
                                    href={href}
                                    onClick={() => setOpen(false)}
                                    aria-current={
                                        pathname === href ? 'page' : undefined
                                    }
                                    className="aria-[current=page]:text-primary hover:bg-muted focus-visible:bg-muted block px-6 py-3 text-2xl font-semibold tracking-tight transition-colors outline-none"
                                >
                                    {displayName}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </SheetContent>
        </Sheet>
    );
}
