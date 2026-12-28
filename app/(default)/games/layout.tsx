import React from 'react';
import Breadcrumbs from '@/components/breadcrumbs';

export default function GamesLayout({
    children,
}: {
    children: React.ReactNode;
}): React.ReactNode {
    return (
        <>
            {/* As high as the space above the title on other pages */}
            <div className="flex items-center py-3 lg:min-h-14">
                <Breadcrumbs />
            </div>
            {children}
        </>
    );
}
