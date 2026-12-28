import { Archivo } from 'next/font/google';
import React from 'react';
import Footer from '@/components/footer';
import Navbar from '@/components/navbar';

const archivo = Archivo({ subsets: ['latin'] });

// Layout for redesigned pages, which use shadcn/ui
export default function DefaultLayout({
    children,
}: {
    children: React.ReactNode;
}): React.ReactNode {
    return (
        <Navbar>
            <main
                data-ui="shadcn"
                className={`${archivo.className} bg-background text-foreground w-full grow`}
            >
                <div className="mx-auto w-full px-6 lg:container lg:px-8">
                    {children}
                </div>
            </main>
            <Footer />
        </Navbar>
    );
}
