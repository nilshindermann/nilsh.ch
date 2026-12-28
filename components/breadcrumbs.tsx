'use client';

import { HouseIcon } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { Fragment, ReactElement } from 'react';
import Link from '@/components/link';
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { mappings } from '@/data/breadcrumb_slugs';

function getLabel(segment: string): string {
    return (
        mappings[segment] ?? segment.charAt(0).toUpperCase() + segment.slice(1)
    );
}

export default function Breadcrumbs(): ReactElement {
    const segments = usePathname().split('/').filter(Boolean);

    return (
        // As high as the space above the title on other pages
        <Breadcrumb className="flex items-center py-3 lg:min-h-14">
            <BreadcrumbList>
                <BreadcrumbItem>
                    <BreadcrumbLink
                        render={<Link href="/" aria-label="Startseite" />}
                    >
                        <HouseIcon aria-hidden className="size-4" />
                    </BreadcrumbLink>
                </BreadcrumbItem>
                {segments.map((segment, index) => {
                    const href = '/' + segments.slice(0, index + 1).join('/');
                    const isLast = index === segments.length - 1;

                    return (
                        <Fragment key={href}>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                {isLast ? (
                                    <BreadcrumbPage>
                                        {getLabel(segment)}
                                    </BreadcrumbPage>
                                ) : (
                                    <BreadcrumbLink
                                        render={<Link href={href} />}
                                    >
                                        {getLabel(segment)}
                                    </BreadcrumbLink>
                                )}
                            </BreadcrumbItem>
                        </Fragment>
                    );
                })}
            </BreadcrumbList>
        </Breadcrumb>
    );
}
