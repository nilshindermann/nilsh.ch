import React from 'react';
import BackToTop from '@/components/back-to-top';
import Footer from '@/components/footer';
import Navbar from '@/components/navbar';

export default function DefaultLayout({
    children,
}: {
    children: React.ReactNode;
}): React.ReactNode {
    return (
        <div className="flex min-h-dvh flex-col">
            <Navbar />
            <main className="@container w-full grow">
                <div className="mx-auto w-full px-6 lg:container lg:px-8">
                    {children}
                </div>
                <BackToTop />
            </main>
            <Footer />
        </div>
    );
}
