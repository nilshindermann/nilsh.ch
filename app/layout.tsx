import './globals.css';

import type { Metadata } from 'next';
import React from 'react';
import { archivo } from '@/lib/fonts';

export const metadata: Metadata = {
    title: {
        template: '%s - Nils Hindermann',
        default: 'nilsh.ch - Nils Hindermann',
    },
    description:
        'Nils Hindermann ist ein Schweizer Softwareentwickler aus Zürich.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}): React.ReactNode {
    return (
        <html lang="de-ch" data-scroll-behavior="smooth">
            <body className={archivo.className}>{children}</body>
        </html>
    );
}
