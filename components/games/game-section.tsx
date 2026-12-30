import { ReactElement, ReactNode } from 'react';

import s from './game-section.module.css';

interface Props {
    title: string;
    /** Paragraphs and links, styled as text */
    text?: ReactNode;
    /** Other content below the text */
    children?: ReactNode;
}

export default function GameSection({
    title,
    text,
    children,
}: Props): ReactElement {
    return (
        <section className="grid gap-8 border-t py-14 first:border-t-0 lg:grid-cols-12 lg:py-20">
            <h2 className="self-start text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:sticky lg:top-8 lg:col-span-4">
                {title}
            </h2>
            <div className="min-w-0 space-y-8 lg:col-span-8">
                {text && <div className={s.text}>{text}</div>}
                {children}
            </div>
        </section>
    );
}
