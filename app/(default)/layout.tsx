import React from 'react';
import Footer from '@/components/footer';
import Navbar from '@/components/navbar';
import { archivo } from '@/lib/fonts';

// Layout for redesigned pages, which use shadcn/ui
export default function DefaultLayout({
    children,
}: {
    children: React.ReactNode;
}): React.ReactNode {
    return (
        <div className="flex min-h-dvh flex-col">
            <Navbar />
            <main
                data-ui="shadcn"
                className={`${archivo.className} bg-background text-foreground @container w-full grow`}
            >
                <div className="mx-auto w-full px-6 lg:container lg:px-8">
                    {children}
                </div>
            </main>
            <Footer />
        </div>
    );
}
