import { cn } from 'cn';
import { ReactElement } from 'react';
import Link from '@/components/link';
import { projects } from '@/data/projects';

interface Props {
    title: string;
    /** Whether to list the current or the past projects */
    isActive: boolean;
}

export default function ProjectSection({
    title,
    isActive,
}: Props): ReactElement {
    return (
        <section className="grid gap-8 border-t py-14 lg:grid-cols-12 lg:py-20">
            <h2 className="self-start text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:sticky lg:top-8 lg:col-span-4">
                {title}
            </h2>
            <ul className="min-w-0 divide-y lg:col-span-8">
                {projects.map(
                    (project, index) =>
                        project.isActive === isActive && (
                            <li
                                key={project.name}
                                className="flex items-start gap-4 py-6 first:pt-0 last:pb-0 sm:gap-6"
                            >
                                {/* Same number as on the map */}
                                <span
                                    aria-hidden
                                    className={cn(
                                        'flex size-9 shrink-0 items-center justify-center rounded-full border-2 font-semibold',
                                        isActive
                                            ? 'border-primary text-primary'
                                            : 'border-muted-foreground text-muted-foreground border-dashed',
                                    )}
                                >
                                    {index + 1}
                                </span>
                                <div className="flex min-w-0 grow flex-col gap-x-8 gap-y-2 sm:flex-row sm:items-baseline sm:justify-between">
                                    <h3 className="min-w-0 text-2xl font-semibold tracking-tight text-pretty hyphens-auto">
                                        {project.name}
                                    </h3>
                                    {project.links && (
                                        <div className="flex shrink-0 flex-wrap gap-x-4 gap-y-2">
                                            {project.links.map((link) => (
                                                <Link
                                                    key={link.href}
                                                    href={link.href}
                                                    className="decoration-primary hover:text-primary font-medium underline decoration-2 underline-offset-4 transition-colors"
                                                >
                                                    {link.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </li>
                        ),
                )}
            </ul>
        </section>
    );
}
