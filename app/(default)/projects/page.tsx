import { Metadata } from 'next';
import { ReactElement } from 'react';
import Link from '@/components/link';
import ProjectSection from '@/components/projects/project-section';
import ProjectsMap from '@/components/projects/projects-map';

export const metadata: Metadata = {
    title: 'Projekte',
    description:
        'Eine Liste von einigen Projekten, die ich aktuell oder in der Vergangenheit umgesetzt habe.',
};

export default function ProjectsPage(): ReactElement {
    return (
        <>
            <header className="pt-10 pb-14 lg:pt-14 lg:pb-20">
                <h1 className="text-[clamp(min(13vw,3.25rem),9vw,8.5rem)] leading-[0.92] font-bold tracking-tighter">
                    Projekte
                </h1>
                <div className="mt-8 grid items-start gap-8 lg:mt-12 lg:grid-cols-12">
                    <div className="max-w-md lg:col-span-4">
                        <p className="text-xl leading-snug text-pretty sm:text-2xl">
                            Hier findest du eine Übersicht der Projekte, an
                            denen ich mitgewirkt habe.
                        </p>
                        <p className="text-muted-foreground mt-6 text-lg text-pretty">
                            Die meisten sind privat und nicht öffentlich. Einige
                            habe ich auf{' '}
                            <Link
                                href="https://github.com/nilshindermann?tab=repositories"
                                className="decoration-primary text-foreground hover:text-primary font-medium underline decoration-2 underline-offset-4 transition-colors"
                            >
                                GitHub
                            </Link>{' '}
                            veröffentlicht.
                        </p>
                    </div>
                    <div className="lg:col-span-8">
                        <ProjectsMap />
                    </div>
                </div>
            </header>
            <ProjectSection title="Aktuelle Projekte" isActive />
            <ProjectSection title="Vergangene Projekte" isActive={false} />
        </>
    );
}
