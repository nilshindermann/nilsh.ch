'use client';

import { usePathname } from 'next/navigation';
import React from 'react';
import Link from '@/components/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export interface GameTab {
    href: string;
    label: string;
}

/** Title and tabs of a game, every tab is its own page */
export default function GameTabs({
    title,
    tabs,
    children,
}: {
    title: string;
    tabs: Array<GameTab>;
    children: React.ReactNode;
}): React.ReactNode {
    const pathname = usePathname();

    return (
        <>
            <h1 className="text-[clamp(min(13vw,3.25rem),9vw,8.5rem)] leading-[0.92] font-bold tracking-tighter text-balance">
                {title}
            </h1>
            <Tabs value={pathname} className="mt-8 gap-0 lg:mt-12">
                <TabsList
                    variant="line"
                    className="w-full flex-wrap justify-start gap-x-5 gap-y-0 border-b p-0 group-data-horizontal/tabs:h-auto sm:gap-x-8"
                >
                    {tabs.map(({ href, label }) => (
                        <TabsTrigger
                            key={href}
                            value={href}
                            nativeButton={false}
                            render={<Link href={href} />}
                            className="after:bg-primary h-12 flex-none rounded-none px-0 text-sm group-data-horizontal/tabs:after:bottom-0 focus-visible:ring-inset sm:text-base"
                        >
                            {label}
                        </TabsTrigger>
                    ))}
                </TabsList>
                <TabsContent value={pathname} className="text-base">
                    {children}
                </TabsContent>
            </Tabs>
        </>
    );
}
