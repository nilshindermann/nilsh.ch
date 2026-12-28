import { ReactElement, ReactNode } from 'react';
import { archivo } from '@/lib/fonts';

export interface ErrorContentProps {
    /** Short code in large letters, each `0` or `O` becomes a control circle */
    code: string;
    title: string;
    description: string;
    /** Illustration next to the text */
    map: ReactNode;
    /** Buttons and links below the text */
    children: ReactNode;
}

export default function ErrorContent({
    code,
    title,
    description,
    map,
    children,
}: ErrorContentProps): ReactElement {
    return (
        <div
            data-ui="shadcn"
            className={`${archivo.className} text-foreground grid w-full items-center gap-x-12 gap-y-10 lg:grid-cols-12`}
        >
            <div className="lg:col-span-5">
                <p
                    aria-label={code}
                    role="img"
                    className="flex items-center gap-[0.06em] text-[8rem] leading-none font-bold tracking-tighter sm:text-[11rem]"
                >
                    {[...code].map((character, index) =>
                        character === '0' || character === 'O' ? (
                            <span
                                key={index}
                                className="border-primary size-[0.72em] shrink-0 rounded-full border-[0.1em]"
                            />
                        ) : (
                            <span key={index}>{character}</span>
                        ),
                    )}
                </p>
                <h1 className="text-foreground mt-6 mb-0 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                    {title}
                </h1>
                <p className="text-muted-foreground mt-4 max-w-md text-lg text-pretty">
                    {description}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">{children}</div>
            </div>
            <div className="lg:col-span-7">{map}</div>
        </div>
    );
}
