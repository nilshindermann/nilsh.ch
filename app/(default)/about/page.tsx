import { cn } from 'cn';
import dayjs from 'dayjs';
import { ArrowRight } from 'lucide-react';
import { Metadata } from 'next';
import { ReactElement } from 'react';
import Age from '@/components/about/age';
import BirthdayCountdown from '@/components/about/birthday-countdown';
import CourseMap from '@/components/about/course-map';
import CourseSection from '@/components/about/course-section';
import Link from '@/components/link';
import { socialMediaLinks } from '@/components/SocialMediaLinks';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { careerStations } from '@/data/about/career';
import { hobbies } from '@/data/about/hobbies';
import { projects } from '@/data/projects';
import { skillCategories } from '@/data/about/skills';

export const metadata: Metadata = {
    title: 'Über mich',
    description:
        'Nils Hindermann ist ein Schweizer Softwareentwickler aus Zürich.',
};

const birthDate = '2004-07-14';

const textLink =
    'decoration-primary hover:text-primary font-medium underline decoration-2 underline-offset-4 transition-colors';

export default function AboutPage(): ReactElement {
    const activeProjects = projects.filter((p) => p.isActive);

    return (
        <>
            <header className="pt-10 pb-14 lg:pt-14 lg:pb-20">
                <h1 className="text-[clamp(min(13vw,3.25rem),9vw,8.5rem)] leading-[0.92] font-bold tracking-tighter">
                    Über mich
                </h1>
                <div className="mt-8 grid items-start gap-8 lg:mt-12 lg:grid-cols-12">
                    <p className="max-w-md text-xl leading-snug text-pretty sm:text-2xl lg:col-span-4">
                        Ich bin{' '}
                        <Age
                            birthDate={birthDate}
                            initialAge={dayjs().diff(birthDate, 'year')}
                        />{' '}
                        Jahre alt und Softwareentwickler aus Zürich. In meiner
                        Freizeit bin ich am liebsten draussen unterwegs.
                    </p>
                    <div className="lg:col-span-8">
                        <CourseMap />
                    </div>
                </div>
            </header>

            <CourseSection id="hobbys" title="Hobbys" control={1}>
                <ul className="divide-y">
                    {hobbies.map((hobby) => (
                        <li
                            key={hobby.name}
                            className="grid gap-x-8 gap-y-3 py-8 first:pt-0 last:pb-0 sm:grid-cols-2"
                        >
                            <h3 className="min-w-0 text-2xl font-semibold tracking-tight hyphens-auto">
                                {hobby.name}
                            </h3>
                            <div>
                                <p className="text-muted-foreground text-lg text-pretty">
                                    {hobby.description}
                                </p>
                                <Link
                                    href={hobby.href}
                                    className={`${textLink} mt-3 inline-block`}
                                >
                                    {hobby.linkLabel}
                                </Link>
                            </div>
                        </li>
                    ))}
                </ul>
            </CourseSection>

            <CourseSection id="werdegang" title="Werdegang" control={2}>
                <ol className="divide-y">
                    {careerStations.map(({ period, title, company }) => (
                        <li
                            key={period}
                            className="grid gap-x-8 gap-y-2 py-8 first:pt-0 last:pb-0 sm:grid-cols-2"
                        >
                            <p className="text-muted-foreground text-lg">
                                {period}
                            </p>
                            <div>
                                <h3 className="text-2xl font-semibold tracking-tight text-pretty hyphens-auto">
                                    {title}
                                </h3>
                                {company && (
                                    <p className="mt-1 text-lg">{company}</p>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>
            </CourseSection>

            <CourseSection id="skills" title="Skills" control={3}>
                <dl className="divide-y">
                    {skillCategories.map(({ category, skills }) => (
                        <div
                            key={category}
                            className="grid gap-x-8 gap-y-3 py-6 first:pt-0 last:pb-0 sm:grid-cols-2"
                        >
                            <dt className="min-w-0 text-lg font-medium hyphens-auto">
                                {category}
                            </dt>
                            <dd className="flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <Badge
                                        key={skill}
                                        variant="secondary"
                                        className="h-8 px-3 text-sm"
                                    >
                                        {skill}
                                    </Badge>
                                ))}
                            </dd>
                        </div>
                    ))}
                </dl>
            </CourseSection>

            <CourseSection id="projekte" title="Projekte" control={4}>
                <ul className="divide-y">
                    {activeProjects.map((project) => (
                        <li
                            key={project.name}
                            className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-5 first:pt-0"
                        >
                            <h3 className="min-w-0 text-2xl font-semibold tracking-tight hyphens-auto">
                                {project.name}
                            </h3>
                            <div className="flex flex-wrap gap-x-4">
                                {project.links?.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={textLink}
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </div>
                        </li>
                    ))}
                </ul>
                <Link
                    href="/projects"
                    className={cn(buttonVariants(), 'mt-4 h-11 px-5 text-base')}
                >
                    Alle Projekte
                    <ArrowRight aria-hidden />
                </Link>
            </CourseSection>

            <CourseSection id="geburtstag" title="Geburtstag" control={5}>
                <p className="text-muted-foreground mb-6 text-lg">
                    Zeit bis zu meinem nächsten Geburtstag
                </p>
                <BirthdayCountdown />
            </CourseSection>

            <CourseSection id="kontakt" title="Kontakt">
                <p className="max-w-lg text-lg text-pretty">
                    Du findest mich auf Social Media oder erreichst mich über
                    die{' '}
                    <Link href="/contact" className={textLink}>
                        Kontaktseite
                    </Link>
                    .
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                    {socialMediaLinks.map(({ href, title, svg }) => (
                        <Link
                            key={href}
                            href={href}
                            className={cn(
                                buttonVariants({ variant: 'outline' }),
                                'h-11 gap-2.5 px-5 text-base',
                            )}
                        >
                            <svg
                                viewBox={svg.viewBox}
                                className="fill-current"
                                aria-hidden
                            >
                                <path d={svg.path} />
                            </svg>
                            {title}
                        </Link>
                    ))}
                </div>
            </CourseSection>
        </>
    );
}
