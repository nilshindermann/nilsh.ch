import React, { ReactElement } from 'react';

interface Props {
    id: string;
    title: string;
    /** Control number on the course map, the finish has none */
    control?: number;
    children: React.ReactNode;
}

export default function CourseSection({
    id,
    title,
    control,
    children,
}: Props): ReactElement {
    return (
        <section
            id={id}
            className="grid scroll-mt-4 gap-x-8 gap-y-8 border-t py-14 lg:grid-cols-12 lg:py-20"
        >
            <div className="flex min-w-0 items-center gap-4 self-start lg:sticky lg:top-8 lg:col-span-4">
                <span
                    aria-hidden
                    className="border-primary text-primary flex size-11 shrink-0 items-center justify-center rounded-full border-2 font-semibold"
                >
                    {control ?? (
                        <span className="border-primary size-7 rounded-full border-2" />
                    )}
                </span>
                <h2 className="min-w-0 text-3xl font-bold tracking-tight hyphens-auto sm:text-4xl">
                    {title}
                </h2>
            </div>
            <div className="min-w-0 lg:col-span-8">{children}</div>
        </section>
    );
}
