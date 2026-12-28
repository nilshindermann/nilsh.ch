import Footer from '@/components/footer';
import Navbar from '@/components/navbar';
import React from 'react';

import s from './legacy.module.css';

// Layout for pages that still use daisyUI
export default function LegacyLayout({
    children,
}: {
    children: React.ReactNode;
}): React.ReactNode {
    return (
        <div className="flex min-h-dvh flex-col">
            <Navbar />
            <main className={s.legacy}>{children}</main>
            <Footer />
        </div>
    );
}
